export const MEASUREMENT_ID='G-GWFSCS26X4';
export const CONSENT_KEY='jasperlax:analytics-consent:v2';
export const ADS_ID='AW-17289660089';
export const ADS_CONVERSIONS=Object.freeze({whatsapp_click:ADS_ID+'/9n4oCLXt4ckdELmNrbRA',phone_click:ADS_ID+'/hxwyCLjt4ckdELmNrbRA',booking_click:ADS_ID+'/VisJCK_t6MkdELmNrbRA'});
const allowedEvents=new Set(['whatsapp_click','line_click','phone_click','sms_click','email_click','booking_start','booking_click','airport_booking_guide']);
export function safePageUrl(value,origin){try{const u=new URL(value,origin);return u.origin+u.pathname}catch{return ''}}
export function eventContext(path,placement){
 const page_path=(path||'/').split(/[?#]/)[0];
 return {page_path,site_language:/^\/(zh|es|ja|ko)(?:\/|$)/.exec(page_path)?.[1]||'en',cta_location:['hero','route_card','guide_inline','closing','nav'].includes(placement)?placement:'guide_inline'};
}
export function createAnalytics(win,doc){
 const productionHost=["www.jasperlax.com","jasperlax.com"].includes(win.location.hostname);
 let enabled=false,adsEnabled=false,started=false,adsConfigured=false;
 function command(){win.dataLayer=win.dataLayer||[];win.dataLayer.push(arguments)}
 const page=()=>({page_location:safePageUrl(win.location.href),page_referrer:safePageUrl(doc.referrer),page_title:doc.title});
 const readConsent=()=>{try{const v=JSON.parse(win.localStorage.getItem(CONSENT_KEY));return v&&v.expires>Date.now()&&['granted','all','denied'].includes(v.value)?v.value:null}catch{return null}};
 const consentState=()=>({analytics_storage:enabled?'granted':'denied',ad_storage:adsEnabled?'granted':'denied',ad_user_data:adsEnabled?'granted':'denied',ad_personalization:'denied'});
 function configureAds(){if(adsEnabled&&!adsConfigured){adsConfigured=true;command('config',ADS_ID,{send_page_view:false,allow_ad_personalization_signals:false,...page()});}}
 function start(){if(started)return;started=true;win.dataLayer=win.dataLayer||[];win.gtag=command;
  command('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  command('consent','update',consentState());
  command('js',new Date());
  command('config',MEASUREMENT_ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,...page()});
  configureAds();
  const script=doc.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+ADS_ID;script.id='jasper-ga4';script.onload=()=>script.setAttribute('data-load-state','loaded');script.onerror=()=>script.setAttribute('data-load-state','failed');doc.head.appendChild(script);
  command('event','page_view',{...page(),debug_mode:win.location.hostname==='127.0.0.1'||win.location.hostname==='localhost'});
 }
 function setConsent(value){if(!['granted','all','denied'].includes(value))return;enabled=value==='granted'||value==='all';adsEnabled=value==='all';try{win.localStorage.setItem(CONSENT_KEY,JSON.stringify({value,expires:Date.now()+15552000000}))}catch{}
  if(enabled&&productionHost){win['ga-disable-'+MEASUREMENT_ID]=false;start();if(started){command('consent','update',consentState());configureAds();}}
  else {win['ga-disable-'+MEASUREMENT_ID]=true;if(started)command('consent','update',consentState());for(const c of doc.cookie.split(';')){const name=c.split('=')[0].trim();if(name==='_ga'||name.startsWith('_ga_')||name.startsWith('_gcl_'))for(const domain of ['',win.location.hostname,'.jasperlax.com'])doc.cookie=name+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'');}}
  if(started&&!adsEnabled){for(const c of doc.cookie.split(';')){const name=c.split('=')[0].trim();if(name.startsWith('_gcl_'))for(const domain of ['',win.location.hostname,'.jasperlax.com'])doc.cookie=name+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'');}}
 win.dispatchEvent(new win.CustomEvent('jasperlax:consent-changed',{detail:value}));
 }
 win.addEventListener('jasperlax:interaction',e=>{if(!productionHost||!enabled||!allowedEvents.has(e.detail?.event))return;command('event',e.detail.event,{...page(),...eventContext(win.location.pathname,e.detail.cta_location),transport_type:'beacon',...(['whatsapp_click','sms_click','phone_click','booking_click'].includes(e.detail.event)?{interaction_kind:'entry_click'}:{}),...(['home_hero','book_quote','city_quote'].includes(e.detail.entry_location)?{entry_location:e.detail.entry_location}:{})});const sendTo=ADS_CONVERSIONS[e.detail.event];if(adsEnabled&&sendTo)command('event','conversion',{send_to:sendTo,...page(),...eventContext(win.location.pathname,e.detail.cta_location),transport_type:'beacon'});});
 const saved=readConsent();if(['granted','all'].includes(saved)&&productionHost){enabled=true;adsEnabled=saved==='all';start()}
 return {readConsent,setConsent};
}
