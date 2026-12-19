import {answerForRoute,routeKey} from './route-content.js';
import AreaTransfer from './AreaTransfer.jsx';
import {areaRoutes,areaLabels,areaMeta} from './area-routes.js';
import DropOffGuide,{dropOffPath,dropOffMetadata} from './DropOffGuide.jsx';
import {homeSeo} from './seo-round1-copy.js';
import {cv,bookLabel,pageFare,routeInfo,routeMeta} from './conversion-copy.js';
import {TrustStrip,PrivateComparison,ClosingActions,RouteHero,BookingSteps,BookingAction,WaitingSummary} from './ConversionUI.jsx';
import HeadingPlaces from './HeadingPlaces.jsx';
import CompanyWebsites from './CompanyWebsites.jsx';
import TourismMembership from './TourismMembership.jsx';
import BookingPortal from './BookingPortal.jsx';
import {bookingPortalUrl,bookingEmbedUrl,customerPortalUrl} from './booking-url.mjs';
import MobileBooking from './MobileBooking.jsx';
import {HeroQuote,BeforeBookingQuote,CityQuote} from './TransferQuote.jsx';
import {quoteLanguages,cityQuoteCopy,transferQuoteUrl} from './transfer-quote.mjs';
import {serviceCopy} from './service-copy.js';
import TourCharter from './TourCharter.jsx';
import {tourCopy,tourWhatsapp} from './tour-copy.js';
import {cityRoutes} from './city-routes.js';
import {disneyTransfer,DisneylandTransferHero,DisneylandTransferPlanning} from './DisneylandTransfer.jsx';
import ServiceInformation, {ServiceOverview,BookingTip,LuggageCheck,FeeSummary} from './ServiceInfo.jsx';
import RoutePlanning from './RoutePlanning.jsx';
import HomeBooking from './HomeBooking.jsx';
import Reviews from './Reviews.jsx';
import AboutContact,{LanguageLinks,LuggageExamples,searchCopy} from './SearchContent.jsx';
import {brandCopy} from './brand-copy.js';
import CityPlanning, {LaxCurbsideLink} from './CityPlanning.jsx';
import {CruiseTransfers, FlightTiming} from './AirportTransferScenarios.jsx';
import {routeDescription} from './search-metadata.js';
import AirportGuide, {airportGuideMetadata} from './AirportGuide.jsx';
import DisneylandGuide, {disneylandGuidePath, disneylandGuideMetadata} from './DisneylandGuide.jsx';
import SanDiegoTransfer, {sanDiegoLabel, sanDiegoMetadata, sanDiegoPath, sanDiegoPrice} from './SanDiegoTransfer.jsx';
import InlandTransfer, {CityAirportTransfer} from './InlandTransfer.jsx';
import {laCityPaths, laStartingFare, laTransferCopy, losAngelesRoutePath, pasadenaRoutePath} from './la-city-routes.js';
import InlandGuide, {inlandGuideMetadata} from './InlandGuide.jsx';
import {inlandGuides, ranchoGuidePath} from './inland-guide-copy.js';
import {ranchoCucamongaPath} from './rancho-cucamonga-copy.js';
import {inlandCityPaths, inlandCountyPath, inlandSharedCopy, inlandStartingFare, inlandTransferCopy} from './inland-transfer-copy.js';
import {riversidePath} from './riverside-transfer-copy.js';
import SanDiegoGuide, {sanDiegoGuideMetadata, sanDiegoGuidePaths} from './SanDiegoGuide.jsx';
import DisneylandTrip, {DisneylandTripLinks, disneylandTripMetadata, tripPaths} from './DisneylandTrips.jsx';
import {disneylandHomeLabels} from './disneyland-trip-copy.js';
import FamilyGuide, {familyGuidePath, familyGuideMetadata} from './FamilyGuide.jsx';
import {airportGuideCopy} from './airport-guide-copy.js';
import {faqGroups} from './faq.js';
export {questions,guideQuestions} from './faq.js';
import { LanguageContext, PagePathContext, languages, parseLocale, localePath, translate, translateTree } from './i18n.jsx';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, House, Gift, CalendarBlank, WhatsappLogo, List, X, CaretLeft, CaretRight, Plus, Minus, CaretDown } from '@phosphor-icons/react';
export const config = {
  whatsapp: '16267042786',
  lineUrl: 'https://line.me/ti/p/KE2kEevLtY',
  customerPortalUrl,
  bookingUrl: '/book/',
  // Local compatibility candidate only: Moovs officially supports /iframe, not this full portal embed.
  // Keep the generated iframe for other pages until the complete flow is validated.
  homeBookingEmbedUrl: bookingPortalUrl,
  // Standard iframe endpoint for the shared Jasperlimo account.
  bookingEmbedUrl
};
export const routes = [['los-angeles-lax', 'Los Angeles', 99], ['orange-county-lax', 'Orange County', 119], ['san-bernardino-lax', 'San Bernardino', 129], ['riverside-lax', 'Riverside', inlandStartingFare]];
export const basePaths = ['/', '/routes/', ...routes.map(([s]) => `/routes/${s}/`), ...cityRoutes.map(([s]) => `/routes/${s}/`), '/book/', '/my-booking/', '/toyota-sienna/', '/faq/', '/lax-pickup-guide/', '/about/', '/contact/', '/policies/', '/privacy/'];
basePaths.push('/tour-charter/', disneylandGuidePath, familyGuidePath, dropOffPath, ...Object.values(tripPaths), sanDiegoPath, ...Object.values(sanDiegoGuidePaths), ...inlandCityPaths);
basePaths.push(...laCityPaths.filter(path => !basePaths.includes(path)));
basePaths.push(...Object.keys(areaRoutes));
export const paths = [...languages.flatMap(([lang]) => basePaths.map(path => localePath(path, lang))), ...Object.keys(inlandGuides)];
export function metadata(fullPath) {
  const {
    path,
    lang
  } = parseLocale(fullPath);
  if(path==='/') return {title:homeSeo[lang][0],description:homeSeo[lang][1]};
  if(areaRoutes[path]) return areaMeta(path,lang);
  const conversionMeta=routeMeta(path,lang);if(conversionMeta)return conversionMeta;
  if (lang === 'en' && inlandGuides[path]) return inlandGuideMetadata(path);
  if(path === sanDiegoPath) return sanDiegoMetadata(lang);
  if (laTransferCopy[path]) {
    const {title, intro} = laTransferCopy[path].copy[lang];
    return {title: `${title} | JasperLAX.com`, description: `${inlandSharedCopy[lang].rate(laStartingFare)}. ${intro}`};
  }
  if(inlandTransferCopy[path]) {
    const {title,intro} = inlandTransferCopy[path].copy[lang];
    return {title:`${title} | JasperLAX.com`,description:`${inlandSharedCopy[lang].rate(inlandStartingFare)}. ${intro}`};
  }
  const sanDiegoGuide = sanDiegoGuideMetadata(path,lang);
  if(sanDiegoGuide) return sanDiegoGuide;
  if(path === '/routes/anaheim-lax/') return {title:`${disneyTransfer[lang].title} | JasperLAX.com`,description:`${disneyTransfer[lang].price}. ${disneyTransfer[lang].intro} ${disneyTransfer[lang].terms}`};
  if(path === disneylandGuidePath) return disneylandGuideMetadata(lang);
  if(path === dropOffPath) return dropOffMetadata(lang);
  if(path === familyGuidePath) return familyGuideMetadata(lang);
  const tripMetadata = disneylandTripMetadata(path,lang);
  if(tripMetadata) return tripMetadata;
  if(path === '/lax-pickup-guide/') return airportGuideMetadata(lang);
  if (lang === 'en' && path === '/routes/irvine-lax/') return {
    title: 'Irvine to LAX & LAX to Irvine Private Car Service | JasperLAX.com',
    description: 'Book a private Toyota Sienna between Irvine and LAX. Plan an early flight, a campus or hotel pickup, and room for your group and bags.'
  };
  if (lang === 'en' && path === '/routes/orange-county-lax/') return {
    title: 'Orange County to LAX Private Airport Transfers | JasperLAX.com',
    description: 'Private Toyota Sienna rides between Orange County and LAX from $119 per vehicle, one way. Find Irvine, Anaheim and other pickup areas.'
  };
  if(path==='/tour-charter/' && lang==='zh') return {title:'洛杉矶包车一日游｜私人整车 $480/10小时，不拼车',description:'洛杉矶私人包车，整台 Toyota Sienna 最多 6 人，$480/10小时含 200 英里，中英文司机。目的地不限，可与接送机合并，含通行费和普通停车费。'};
  if(path==='/tour-charter/') return {title:`${tourCopy[lang].title} | JasperLAX.com`,description:tourCopy[lang].description};
  const r = [...routes,...cityRoutes].find(([s]) => path === `/routes/${s}/`);
  const t = {
    '/': 'Private Toyota Sienna Transfers to & from LAX',
    '/routes/': 'LAX Airport Transfer Routes',
    '/book/': 'Book Your LAX Airport Ride',
    '/my-booking/': 'My Booking',
    '/toyota-sienna/': 'Explore Our Toyota Sienna',
    '/faq/': 'LAX Airport Transfer Questions & Answers',
    '/lax-pickup-guide/': 'LAX Airport Pickup & Drop-off Guide',
    '/about/': 'About JasperLAX',
    '/contact/': 'Contact JasperLAX',
    '/policies/': 'Booking & Service Information',
    '/privacy/': 'Privacy Information'
  };
  const descriptions={
    '/routes/':'Airport rides to and from LAX across five Southern California counties.',
    '/book/':'Book a private Toyota Sienna transfer to or from LAX. Enter your trip details and review your quote in Moovs.',
    '/my-booking/':'Sign in to Moovs to view your reservations.',
    '/toyota-sienna/':'Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Traveling heavy? Text us a photo of your bags. Its spacious, flexible interior suits most travel needs.',
    '/faq/':'Clear answers about your vehicle, service areas, and booking.',
    '/lax-pickup-guide/':'A practical guide to meeting your chauffeur, planning your waiting time, and getting to your LAX terminal.',
    '/about/':'Learn about JasperLAX private Toyota Sienna airport transfers, service across five Southern California counties and how to book your LAX trip.',
    '/contact/':'Contact JasperLAX by text, WhatsApp or LINE for a private LAX transfer quote, luggage questions or help with an existing reservation.',
    '/policies/':'Confirm your trip details and service terms with JasperLAX.',
    '/privacy/':'Privacy information.'
  };
  return {
    title: `${lang==='en'?(r?`${r[1]} to LAX Private Sienna Transfers`:t[path]||'Page not found'):r?`${translate(r[1],lang)} ↔ LAX | ${translate('Private Toyota Sienna airport transfers',lang)}`:translate({'/':'Private Toyota Sienna airport transfers','/routes/':'Find your route.','/book/':'Book your ride','/my-booking/':'My Booking','/toyota-sienna/':'Meet your Sienna.','/faq/':'Questions before your ride?','/lax-pickup-guide/':'LAX pickup & drop-off guide','/about/':'About','/contact/':'Contact','/policies/':'Policies','/privacy/':'Privacy'}[path]||'Home',lang)} | JasperLAX.com`,
    description: r?routeDescription(translate(r[1],lang),lang):path==='/privacy/'?serviceCopy[lang].privacyIntro:path==='/policies/'?serviceCopy[lang].intro:translate(r ? `Private Toyota Sienna airport transfers between ${r[1]} and LAX, in either direction.` : descriptions[path] || 'Private Toyota Sienna transfers to and from LAX for up to 6 passengers. Serving five Greater Los Angeles counties; parking and tolls included. Get a trip quote.',lang)
  };
}
const wa = (text = "Hi JasperLAX, I'd like to ask about a Toyota Sienna transfer to or from LAX.") => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;
const ext = {
  target: '_blank',
  rel: 'noopener noreferrer'
};
function Link({
  href,
  children,
  external = false
}) {
  const lang = useContext(LanguageContext);
  return translateTree(<a className="text-link" href={href} {...external ? ext : {}}>{children}<ArrowUpRight size={18} /></a>, lang);
}
function Book({
  onBook,
  compact = false,
  direct = false
}) {
  const lang = useContext(LanguageContext);const currentPath=useContext(PagePathContext);
  return <a data-cta="book" className={`primary ${compact ? 'compact' : ''}`} href={direct?bookingPortalUrl:localePath('/book/',lang)} data-booking-portal={direct?'true':undefined} onClick={event=>{if(!direct&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&document.getElementById('book-ride')){event.preventDefault();onBook();}}}>{bookLabel(lang,pageFare(currentPath))}<ArrowUpRight size={20} /></a>;
}
function RouteList({home=false}) {
  const lang = useContext(LanguageContext);
  const [laxName,snaName] = disneylandHomeLabels[lang];
  const entries = [
    ...routes.map(([slug,city,price]) => ['/routes/'+slug+'/',city,price,'LAX']),
    ['/routes/anaheim-lax/',home ? laxName : disneyTransfer[lang].nav,119,'LAX']
  ];
  if(home) entries.push([tripPaths.sna,snaName,99,'SNA']);
  entries.push([sanDiegoPath,sanDiegoLabel(lang),sanDiegoPrice,'LAX']);

  return translateTree(<div className="route-list">
    {entries.map(([href,name,price,airport]) => <a className="route-row" href={href} key={href}>
      <span><span className="route-overline">{'TO / FROM '+airport}</span><span className="city">{name}<span className="desktop-route">{' ↔ '+airport}</span></span></span>
      <strong><small>From </small>{'$'+price}</strong><ArrowRight size={21} />
    </a>)}
    {Object.entries(areaRoutes).map(([href,area])=><a className="route-row" href={href} key={href}>
      <span><span className="route-overline">TO / FROM LAX</span><span className="city">{area.copy[lang].name}<span className="desktop-route"> ↔ LAX</span></span></span>
      <strong><small>From </small>{'$'+area.fare}</strong><ArrowRight size={21}/>
    </a>)}
  </div>, lang);
}
function CityLinks({region,includeInland=false}) {
 const lang=useContext(LanguageContext);
 const showRates=useContext(PagePathContext)==='/routes/';
 const links=cityRoutes.filter(([slug,,parent])=>region?parent===region:slug!=='anaheim-lax')
  .map(([slug,name])=>[`/routes/${slug}/`,slug==='anaheim-lax'?disneyTransfer[lang].nav:name])
  .filter(([path]) => !laTransferCopy[path]);
 if (!region || `/routes/${region}/` === losAngelesRoutePath) {
  links.push(...laCityPaths.map(path => [path, laTransferCopy[path].copy[lang].city]));
 }
 if (includeInland || `/routes/${region}/` === inlandCountyPath) {
  links.push(...inlandCityPaths.map(path=>[path,inlandTransferCopy[path].copy[lang].city]));
 }
 return translateTree(<nav className="city-links" aria-label="City airport transfers">{links.map(([href,name])=><a className="text-link" key={href} href={href}>{name} ↔ LAX{showRates&&<> · {translate('From ',lang)}${pageFare(href)}</>} →</a>)}</nav>,lang);
}
function Faq({guide=false,compact=false,collapsed=false}) {
  const lang=useContext(LanguageContext);
  const [activeCategory,setActiveCategory]=useState("booking-vehicle");
  const page=useContext(PagePathContext);
  const groups=guide?faqGroups.slice(0,2):faqGroups;
  const list=group=><div className="faq-list">{group.items.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true" className="faq-mark"><Plus size={16} className="faq-plus"/><Minus size={16} className="faq-minus"/></span></summary><p>{answerForRoute(page,lang,q,a)}</p></details>)}</div>;
  if(collapsed) return translateTree(<div className="faq-groups faq-collapsed">{groups.map(group=><details className="faq-category" name="route-faq-category" key={group.id}><summary><span>{group.title}</span><span className="faq-category-count">{group.items.length}</span><CaretDown size={20}/></summary>{list(group)}</details>)}</div>,lang);
  if(compact){
    const categories=[groups[2],groups[0],groups[1]];
    const labels={'booking-vehicle':'Booking & service',arrivals:'Airport pickup',departures:'Airport drop-off'};
    return translateTree(<div className="faq-tabs"><div className="faq-tab-list" role="tablist" aria-label="Q&A">{categories.map(group=><button key={group.id} id={'tab-'+group.id} type="button" role="tab" aria-selected={activeCategory===group.id} aria-controls={'panel-'+group.id} tabIndex={activeCategory===group.id?0:-1} onClick={()=>setActiveCategory(group.id)} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const index=categories.findIndex(g=>g.id===group.id);const next=e.key==='Home'?0:e.key==='End'?2:(index+(e.key==='ArrowRight'?1:2))%3;setActiveCategory(categories[next].id);document.getElementById('tab-'+categories[next].id)?.focus();}}}>{labels[group.id]}</button>)}</div>{categories.map(group=><section key={group.id} id={'panel-'+group.id} role="tabpanel" aria-labelledby={'tab-'+group.id} hidden={activeCategory!==group.id}>{list(group)}</section>)}</div>,lang);
  }
  return translateTree(<div className="faq-groups">{groups.map(group=><section className="faq-group" key={group.id} aria-labelledby={'faq-'+group.id}><h3 id={'faq-'+group.id}>{group.title}</h3>{list(group)}</section>)}</div>,lang);
}
const photos = {
  exterior: [['On the road', 'sienna-exterior-3.jpg'], ['Business travel', 'sienna-business-v3.webp'], ['Family travel', 'sienna-family-v2.webp']],
  interior: [['Cabin panorama', 'sienna-interior-panorama-v3.webp'], ['Passenger seating', 'sienna-interior-2.jpg'], ['Luggage space', 'sienna-luggage-v1.webp']]
};
function Gallery() {
  const lang = useContext(LanguageContext);
  const [mode, setMode] = useState('exterior');
  const [index, setIndex] = useState(0);
  const strip = useRef(null);
  const go = n => {
    strip.current?.scrollTo({
      left: n * strip.current.clientWidth,
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    setIndex(0);
    strip.current?.scrollTo({
      left: 0,
      behavior: 'instant'
    });
  }, [mode]);
  return translateTree(<div className="vehicle-gallery"><div className="gallery-strip" ref={strip} onScroll={e => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} tabIndex={0} aria-label="Sienna photo gallery" onKeyDown={e => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(Math.min(2, index + 1));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(Math.max(0, index - 1));
      }
    }}>{photos[mode].map(([caption, file], i) => <figure key={file}><img src={'/assets/' + file} alt={'Toyota Sienna — ' + caption} loading="lazy" width="1200" height="675" /></figure>)}</div><div className="gallery-controls"><button aria-label="Previous photo" onClick={() => go(Math.max(0, index - 1))} disabled={index === 0}><CaretLeft size={20} /></button><p aria-live="polite">{photos[mode][index]?.[0]} <span>{index + 1} / 3</span></p><button aria-label="Next photo" onClick={() => go(Math.min(2, index + 1))} disabled={index === 2}><CaretRight size={20} /></button></div><div className="gallery-thumbnails">{photos[mode].map(([caption, file], i) => <button key={file} onClick={() => go(i)} aria-label={'Show photo ' + (i + 1)} aria-pressed={index === i}><img src={'/assets/' + file} alt={caption} loading="lazy" /></button>)}</div><div className="viewer-tabs" role="group" aria-label="Vehicle view"><button aria-pressed={mode === 'exterior'} onClick={() => setMode('exterior')}>Exterior</button><button aria-pressed={mode === 'interior'} onClick={() => setMode('interior')}>Interior</button></div><p className="fine-print">Illustrative and Toyota reference images. Vehicle year, color and trim may vary.</p></div>, lang);
}
function EliteWordmark() {
  return <span className="elite-wordmark" translate="no">Jasper<span className="wordmark-lax">LAX</span>elite.com</span>;
}
function eliteBrandText(text) {
  return text.split('JasperLAXelite.com').map((part, index) => <React.Fragment key={index}>{index > 0 && <EliteWordmark />}{part}</React.Fragment>);
}
function Upgrade() {
  const lang = useContext(LanguageContext);
  return translateTree(<section className="upgrade section"><div><h2>Need more than a Sienna?</h2><p className="brand-positioning">{eliteBrandText(brandCopy[lang].relationship.replaceAll('Jasperlimo.com', 'JasperLAXelite.com'))}</p><p>{eliteBrandText(translate('Upgrade your ride with a Cadillac Escalade. Traveling with a group? Discover more vehicle options at JasperLAXelite.com.', lang))}</p></div><div><Link href="https://jasperlaxelite.com/" external>Explore more rides</Link><a className="link-caption elite-brand-link" href="https://jasperlaxelite.com/" {...ext} aria-label="JasperLAXelite.com"><EliteWordmark /></a></div><a className="upgrade-banner" href="https://jasperlaxelite.com/" {...ext} aria-label="JasperLAXelite.com"><img src="/assets/jasperlimo-introduction.webp" alt="Jasper Limousine Service — Mercedes-Benz sedan and Cadillac Escalade in Los Angeles" width="2138" height="476" loading="lazy" /></a></section>, lang);
}
function Home({
  onBook
}) {
  const lang = useContext(LanguageContext);
  return translateTree(<main className="home-page conversion-home"><section className={quoteLanguages.has(lang)?"hero hero-quote":"hero"}><div className="hero-copy"><p className="hero-slogan">LAX, without the fuss.</p><h1 className="hero-intro">{cv('headline',lang)}</h1><p className="conversion-subtitle">{cv('subtitle',lang)}</p><div className="hero-price"><small>From </small>$99<small>{cv('priceNote',lang)}</small></div>{quoteLanguages.has(lang)?<HeroQuote/>:<><p className="price-note">{cv('included',lang)}</p><div className="conversion-actions"><Book onBook={onBook} direct /><a className="quote-secondary" data-cta="whatsapp" href={wa()} {...ext}>{cv('whatsapp',lang)}</a></div><p className="quote-helper">{cv('helper',lang)}</p></>}</div><picture className="hero-picture"><source media="(max-width: 700px)" srcSet="/assets/sienna-mobile-v2.webp" /><img className="hero-photo" src="/assets/sienna-hero.webp" alt="Silver Toyota Sienna in a sunny California setting, concept photography" fetchPriority="high" /></picture><p className="service-areas">Los Angeles · Orange County<br />San Bernardino · Riverside · Ventura</p></section><TrustStrip/><PrivateComparison/><ServiceOverview/><section className="routes-section section" id="routes"><div><h2>Find your route.</h2><p className="muted">Starting rates. Final quote depends on your trip.</p><a className="primary home-charter-link" href={localePath('/tour-charter/',lang)}>{tourCopy[lang].nav}<ArrowUpRight size={20}/></a><p className="home-charter-price">$480 · {tourCopy[lang].duration}</p></div><div><RouteList home /><CityLinks/><Link href="/routes/">View all routes</Link></div></section><section className="sienna-section section" id="sienna"><div className="sienna-heading"><span className="eyebrow">ONE VEHICLE. YOUR AIRPORT RIDE.</span><h2>Meet your Sienna.</h2><p>Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Traveling heavy? Text us a photo of your bags. Its spacious, flexible interior suits most travel needs.</p><p className="muted">Professional chauffeurs. Professional service.</p><LuggageCheck/><Book onBook={onBook} /></div><Gallery /></section><Reviews/><HomeBooking embedUrl={config.homeBookingEmbedUrl}/><section className="faq-section section faq-tabbed-section" id="qa"><div className="faq-tabbed-heading"><h2>Questions before your ride?</h2><Link href="/faq/">View all questions</Link></div><Faq compact /><div className="faq-tabbed-book"><Book onBook={onBook}/></div></section><Upgrade /><ClosingActions/></main>, lang);
}
function RouteBooking({route}) {
  const lang=useContext(LanguageContext);
  return translateTree(<section className="route-booking" id="book-ride" aria-labelledby="route-booking-title"><div className="route-booking-heading"><h2 id="route-booking-title">{bookLabel(lang,route[2])}</h2>{!routeKey(`/routes/${route[0]}/`)&&<BookingTip/>}<FeeSummary/></div>{config.bookingEmbedUrl ? <MobileBooking><iframe className="moovs-booking-frame" src={config.bookingEmbedUrl} loading="lazy" title="JasperLAX online booking" allow="payment"/></MobileBooking> : <div className="booking-pending"><CalendarBlank size={32} weight="light" aria-hidden="true"/><h3>Online booking is coming soon.</h3><p>Our booking form will appear here. For now, contact JasperLAX to plan your trip.</p><a data-cta="whatsapp" className="primary" href={wa(`Hi JasperLAX, I'd like to ask about a Toyota Sienna transfer between ${route[1]} and LAX.`)} {...ext}><WhatsappLogo size={22}/>Chat on WhatsApp</a></div>}</section>,lang);
}
function Page({
  path,
  onBook
}) {
  const lang = useContext(LanguageContext);
  const r = routes.find(([s]) => path === `/routes/${s}/`);
  const city=cityRoutes.find(([slug])=>path===`/routes/${slug}/`);
  if (lang === 'en' && inlandGuides[path]) return <InlandGuide path={path}/>;
  if(path === disneylandGuidePath) return <DisneylandGuide/>;
  if(areaRoutes[path]) return <AreaTransfer path={path}>
    <MobileBooking><iframe className="moovs-booking-frame" src={config.bookingEmbedUrl} loading="lazy" title="JasperLAX online booking" allow="payment"/></MobileBooking>
  </AreaTransfer>;
  if(path === dropOffPath) return <DropOffGuide/>;
  if(path === familyGuidePath) return <FamilyGuide/>;
  if(path === sanDiegoPath) return <SanDiegoTransfer/>;
  if (laTransferCopy[path]) return <CityAirportTransfer copy={laTransferCopy[path].copy}
    areaPath={losAngelesRoutePath} areaName="Los Angeles" startingFare={laStartingFare}>
    {path === pasadenaRoutePath && <FlightTiming/>}
    {path === '/routes/long-beach-lax/' && <CruiseTransfers/>}
    {path === pasadenaRoutePath ? translateTree(<>
      <section className="route-booking" id="book-ride">
        <div className="route-booking-heading"><h2>{cv('bookTitle',lang)}</h2><BookingTip/><FeeSummary/></div>
        <MobileBooking><iframe className="moovs-booking-frame" src={config.bookingEmbedUrl} loading="lazy"
          title="JasperLAX online booking" allow="payment"/></MobileBooking>
      </section>
      <section className="inner-section"><h2>Questions before your ride?</h2><Faq collapsed/></section>
    </>, lang) : <section className="inner-section">
      <a data-cta="book" className="quote-secondary action-button" href={localePath('/book/',lang)}>{translate('Book your ride',lang)}</a>
    </section>}
  </CityAirportTransfer>;
  if(inlandCityPaths.includes(path)) return <InlandTransfer path={path}/>;
  if(path === riversidePath) return <InlandTransfer path={path}>
    <FlightTiming/>
    <RouteBooking route={r}/>
    <RoutePlanning route={r} onBook={onBook} Book={Book} contactUrl={wa("Hi JasperLAX, I'd like to ask about a Toyota Sienna transfer between Riverside and LAX.")}/>
    {translateTree(<>
      <section className="inner-section"><h2>Questions before your ride?</h2><Faq collapsed/></section>

    </>,lang)}
  </InlandTransfer>;
  if(Object.values(sanDiegoGuidePaths).includes(path)) return <SanDiegoGuide path={path}/>;
  if(Object.values(tripPaths).includes(path)) return <DisneylandTrip path={path}/>;
  if(path==='/tour-charter/') return <TourCharter/>;
  if(path==='/about/'||path==='/contact/') return <AboutContact contact={path==='/contact/'}/>;
  if(city){
   const [slug,name,parent,notes]=city;const region=routes.find(r=>r[0]===parent);const c=serviceCopy[lang];
   return translateTree(<main className="inner-page city-route-page" data-irvine-route={slug === 'irvine-lax' ? "" : undefined}><div className="breadcrumb"><a href="/">Home</a> / <a href="/routes/">Routes</a> / {name}</div><span className="eyebrow">PRIVATE TOYOTA SIENNA TRANSFERS</span>{slug==='anaheim-lax'?<><DisneylandTransferHero/><DisneylandTransferPlanning/></>:<><RouteHero path={path}/>{quoteLanguages.has(lang)&&<CityQuote city={name}/>}</>}<section className="route-booking" id="book-ride"><div className="route-booking-heading"><h2>{cv('bookTitle',lang)}</h2><p>{notes[['en','zh','es','ja','ko'].indexOf(lang)]}</p>{slug!=='anaheim-lax'&&<BookingTip/>}<FeeSummary/></div><MobileBooking><iframe className="moovs-booking-frame" src={config.bookingEmbedUrl} loading="lazy" title="JasperLAX online booking" allow="payment"/></MobileBooking></section>{slug!=='anaheim-lax'&&<CityPlanning city={city}/>}{slug==='irvine-lax'&&<FlightTiming/>}<section className="inner-section"><LuggageCheck quoteUrl={quoteLanguages.has(lang)?transferQuoteUrl(lang,name):undefined}/>{slug!=='anaheim-lax'&&<p>{c.areaText}</p>}<Link href={`/routes/${parent}/`}>{region[1]} ↔ LAX</Link><Link href="/lax-pickup-guide/">{c.guide}</Link>{slug === 'anaheim-lax' && <><Link href={disneylandGuidePath}>{airportGuideCopy[lang].disneyTitle}</Link><DisneylandTripLinks/></>}</section>{!routeKey(path)&&<section className="inner-section"><h2>Questions before your ride?</h2><Faq collapsed/></section>}<CityLinks region={parent}/></main>,lang);
  }
  if (path === '/privacy/' || path === '/policies/') return <ServiceInformation privacy={path === '/privacy/'}/>;
  if (path === '/my-booking/') return translateTree(<main className="inner-page my-booking-page"><div className="breadcrumb"><a href="/">Home</a> / My Booking</div><h1>My Booking</h1><p className="lead">Sign in to Moovs to view your reservations.</p><section className="my-booking-card"><h2>Already booked?</h2><ol><li>Open the Moovs customer portal below.</li><li>If you see a booking form, select Login. Use the phone number or email address from your reservation and enter the verification code.</li><li>Once signed in, select Orders from the account menu to view your bookings.</li></ol><a className="primary" href={config.customerPortalUrl} {...ext}>Open Moovs · My bookings<ArrowUpRight size={20}/></a><p className="muted">Moovs redirects guests to its booking form before login. Your reservations are available after you sign in.</p></section><section className="inner-section"><h2>Need help finding your booking?</h2><p>You can also use the reservation link in your confirmation email, or contact our team.</p><a data-cta="whatsapp" className="quote-secondary action-button" href={wa()} {...ext}>Chat with us on WhatsApp</a></section></main>,lang);
  if (path === '/book/') return translateTree(<main className="inner-page booking-page conversion-booking"><div className="booking-page-heading"><h1>{cv('bookTitle',lang)}</h1><Link href="/">Back to home</Link></div><p className="booking-reassurance">{cv('cancel',lang)}</p><MobileBooking id="transfer-booking-form"><iframe className="moovs-booking-frame" src={config.bookingEmbedUrl} title="JasperLAX online booking" allow="payment"/></MobileBooking><BookingSteps/><FeeSummary/>{quoteLanguages.has(lang)&&<BeforeBookingQuote/>}<p>{cv('questions',lang)}</p></main>,lang);
  if (r || path === '/routes/') return translateTree(<main className="inner-page"><div className="breadcrumb"><a href="/">Home</a> / <a href="/routes/">Routes</a>{r && ` / ${r[1]}`}</div><>{r?<RouteHero path={path} quoteUrl={wa(`Hi JasperLAX, I'd like to ask about a Toyota Sienna transfer between ${r[1]} and LAX.`)}/>:<><h1>Find your route.</h1><p className="lead">Airport rides to and from LAX across five Southern California counties.</p></>}</>{r ? <RouteBooking route={r}/> : <div className="inline-book"><Book onBook={onBook} /><span>Starting rates. Final quote depends on your trip.</span></div>}{r ? <>{!routeKey(path)&&<RoutePlanning route={r} onBook={onBook} Book={Book} contactUrl={wa(`Hi JasperLAX, I'd like to ask about a Toyota Sienna transfer between ${r[1]} and LAX.`)}/>}<CityLinks region={r[0]}/></> : <><RouteList/><CityLinks includeInland/></>}
    {lang === 'en' && path === '/routes/orange-county-lax/' && <section className="inner-section">
      <h2>Choose your Orange County pickup or drop-off</h2>
      <div className="city-planning-grid">
        <article>
          <h3>Irvine homes, hotels and offices</h3>
          <p>For Irvine Spectrum, the airport-area business district or a campus visit, share the street address and meeting entrance. See the <a href="/routes/irvine-lax/">Irvine–LAX route and flight timing examples</a>.</p>
        </article>
        <article>
          <h3>Anaheim and Disneyland</h3>
          <p>Send your Anaheim hotel name, street address and luggage count. See our <a href="/routes/anaheim-lax/">Disneyland and Anaheim transfers to or from LAX</a> for quotes in either direction.</p>
        </article>
        <article>
          <h3>Fountain Valley and other Orange County cities</h3>
          <p>For an office, hotel or home in Fountain Valley, Costa Mesa, Westminster or another Orange County city, send the exact address, visitor entrance and preferred time. We’ll confirm availability and the fare for your trip.</p>
        </article>
        <article>
          <h3>Landing at LAX?</h3>
          <p>If you booked curbside pickup, collect your bags and send your terminal and white pickup-column number to your driver. See the <LaxCurbsideLink>LAX curbside pickup steps</LaxCurbsideLink> for where to wait.</p>
        </article>
      </div>
    </section>}
    {lang === 'en' && path === '/routes/orange-county-lax/' &&
      <section className="inner-section" id="fountain-valley-business-rides" aria-labelledby="fountain-valley-business-title">
        <h2 id="fountain-valley-business-title">Airport Rides for Fountain Valley Business Visitors</h2>
        <p>Have a client or colleague flying in for a meeting? Book a private Toyota Sienna for them between LAX or John Wayne Airport (SNA) and a Fountain Valley office or hotel, in either direction.</p>
        <p>For a quote, send the travel date, flight number, passenger and luggage counts, and the street address with the building or visitor entrance.</p>
        <p>We monitor incoming flights and confirm the pickup point with your guest. With their permission, you can ask us to share the vehicle’s live location and let you know when they’re on board.</p>
        <a data-cta="whatsapp" className="quote-secondary action-button" href={wa("Hi JasperLAX, I’d like a quote for an airport ride for a business visitor in Fountain Valley.\nAirport and direction (LAX or SNA): \nDate and flight number: \nOffice or hotel address and entrance: \nPassengers and luggage: ")} {...ext}>
          <WhatsappLogo size={20} aria-hidden="true"/> Get a Business Ride Quote
        </a>
      </section>}
    {lang === 'en' && (path === '/routes/' || path === inlandCountyPath) && <section className="inner-section">
      <h2>Getting between Rancho Cucamonga and LAX</h2>
      <p>Check our <a href={ranchoCucamongaPath}>private Rancho Cucamonga–LAX transfer</a> for a door-to-door ride. If you’re comparing options, our <a href={ranchoGuidePath}>Rancho Cucamonga to LAX guide</a> covers Metrolink and FlyAway, rideshare, and when a private car makes sense.</p>
    </section>}
    {!routeKey(path)&&<section className="inner-section"><h2>Questions before your ride?</h2><Faq collapsed={!!r}/></section>}</main>, lang);
  if (path === '/toyota-sienna/') return translateTree(<main className="inner-page"><div className="breadcrumb"><a href="/">Home</a> / Our Sienna</div><h1>Meet your Sienna.</h1><p className="lead">Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Traveling heavy? Text us a photo of your bags. Its spacious, flexible interior suits most travel needs.</p><p className="muted">Professional chauffeurs. Professional service.</p><Gallery /><LuggageExamples/><LuggageCheck/><section className="inner-section"><h2>Your trip, your details.</h2><p>Passenger and luggage requirements depend on vehicle configuration. Contact JasperLAX to confirm that your group and bags can be accommodated before booking.</p><Book onBook={onBook} /></section><Upgrade /></main>, lang);
  if (path === '/lax-pickup-guide/') return <AirportGuide onBook={onBook} Book={Book} faq={<Faq guide/>}/>;
  if (path === '/faq/') return translateTree(<main className="inner-page"><div className="breadcrumb"><a href="/">Home</a> / Q&A</div><h1>Questions before your ride?</h1><p className="lead">Clear answers about your vehicle, service areas, and booking.</p><Faq full /><section className="inner-section"><h2>Still have a question?</h2><a data-cta="whatsapp" className="quote-secondary action-button" href={wa()} {...ext}>Chat with us on WhatsApp</a></section></main>, lang);
  const c = {
    '/lax-pickup-guide/': ['Planning your LAX pickup.', 'Share your flight and destination details with JasperLAX before your trip.', 'Confirm your meeting instructions with us before arrival. Pickup locations, driver contact details, and waiting arrangements should be agreed before booking.'],
    '/about/': ['Your everyday airport ride.', 'JasperLAX focuses on private Toyota Sienna transfers to and from LAX.', 'We serve Los Angeles, Orange County, San Bernardino, Riverside and Ventura counties. For other destinations, contact our team. For a Cadillac Escalade or group transportation, explore Jasperlimo.com.'],
    '/contact/': ['Let’s plan your ride.', 'Talk to JasperLAX about your airport trip.', 'Send your pickup location, destination, travel date, and time. We’ll discuss the details before you book.'],

  }[path];
  if(!c)return <main className="inner-page branded-404"><span className="eyebrow">404</span><h1>{cv('notFound',lang)}</h1><p className="lead">{cv('notFoundText',lang)}</p><div className="conversion-actions"><Book direct/><a className="quote-secondary" href={localePath('/routes/',lang)}>{translate('View all routes',lang)}</a><a className="text-link" data-cta="whatsapp" href={wa()}>{cv('whatsapp',lang)}</a></div></main>;
  return translateTree(<main className="inner-page"><div className="breadcrumb"><a href="/">Home</a> / Information</div><h1>{c?.[0] || 'Page not found.'}</h1><p className="lead">{c?.[1] || 'Let’s get you back to your airport ride.'}</p><p>{c?.[2]}</p><section className="inner-section"><Link href={c ? wa() : '/'} external={!!c}>{c ? 'Chat with JasperLAX' : 'Back to home'}</Link>{path === '/contact/' && <p>WhatsApp: +1 (626) 704-2786</p>}</section></main>, lang);
}
function ContactFloats({whatsappContact}) {
  const line = useRef(null);

  useEffect(() => {
    const button = line.current;
    if (!button) return;
    const mobile = window.matchMedia('(max-width: 700px)');
    let frame;

    const update = () => {
      const quotes = mobile.matches
        ? [...document.querySelectorAll('main a[href^="https://wa.me/"], main a[data-booking-portal]')]
            .map(link => link.getBoundingClientRect())
            .filter(rect => rect.width && rect.height)
        : [];

      const rect = button.getBoundingClientRect();
      const overlaps = rect.width && rect.height && quotes.some(quote =>
        rect.left < quote.right && rect.right > quote.left &&
        rect.top < quote.bottom && rect.bottom > quote.top
      );
      button.classList.toggle('contact-behind-quote', Boolean(overlaps));
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector('main'));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const lang = useContext(LanguageContext);
  return translateTree(<>
    {config.lineUrl
      ? <a ref={line} className="line-float" href={config.lineUrl} {...ext} aria-label="Chat on LINE"><b>LINE</b><span>Chat on LINE</span></a>
      : <button className="line-float" disabled title="LINE link coming soon" aria-label="LINE link coming soon"><b>LINE</b><span>LINE link coming soon</span></button>}
    <a className="whatsapp-float" href={whatsappContact} {...ext} aria-label="Chat with JasperLAX on WhatsApp"><WhatsappLogo size={26} /><span>Chat with us</span></a>
  </>, lang);
}

function Footer({path}) {
  const lang = useContext(LanguageContext);
  const city=cityRoutes.find(([slug])=>path===`/routes/${slug}/`);
  const contact=quoteLanguages.has(lang)&&(city||path==='/'||path==='/book/')?transferQuoteUrl(lang,city?.[1]):wa();
  return translateTree(<footer className="footer section"><div><a className="wordmark" href="/" aria-label="JasperLAX.com">Jasper<span className="wordmark-lax">LAX</span>.com</a><p>Private Toyota Sienna airport transfers<br />to and from LAX in Los Angeles, Orange County,<br />San Bernardino, Riverside and Ventura.</p><address className="footer-address">San Marino, CA</address><div className="footer-contact"><div className="footer-channels"><a href="sms:+16267042786">Text</a><span>/</span><a data-cta="whatsapp" href={contact} {...ext}>WhatsApp</a><span>/</span>{config.lineUrl ? <a href={config.lineUrl} {...ext}>LINE</a> : <span title={translate("LINE link coming soon",lang)}>LINE</span>}</div><a className="footer-whatsapp" href="sms:+16267042786">+1 (626) 704-2786</a></div></div><div className="footer-group"><h3>Explore</h3><a data-cta="book" href="/book/">{routeInfo(path)||areaRoutes[path]?bookLabel(lang,pageFare(path)):'Book your ride'}</a><a href="/routes/">Routes</a><a href="/tour-charter/">{tourCopy[lang].nav}</a><a href="/toyota-sienna/">Our Sienna</a><a href="/lax-pickup-guide/">LAX pickup guide</a></div><div className="footer-group"><h3>Support</h3><a href="/faq/">Q&A</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/policies/">Policies</a><a href="/privacy/">Privacy</a></div><div className="footer-affiliations"><CompanyWebsites /><TourismMembership /></div><LanguageLinks path={path} fallbackPath={inlandGuides[path]?.route}/></footer>, lang);
}
export function App({
  initialPath
}) {
  const fullPath = initialPath || (typeof window !== 'undefined' ? window.location.pathname.replace(/\/?$/, '/') : '/');
  const {
    path,
    lang
  } = parseLocale(fullPath);
  const activeCity=cityRoutes.find(([slug])=>path===`/routes/${slug}/`);
  const transferContact=quoteLanguages.has(lang)&&(activeCity||path==='/'||path==='/book/')?transferQuoteUrl(lang,activeCity?.[1]):wa();
  const [menu, setMenu] = useState(false);
  const [booking, setBooking] = useState(false);
  const dialog = useRef(null);
  const book = () => {
    if (config.bookingEmbedUrl && document.getElementById('book-ride')) { document.getElementById('book-ride').scrollIntoView({behavior:'smooth'}); } else if (config.bookingUrl) window.location.assign(localePath(config.bookingUrl,lang));else setBooking(true);
  };
  useEffect(() => {
    const m = metadata(fullPath);
    document.documentElement.lang = lang;
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
  }, [fullPath, lang]);
  useEffect(() => {
    if (booking) dialog.current?.showModal();else dialog.current?.close();
  }, [booking]);
  return translateTree(<LanguageContext.Provider value={lang}><PagePathContext.Provider value={path}><><a className="skip-link" href="#main">Skip to content</a><header className="header"><a className="wordmark" href="/" aria-label="JasperLAX.com">{path === '/book/' ? <img className="booking-wordmark" src="/assets/jasperlax-wordmark.svg" alt="JasperLAX.com" width="620" height="90"/> : <>Jasper<span className="wordmark-lax">LAX</span>.com</>}</a><nav className={menu ? 'top-nav open' : 'top-nav'} aria-label="Main navigation"><a href="/my-booking/">My Booking</a><a className="nav-guide" href="/lax-pickup-guide/">LAX guide</a><a href="/faq/">Q&A</a><a href="https://members.jasperlimo.com/rewards">Rewards</a><Book onBook={book} compact /></nav><label className="language-control"><span className="sr-only">Language</span><select aria-label="Language" value={lang} onChange={e => window.location.assign(localePath(e.target.value !== 'en' ? inlandGuides[path]?.route ?? path : path, e.target.value))}>{languages.map(([code, label, name]) => <option key={code} value={code} lang={code}>{name}</option>)}</select></label><button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={26} /> : <List size={28} />}</button></header><div id="main">{path === '/' ? <Home onBook={book} /> : <Page path={path} onBook={book} />}{routeInfo(path)&&<><WaitingSummary/><Reviews compact/></>}</div><Footer path={path}/><BookingPortal/><ContactFloats whatsappContact={path==='/tour-charter/' ? tourWhatsapp(lang) : transferContact}/><nav className="bottom-toolbar" aria-label="Mobile navigation"><a href="/" className={path === '/' ? 'active' : ''}><House size={22} weight={path === '/' ? 'fill' : 'regular'} /><span>Home</span></a><a href="/my-booking/" className={path === "/my-booking/" ? "active" : ""}><CalendarBlank size={22} /><span>My Booking</span></a><a className="toolbar-rewards" href="https://members.jasperlimo.com/rewards"><Gift size={22} aria-hidden="true" /><span>Rewards</span></a><a className="toolbar-book" href={bookingPortalUrl} data-booking-portal="true"><CalendarBlank size={22} />Book</a></nav><dialog ref={dialog} onCancel={() => setBooking(false)} onClick={e => {
        if (e.target === e.currentTarget) setBooking(false);
      }}><button className="dialog-close" aria-label="Close booking information" onClick={() => setBooking(false)}><X size={24} /></button><span className="eyebrow">LET’S PLAN YOUR TRIP</span><h2>Your airport ride starts here.</h2><p>Our dedicated online booking portal is coming soon. For now, chat with JasperLAX about your pickup location, destination, date, and time.</p><a className="primary" data-cta="whatsapp" href={transferContact} {...ext}><WhatsappLogo size={24} />Chat on WhatsApp</a><p className="fine-print">+1 (626) 704-2786 · Rates confirmed before booking.</p></dialog></></PagePathContext.Provider></LanguageContext.Provider>, lang);
}













