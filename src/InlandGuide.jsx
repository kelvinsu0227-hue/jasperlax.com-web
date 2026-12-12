import {RanchoComparison} from './SeoRound1.jsx';
import HeadingPlaces from './HeadingPlaces.jsx';
import {ArrowRight} from '@phosphor-icons/react';
import {inlandGuides} from './inland-guide-copy.js';

const sharedGuides = Object.entries(inlandGuides).filter(([, guide]) => guide.route === '/routes/');

export function InlandGuideLinks({route}) {
  const cityGuides = Object.entries(inlandGuides).filter(([, guide]) => guide.route === route);
  return <section className="inner-section">
    <h2>Airport travel guides</h2>
    <nav className="guide-jumps" aria-label="Inland Empire airport guides">
      {[...cityGuides, ...sharedGuides].map(([path, guide]) =>
        <a href={path} key={path}>{guide.title}<ArrowRight size={17} aria-hidden="true"/></a>
      )}
    </nav>
  </section>;
}

export function inlandGuideMetadata(path) {
  const guide = inlandGuides[path];
  if (!guide) return;
  const intro = guide.content[0][1];
  return {title: `${guide.title} | JasperLAX.com`,
    description: path==='/guides/rancho-cucamonga-to-lax/'?'Compare Metrolink + FlyAway, rideshare and a private car from Rancho Cucamonga to LAX: transfers, luggage and a Sienna from $129 per vehicle.':intro.map(part => typeof part === 'string' ? part : part.strong ?? part.text).join(''),
    articleTitle: guide.title};
}

function inline(parts) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return part;
    if (part.link) return <a className="text-link" key={index} href={part.link}>{part.text}</a>;
    return <strong key={index}>{part.strong}</strong>;
  });
}

export default function InlandGuide({path}) {
  const guide = inlandGuides[path];
  const [, intro] = guide.content[0];
  return <main className="inner-page airport-guide travel-article">
    <div className="breadcrumb"><a href="/">Home</a> / <a href="/routes/">Routes</a></div>
    <article aria-labelledby="inland-guide-title">
      <h1 id="inland-guide-title"><HeadingPlaces text={guide.title}/></h1>
      <p className="lead">{inline(intro)}</p>{path==='/guides/rancho-cucamonga-to-lax/'&&<RanchoComparison/>}
      {guide.content.slice(1).map(([type, content], index) => {
        if (type === 'h3') return <h2 key={index}>{inline(content)}</h2>;
        if (type === 'ul') return <ul className="travel-checklist" key={index}>
          {content.map((parts, item) => <li key={item}>{inline(parts)}</li>)}
        </ul>;
        return <p key={index}>{inline(content)}</p>;
      })}
      <section className="guide-section">
        <a className="primary" href={guide.route}>
          {path==='/guides/rancho-cucamonga-to-lax/'?'See Rancho Cucamonga car service – From $129':guide.route === '/routes/' ? 'Find your airport route' : 'See the route and request a quote'}
          <ArrowRight size={18} aria-hidden="true"/>
        </a>
        <nav className="guide-jumps" aria-label="Related airport planning guides">
          {sharedGuides.filter(([url]) => url !== path).map(([url, related]) =>
            <a key={url} href={url}>{related.title}<ArrowRight size={17} aria-hidden="true"/></a>
          )}
        </nav>
      </section>
    </article>
  </main>;
}
