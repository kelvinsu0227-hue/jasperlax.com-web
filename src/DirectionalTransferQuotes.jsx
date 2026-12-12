import {useId} from 'react';
import {WhatsappLogo} from '@phosphor-icons/react';
import {translate} from './i18n.jsx';
import {contactNumber} from './transfer-quote.mjs';

export default function DirectionalTransferQuotes({lang, directions, labels = directions, request, details}) {
  const labelId = useId();
  return <>
    <p className="directional-quote-label" id={labelId}>{translate('Request a quote',lang)} · WhatsApp</p>
    <nav className="directional-quote-links" aria-labelledby={labelId}>
      {directions.map((direction,index) => {
        const draft = encodeURIComponent(`${request} ${direction}\n${details}`);
        return <a className="quote-secondary" data-cta="whatsapp" key={direction} href={`https://wa.me/${contactNumber}?text=${draft}`} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={16} aria-hidden="true"/><span>{labels[index]}</span>
        </a>;
      })}
    </nav>
  </>;
}
