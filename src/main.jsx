import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import "./styles.css";
import "./apple-design.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Separate consent UI avoids changing the prerendered application markup.
import AnalyticsConsent from './AnalyticsConsent.jsx';
import {createAnalytics} from './analytics.mjs';
import {parseLocale} from './i18n.jsx';
const analytics=createAnalytics(window,document);
const consentRoot=document.createElement('div');
consentRoot.id='jasperlax-analytics-preferences';
document.body.appendChild(consentRoot);
createRoot(consentRoot).render(<AnalyticsConsent analytics={analytics} language={parseLocale(location.pathname).lang}/>);
import {contactEntry} from './contact-events.mjs';
document.addEventListener('click',event=>{
  const target=event.target.closest?.('a,button[data-new-booking]');
  if(!target)return;
  const detail=contactEntry(target.hasAttribute('data-new-booking')?'#transfer-booking-form':target.getAttribute('href')||'',target.getAttribute('data-entry-location'));
  if(detail){detail.cta_location=target.closest('header,.bottom-toolbar')?'nav':target.closest('.hero,.tour-intro,.route-hero,.conversion-route-hero')?'hero':target.closest('.route-row,.routes-section,.city-links')?'route_card':target.closest('footer,.guide-help,.closing-actions,.conversion-closing')?'closing':'guide_inline';}
  if(detail)window.dispatchEvent(new CustomEvent('jasperlax:interaction',{detail}));
});

import "./conversion.css";
