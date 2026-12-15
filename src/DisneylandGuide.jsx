import {anaheimPlanning} from './anaheim-planning.js';
import HeadingPlaces from './HeadingPlaces.jsx';
import {useContext} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {DisneylandTripLinks} from './DisneylandTrips.jsx';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import {disneylandGuideCopy} from './disneyland-guide-copy.js';
import {disneylandRoundTripSeatOffer} from './disneyland-trip-copy.js';

export const disneylandGuidePath = '/guides/lax-to-disneyland/';

export function disneylandGuideMetadata(lang) {
  const {title, description} = disneylandGuideCopy[lang];
  return {title: `${title} | JasperLAX.com`, description, articleTitle: title};
}

export default function DisneylandGuide() {
  const lang = useContext(LanguageContext);
  const comparison=anaheimPlanning[lang];
  const copy = disneylandGuideCopy[lang];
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
          <p>{disneylandRoundTripSeatOffer[lang]}</p>
          <p><a className="text-link" href={orangeCounty}>{copy.regionalFare}<ArrowRight size={17}/></a></p>
          <a className="primary" href={anaheim}>{copy.quote}<ArrowRight size={18}/></a>
        </div>
        <h3>{copy.groupTitle}</h3>
        <p>{copy.group}</p>
        <a className="text-link" href="https://jasperlaxelite.com/">{copy.fleet}<ArrowRight size={17}/></a>
      </section>
      <section className="guide-section" aria-labelledby="compare-transport">
        <h2 id="compare-transport">{copy.compareTitle}</h2>
        <p>{comparison.example}</p>
        <table className="ride-comparison" aria-labelledby="compare-transport">
          <thead><tr>{comparison.headings.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{comparison.rows.map(([name,cost,check])=><tr key={name}>
            <th scope="row">{name}</th>
            <td>{cost}</td><td>{check}</td>
          </tr>)}</tbody>
        </table>
        <p className="fine-print"><time dateTime="2026-12-15">{comparison.date}</time></p>
        <ul className="travel-checklist">
          <li><a className="text-link" href="https://www.uber.com/us/en/ride/how-it-works/upfront-pricing/">Uber</a> · <a className="text-link" href="https://www.metro.net/fares/">LA Metro</a> · <a className="text-link" href="https://www.flylax.com/flyaway-bus/fares-tickets">FlyAway</a> · <a className="text-link" href="https://www.flylax.com/flyaway-bus/union-station">Union Station</a></li>
          <li><a className="text-link" href="https://disneyland.disney.go.com/guest-services/getting-here/by-plane/">{comparison.source}</a></li>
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
