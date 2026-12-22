import {bookLabel} from '../src/conversion-copy.js';
import {areaRoutes,areaRate,fareNote} from '../src/area-routes.js';
import {airportSeo,charterSeo,ranchoSeo} from '../src/seo-round1-copy.js';
import {readFileSync} from 'node:fs';
import {inlandCityPaths,inlandSharedCopy,inlandTransferCopy} from '../src/inland-transfer-copy.js';
import assert from 'node:assert/strict';
import {inlandGuides} from '../src/inland-guide-copy.js';
import {laCityPaths,laTransferCopy,losAngelesRoutePath,pasadenaRoutePath} from '../src/la-city-routes.js';
import {paths,parseLocale,localePath,languages,questions,guideQuestions} from '../dist/ssr/entry-server.js';
import {robotsMeta,robotsFile} from './seo-policy.mjs';
const {profile}=JSON.parse(readFileSync('dist/seo-build.json','utf8'));
assert.equal(profile,'production','All builds are production');
const sitemap=readFileSync('dist/client/sitemap.xml','utf8');
const llms=readFileSync('dist/client/llms.txt','utf8');
assert.equal(llms,readFileSync('public/llms.txt','utf8'),'Published content guide matches its source');
assert.match(llms,/^# JasperLAX\.com\r?\n/,'Content guide has a site heading');
for(const match of llms.matchAll(/\]\(https:\/\/jasperlax\.com([^)]*)\)/g)){
 const target=match[1];
 readFileSync(`dist/client${target.endsWith('/')?target+'index.html':target}`);
}
assert.equal(readFileSync('dist/client/robots.txt','utf8'),robotsFile(),'Crawler policy matches build');
for (const route of paths) {
  const html = readFileSync(`dist/client${route}index.html`, 'utf8');
  assert.match(html, /<h1(?:\s[^>]*)?>/, `${route}: readable heading`);
  assert.ok(html.includes(`content="${robotsMeta()}"`),`${route}: correct ${profile} indexing`);
  assert.equal(sitemap.includes(`<loc>https://jasperlax.com${route}</loc>`),true,`${route}: sitemap includes every public page`);
  assert.ok(html.includes(`href="https://jasperlax.com${route}"`), `${route}: canonical`);
  assert.ok(html.includes('wa.me/16267042786'), `${route}: confirmed WhatsApp`);
  assert.ok(html.includes('rel="describedby" type="text/plain" href="https://jasperlax.com/llms.txt"'),`${route}: discoverable AI content guide`);
  if(parseLocale(route).path==='/') assert.ok(html.includes('src="https://customer.moovs.app/jasper-limousine-service/new/info"'),`${route}: homepage full-portal compatibility candidate uses the shared Jasperlimo account`);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const {path,lang}=parseLocale(route);
  const approvedFare={'/routes/santa-barbara-lax/':279,'/routes/ventura-county-lax/':129,'/routes/san-fernando-valley-lax/':109,
    '/routes/south-orange-county-lax/':139,'/routes/high-desert-lax/':249}[path];
  for(const item of graph['@graph']){
    if(!('offers' in item)) continue;
    assert.ok(approvedFare && item['@type']==='Service',route+' unconfirmed offer');
    assert.deepEqual(item.offers,{'@type':'Offer',url:'https://jasperlax.com'+route,
      priceSpecification:{'@type':'PriceSpecification',minPrice:approvedFare,priceCurrency:'USD'}});
  }
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1,`${route}: exactly one canonical`);
  assert.ok(html.includes(`rel="canonical" href="https://jasperlax.com${route}"`),`${route}: self canonical, never the other brand`);
  assert.ok(html.includes(`href="${localePath('/book/',parseLocale(route).lang)}"`),`${route}: booking discoverable without JavaScript`);

  const nav=html.match(/<nav[^>]*class="top-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
  const rewardLabel={en:'Rewards',zh:'会员奖励',es:'Recompensas',ja:'会員特典',ko:'회원 혜택'}[lang];
  const rewardLink=`<a href="https://members.jasperlimo.com/rewards">${rewardLabel}</a>`;
  assert.equal(nav.split(rewardLink).length,2,`${route}: one localized Rewards link in the shared navigation`);
  assert.ok(nav.includes(`href="${localePath('/my-booking/',lang)}"`),`${route}: existing My Booking navigation retained`);
  assert.ok(nav.includes(`href="${localePath('/book/',lang)}"`),`${route}: existing booking navigation retained`);
  if (path === '/') {
    const findRoute = target => html.split('class="route-row" href="'+localePath(target,lang)+'"')[1]?.split('</a>')[0] ?? '';
    const laxDisney = findRoute('/routes/anaheim-lax/');
    const snaDisney = findRoute('/routes/sna-disneyland/');
    assert.match(laxDisney,/↔ LAX<\/span>.*\$119/,route + ': Disneyland LAX row and fare');
    assert.match(snaDisney,/↔ SNA<\/span>.*\$99/,route + ': Disneyland SNA row and fare');
    for(const entry of [laxDisney,snaDisney]) {
      assert.doesNotMatch(entry,/hotels?|酒店|ホテル|호텔/i,route + ': short Disneyland route label');
    }
  }
  const inlandGuide = inlandGuides[path];
  for(const [code] of languages) {
    const languageTarget = code !== 'en' && inlandGuide ? inlandGuide.route : path;
    assert.ok(html.includes(`href="${localePath(languageTarget,code)}" lang="${code}"`),`${route}: crawlable language link ${code}`);
    const hreflang = code === 'zh' ? 'zh-Hans' : code;
    if (!inlandGuide) assert.ok(html.includes(`rel="alternate" hreflang="${hreflang}" href="https://jasperlax.com${localePath(path,code)}"`), `${route}: actual localized alternate ${code}`);
  }
  if (inlandGuide) {
    assert.equal(lang, 'en', `${route}: published in its approved language`);
    assert.doesNotMatch(html, /rel="alternate" hreflang=/, `${route}: no unbuilt translations advertised`);
    assert.ok(html.includes(`href="${inlandGuide.route}"`), `${route}: guide links to its service page`);
    const article = graph['@graph'].find(item => item['@type'] === 'Article');
    assert.equal(article?.headline, inlandGuide.title, `${route}: matching Article structured data`);
    if (inlandGuide.route !== '/routes/') {
      const servicePage = readFileSync(`dist/client${inlandGuide.route}index.html`, 'utf8');
      assert.ok(servicePage.includes(`href="${route}"`), `${route}: discoverable from the corresponding route`);
    }
  }
  if (path === '/guides/lax-to-disneyland/') {
    const article=graph['@graph'].find(item=>item['@type']==='Article');
    assert.equal(article?.inLanguage,lang,`${route}: structured article language`);
    const headline = html.match(/<h1 id="disneyland-guide-title">([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,'');
    assert.equal(headline,article.headline,`${route}: article/schema headline parity`);
    assert.equal(article.headline==='How to Get from LAX to Disneyland',lang==='en',`${route}: no English headline fallback`);
    assert.ok(html.includes(`href="${localePath('/routes/anaheim-lax/',lang)}"`),`${route}: local Anaheim route`);
    assert.match(html, /119[\s\S]+Sprinter/, `${route}: Sienna reference price and group vehicle`);
  }
  if (path === '/guides/lax-airport-transfers-with-kids/') {
    const article=graph['@graph'].find(item=>item['@type']==='Article');
    assert.equal(article?.inLanguage,lang,`${route}: structured article language`);
    assert.ok(html.includes(`id="family-guide-title">${article.headline}</h1>`),`${route}: article/schema headline parity`);
    assert.equal(article.headline==='LAX Car Service with Car Seats for Kids',lang==='en',`${route}: no English headline fallback`);
    const breadcrumb=graph['@graph'].find(item=>item['@type']==='BreadcrumbList');
    assert.equal(breadcrumb.itemListElement.at(-1).name,article.headline,`${route}: family breadcrumb`);
    assert.ok(html.match(/<title>(.*?)<\/title>/)[1].includes({en:'Car Seats',zh:'儿童安全座椅',es:'sillas de auto',ja:'チャイルドシート',ko:'카시트'}[lang]),route);
    assert.match(html, /id="family-seat-title"[\s\S]+?<strong>[^<]*30[^<]*<\/strong>/, `${route}: published seat fee`);
    assert.ok(html.includes(`class="primary" href="${localePath('/contact/',lang)}"`),`${route}: existing contact page`);
  }
  const webpage=graph['@graph'].find(item=>item['@type']==='WebPage');
  assert.equal(webpage.url,`https://jasperlax.com${route}`,`${route}: structured page identity`);
  const organization=graph['@graph'].find(item=>item['@type']==='Organization');
  assert.equal(organization.address.addressLocality,'San Marino',`${route}: confirmed business city`);
  assert.equal(organization.name,'Jasper Limousine Service',`${route}: shared company trading name`);
  assert.deepEqual(organization.brand.map(brand=>brand.url),['https://jasperlax.com/','https://jasperlimo.com/'],`${route}: distinct products under one company`);
  assert.ok(!organization.legalName,`${route}: no invented registered company name`);
  assert.equal((html.match(/<h1(?:\s[^>]*)?>/g)||[]).length,1,`${route}: single descriptive heading`);
  assert.ok(html.includes('property="og:url"')&&html.includes('property="og:image"'),`${route}: share metadata`);
  const inlandRoute=inlandTransferCopy[path];
  if (inlandRoute) {
    const service=graph['@graph'].find(item=>item['@type']==='Service');
    const rate=inlandSharedCopy[lang].rate(129);
    assert.ok(html.replaceAll("<!-- -->", "").includes(`<strong>$${inlandRoute?129:99}</strong>`),`${route}: localized one-way starting fare`);
    assert.ok(service.description.includes('$129'),`${route}: starting fare in the service description`);
    assert.deepEqual(service.areaServed,['Los Angeles International Airport',inlandRoute.city],`${route}: service endpoints`);
  }
  const faq=graph['@graph'].find(item=>item['@type']==='FAQPage');
  const localFaq=/^\/routes\/(santa-barbara|los-angeles|orange-county|san-bernardino|anaheim|long-beach|san-diego|ontario)-lax\/$/.test(path);
  if(/^\/routes\/(los-angeles|orange-county|san-bernardino)-lax\/$/.test(path))
    assert.equal(faq.mainEntity.length,path.includes('san-bernardino')?8:7,route+' regional questions');
  else if(localFaq)assert.ok(faq && faq.mainEntity.length>=3&&faq.mainEntity.length<=5,route+' route questions');
  if(faq){
    if(!localFaq)assert.equal(faq.mainEntity.length, path==='/lax-pickup-guide/'?guideQuestions.length+airportSeo[lang].faqs.length:path==='/tour-charter/'?charterSeo[lang].faqs.length:path==='/routes/rancho-cucamonga-lax/'?ranchoSeo[lang].faqs.length:questions.length, `${route}: visible FAQ count`);
    for(const item of faq.mainEntity){
      const escape=text=>text.replaceAll('&','&amp;').replaceAll("'",'&#x27;').replaceAll('"','&quot;');
      const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,'');
      assert.ok(visible.includes(escape(item.name))&&visible.includes(escape(item.acceptedAnswer.text)), `${route}: schema matches visible translated Q&A`);
    }
    if(!localFaq&&!['/tour-charter/','/routes/rancho-cucamonga-lax/'].includes(path)) assert.ok(faq.mainEntity.some(item=>item.acceptedAnswer.text.includes('$15')),`${route}: JasperLAX waiting fee`);
    assert.ok(!faq.mainEntity.some(item=>item.acceptedAnswer.text.includes('$25')),`${route}: no inherited Jasperlimo fee`);
  }
  assert.ok(!html.includes('This preview does not collect reservations') && !html.includes('before the booking service launches'), `${route}: no obsolete preview privacy notice`);
  if (/\/routes\/(irvine|anaheim|pasadena)-lax\/$/.test(route)) {
    assert.ok(html.includes('class="inner-page city-route-page"') && html.includes('https://customer.moovs.app/jasper-limousine-service/iframe'), `${route}: city landing page and authorized booking`);
    assert.ok(html.includes('class="faq-category"'), `${route}: compact city FAQ`);
    assert.ok(!html.includes('$undefined') && !html.includes('$null'), `${route}: no invented city price`);
  }
  if (/\/policies\/$/.test(route) || (faq && faq.mainEntity.length===questions.length)) {
    const feeMentions = html.match(/\$30\b|(?<!\d)30ドル/g) ?? [];
    assert.ok(feeMentions.length >= 2 && html.includes('50%'), `${route}: confirmed fees and cancellation policy`);
  }
  assert.doesNotMatch(html,/\$35\b|(?<!\d)35\s*(?:美元|米ドル|ドル|달러)/, `${route}: no previous child-seat fee`);
  assert.ok(!html.includes('$79'), 'No old unconfirmed rate');
  assert.ok(!html.includes('$XX'), 'Latest approved starting rates replace placeholders');
  assert.ok(!html.includes('sketchfab.com'), '360 viewer removed');
  if (path === '/contact/') {
    const actions = html.split('class="contact-actions"')[1]?.split('</div>')[0] ?? '';
    assert.match(actions,/class="quote-secondary action-button" data-cta="whatsapp" href="https:\/\/wa\.me\/16267042786"/,route + ': prominent WhatsApp contact');
    assert.match(actions,/class="quote-secondary action-button" href="sms:\+16267042786"/,route + ': prominent SMS contact');
    assert.match(actions,/class="quote-secondary action-button" href="https:\/\/line\.me\//,route + ': prominent LINE contact');
  }
  if (path === '/routes/anaheim-lax/') {
    const actions = html.split('class="disney-direction-actions"')[1]?.split('</div>')[0] ?? '';
    const quotes = [...actions.matchAll(/class="quote-secondary" data-cta="whatsapp" href="(https:\/\/wa\.me\/16267042786\?text=[^"]+)"/g)];
    assert.equal(new Set(quotes.map(match=>match[1])).size,2,route + ': two prominent directional quotes');
    assert.match(html,/class="primary" href="https:\/\/customer\.moovs\.app\/jasper-limousine-service\/new\/info" data-cta="book" data-booking-portal="true"/,route + ': separate booking button');
  }
  if (path === '/routes/sna-disneyland/') {
    const directionNav = html.split('class="disney-direction-actions sna-quote-actions"')[1]?.split('</nav>')[0] ?? '';
    const quoteLinks = [...directionNav.matchAll(/https:\/\/wa\.me\/16267042786\?text=[^"]+/g)].map(match=>match[0]);
    assert.equal(new Set(quoteLinks).size,2,route + ': two distinct SNA quotes');
    assert.equal((directionNav.match(/class="quote-secondary"/g) ?? []).length,2,route + ': both quotes use prominent buttons');
    for(const link of quoteLinks) assert.match(decodeURIComponent(link),/SNA/);
    assert.ok(html.includes('$99') || html.includes('99米ドル'),route + ': owner-approved SNA rate');
    assert.ok(!html.includes('class="moovs-booking-frame"'),route + ': SNA body uses directed quotes');
  }
  if (['/guides/disneyland-to-lax/','/guides/disneyland-without-a-car/','/guides/best-airport-for-disneyland/'].includes(path)) {
    assert.equal(graph['@graph'].find(item=>item['@type']==='Article')?.inLanguage,lang,route + ': localized article schema');
    assert.ok(html.includes('href="'+localePath('/routes/sna-disneyland/',lang)+'"'),route + ': links to local SNA transfer page');
  }
  if (laTransferCopy[path]) {
    const city = laTransferCopy[path].copy[lang].city;
    const quoteNav = html.split('class="directional-quote-links"')[1]?.split('</nav>')[0] ?? '';
    const drafts = [...quoteNav.matchAll(/href="(https:\/\/wa\.me\/16267042786\?text=[^"]+)"/g)]
      .map(([, link]) => new URL(link).searchParams.get('text'));
    assert.equal(drafts.length, 2, `${route}: two directional quotes`);
    assert.ok(drafts[0].includes(`LAX → ${city}`) && drafts[1].includes(`${city} → LAX`), `${route}: quotes include the correct city and direction`);
    assert.ok(drafts.every(draft => draft.endsWith(inlandSharedCopy[lang].details)), `${route}: quote fields remain blank`);
    const rate = inlandSharedCopy[lang].rate(99);
    const service = graph['@graph'].find(item => item['@type'] === 'Service');
    assert.ok(html.replaceAll("<!-- -->", "").includes(`<strong>$${inlandRoute?129:99}</strong>`), `${route}: USD99 localized one-way starting fare`);
    assert.ok(service?.description.includes('$99'), `${route}: starting fare in the service description`);
    assert.ok(service?.areaServed.includes(laTransferCopy[path].city), `${route}: service identifies its city`);
    if (path === pasadenaRoutePath) {
      assert.ok(html.includes('src="https://customer.moovs.app/jasper-limousine-service/iframe"'), `${route}: previously available booking form preserved`);
    } else {
      if(!localFaq)assert.ok(!graph['@graph'].some(item => item['@type'] === 'FAQPage'), `${route}: no FAQ markup without visible FAQ`);
    }
  }
  if (path === losAngelesRoutePath || path === '/routes/') {
    for (const city of laCityPaths) assert.ok(html.includes(`href="${localePath(city,lang)}"`), `${route}: discovers ${city}`);
  }
  if (/\/routes\/[^/]+\/$/.test(route) && !['/routes/sna-disneyland/','/routes/san-diego-lax/',...inlandCityPaths,...laCityPaths].includes(path) && !/\/(irvine|anaheim)-lax\/$/.test(route)) {
    assert.ok(html.includes('class="route-booking"'),`${route}: embedded booking position`);
    assert.ok(!html.includes('class="booking-pending"'),`${route}: configured booking replaces pending state`);
    assert.ok(html.includes('class="moovs-booking-frame"'),`${route}: booking iframe present`);
    assert.ok(html.includes('src="https://customer.moovs.app/jasper-limousine-service/iframe"'),`${route}: exact user-provided Moovs account`);
    if(areaRoutes[path]){
      const santaBarbara=path==='/routes/santa-barbara-lax/';
      const fare=areaRoutes[path].fare;
      const service=graph['@graph'].find(item=>item['@type']==='Service');
      const rate=santaBarbara&&lang==='en'?'from $279':areaRate(path,lang);
      assert.ok(html.match(/<title>(.*?)<\/title>/)[1].includes(rate),route+' title fare');
      assert.ok(html.match(/<meta name="description" content="([^"]+)"/)[1].includes(rate),route+' meta fare');
      assert.ok(service.description.includes(rate),route+' service fare');
      assert.equal(service.offers.priceSpecification.minPrice,fare,route+' minimum price');
      assert.equal(service.offers.priceSpecification.priceCurrency,'USD');
      assert.ok(html.includes('class="primary compact"') && html.includes(bookLabel(lang,fare)),route+' booking label');
      assert.ok(html.includes('class="disney-transfer-price">'+areaRate(path,lang)+'</strong>'),route+' visible fare');
      assert.ok(html.includes(fareNote[lang]),route+' address-specific fare explanation');
      assert.deepEqual([...new Set(html.match(/\$\d+/g))],santaBarbara?['$279','$30']:['$'+fare],route+' consistent pricing');
      for(const parent of ['/','/routes/']){
        const listing=readFileSync('dist/client'+localePath(parent,lang)+'index.html','utf8');
        const row=listing.split('class="route-row" href="'+route+'"')[1]?.split('</a>')[0];
        assert.ok(row?.includes('$'+fare),route+' listed fare on '+parent);
      }
      for(const direction of [areaRoutes[path].copy[lang].name+' → LAX','LAX → '+areaRoutes[path].copy[lang].name]){
        assert.ok(html.includes('wa.me/16267042786?text='+encodeURIComponent(direction)),route+' '+direction);
      }
    }else assert.match(html, /<strong>\$.*?(99|119|129).*?<\/strong>/s,`${route}: starting price with dollar symbol`);
  }
}
for (const [lang] of languages) {
  const route = localePath('/routes/san-diego-lax/',lang);
  assert.ok(paths.includes(route), `${route}: published route inventory`);
  const routeHtml = readFileSync(`dist/client${route}index.html`, 'utf8');
  const actions = routeHtml.split('class="directional-quote-links"')[1]?.split('</nav>')[0] ?? '';
  const drafts = Array.from(actions.matchAll(/href="(https:\/\/wa\.me\/16267042786\?text=[^"]+)"/g), ([,url]) => new URL(url).searchParams.get('text'));
  assert.equal(new Set(drafts).size, 2, `${route}: distinct quote drafts`);
  assert.match(drafts[0], /LAX → .+/);
  assert.match(drafts[1], /.+ → LAX/);
  assert.ok(routeHtml.replaceAll("<!-- -->", "").includes('<strong>$339</strong>'), `${route}: visible starting rate`);
  for (const source of ['/', '/routes/']) {
    const listing = readFileSync(`dist/client${localePath(source,lang)}index.html`, 'utf8');
    const entry = listing.split('class="route-row" href="'+route+'"')[1]?.split('</a>')[0] ?? '';
    assert.match(entry,/\$339/, `${source}: local route link and rate for ${lang}`);
  }
}
for (const [lang] of languages) {
  for (const page of ['/lax-pickup-guide/', '/routes/anaheim-lax/']) {
    const url=localePath(page,lang);
    const html=readFileSync(`dist/client${url}index.html`, 'utf8');
    assert.ok(html.includes(`href="${localePath('/guides/lax-to-disneyland/',lang)}"`), `${url}: crawlers can discover the localized Disneyland guide`);
  }
  for (const page of ['/lax-pickup-guide/', '/guides/lax-to-disneyland/']) {
    const url=localePath(page,lang);
    const html=readFileSync(`dist/client${url}index.html`, 'utf8');
    assert.ok(html.includes(`href="${localePath('/guides/lax-airport-transfers-with-kids/',lang)}"`), `${url}: links to localized family guide`);
  }
  const html=readFileSync(`dist/client${localePath('/lax-pickup-guide/',lang)}index.html`, 'utf8');
  assert.ok(html.includes('LAX-it'), `${lang}: contains updated curbside meeting information`);
}
const pickupGuide = readFileSync('dist/client/lax-pickup-guide/index.html','utf8');
assert.match(pickupGuide, /<h1>LAX Airport Pickup &amp; Drop-Off Guide<\/h1>/);
assert.match(pickupGuide, /<title>LAX Pickup Guide: Where to Pick Up Passengers at LAX<\/title>/);
assert.match(pickupGuide, /<meta name="description" content="Picking someone up at LAX\? Wait at a free Cell Phone Lot,/);
assert.match(pickupGuide, /<a class="primary" href="\/routes\/anaheim-lax\/">Get a Disneyland transfer quote/);
const home=readFileSync('dist/client/index.html','utf8');
assert.ok(home.indexOf('sienna-exterior-3.jpg')<home.indexOf('sienna-business-v3.webp')&&home.indexOf('sienna-business-v3.webp')<home.indexOf('sienna-family-v2.webp'),'Exterior road / business / family order');
assert.ok(home.includes('Which areas do you serve?') && home.includes('Riverside'), 'FAQ is prerendered');
assert.ok(home.includes('Cadillac Escalade') && home.includes('https://jasperlimo.com'), 'Upgrade referral');
assert.ok(home.includes('$99')&&home.includes('$119')&&home.includes('$129'),'Approved regional starting rates');
for (const [lang,title] of [['zh','整车独享，不拼车'],['es','sin compartir'],['ja','相乗りなし'],['ko','합승 없음']]) {
 const html=readFileSync(`dist/client/${lang}/index.html`,'utf8');
 assert.ok(html.includes(title),`${lang}: translated server-rendered homepage`);
 assert.ok(html.includes(`href="/${lang}/routes/"`),`${lang}: links preserve language`);
 assert.ok(html.includes(`<html lang="${lang}">`),`${lang}: language attribute`);
}
console.log(`Passed crawlable HTML, canonical, ${profile} indexing, price and WhatsApp checks for ${paths.length} pages.`);
