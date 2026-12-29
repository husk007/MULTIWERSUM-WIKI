"""Extract exact legacy page IDs and their latest revisions from public archives."""
import argparse,csv,io,json,pathlib
from lxml import etree as ET
import libarchive
class ArchiveEntry(io.RawIOBase):
 def __init__(self,entry):self.blocks=iter(entry.get_blocks());self.pending=b''
 def read(self,size=-1):
  while size<0 or len(self.pending)<size:
   try:self.pending+=next(self.blocks)
   except StopIteration:break
  if size<0:result,self.pending=self.pending,b''
  else:result,self.pending=self.pending[:size],self.pending[size:]
  return result

def extract(archive_path,csv_path,output):
 targets={r['page_id'] for r in csv.DictReader(open(csv_path))};result={};redirects={};pages=revisions=0
 with libarchive.file_reader(str(archive_path)) as archive:
  for entry in archive:
   if not entry.pathname.endswith('.xml'):continue
   print('Reading',entry.pathname,flush=True);page=latest=None;ns=''
   for event,element in ET.iterparse(ArchiveEntry(entry),events=('start','end'),recover=True,huge_tree=True):
    tag=element.tag.rsplit('}',1)[-1]
    if event=='start' and tag=='mediawiki':root=element;ns=element.tag.split('}')[0]+'}'
    elif event=='start' and tag=='page':page=element;latest=None
    elif event=='end' and tag=='revision':
     revisions+=1;timestamp=element.findtext(ns+'timestamp','');page_id=page.findtext(ns+'id','')
     if page_id in targets and (latest is None or timestamp>=latest['timestamp']):latest={'timestamp':timestamp,'revision':element.findtext(ns+'id'),'text':element.findtext(ns+'text','')}
     element.clear()
    elif event=='end' and tag=='page':
     pages+=1;page_id=element.findtext(ns+'id','');title=element.findtext(ns+'title','');redirect=element.find(ns+'redirect')
     if redirect is not None:redirects[title]=redirect.get('title')
     if page_id in targets and latest and latest['timestamp']>=result.get(page_id,{}).get('timestamp',''):result[page_id]={'pageId':page_id,'title':title,**latest}
     element.clear();root.clear()
     if pages%50000==0:
      print('Pages',pages,'matched',len(result),flush=True)
      pathlib.Path(output).write_text(json.dumps({'pages':result,'redirects':redirects},ensure_ascii=False))
 pathlib.Path(output).write_text(json.dumps({'pages':result,'redirects':redirects},ensure_ascii=False))
 print('Saved',len(result),'of',len(targets),'pages',flush=True)
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('archive');p.add_argument('csv');p.add_argument('output');a=p.parse_args();extract(a.archive,a.csv,a.output)
