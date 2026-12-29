#!/usr/bin/env python3
"""Build traceable, deliberately partial facts from exact historical page IDs.

The source dumps are inputs, not checked into this repository. Do not use fuzzy
name matching: the same alias can designate different people or continuities.
"""
import csv
import hashlib
import json
import re
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import quote

import mwparserfromhell

ROOT = Path(__file__).resolve().parents[1]
INPUT = Path(sys.argv[1])
OUT = ROOT / 'public/data/source-facts'
OUT.mkdir(parents=True, exist_ok=True)

def squash(s):
    return re.sub(r'\s+', ' ', str(s or '')).strip(' ;,\n\t')

def plain(value):
    value = re.sub(r'<ref\b[^>]*>.*?</ref\s*>|<ref\b[^>]*/\s*>', ' ', str(value or ''), flags=re.I | re.S)
    value = re.sub(r'\[\[(?:File|Image|Category|Kategoria):[^\]]*\]\]', ' ', value, flags=re.I)
    value = re.sub(r'<(?:gallery|table|references)\b[^>]*>.*?</(?:gallery|table|references)>', ' ', value, flags=re.I | re.S)
    value = re.sub(r'<!--[\s\S]*?-->', ' ', value)
    try:
        value = mwparserfromhell.parse(value).strip_code(normalize=True, collapse=True, keep_template_params=False)
    except Exception:
        return ''
    return squash(re.sub(r'<[^>]+>|\{\{[^{}]*\}\}', ' ', value))

def fields(wikitext):
    # Infobox fields appear at the beginning of a line. Retain the first
    # occurrence only, since later templates may reuse a field name.
    hits = list(re.finditer(r'(?m)^\|\s*([A-Za-z][A-Za-z0-9_ ]{0,45})\s*=\s*', wikitext))
    out = {}
    for i, hit in enumerate(hits):
        key = re.sub(r'\s+', '', hit.group(1)).lower()
        if key not in out:
            end = hits[i+1].start() if i + 1 < len(hits) else len(wikitext)
            out[key] = wikitext[hit.end():end]
    return out

def one_line(v, limit=170):
    v = plain(v)
    if not v or len(v) > limit or re.search(r'https?://|\b(?:unknown|unrevealed|none|not applicable|n/a)\b', v, re.I):
        return ''
    return v

