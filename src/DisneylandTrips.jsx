import {DropOffLink} from './DropOffGuide.jsx';
import {RouteHero} from './ConversionUI.jsx';
import HeadingPlaces from './HeadingPlaces.jsx';
import {useContext} from 'react';
import {ArrowRight, WhatsappLogo} from '@phosphor-icons/react';
import {LanguageContext,localePath,translate} from './i18n.jsx';
import {disneyQuoteUrl,disneyTransfer} from './DisneylandTransfer.jsx';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import {disneylandFamilyFare,disneylandRoundTripSeatOffer,disneylandRouteSeatOffer,tripCopy,tripLabels,tripPaths} from './disneyland-trip-copy.js';

export {tripPaths};
const tripByPath = Object.fromEntries(Object.entries(tripPaths).map(([key,path]) => [path,key]));
const laxGuide = '/guides/lax-to-disneyland/';
const anaheimRoute = '/routes/anaheim-lax/';
const airportSource = 'https://www.ocair.com/travelers/parking-transport/transportation/';
const sources = {
  return: [['LAX', 'https://www.flylax.com/lax-frequently-asked-questions-faq'], ['planDisney', 'https://plandisney.disney.go.com/question/staying-disneyland-hotel-plan-check-day-doing-day-parks-532454/'], ['Amtrak Pacific Surfliner', 'https://content.amtrak.com/content/timetable/Pacific%20Surfliner.pdf'], ['LAX FlyAway', 'https://www.flylax.com/flyaway-bus/union-station']],
  hotels: [['Disneyland Good Neighbor Hotels', 'https://disneyland.disney.go.com/hotels/good-neighbor/'], ['Disneyland Resort', 'https://disneyland.disney.go.com/en-ca/guest-services/getting-here/by-car/']],
  airports: [['Disneyland Resort', 'https://disneyland.disney.go.com/en-ca/guest-services/getting-here/by-plane/'], ['SNA', airportSource], ['LAX', 'https://www.flylax.com/lax-traffic-and-ground-transportation'], ['LGB', 'https://www.longbeach.gov/lgb/airlines-destinations/transportation/']],
  sna: [['John Wayne Airport (SNA)', airportSource]]
};
const quoteMessages = {
  en: ['Hello JasperLAX, could you confirm availability and a quote from SNA to my Disneyland-area hotel?', 'Hello JasperLAX, could you confirm availability and a quote from my Disneyland-area hotel to SNA?', 'Hotel, travel date, flight number, passengers, luggage and child seats:'],
  zh: ['你好 JasperLAX，请确认 SNA 到迪士尼酒店的车辆和报价。', '你好 JasperLAX，请确认迪士尼酒店到 SNA 的车辆和报价。', '酒店、日期、航班号、人数、行李和儿童座椅：'],
  es: ['Hola, quisiera confirmar disponibilidad y precio de SNA a mi hotel de Disneyland.', 'Hola, quisiera confirmar disponibilidad y precio de mi hotel de Disneyland a SNA.', 'Hotel, fecha, vuelo, pasajeros, equipaje y sillas infantiles:'],
  ja: ['SNAからディズニーランド周辺ホテルへの空車と料金を確認したいです。', 'ディズニーランド周辺ホテルからSNAへの空車と料金を確認したいです。', 'ホテル、日付、便名、人数、荷物、チャイルドシート：'],
  ko: ['SNA에서 디즈니랜드 호텔까지 이용 가능 여부와 견적을 부탁드립니다.', '디즈니랜드 호텔에서 SNA까지 이용 가능 여부와 견적을 부탁드립니다.', '호텔, 날짜, 항공편, 인원, 짐, 카시트:']
};

export function disneylandTripMetadata(path,lang) {
  const key = tripByPath[path];
  if (!key) return;
  const [title,description] = tripCopy[lang][key];
  return {title:`${title} | JasperLAX.com`,description,...(key === 'sna' ? {} : {articleTitle:title})};
}

export function DisneylandTripLinks({current}) {
  const lang = useContext(LanguageContext);
  return <nav className="guide-jumps" aria-label={tripLabels[lang][0]}>
    {Object.entries(tripPaths).filter(([,path]) => path !== current).map(([key,path]) =>
      <a key={path} href={localePath(path,lang)}>{tripCopy[lang][key][0]}<ArrowRight size={17}/></a>)}
  </nav>;
}

