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
  assert.deepEqual([...new Set(amounts)],path==='/routes/orange-county-lax/'?[119,139]:[pageFare(path)],url);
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

for(const [lang] of languages)test(lang+' regional route guidance, accurate fares and localized links',()=>{
 for(const region of ['orange-county','los-angeles','san-bernardino']){
  const url=localePath('/routes/'+region+'-lax/',lang);
  const html=readFileSync('dist/client'+url+'index.html','utf8').replaceAll('<!-- -->','');
  const meta=html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(meta.length<=155 && meta.includes('$'+pageFare('/routes/'+region+'-lax/')),url);
  const panel=html.split('class="route-panel">')[1].split('class="guide-jumps"')[0];
  assert.match(panel,/class="regional-summary"/);
  assert.match(panel,/<table /);
  assert.equal(panel.match(/<details /g).length,region==='san-bernardino'?8:7);
  for(const [,href] of panel.matchAll(/href="(\/[^"]*)"/g)){
   assert.ok(href.startsWith(localePath('/',lang)),href);
   assert.ok(readFileSync('dist/client'+href+'index.html','utf8').includes('<main'),href);
  }
  if(region==='orange-county'){
   const south='/routes/south-orange-county-lax/';
   const otherFare='$'+pageFare(south);
   assert.ok(panel.split('href="'+localePath(south,lang)+'">')[1].split('</a>')[0].includes(otherFare));
   assert.equal(html.split('<body>')[1].split(otherFare).length,2);
  }
 }
});
