import {RoutePhoto,RoutePanel,CallRoute} from './RoutePanel.jsx';
import {BookingAction,TrustStrip} from './ConversionUI.jsx';
import {useContext} from 'react';
import {ArrowUpRight} from '@phosphor-icons/react';
import {LanguageContext,localePath,translate} from './i18n.jsx';
import {DropOffLink} from './DropOffGuide.jsx';
import {areaRoutes,areaLabels,areaRate,fareNote} from './area-routes.js';

export default function AreaTransfer({path,children}){
  const lang=useContext(LanguageContext);
  const labels=areaLabels[lang];
  const {stops,copy}=areaRoutes[path];
  const {name,tip}=copy[lang];
  const directions=[name+' → LAX','LAX → '+name];
  return <main className="inner-page area-transfer">
    <div className="breadcrumb"><a href={localePath('/',lang)}>{translate('Home',lang)}</a> / <a href={localePath('/routes/',lang)}>{translate('Routes',lang)}</a> / {name}</div>
    <section className="conversion-route-hero"><div className="ride-split"><div className="ride-copy">
      <span className="eyebrow">{labels.title}</span>
      <h1>{name} ↔ LAX</h1>
      <p className="lead">{stops}</p>
      <strong className="disney-transfer-price">{areaRate(path,lang)}</strong>
      <p>{fareNote[lang]}</p>
      <p>{labels.lead}</p>
      <div className="conversion-actions"><BookingAction/><CallRoute/></div><div className="quote-actions">
        {directions.map(direction=><a key={direction} className="primary" data-cta="whatsapp" target="_blank" rel="noopener noreferrer"
          href={'https://wa.me/16267042786?text='+encodeURIComponent(direction+'\n'+labels.message+': ')}>
          {direction} · WhatsApp {labels.quote}<ArrowUpRight size={18}/>
        </a>)}
      </div>
      </div><RoutePhoto name={name+' ↔ LAX'}/></div><TrustStrip/>
    </section>
    <RoutePanel name={name+' ↔ LAX'}/>
    <section className="inner-section">
      <h2>{labels.plan}</h2>
      <p>{tip}</p>
      <nav className="city-links"><DropOffLink/><a className="text-link" href={localePath('/lax-pickup-guide/',lang)}>{labels.pickup} →</a></nav>
    </section>
    <section className="route-booking" id="book-ride">
      <h2>{labels.book}</h2>
      {children}
    </section>
  </main>;
}
