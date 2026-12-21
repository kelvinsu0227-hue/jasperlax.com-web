import {RoutePhoto,RoutePanel,CallRoute} from './RoutePanel.jsx';
import {BookingAction,TrustStrip} from './ConversionUI.jsx';
import {useContext} from 'react';
import {ArrowUpRight} from '@phosphor-icons/react';
import {LanguageContext,localePath,translate} from './i18n.jsx';
import {DropOffLink} from './DropOffGuide.jsx';
import {RouteContext} from './route-content.js';
import {santaBarbaraPath,areaRoutes,areaLabels,areaRate,fareNote} from './area-routes.js';

export default function AreaTransfer({path,children}){
  const lang=useContext(LanguageContext);
  const labels=areaLabels[lang];
  const {stops,copy}=areaRoutes[path];
  const {name,tip}=copy[lang];
  const guide=useContext(RouteContext)?.guide;
  const quoteLink=direction=>'https://wa.me/16267042786?text='+encodeURIComponent(direction+'\n'+labels.message+': ');
  const directions=[name+' → LAX','LAX → '+name];
  return <main className="inner-page area-transfer">
    <div className="breadcrumb"><a href={localePath('/',lang)}>{translate('Home',lang)}</a> / <a href={localePath('/routes/',lang)}>{translate('Routes',lang)}</a> / {name}</div>
    <section className="conversion-route-hero"><div className="ride-split"><div className="ride-copy">
      <span className="eyebrow">{labels.title}</span>
      <h1>{guide?.heading || name+" ↔ LAX"}</h1>
      <p className="lead">{guide?.lead || stops}</p>
      <strong className="disney-transfer-price">{areaRate(path,lang)}</strong>
      <p>{fareNote[lang]}</p>
      {!guide&&<p>{labels.lead}</p>}
      <div className="conversion-actions"><BookingAction/><CallRoute/></div><div className="quote-actions">
        {directions.map(direction=><a key={direction} className="primary" data-cta="whatsapp" target="_blank" rel="noopener noreferrer"
          href={quoteLink(direction)}>
          {direction} · WhatsApp {labels.quote}<ArrowUpRight size={18}/>
        </a>)}
      </div>
      </div><RoutePhoto name={name+' ↔ LAX'}/></div><TrustStrip/>
    </section>
    <RoutePanel name={name+' ↔ LAX'} quote={quoteLink(directions[0])}/>
    {tip&&<section className="inner-section">
      <h2>{labels.plan}</h2>
      <p>{tip}</p>
      <nav className="city-links">
        {path==='/routes/ventura-county-lax/'&&<a className="text-link" href={localePath(santaBarbaraPath,lang)}>{areaRoutes[santaBarbaraPath].copy[lang].name} ↔ LAX</a>}
        <DropOffLink/><a className="text-link" href={localePath('/lax-pickup-guide/',lang)}>{labels.pickup} →</a></nav>
    </section>}
    <section className="route-booking" id="book-ride">
      <h2>{labels.book}</h2>
      {children}
    </section>
  </main>;
}
