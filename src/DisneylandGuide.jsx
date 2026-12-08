import HeadingPlaces from './HeadingPlaces.jsx';
import {useContext} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {DisneylandTripLinks} from './DisneylandTrips.jsx';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import {disneylandGuideCopy} from './disneyland-guide-copy.js';
import {disneylandRouteSeatOffer} from './disneyland-trip-copy.js';

export const disneylandGuidePath = '/guides/lax-to-disneyland/';

export function disneylandGuideMetadata(lang) {
  const {title, description} = disneylandGuideCopy[lang];
  return {title: `${title} | JasperLAX.com`, description, articleTitle: title};
}

export default function DisneylandGuide() {
  const lang = useContext(LanguageContext);
  const copy = disneylandGuideCopy[lang];
  const [laxSeatOffer,,seatRequest] = disneylandRouteSeatOffer[lang];
  const anaheim = localePath('/routes/anaheim-lax/', lang);
  const pickup = localePath('/lax-pickup-guide/', lang);
  const orangeCounty = localePath('/routes/orange-county-lax/', lang);

  return <main className="inner-page airport-guide travel-article">
    <div className="breadcrumb"><a href={localePath('/', lang)}>{translate('Home', lang)}</a> / <a href={pickup}>{copy.pickupGuide}</a> / Disneyland</div>
    <article aria-labelledby="disneyland-guide-title">
      <h1 id="disneyland-guide-title"><HeadingPlaces text={copy.title}/></h1>
      <p className="lead">{copy.intro}</p>
      <nav className="guide-jumps" aria-label={copy.title}>
        <a href="#sienna-price">{copy.jumps[0]}<ArrowRight size={17}/></a>
        <a href="#compare-transport">{copy.jumps[1]}<ArrowRight size={17}/></a>
        <a href="#disneyland-drop-off">{copy.jumps[2]}<ArrowRight size={17}/></a>
      </nav>
      <section className="guide-section" aria-labelledby="sienna-price">
        <h2 id="sienna-price">{copy.priceTitle}</h2>
        <div className="travel-quote">
          <p><strong>{copy.price}</strong></p>
          <p>{copy.priceDetails}</p>
          <p><strong>{laxSeatOffer}</strong> {seatRequest}</p>
          <p><a className="text-link" href={orangeCounty}>{copy.regionalFare}<ArrowRight size={17}/></a></p>
          <a className="primary" href={anaheim}>{copy.quote}<ArrowRight size={18}/></a>
        </div>
        <h3>{copy.groupTitle}</h3>
        <p>{copy.group}</p>
        <a className="text-link" href="https://www.jasperlimo.com/destinations/los-angeles/">{copy.fleet}<ArrowRight size={17}/></a>
      </section>
      <section className="guide-section" aria-labelledby="compare-transport">
        <h2 id="compare-transport">{copy.compareTitle}</h2>
        <div className="city-planning-grid">
          {copy.options.map(([title, body]) => <section key={title}><h3>{title}</h3><p>{body}</p></section>)}
        </div>
        <ul className="travel-checklist">
          <li><a className="text-link" href="https://www.flylax.com/lax-traffic-and-ground-transportation">{copy.laxSource}</a></li>
          <li><a className="text-link" href="https://www.metro.net/riding/schedules/">{copy.metroSource}</a></li>
        </ul>
      </section>
      <section className="guide-section" aria-labelledby="disneyland-drop-off">
        <h2 id="disneyland-drop-off">{copy.dropOffTitle}</h2>
        <dl className="travel-stops">
          {copy.stops.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
        </dl>
        <a className="text-link" href="https://disneyland.disney.go.com/en-ca/destinations/downtown-disney-district/parking/">{copy.disneySource}<ArrowRight size={17}/></a>
      </section>
      <section className="guide-section" aria-labelledby="plan-anaheim-trip">
        <h2 id="plan-anaheim-trip">{copy.planningTitle}</h2>
        <ul className="travel-checklist">
          {copy.checklist.map(([title, body]) => <li key={title}><strong>{title}</strong>{' '}{body}</li>)}
        </ul>
        <p><a className="text-link" href={pickup}>{copy.pickupGuide}<ArrowRight size={17}/></a></p>
        <FamilyGuideLink/>
        <DisneylandTripLinks/>
      </section>
      <section className="guide-section" aria-labelledby="anaheim-private-transfer">
        <h2 id="anaheim-private-transfer">{copy.bookingTitle}</h2>
        <p>{copy.booking}</p>
        <a className="primary" href={anaheim}>{copy.quote}<ArrowRight size={18}/></a>
      </section>
    </article>
  </main>;
}
