import {useContext} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {familyDisneylandLinks,familyGuideCopy} from './family-guide-copy.js';
import {disneylandRoundTripSeatOffer,tripPaths} from './disneyland-trip-copy.js';

export const familyGuidePath = '/guides/lax-airport-transfers-with-kids/';

export function familyGuideMetadata(lang) {
  const {title, description} = familyGuideCopy[lang];
  return {title: `${title} | JasperLAX.com`, description, articleTitle: title};
}

export function FamilyGuideLink() {
  const lang = useContext(LanguageContext);
  return <a className="text-link" href={localePath(familyGuidePath, lang)}>{familyGuideCopy[lang].related}<ArrowRight size={17}/></a>;
}

export default function FamilyGuide() {
  const lang = useContext(LanguageContext);
  const copy = familyGuideCopy[lang];
  const [disneylandLinksTitle,laxDisneyland,snaDisneyland] = familyDisneylandLinks[lang];
  const pickup = localePath('/lax-pickup-guide/', lang);

  return <main className="inner-page airport-guide travel-article">
    <div className="breadcrumb"><a href={localePath('/', lang)}>{translate('Home', lang)}</a> / <a href={pickup}>{copy.pickupLink}</a></div>
    <article aria-labelledby="family-guide-title">
      <h1 id="family-guide-title">{copy.title}</h1>
      <p className="lead">{copy.intro}</p>
      <section className="guide-section" aria-labelledby="family-seat-title">
        <h2 id="family-seat-title">{copy.seatTitle}</h2>
        <p>{copy.seat}</p>
        <div className="travel-quote">
          <p><strong>{copy.price}</strong></p>
          <p>{copy.fee}</p>
          <p>{copy.feeExample}</p>
          <a className="text-link" href={localePath('/policies/', lang)}>{copy.policy}<ArrowRight size={17}/></a>
        </div>
        <h3>{copy.ownSeatTitle}</h3>
        <p>{copy.ownSeat}</p>
      </section>
      <section className="guide-section" aria-labelledby="family-luggage-title">
        <h2 id="family-luggage-title">{copy.luggageTitle}</h2>
        <p>{copy.luggage}</p>
        <h3>{copy.measureTitle}</h3>
        <p>{copy.measure}</p>
        <div className="city-planning-grid">
          {copy.examples.map(([title, body]) => <section key={title}><h3>{title}</h3><p>{body}</p></section>)}
        </div>
      </section>
      <section className="guide-section" aria-labelledby="family-arrival-title">
        <h2 id="family-arrival-title">{copy.arrivalTitle}</h2>
        <p>{copy.arrival}</p>
        <p>{copy.pickup}</p>
        <a className="text-link" href={pickup}>{copy.pickupLink}<ArrowRight size={17}/></a>
      </section>
      <section className="guide-section" aria-labelledby="family-disneyland-title">
        <h2 id="family-disneyland-title">{disneylandLinksTitle}</h2>
        <p>{disneylandRoundTripSeatOffer[lang]}</p>
        <ul className="travel-checklist">
          <li><a className="text-link" href={localePath('/routes/anaheim-lax/',lang)}>{laxDisneyland}<ArrowRight size={17} aria-hidden="true"/></a></li>
          <li><a className="text-link" href={localePath(tripPaths.sna,lang)}>{snaDisneyland}<ArrowRight size={17} aria-hidden="true"/></a></li>
        </ul>
      </section>
      <section className="guide-section" aria-labelledby="family-details-title">
        <h2 id="family-details-title">{copy.detailsTitle}</h2>
        <ul className="travel-checklist">{copy.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        <div className="travel-quote">
          <h3>{copy.exampleTitle}</h3>
          <p>{copy.exampleMessage}</p>
        </div>
        <a className="primary" href={localePath('/contact/', lang)}>{copy.contact}<ArrowRight size={18}/></a>
      </section>
    </article>
  </main>;
}