ORIGINS = {
    'human':'człowiek', 'human mutate':'zmodyfikowany człowiek', 'mutant':'mutant',
    'human mutant':'człowiek mutant', 'human mutates':'zmodyfikowany człowiek',
    'alien':'istota pozaziemska', 'robot':'robot', 'android':'android',
    'cyborg':'cyborg', 'demon':'demon', 'god':'bóstwo', 'vampire':'wampir',
    'human clone':'klon człowieka', 'clone':'klon', 'sentinel':'Sentinel',
    'metahuman':'metaczłowiek', 'human metahuman':'metaczłowiek',
    'atlantean':'Atlantyda / Atlantydzi', 'kryptonian':'Kryptończyk',
    'asgardian':'Asgardczyk', 'artificial intelligence':'sztuczna inteligencja',
    'human mutate/mutant':'mutant / zmodyfikowany człowiek',
}
POWERS = {
    'superhuman strength':'nadludzka siła', 'enhanced strength':'zwiększona siła',
    'superhuman speed':'nadludzka szybkość', 'enhanced speed':'zwiększona szybkość',
    'superhuman stamina':'nadludzka wytrzymałość', 'superhuman durability':'nadludzka odporność',
    'superhuman agility':'nadludzka zwinność', 'superhuman reflexes':'nadludzki refleks',
    'flight':'lot', 'telepathy':'telepatia', 'telekinesis':'telekineza',
    'invisibility':'niewidzialność', 'teleportation':'teleportacja', 'regeneration':'regeneracja',
    'healing factor':'zdolność regeneracji', 'accelerated healing':'przyspieszona regeneracja',
    'immortality':'nieśmiertelność', 'invulnerability':'niewrażliwość na obrażenia',
    'shapeshifting':'zmiana kształtu', 'shape shifting':'zmiana kształtu',
    'energy manipulation':'manipulacja energią', 'energy projection':'projekcja energii',
    'reality warping':'zmiana rzeczywistości', 'reality manipulation':'manipulacja rzeczywistością',
    'mind control':'kontrola umysłu', 'precognition':'przewidywanie przyszłości',
    'size manipulation':'zmiana rozmiarów', 'elasticity':'elastyczność ciała',
    'fire manipulation':'manipulacja ogniem', 'pyrokinesis':'pirokineza',
    'water manipulation':'manipulacja wodą', 'hydrokinesis':'hydrokineza',
    'ice manipulation':'manipulacja lodem', 'cryokinesis':'kriokineza',
    'electricity manipulation':'manipulacja elektrycznością', 'electrokinesis':'elektrokineza',
    'weather manipulation':'manipulacja pogodą', 'magic':'magia', 'sorcery':'czary',
    'enhanced senses':'wyostrzone zmysły', 'superhuman senses':'nadludzkie zmysły',
    'night vision':'widzenie w ciemności', 'x-ray vision':'widzenie rentgenowskie',
    'heat vision':'widzenie termiczne', 'force field':'pole siłowe',
    'force field generation':'tworzenie pól siłowych', 'energy absorption':'pochłanianie energii',
    'superhuman hearing':'nadludzki słuch', 'superhuman vision':'nadludzki wzrok',
    'wall crawling':'chodzenie po ścianach', 'webbing':'sieć', 'web shooting':'wystrzeliwanie sieci',
    'martial arts':'sztuki walki', 'master martial artist':'mistrzostwo sztuk walki',
    'genius-level intellect':'genialny intelekt', 'genius level intellect':'genialny intelekt',
    'intelligence':'inteligencja', 'weapon proficiency':'biegłość w posługiwaniu się bronią',
    'power absorption':'pochłanianie mocy', 'power mimicry':'naśladowanie mocy',
    'claws':'pazury', 'wings':'skrzydła', 'underwater breathing':'oddychanie pod wodą',
    'superhuman smell':'nadludzki węch', 'animal control':'kontrola zwierząt',
}

def powers_from(*vals):
    results = []
    for text in vals:
        if not text: continue
        candidates = []
        candidates.extend(re.findall(r'\{\{(?:Power|Ability)\s*\|\s*([^{}|]+)', text, re.I))
        candidates.extend(re.findall(r'\{\{\s*([^{}|]+)\s*\}\}', text))
        candidates.extend(re.split(r'[;\n]', text))
        for candidate in candidates:
            value = plain(candidate).strip('*:#\'\" ')
            value = re.sub(r'\s+', ' ', value.lower())
            translated = POWERS.get(value)
            if translated and translated not in results:
                results.append(translated)
    return results[:12]

def links(raw):
    found = []
    for target, label in re.findall(r'\[\[([^\]|]+)(?:\|([^\]]+))?\]\]', raw or ''):
        if ':' in target and not target.startswith(':'): continue
        v = squash(label or target.split('#')[0])
        if v and v not in found and len(v) < 80:
            found.append(v)
    return found[:8]

def image_url(filename, wiki):
    filename = squash(filename).replace(' ', '_')
    if re.match(r'^(?:No_Image_Available|Default\.)', filename, re.I): return ''
    if not filename or len(filename) > 220 or any(x in filename for x in ['{','}','[',']','/','\\','|','<','>']): return ''
    if not re.search(r'\.(?:png|jpe?g|webp|gif)$', filename, re.I): return ''
    digest = hashlib.md5(filename.encode()).hexdigest()
    return f'https://static.wikia.nocookie.net/{wiki}/images/{digest[0]}/{digest[:2]}/{quote(filename, safe="")}/revision/latest/scale-to-width-down/600'

def history_excerpt(raw):
    if not raw: return ''
    raw = re.sub(r'(?m)^\s*=+[^=]+?=+\s*$', ' ', raw)
    clean = plain(raw)
    # Digits can be part of a character's name (3g4, 107, 8-Ball).
    # Do not strip them from the beginning of source quotations.
    words = clean.split()
    if len(words) < 5: return ''
    # This is explicitly a brief quotation, never a replacement for a biography.
    return ' '.join(words[:20]).rstrip(' ,;:') + ('…' if len(words) > 20 else '')

