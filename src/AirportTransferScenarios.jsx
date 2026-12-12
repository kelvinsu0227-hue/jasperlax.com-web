import {useContext} from 'react';
import {WhatsappLogo} from '@phosphor-icons/react';
import {LanguageContext} from './i18n.jsx';
import {contactNumber} from './transfer-quote.mjs';
import DirectionalTransferQuotes from './DirectionalTransferQuotes.jsx';
import {cruiseTransfer, flightTiming, guestPickup} from './airport-transfer-scenarios.js';

export function GuestPickup() {
  const lang = useContext(LanguageContext);
  const copy = guestPickup[lang];

  return <section id="guest-pickup" className="guide-section">
    <h2>{copy.title}</h2>
    <p>{copy.body}</p>
    <p>{copy.tracking}</p>
    <a data-cta="whatsapp" className="primary" href={`https://wa.me/${contactNumber}?text=${encodeURIComponent(copy.message)}`}
      target="_blank" rel="noopener noreferrer">
      <WhatsappLogo size={19} aria-hidden="true"/>{copy.action}
    </a>
  </section>;
}

export function FlightTiming() {
  const lang = useContext(LanguageContext);
  const copy = flightTiming[lang];

  return <section id="flight-timing" className="inner-section">
    <h2>{copy.title}</h2>
    <p>{copy.intro}</p>
    <div className="city-planning-grid">
      <article><h3>{copy.early[0]}</h3><p>{copy.early[1]}</p></article>
      <article><h3>{copy.late[0]}</h3><p>{copy.late[1]}</p></article>
    </div>
  </section>;
}

const cruiseTerminals = [
  {id: 'san-pedro-cruise', name: 'World Cruise Center · San Pedro', city: 'San Pedro', address: '100 Swinford Street, San Pedro', url: 'https://portoflosangeles.org/business/terminals/passenger/cruise'},
  {id: 'long-beach-cruise', name: 'Long Beach Cruise Terminal', city: 'Long Beach', address: '231 Windsor Way, Long Beach', url: 'https://www.visitlongbeach.com/plan-your-trip/cruise-terminal-information/'},
];

export function CruiseTransfers() {
  const lang = useContext(LanguageContext);
  const copy = cruiseTransfer[lang];

  return <section id="cruise-transfers" className="inner-section">
    <h2>{copy.title}</h2>
    <p>{copy.intro}</p>
    <div className="city-planning-grid">
      {cruiseTerminals.map(({id, name, city, address, url}) => <article id={id} key={id}>
        <h3>{name}</h3>
        <p><strong>{copy.rate}</strong></p>
        <p><a className="text-link" href={url}>{address}</a></p>
        <DirectionalTransferQuotes lang={lang} request={copy.request} details={copy.details}
          directions={[`LAX → ${name}`, `${name} → LAX`]}
          labels={[`LAX → ${city}`, `${city} → LAX`]}/>
      </article>)}
    </div>
  </section>;
}
