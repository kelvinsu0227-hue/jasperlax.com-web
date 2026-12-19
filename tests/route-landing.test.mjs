import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {languages,localePath} from '../dist/ssr/entry-server.js';
import {pageFare,routeCatalog,bookLabel} from '../src/conversion-copy.js';
import {areaRoutes} from '../src/area-routes.js';

const routes=[...Object.keys(routeCatalog).map(name=>'/routes/'+name+'/'),...Object.keys(areaRoutes)];
for(const [lang] of languages)test(lang+' route fares, contacts and vehicle imagery',()=>{
 for(const path of routes){
  const url=localePath(path,lang);
  const html=readFileSync('dist/client'+url+'index.html','utf8').replaceAll('<!-- -->','');
  const body=html.split('<body>')[1].split('</body>')[0];
  const visible=body.replace(/<[^>]*>/g,' ');
  const amounts=[...visible.matchAll(/\$\s*(\d+)/g)].map(x=>Number(x[1])).filter(x=>x!==15&&x!==30);
  assert.deepEqual([...new Set(amounts)],[pageFare(path)],url);
  const hero=body.split('class="conversion-route-hero"')[1].split('class="conversion-trust"')[0];
  for(const text of ['tel:+16267042786','https://wa.me/16267042786',bookLabel(lang,pageFare(path))]){
    assert.ok(hero.includes(text),url+' '+text);
  }
  const photos=body.match(/<img[^>]*src="\/assets\/route-[^>]+>/g)||[];
  assert.equal(photos.length,4,url);
  photos.forEach((img,i)=>{
   assert.ok(img.includes(i?'loading="lazy"':'loading="eager"'),url);
   assert.match(img,/alt="[^"]*(?:LAX|SNA)/,url);
  });
 }
});