def edith_pages(path):
    records = {}
    with path.open(encoding='utf-8') as f:
        for part in f.read().split('\n============================================================\n'):
            lines = part.splitlines()
            data = {}
            for line in lines:
                m = re.match(r'^([A-Za-z][A-Za-z /-]+):\s*(.*)$', line)
                if m: data[m.group(1).lower()] = m.group(2)
            if data.get('page'):
                records[data['page']] = data
    return records

edith = edith_pages(INPUT / 'marvel-characters.txt')
facts = []
counts = Counter()
for key, site, wiki in [('marvel','marvel.fandom.com','marveldatabase'),('dc','dc.fandom.com','marvel_dc')]:
    payload = json.loads((INPUT / (key + '-pages.json')).read_text(encoding='utf-8'))
    pages = payload['pages']
    with (ROOT / 'source-data' / f'{key}-wikia-data.csv').open(encoding='utf-8', newline='') as fh:
        rows = list(csv.DictReader(fh))
    for row in rows:
        pid = row['page_id']
        page = pages.get(pid)
        if not page: counts[key+'_missing'] += 1; continue
        wikitext = page.get('text') or ''
        if re.match(r'^\s*#redirect\b', wikitext, re.I): counts[key+'_redirect'] += 1; continue
        f = fields(wikitext)
        if not f: counts[key+'_empty'] += 1; continue
        e = edith.get(page['title'], {}) if key == 'marvel' else {}
        source = 'https://' + site + '/wiki/' + quote(page['title'].replace(' ', '_'), safe='()_,-')
        origin = squash(e.get('species / origin') or plain(f.get('origin',''))).lower()
        first = one_line(e.get('first appearance') or f.get('first'))
        creators = one_line(e.get('created by') or f.get('creators'), 140)
        known_as = one_line(f.get('currentalias'), 90)
        name = one_line(e.get('full name') or f.get('realname'), 100)
        associated = links(f.get('affiliation'))
        if not associated and e.get('affiliation'):
            # EDITH uses semicolon separators and keeps "Formerly" explicitly.
            associated = [squash(x) for x in e['affiliation'].split(';') if squash(x) and squash(x).lower() not in ('formerly','formerly:')][:6]
        hist = f.get('historytext') or f.get('history') or ''
        if not hist:
            m = re.search(r'(?is)^\s*==\s*(?:history|biography)\s*==\s*(.*?)(?=^\s*==[^=]|\Z)', wikitext, re.M)
            hist = m.group(1) if m else ''
        excerpt = history_excerpt(hist)
        image = image_url(one_line(f.get('image'), 220), wiki)
        powers = powers_from(f.get('powers',''), f.get('abilities',''), e.get('powers',''))
        item = {'id':f'index-{key}-{pid}', 'title':page['title'], 'url':source,
                'date':page.get('timestamp','')[:10], 'revision':page.get('revision',''),
                'first':first, 'creators':creators, 'real':name, 'alias':known_as,
                'origin':ORIGINS.get(origin,''), 'affiliation':associated,
                'powers':powers, 'excerpt':excerpt, 'image':image}
        item = {k:v for k,v in item.items() if v}
        facts.append(item)
        counts[key+'_matched'] += 1
        for name in ('excerpt','image','powers','origin','first'):
            if item.get(name): counts[name] += 1
    print(key, dict(counts), flush=True)

manifest = {}
for start in range(0, len(facts), 150):
    shard = f'{start//150:03d}.json'
    batch = facts[start:start+150]
    (OUT / shard).write_text(json.dumps(batch,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    for item in batch:
        manifest[item['id']] = {'shard':shard, **({'image':item['image'],'url':item['url']} if item.get('image') else {}), **({'powers':item['powers']} if item.get('powers') else {})}
(ROOT / 'source-data/source-facts-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
(ROOT / 'source-data/source-facts-report.json').write_text(json.dumps(counts,ensure_ascii=False,indent=2),encoding='utf-8')
print('TOTAL',len(facts),'SHARDS',(len(facts)+149)//150, flush=True)
