from pathlib import Path
import json,re,unicodedata
source=Path(__file__).parent
lines=source.joinpath('extras.txt').read_text('utf-8').splitlines()
def slug(t):
 t=''.join(x for x in unicodedata.normalize('NFKD',t) if not unicodedata.combining(x)).lower()
 t=re.sub(r'[^a-z0-9]+','-',t).strip('-')
 return t
res=[]
for line in lines:
 if not line.strip(): continue
 uni,group,role,name,real,summary,powers=line.split('|')
 res.append({'id':'x-'+slug(uni)+'-'+slug(name)+'-'+slug(real)[:35], 'name':name,'real':real,'universe':uni,'role':role,'group':group,'summary':summary,'powers':[x.strip() for x in powers.split(',') if x.strip()], 'debut':'','origin':'','weaknesses':[],'allies':[],'enemies':[],'variants':[],'sources':[],'quality':'katalog'})
start='/* Rozszerzona baza startowa. Wygenerowana z extras.txt; nie edytuj ręcznie. */\n(function(){\n\'use strict\';\n'
body='const extras = '+json.dumps(res,ensure_ascii=False,separators=(',',':'))+';\n'
end='''const existing = new Set(window.MULTIWERSUM.characters.map(x=>[x.universe,x.name,x.real].join('|').toLocaleLowerCase('pl')));
for(const e of extras){let k=[e.universe,e.name,e.real].join('|').toLocaleLowerCase('pl');if(!existing.has(k)){window.MULTIWERSUM.characters.push(e);existing.add(k);}}
})();
'''
source.joinpath('extras.js').write_text(start+body+end,encoding='utf-8')
print('extras generated',len(res), len(set(x['id'] for x in res)))
