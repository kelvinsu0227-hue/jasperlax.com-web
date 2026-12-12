from pathlib import Path
from html.parser import HTMLParser
import re, urllib.request, urllib.error, concurrent.futures
base=Path('../conversion-baseline-1.4.40/dist/client');new=Path('dist/client')
class Links(HTMLParser):
 def __init__(self,s):super().__init__();self.links=[];self.feed(s)
 def handle_starttag(self,t,a):
  if t=='a':self.links.append(dict(a))
count=0;issues=[]
for f in base.rglob('index.html'):
 rel=f.relative_to(base);a=f.read_text();b=(new/rel).read_text();count+=1
 assert re.findall(r'<nav class="bottom-toolbar".*?</nav>',a,re.S)==re.findall(r'<nav class="bottom-toolbar".*?</nav>',b,re.S),rel
 old={x.get('href') for x in Links(a).links if 'moovs.app' in x.get('href','') or re.search(r'/book/|#book-ride',x.get('href',''))};cur={x.get('href') for x in Links(b).links};assert old<=cur,(rel,old-cur)
 for word in ['No written review.','Open booking form','Book your ride','Some describe SUV and Sprinter']:
  if word in b:issues.append((str(rel),word))
 if 'policies/' in str(rel):
  sections=lambda s:re.findall(r'<section class="information-section">(.*?)</section>',s,re.S)
  assert sections(a)[-1]==sections(b)[-1],(rel,'cancellation changed')
assert (base/'sitemap.xml').read_bytes()==(new/'sitemap.xml').read_bytes()
print(f'{count} pages: toolbar identical; original booking destinations preserved; cancellation identical; sitemap identical.')
print('Old copy occurrences:',issues)
urls=re.findall(r'<loc>https://jasperlax.com(.*?)</loc>',(new/'sitemap.xml').read_text())
def check(path):
 with urllib.request.urlopen('http://127.0.0.1:4178'+path) as r:return r.status
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:assert all(x==200 for x in ex.map(check,urls))
try:urllib.request.urlopen('http://127.0.0.1:4178/no-such-conversion-page/')
except urllib.error.HTTPError as e:assert e.code==404 and b'This page took a wrong turn.' in e.read()
else:raise AssertionError('Missing URL must return 404')
print(f'{len(urls)} local sitemap URLs HTTP200; unknown URL branded HTTP404.')
