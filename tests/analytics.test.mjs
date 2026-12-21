import test from 'node:test';import assert from 'node:assert/strict';
import {createAnalytics,CONSENT_KEY,MEASUREMENT_ID,ADS_ID,safePageUrl} from '../src/analytics.mjs';
function environment(){const listeners={};const saved=new Map();const scripts=[];const win={location:{href:'https://www.jasperlax.com/?email=private@example.com#private',pathname:'/',hostname:'www.jasperlax.com'},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},addEventListener:(n,f)=>listeners[n]=f,dispatchEvent:e=>listeners[e.type]?.(e),CustomEvent:class{constructor(type,{detail}){this.type=type;this.detail=detail}}};const doc={cookie:'',title:'JasperLAX',referrer:'https://example.com/from?secret=hidden',createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}};return {win,doc,scripts,saved,fire:detail=>listeners['jasperlax:interaction']({detail})}}
const commands=x=>(x.win.dataLayer||[]).map(c=>Array.from(c));
const consent=x=>commands(x).filter(c=>c[0]==='consent').at(-1)[2];
const denied={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
test('advanced mode initializes both tags before a choice with denied consent first',()=>{
 const x=environment(),a=createAnalytics(x.win,x.doc);
 assert.equal(a.readConsent(),null);assert.equal(x.saved.size,0);assert.equal(x.doc.cookie,'');
 assert.equal(x.scripts.length,1);assert.equal(x.scripts[0].src,'https://www.googletagmanager.com/gtag/js?id='+ADS_ID);
 assert.deepEqual(commands(x)[0],['consent','default',denied]);assert.deepEqual(consent(x),denied);
 assert.deepEqual(commands(x).filter(c=>c[0]==='config').map(c=>c[1]),[MEASUREMENT_ID,ADS_ID]);
 x.fire({event:'phone_click'});a.setConsent('denied');x.fire({event:'whatsapp_click'});
 assert.equal(commands(x).filter(c=>c[1]==='conversion').length,2);
 assert.equal(x.scripts.length,1);assert.notEqual(x.win['ga-disable-'+MEASUREMENT_ID],true);
});
test('consent changes load once, retain safe GA4 opt-in events, and keep denied Ads pings',()=>{
 const x=environment(),a=createAnalytics(x.win,x.doc);a.setConsent('granted');a.setConsent('granted');
 x.fire({event:'phone_click',email:'private@example.com'});x.fire({event:'purchase'});
 let events=commands(x).filter(c=>c[0]==='event');
 assert.deepEqual(events.map(c=>c[1]),['page_view','phone_click','conversion']);
 assert.equal(events[0][2].page_location,'https://www.jasperlax.com/');assert.equal(events[0][2].page_referrer,'https://example.com/from');
 assert.ok(!JSON.stringify(events).includes('private@example.com'));
 a.setConsent('denied');x.fire({event:'email_click'});x.fire({event:'phone_click'});
 events=commands(x).filter(c=>c[0]==='event');assert.equal(events.length,4);assert.equal(events.at(-1)[1],'conversion');
 assert.equal(x.scripts.length,1);assert.deepEqual(consent(x),denied);
});
test('expired, malformed or inaccessible storage leaves advanced tags denied',()=>{
 for(const value of ['broken',JSON.stringify({value:'granted',expires:0})]){const x=environment();x.saved.set(CONSENT_KEY,value);createAnalytics(x.win,x.doc);assert.equal(x.scripts.length,1);assert.deepEqual(consent(x),denied)}
 const x=environment();x.win.localStorage.getItem=()=>{throw Error()};const a=createAnalytics(x.win,x.doc);assert.equal(a.readConsent(),null);assert.equal(x.scripts.length,1);assert.deepEqual(consent(x),denied);
});
test('page URL sanitization removes queries and fragments',()=>{assert.equal(safePageUrl('https://www.jasperlax.com/?phone=123#secret'),'https://www.jasperlax.com/');assert.equal(safePageUrl(''),'')});

test('local preview never sends to the production property',()=>{const x=environment();x.win.location.hostname='127.0.0.1';x.win.location.href='http://127.0.0.1:4176/';const a=createAnalytics(x.win,x.doc);a.setConsent('granted');x.fire({event:'booking_start'});assert.equal(x.scripts.length,0);assert.equal(x.win.dataLayer,undefined)});

test('contact entry clicks stay separate and cannot report submitted inquiries or customer details',()=>{
 const x=environment(),a=createAnalytics(x.win,x.doc);a.setConsent('granted');
 for(const event of ['whatsapp_click','sms_click','phone_click','booking_click'])x.fire({event,entry_location:'home_hero',message:'private route',phone:'private number'});
 x.fire({event:'inquiry_submitted'});x.fire({event:'purchase'});
 x.fire({event:'sms_click',entry_location:'private@example.com'});
 const events=x.win.dataLayer.map(c=>Array.from(c)).filter(c=>c[0]==='event'&&c[1]!=='conversion');
 assert.deepEqual(events.map(c=>c[1]),['page_view','whatsapp_click','sms_click','phone_click','booking_click','sms_click']);
 for(const e of events.slice(1,5)){assert.equal(e[2].interaction_kind,'entry_click');assert.equal(e[2].entry_location,'home_hero');}
 assert.equal(events.at(-1)[2].entry_location,undefined);
 assert.doesNotMatch(JSON.stringify(events),/private route|private number|private@example.com|inquiry_submitted|purchase/);
});

test('all three Ads entry conversions fire in every consent state without opting into storage',async()=>{
 const {ADS_CONVERSIONS}=await import('../src/analytics.mjs');
 for(const value of [null,'denied','granted','all']){
  const x=environment(),a=createAnalytics(x.win,x.doc);if(value)a.setConsent(value);
  for(const event of ['whatsapp_click','phone_click','booking_click','sms_click','line_click','email_click','booking_start'])x.fire({event,phone:'private number',message:'private route'});
  const conversions=commands(x).filter(c=>c[1]==='conversion');
  assert.deepEqual(conversions.map(c=>c[2].send_to),Object.values(ADS_CONVERSIONS));
  for(const c of conversions){assert.equal(c[2].value,undefined);assert.equal(c[2].currency,undefined);assert.equal(c[2].transport_type,'beacon');assert.equal(c[2].page_location,'https://www.jasperlax.com/');}
  assert.doesNotMatch(JSON.stringify(conversions),/private number|private route/);
  assert.deepEqual(consent(x),{...denied,analytics_storage:['granted','all'].includes(value)?'granted':'denied',ad_storage:value==='all'?'granted':'denied',ad_user_data:value==='all'?'granted':'denied'});
  assert.equal(commands(x).filter(c=>c[0]==='config'&&c[1]===ADS_ID).length,1);
 }
});
test('returning visitors apply valid saved consent before configs; downgrade never disables pings',()=>{
 for(const value of ['granted','all','denied']){
  const x=environment();x.saved.set(CONSENT_KEY,JSON.stringify({value,expires:Date.now()+10000}));const a=createAnalytics(x.win,x.doc);
  assert.deepEqual(commands(x)[0],['consent','default',denied]);assert.equal(commands(x)[1][1],'update');
  assert.equal(consent(x).ad_storage,value==='all'?'granted':'denied');
  a.setConsent('all');a.setConsent('granted');x.fire({event:'booking_click'});a.setConsent('denied');x.fire({event:'phone_click'});
  assert.equal(commands(x).filter(c=>c[1]==='conversion').length,2);assert.deepEqual(consent(x),denied);assert.equal(x.scripts.length,1);
 }
});
test('previous analytics consent cannot silently opt into Ads and non-production stays isolated',()=>{
 const old=environment();old.saved.set('jasperlax:analytics-consent:v1',JSON.stringify({value:'granted',expires:Date.now()+10000}));
 const a=createAnalytics(old.win,old.doc);assert.equal(a.readConsent(),null);assert.equal(old.scripts.length,1);assert.deepEqual(consent(old),denied);
 for(const hostname of ['localhost','127.0.0.1','jasperlax-web-1-0.michelle-0008.chatgpt.site']){
  const x=environment();x.win.location.hostname=hostname;const a=createAnalytics(x.win,x.doc);a.setConsent('all');x.fire({event:'booking_click'});assert.equal(x.scripts.length,0);assert.equal(x.win.dataLayer,undefined);
 }
});
test('new-booking links exclude account management and unrelated services',async()=>{
 const {contactEntry}=await import('../src/contact-events.mjs');
 for(const href of ['/my-booking/','/zh/my-booking/','https://customer.moovs.app/jasper-limousine-service/user/orders','https://customer.moovs.app/jasper-limousine-service','https://customer.moovs.app/another-company/new/info'])assert.equal(contactEntry(href),null);
 for(const href of ['/book/','/zh/book/','#transfer-booking-form','https://customer.moovs.app/jasper-limousine-service/new/info'])assert.equal(contactEntry(href).event,'booking_click');
});

test('specified WhatsApp domains and Moovs new paths match without account or lookalike links',async()=>{
 const {contactEntry}=await import('../src/contact-events.mjs');
 for(const href of ['https://wa.me/16267042786','https://whatsapp.com/send?phone=123','https://www.whatsapp.com/send','https://api.whatsapp.com/send','https://web.whatsapp.com/send'])assert.equal(contactEntry(href)?.event,'whatsapp_click',href);
 for(const href of ['https://customer.moovs.app/jasper-limousine-service/new/','https://customer.moovs.app/jasper-limousine-service/new/info?source=website','/zh/book/?source=nav','https://jasperlax.com/book/#form'])assert.equal(contactEntry(href)?.event,'booking_click',href);
 for(const href of ['https://notwhatsapp.com/send','https://wa.me.evil.test/','https://customer.moovs.app.evil.test/jasper-limousine-service/new/','https://customer.moovs.app/jasper-limousine-service/newspaper/','https://example.com/book/','/zh/my-booking/'])assert.equal(contactEntry(href),null,href);
});
test('repeat clicks each emit one conversion with no client deduplication or monetary value',()=>{
 const x=environment(),a=createAnalytics(x.win,x.doc);a.setConsent('all');
 for(let i=0;i<3;i++)x.fire({event:'booking_click'});
 const conversions=x.win.dataLayer.map(c=>Array.from(c)).filter(c=>c[1]==='conversion');
 assert.equal(conversions.length,3);
 assert.ok(conversions.every(c=>c[2].send_to==='AW-17289660089/VisJCK_t6MkdELmNrbRA'&&!('value'in c[2])&&!('currency'in c[2])));
 assert.equal(x.scripts.length,1);
});

test('all supported interactions carry safe language, path and placement with consent',()=>{
 for(const lang of ['en','zh','es','ja','ko'])for(const page of ['/','/routes/rancho-cucamonga-lax/','/lax-pickup-guide/','/tour-charter/']){
  const x=environment(),a=createAnalytics(x.win,x.doc);x.win.location.pathname=(lang==='en'?'':'/'+lang)+page+'?message=secret#phone';a.setConsent('all');
  for(const event of ['whatsapp_click','phone_click','sms_click','line_click','booking_click','booking_start','email_click','airport_booking_guide'])x.fire({event,cta_location:'hero',message:'secret'});
  const events=x.win.dataLayer.map(c=>Array.from(c)).filter(c=>c[0]==='event'&&c[1]!=='page_view');
  for(const [,name,params] of events){assert.equal(params.site_language,lang);assert.equal(params.cta_location,'hero');assert.equal(params.page_path,(lang==='en'?'':'/'+lang)+page);assert.ok(!JSON.stringify(params).includes('secret'));}
  x.fire({event:'phone_click',cta_location:'private@example.com'});assert.equal(Array.from(x.win.dataLayer.at(-1))[2].cta_location,'guide_inline');
 }
});

test('Santa Barbara route links produce the intended conversion commands in all locales',async()=>{
 const {readFileSync}=await import('node:fs');
 const {contactEntry}=await import('../src/contact-events.mjs');
 for(const prefix of ['','/zh','/es','/ja','/ko']){
  const path=prefix+'/routes/santa-barbara-lax/';
  const html=readFileSync('dist/client'+path+'index.html','utf8');
  const hero=html.split('class="ride-copy"')[1].split('class="conversion-trust"')[0];
  const links=Array.from(hero.matchAll(/<a [^>]*href="([^"]+)"/g),m=>m[1]);
  assert.notEqual(links[2],links[3]);
  const x=environment();
  x.win.location.pathname=path;
  x.win.location.href='https://www.jasperlax.com'+path;
  createAnalytics(x.win,x.doc);
  for(const href of links)x.fire(contactEntry(href));
  assert.deepEqual(commands(x).filter(c=>c[1]==='conversion').map(c=>c[2].send_to),[
   'AW-17289660089/VisJCK_t6MkdELmNrbRA','AW-17289660089/hxwyCLjt4ckdELmNrbRA',
   'AW-17289660089/9n4oCLXt4ckdELmNrbRA','AW-17289660089/9n4oCLXt4ckdELmNrbRA'
  ],path);
 }
});
