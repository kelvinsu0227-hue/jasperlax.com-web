import test from 'node:test';
import {cv,routeHeading} from '../src/conversion-copy.js';
import assert from 'node:assert/strict';
import {render,metadata,paths} from '../dist/ssr/entry-server.js';
import {transferQuoteMessage,transferQuoteUrl,quoteCopy,cityQuoteCopy} from '../src/transfer-quote.mjs';
import {contactEntry} from '../src/contact-events.mjs';

test('airport quote drafts contain blank trip fields and optional flight number',()=>{
 assert.equal(transferQuoteMessage('en'),'Hi JasperLAX, I’d like a quote for a private LAX transfer.\nPick-up:\nDrop-off:\nTravel date and approximate time:\nPassengers:\nLuggage:\nFlight number, if available:');
 assert.equal(transferQuoteMessage('zh'),'您好，我想咨询LAX私人专车接送报价。\n上车地点：\n下车地点：\n用车日期及大致时间：\n乘客人数：\n行李数量：\n航班号（如已确定）：');
 for(const lang of ['en','zh']){
  const url=new URL(transferQuoteUrl(lang));
  assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/16267042786');
  assert.equal(url.searchParams.get('text'),transferQuoteMessage(lang));
 }
});
test('both homepages put quote and direct booking links inside the hero',()=>{
 for(const [lang,prefix] of [['en',''],['zh','/zh']]){
  const html=render(prefix+'/');const hero=html.split('class="hero hero-quote"')[1].split('</section>')[0];
  assert.ok(hero.includes(cv('included',lang).replaceAll('&','&amp;')));
  assert.doesNotMatch(hero, /quote-rate-note/);
  assert.equal(hero.match(/\$99/g)?.length, 2);
  assert.ok(hero.includes(cv('helper',lang).replaceAll("'",'&#x27;')));
  assert.ok(hero.includes('href="https://customer.moovs.app/jasper-limousine-service/new/info" data-entry-location="home_hero"'));
  assert.match(hero,/href="sms:\+16267042786"/);assert.match(hero,/href="tel:\+16267042786"/);
  assert.ok(hero.includes(transferQuoteUrl(lang).replaceAll('&','&amp;')));
  assert.doesNotMatch(hero,/<form|route-inquiry|quote-expand|href="mailto:/);
  assert.ok(html.includes('src="https://customer.moovs.app/jasper-limousine-service/new/info"'));
 }
});
test('booking entry precedes instructions and consultation, preserving the form',()=>{
 for(const [lang,prefix] of [['en',''],['zh','/zh']]){
  const html=render(prefix+'/book/');
  assert.ok(html.indexOf('id="transfer-booking-form"')<html.indexOf('fee-summary') && html.indexOf('fee-summary')<html.indexOf('before-booking-quote'));
  assert.ok(html.includes(quoteCopy[lang].beforeTitle));
  assert.match(html,/href="#transfer-booking-form"/);
  assert.match(html,/id="transfer-booking-form" class="mobile-booking"/);
  assert.match(html,/class="moovs-booking-frame" src="https:\/\/customer.moovs.app\/jasper-limousine-service\/iframe"/);
  assert.ok(html.includes(`${prefix}/policies/`));
 }
});
test('Irvine uses the v3 heading and keeps blank address fields',()=>{
 const city='Irvine';
 for(const [lang,prefix] of [['en',''],['zh','/zh']]){
  const html=render(`${prefix}/routes/irvine-lax/`),copy=cityQuoteCopy(city,lang);
  assert.ok(html.includes(routeHeading('/routes/irvine-lax/',lang)));assert.ok(html.includes(copy.description));assert.ok(html.includes(cv('whatsapp',lang)));
  const intro=html.split('city-quote-entry')[1].split('class="route-booking"')[0];
  assert.doesNotMatch(intro,/\$99|99美元/);
  const draft=transferQuoteMessage(lang,city);
  assert.match(draft,/Direction \(to LAX \/ from LAX\):|接送方向（前往LAX／从LAX出发）：/);
  assert.match(draft,/Pick-up:\nDrop-off:|上车地点：\n下车地点：/);
  assert.ok(html.includes('src="https://customer.moovs.app/jasper-limousine-service/iframe"'));
  const whatsappLinks=[...html.matchAll(/href="(https:\/\/wa\.me\/[^" ]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'));
  assert.ok(whatsappLinks.length>=4);
  for(const href of whatsappLinks){
   const message=new URL(href).searchParams.get('text');
   // The existing "Other service areas" Ventura card intentionally asks about Ventura.
   if(message==='Hi JasperLAX, I would like a quote for a Ventura County transfer to or from LAX.')continue;
   assert.equal(message,draft,'City-service WhatsApp entries carry the city draft');
  }
 }
});
test('SMS, calls, WhatsApp and booking are separate entry clicks, never confirmed leads',()=>{
 assert.deepEqual(contactEntry('sms:+16267042786','home_hero'),{event:'sms_click',entry_location:'home_hero'});
 assert.equal(contactEntry('tel:+16267042786').event,'phone_click');
 assert.equal(contactEntry(transferQuoteUrl('en')).event,'whatsapp_click');
 assert.equal(contactEntry('/zh/book/').event,'booking_click');
 assert.equal(contactEntry('#transfer-booking-form').event,'booking_click');
 assert.equal(contactEntry('/zh/tour-charter/'),null);
 assert.equal(contactEntry('https://waXme/123'),null);
 assert.deepEqual(contactEntry('tel:+16267042786','private@example.com'),{event:'phone_click'});
});

test('mobile toolbar opens the original Moovs portal directly in every locale',()=>{
 for(const prefix of ['', '/zh', '/es', '/ja', '/ko']){
  for(const path of ['/', '/book/']){
   const html=render(prefix+path);
   assert.match(html,/class="toolbar-book" href="https:\/\/customer.moovs.app\/jasper-limousine-service\/new\/info"/);
  }
 }
});
test('direct Moovs booking clicks remain entry clicks',()=>{
 assert.equal(contactEntry('https://customer.moovs.app/jasper-limousine-service/new/info','home_hero').event,'booking_click');
 assert.equal(contactEntry('https://customer.moovs.app/another-account/new/info'),null);
});
test('direct booking entries have an immediate portal with a website return control',()=>{
 for(const prefix of ['', '/zh', '/es', '/ja', '/ko']){
  const html=render(prefix+'/');
  assert.match(html,/<dialog[^>]*class="booking-portal"/);
  assert.match(html,/class="booking-portal-back"/);
  assert.match(html,/class="toolbar-book"[^>]*data-booking-portal="true"/);
 }
});

test('all booking surfaces use Jasperlimo account without old account links',()=>{
 for(const prefix of ['', '/zh', '/es', '/ja', '/ko']){
  for(const path of ['/', '/book/', '/my-booking/', '/routes/los-angeles-lax/', '/routes/irvine-lax/']){
   const html=render(prefix+path);
   assert.ok(!html.includes('customer.moovs.app/limomoli-inc'),prefix+path);
   assert.ok(html.includes('customer.moovs.app/jasper-limousine-service'),prefix+path);
  }
 }
});

test('Disneyland landing pages preserve price, directional drafts and prominent route discovery in five locales',()=>{
 for(const lang of ['en','zh','es','ja','ko']){
  const prefix=lang==='en'?'':'/'+lang;
  const html=render(prefix+'/routes/anaheim-lax/');
  const hero=html.split('class="conversion-route-hero"')[1].split('</section>')[0];
  assert.match(hero,/<h1>[^<]*Disneyland/);
  assert.match(hero,/119/);assert.doesNotMatch(hero,/\$99/);
  const drafts=[...hero.matchAll(/href="(https:\/\/wa\.me\/[^" ]+)"/g)].map(m=>new URL(m[1].replaceAll('&amp;','&')).searchParams.get('text'));
  assert.equal(drafts.length,2);
  assert.match(drafts[0],/LAX → .*Disneyland/);assert.match(drafts[1],/Disneyland \/ Anaheim.*→ LAX/);
  for(const draft of drafts)assert.equal(draft.split('\n').length,7);
  assert.match(hero,/data-booking-portal="true"/);
  assert.ok(html.includes(prefix+'/guides/lax-to-disneyland/'));
  assert.ok(html.includes(prefix+'/lax-pickup-guide/'));
  for(const page of ['/', '/routes/']){
   const listing=render(prefix+page);
   assert.ok(listing.includes('class="route-row" href="'+prefix+'/routes/anaheim-lax/"'));
  }
 }
});

test('each Rancho Cucamonga route offers distinct quotes in both directions',()=>{
 for(const [prefix,city] of [
  ['', 'Rancho Cucamonga'], ['/zh', '兰乔库卡蒙加'], ['/es', 'Rancho Cucamonga'],
  ['/ja', 'ランチョクカモンガ'], ['/ko', '랜초쿠카몽가']
 ]){
  const path=`${prefix}/routes/rancho-cucamonga-lax/`;
  const main=render(path).split('</main>')[0];
  assert.ok(main.includes(city),`${path}: route rendered in the selected language`);
  const quoteNav=main.split('class="directional-quote-links"')[1]?.split('</nav>')[0] ?? '';
  const drafts=Array.from(quoteNav.matchAll(/href="(https:\/\/wa\.me\/16267042786\?text=[^"]+)"/g),
   ([,url])=>new URL(url).searchParams.get('text'));
  assert.equal(drafts.length,2,`${path}: exactly two quote actions`);
  assert.ok(drafts[0].includes(`LAX → ${city}`),`${path}: arrival draft direction`);
  assert.ok(drafts[1].includes(`${city} → LAX`),`${path}: departure draft direction`);
  assert.deepEqual([...new Set(main.match(/\$\d+/g))],['$129','$30','$99'],`${path}: confirmed starting fare and child-seat fee`);
  assert.ok(metadata(path).description.includes('$129'),`${path}: starting fare in route metadata`);
 }
});

test('the San Bernardino regional route links to all five localized city transfer pages',()=>{
 for(const prefix of ['', '/zh', '/es', '/ja', '/ko']){
  const region=render(`${prefix}/routes/san-bernardino-lax/`).split('</main>')[0];
  for(const slug of inlandSlugs.slice(0,5)){
   assert.ok(region.includes(`href="${prefix}/routes/${slug}/"`),`${prefix}: county links to ${slug}`);
  }
 }
});

const inlandSlugs=['rancho-cucamonga-lax','ontario-lax','chino-lax','upland-lax','chino-hills-lax','riverside-lax'];

test('Inland Empire routes expose their own localized trip planning and the confirmed fare',()=>{
 for(const prefix of ['', '/zh', '/es', '/ja', '/ko']){
  const planningTexts=new Set();
  for(const slug of inlandSlugs){
   const path=`${prefix}/routes/${slug}/`;
   assert.ok(paths.includes(path),`${path}: in the prerender inventory`);
   const main=render(path).split('</main>')[0];
   const hero=main.split('class="conversion-route-hero"')[1]?.split('</section>')[0] ?? '';
   const planning=main.split('class="inland-transfer-planning"')[1]?.split('</article>')[0] ?? '';
   assert.ok(hero.replaceAll('<!-- -->','').includes('<strong>$129</strong>'),path);
   assert.ok(metadata(path).description.includes('$129'),path);
   assert.equal((hero.match(/https:\/\/wa\.me\/16267042786\?text=/g) ?? []).length,2,path);
   assert.equal((planning.match(/<h3>/g) ?? []).length,3,path);
   if (slug==='ontario-lax') assert.match(hero,/ONT/,path);
   if (slug==='riverside-lax') assert.match(main,/jasper-limousine-service\/iframe/,path);
   planningTexts.add(planning.replace(/<[^>]+>/g,''));
  }
  assert.equal(planningTexts.size,6,`${prefix}: each route has its own planning text`);
 }
});
