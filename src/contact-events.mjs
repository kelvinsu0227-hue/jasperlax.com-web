const placements=new Set(['home_hero','book_quote','city_quote']);
const siteHosts=new Set(['jasperlax.com','www.jasperlax.com']);
export function contactEntry(href,placement){
 let url;try{url=new URL(href,'https://jasperlax.com/')}catch{return null}
 let event;
 const host=url.hostname.toLowerCase(),path=url.pathname;
 if(url.protocol==='sms:')event='sms_click';
 else if(url.protocol==='tel:')event='phone_click';
 else if(url.protocol==='mailto:')event='email_click';
 else if(['https:','http:'].includes(url.protocol)){
  if(host==='wa.me'||host==='whatsapp.com'||host.endsWith('.whatsapp.com'))event='whatsapp_click';
  else if(host==='line.me')event='line_click';
  else if(host==='customer.moovs.app'&&/^\/jasper-limousine-service\/new(?:\/|$)/.test(path))event='booking_click';
  else if(siteHosts.has(host)&&(/^\/(?:zh\/|es\/|ja\/|ko\/)?book\/?$/.test(path)||['#booking','#book-ride','#transfer-booking-form'].includes(href)))event='booking_click';
 }
 return event?{event,...(placements.has(placement)?{entry_location:placement}:{})}:null;
}
