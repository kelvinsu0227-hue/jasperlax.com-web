import HeadingPlaces from './HeadingPlaces.jsx';
import {useContext} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {sanDiegoLabel, sanDiegoPath} from './SanDiegoTransfer.jsx';
import {sanDiegoGuideCopy, sanDiegoGuidePaths} from './san-diego-guide-copy.js';

export {sanDiegoGuidePaths};

const sources = {
  arrival: [
    ['reLAXsan', 'https://www.gorelaxsan.com/san-diego-lax-shuttle-stops'],
    ['LAX FlyAway', 'https://www.flylax.com/flyaway-bus/union-station'],
    ['Pacific Surfliner', 'https://www.pacificsurfliner.com/destinations/san-diego-santa-fe-depot/']
  ],
  departure: [
    ['LAX', 'https://www.flylax.com/crisis-faq'],
    ['iRide360', 'https://www.iride360.com/san-diego-to-lax-car-service']
  ]
};

export function sanDiegoGuideMetadata(path,lang) {
  const key = Object.keys(sanDiegoGuidePaths).find(key => sanDiegoGuidePaths[key] === path);
  if (!key) return;
  const {title,intro} = sanDiegoGuideCopy[lang][key];
  return {title:`${title} | JasperLAX.com`, description:intro, articleTitle:title};
}

export default function SanDiegoGuide({path}) {
  const lang = useContext(LanguageContext);
  const key = path === sanDiegoGuidePaths.arrival ? 'arrival' : 'departure';
  const other = key === 'arrival' ? 'departure' : 'arrival';
  const {title,intro,sections} = sanDiegoGuideCopy[lang][key];
  const route = localePath(sanDiegoPath,lang);

  return <main className="inner-page airport-guide travel-article">
    <div className="breadcrumb"><a href={localePath('/',lang)}>{translate('Home',lang)}</a> / <a href={route}>{sanDiegoLabel(lang)}</a></div>
    <article aria-labelledby="san-diego-guide-title">
      <h1 id="san-diego-guide-title"><HeadingPlaces text={title}/></h1>
      <p className="lead">{intro}</p>
      {sections.map(([heading,body]) => <section className="guide-section" key={heading}>
        <h2>{heading}</h2><p>{body}</p>
      </section>)}
      <section className="guide-section">
        <a className="primary" href={route}>{sanDiegoGuideCopy[lang].quote}<ArrowRight size={18} aria-hidden="true"/></a>
        <nav className="guide-jumps" aria-label={sanDiegoLabel(lang)}>
          <a href={localePath(sanDiegoGuidePaths[other],lang)}>{sanDiegoGuideCopy[lang][other].title}<ArrowRight size={17} aria-hidden="true"/></a>
        </nav>
        <ul className="travel-checklist">{sources[key].map(([label,url]) => <li key={url}><a className="text-link" href={url}>{label}</a></li>)}</ul>
      </section>
    </article>
  </main>;
}
