import {useContext} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import DirectionalTransferQuotes from './DirectionalTransferQuotes.jsx';
import {InlandGuideLinks} from './InlandGuide.jsx';
import {ranchoGuidePath} from './inland-guide-copy.js';
import {ranchoCucamongaPath} from './rancho-cucamonga-copy.js';
import {inlandCountyPath, inlandStartingFare, inlandSharedCopy, inlandTransferCopy} from './inland-transfer-copy.js';
import {riversidePath} from './riverside-transfer-copy.js';

export function CityAirportTransfer({copy, areaPath, areaName, startingFare, guides, tripGuide, keepCityTogether, children}) {
  const lang = useContext(LanguageContext);
  const c = copy[lang];
  const shared = inlandSharedCopy[lang];
  const directions = [`LAX → ${c.city}`, `${c.city} → LAX`];
  const title = keepCityTogether ? c.title.replace(c.city, c.city.replaceAll(" ", "\u00a0")) : c.title;

  return <main className="inner-page city-route-page" data-title-city={keepCityTogether ? c.city : undefined}>
    <div className="breadcrumb">
      <a href={localePath('/',lang)}>{translate('Home',lang)}</a> / <a href={localePath('/routes/',lang)}>{translate('Routes',lang)}</a>
      {areaPath && <> / <a href={localePath(areaPath,lang)}>{translate(areaName,lang)}</a></>} / {c.city}
    </div>
    <section className="disney-transfer-hero">
      <h1>{title}</h1>
      <p className="lead">{c.intro}</p>
      <p className="disney-transfer-price">{shared.rate(startingFare)}</p>
      <p className="muted">{shared.terms}</p>
      <DirectionalTransferQuotes lang={lang} directions={directions} request={shared.request} details={shared.details}/>
    </section>
    <article className="inland-transfer-planning" aria-labelledby="inland-transfer-planning-title">
      <h2 id="inland-transfer-planning-title">{shared.planning}</h2>
      <div className="city-planning-grid">
        <section><h3>{c.arrivalTitle}</h3><p>{c.arrival}</p><p>{shared.curbside}</p></section>
        <section><h3>{c.departureTitle}</h3><p>{c.departure}</p></section>
      </div>
      <section className="inner-section"><h3>{c.tipTitle}</h3><p>{c.tip}</p></section>
      {tripGuide && <p>Comparing the train, rideshare and a private car? Read our <a href={tripGuide}>Rancho Cucamonga to LAX transportation guide</a>.</p>}
      <div className="guide-jumps">
        <a href={localePath('/lax-pickup-guide/',lang)}>{translate('LAX pickup & drop-off guide',lang)}<ArrowRight size={17} aria-hidden="true"/></a>
      </div>
    </article>
    <section className="fee-summary">
      <h2>{shared.family}</h2>
      <p>{shared.familyText}</p>
      <FamilyGuideLink/>
    </section>
    {guides}
    {children}
  </main>;
}

export default function InlandTransfer({path, children}) {
  const lang = useContext(LanguageContext);
  const tripGuide = lang === 'en' && path === ranchoCucamongaPath ? ranchoGuidePath : undefined;
  return <CityAirportTransfer
    copy={inlandTransferCopy[path].copy}
    areaPath={path === riversidePath ? undefined : inlandCountyPath}
    areaName="San Bernardino"
    startingFare={inlandStartingFare}
    tripGuide={tripGuide}
    keepCityTogether={path === ranchoCucamongaPath}
    guides={lang === 'en' && <InlandGuideLinks route={tripGuide ? undefined : path}/>}>
    {children}
  </CityAirportTransfer>;
}
