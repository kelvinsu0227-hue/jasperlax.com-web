import {useContext} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import DirectionalTransferQuotes from './DirectionalTransferQuotes.jsx';
import {InlandGuideLinks} from './InlandGuide.jsx';
import {inlandCountyPath, inlandSharedCopy, inlandTransferCopy} from './inland-transfer-copy.js';
import {riversidePath} from './riverside-transfer-copy.js';

export default function InlandTransfer({path, children}) {
  const lang = useContext(LanguageContext);
  const c = inlandTransferCopy[path].copy[lang];
  const shared = inlandSharedCopy[lang];
  const directions = [`LAX → ${c.city}`, `${c.city} → LAX`];

  return <main className="inner-page city-route-page">
    <div className="breadcrumb">
      <a href={localePath('/',lang)}>{translate('Home',lang)}</a> / <a href={localePath('/routes/',lang)}>{translate('Routes',lang)}</a>
      {path !== riversidePath && <> / <a href={localePath(inlandCountyPath,lang)}>{translate('San Bernardino',lang)}</a></>} / {c.city}
    </div>
    <section className="disney-transfer-hero">
      <h1>{c.title}</h1>
      <p className="lead">{c.intro}</p>
      <p className="disney-transfer-price">{shared.rate}</p>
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
      <div className="guide-jumps">
        <a href={localePath('/lax-pickup-guide/',lang)}>{translate('LAX pickup & drop-off guide',lang)}<ArrowRight size={17} aria-hidden="true"/></a>
      </div>
    </article>
    <section className="fee-summary">
      <h2>{shared.family}</h2>
      <p>{shared.familyText}</p>
      <FamilyGuideLink/>
    </section>
    {lang === 'en' && <InlandGuideLinks route={path}/>}
    {children}
  </main>;
}
