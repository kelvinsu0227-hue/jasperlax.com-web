import React, {useContext} from 'react';
import {LanguageContext} from './i18n.jsx';
const copy = {
 en: ['MEMBER OF', 'Visit Discover Los Angeles'],
 zh: ['会员单位', '访问 Discover Los Angeles'],
 es: ['MIEMBRO DE', 'Visita Discover Los Angeles'],
 ja: ['加盟団体', 'Discover Los Angeles を見る'],
 ko: ['회원', 'Discover Los Angeles 방문']
};
export default function TourismMembership() {
 const lang = useContext(LanguageContext);
 const [label, visit] = copy[lang] || copy.en;
 return <aside className="tourism-membership" aria-label={`${label} Los Angeles Tourism`}>
  <span className="tourism-membership-label">{label}</span>
  <div className="tourism-membership-row">
   <a className="tourism-membership-logo" href="https://www.discoverlosangeles.com/" target="_blank" rel="noopener noreferrer" aria-label="Discover Los Angeles">
    <img src="/assets/discover-los-angeles-logo.svg" alt="Los Angeles Tourism" width="300" height="132" loading="lazy" />
   </a>
   <div className="tourism-membership-copy"><span>Los Angeles Tourism</span><a href="https://www.discoverlosangeles.com/" target="_blank" rel="noopener noreferrer">{visit} <span aria-hidden="true">↗</span></a></div>
  </div>
 </aside>;
}