export default function DisneylandTrip({path}) {
  const lang = useContext(LanguageContext);
  const key = tripByPath[path];
  const [title,,intro,sections] = tripCopy[lang][key];
  const [,inbound,outbound] = tripLabels[lang];
  const [arrival,departure,details] = quoteMessages[lang];
  const quote = message => `https://wa.me/16267042786?text=${encodeURIComponent(`${message}\n${details}`)}`;
  const product = key === 'sna';
  const [,snaSeatOffer,seatRequest] = disneylandRouteSeatOffer[lang];

  return <main className="inner-page airport-guide travel-article">
    <div className="breadcrumb"><a href={localePath('/',lang)}>{translate('Home',lang)}</a> / <a href={localePath(anaheimRoute,lang)}>Disneyland</a></div>
    <article aria-labelledby="disneyland-trip-title">
      <>{product?<RouteHero id="disneyland-trip-title" path={path}/>:<><h1 id="disneyland-trip-title"><HeadingPlaces text={title}/></h1><p className="lead">{intro}</p></>}</>
      {product && <p className="fee-summary"><strong>{snaSeatOffer}</strong> {seatRequest}</p>}
      {product && <>
        <p className="disney-quote-label" id="sna-quote-label">{translate('Request a quote',lang)}</p>
        <nav className="disney-direction-actions sna-quote-actions" aria-labelledby="sna-quote-label">
          <a className="quote-secondary" data-cta="whatsapp" href={quote(arrival)}><WhatsappLogo size={22} aria-hidden="true"/>{inbound}</a>
          <a className="quote-secondary" data-cta="whatsapp" href={quote(departure)}><WhatsappLogo size={22} aria-hidden="true"/>{outbound}</a>
        </nav>
      </>}
      {sections.map(([heading,body],index) => <section className="guide-section" aria-labelledby={`disneyland-trip-${index}`} key={heading}>
        <h2 id={`disneyland-trip-${index}`}>{heading}</h2>
        <p>{body}</p>
        {key==='return' && index===2 && <DropOffLink/>}
      </section>)}
      {key==='airports' && <section className="guide-section" aria-labelledby="disneyland-family-fare">
        <h2 id="disneyland-family-fare">{disneylandFamilyFare[lang][0]}</h2>
        <p>{disneylandFamilyFare[lang][1]}</p>
        <p>{disneylandRoundTripSeatOffer[lang]}</p>
      </section>}
      <section className="guide-section">
        {lang==='en' && product && <div><FamilyGuideLink/></div>}
        {lang==='en' && key==='airports' ? <>
          <h2>Check both airport transfer prices</h2>
          <p>Starting rates are per vehicle, one way. Confirm the final price for your dates, hotel and passenger needs.</p>
          <div className="disney-direction-actions">
            <a className="primary" href={tripPaths.sna}>SNA ↔ Disneyland from $99<ArrowRight size={18} aria-hidden="true"/></a>
            <a className="primary" href={anaheimRoute}>LAX ↔ Disneyland from $119<ArrowRight size={18} aria-hidden="true"/></a>
          </div>
        </> : lang==='en' && key==='return' ? <>
          <a data-cta="whatsapp" className="primary" href={disneyQuoteUrl(lang,1)} target="_blank" rel="noopener noreferrer"><WhatsappLogo size={22} aria-hidden="true"/>Get a quote from Disneyland to LAX</a>
          <div><a className="text-link" href={anaheimRoute}>Disneyland to LAX route details<ArrowRight size={18} aria-hidden="true"/></a></div>
        </> : <a className={product?"text-link":"primary"} href={localePath(anaheimRoute,lang)}>{key==='return'?disneyTransfer[lang].directions[1]:disneyTransfer[lang].nav+' ↔ LAX'}<ArrowRight size={18}/></a>}
        {!product && <p><a className="text-link" href={localePath(laxGuide,lang)}>LAX → Disneyland<ArrowRight size={17}/></a></p>}
        <DisneylandTripLinks current={path}/>
        <ul className="travel-checklist">{sources[key].map(([label,url]) => <li key={url}><a className="text-link" href={url}>{label}</a></li>)}</ul>
      </section>
    </article>
  </main>;
}
