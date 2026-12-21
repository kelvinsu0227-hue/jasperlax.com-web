import {localePath} from './i18n.jsx';
import {pageFare} from './conversion-copy.js';

const southFare = pageFare('/routes/south-orange-county-lax/');
const captions = {
  en: ['Trip at a glance','From $','per vehicle, one way','Parking, tolls, flight tracking and free waiting time included','Book now','Pickup area','Allow for driving','Airport transfer FAQ',`From $${southFare} · South Orange County`],
  zh: ['行程速览','$','起，每车单程','含停车、过路费、航班追踪和免费等待','立即预订','上车区域','预计车程','机场接送常见问题',`南橙县 · $${southFare} 起`],
  es: ['Datos del viaje','Desde $','por vehículo y trayecto','Incluye estacionamiento, peajes, seguimiento del vuelo y espera gratuita','Reservar','Zona de recogida','Tiempo estimado','Preguntas sobre traslados',`Sur del condado de Orange · Desde $${southFare}`],
  ja: ['送迎の概要','$','〜（片道1台）','駐車料金、通行料、フライト追跡、無料待機を含みます','予約する','乗車エリア','所要時間の目安','空港送迎のよくある質問',`オレンジ郡南部 · $${southFare}〜`],
  ko: ['이동 요약','$','부터 (차량 1대 편도)','주차료, 통행료, 항공편 추적 및 무료 대기 포함','예약하기','출발 지역','예상 소요 시간','공항 이동 관련 질문',`오렌지 카운티 남부 · $${southFare}부터`]
};
const routes = {
 'santa-barbara':['ventura-county'],
 'los-angeles': ['downtown-la','hollywood','beverly-hills','santa-monica','pasadena'],
 'san-bernardino': ['riverside','ontario','rancho-cucamonga','chino','upland','high-desert'],
 'orange-county': ['anaheim','irvine','south-orange-county']
};
const names = {'downtown-la':'Downtown LA',anaheim:'Anaheim / Disneyland'};
export function Overview({guide,lang,booking,quote}){
 const t=captions[lang];
 const fare=pageFare('/routes/'+guide.region+'-lax/');
 return <aside className="regional-summary" aria-label={t[0]}>
   <div><strong>{t[1]}{fare} {t[2]}</strong><span>{guide.estimate}</span></div>
   <div><span>{t[3]}</span><nav><a href={booking} data-cta="book">{t[4]}</a>
   <a href={quote} data-cta="whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp</a></nav></div>
 </aside>;
}
export function RegionalGuide({guide,lang,booking}){
 const t=captions[lang];
 return <div className="regional-guide">{guide.topics.map(({heading,paragraphs},index)=>
  <section key={heading}>
   <h2>{heading}</h2>
   <div>
    {index===1&&<table aria-label={heading}><thead><tr><th scope="col">{guide.columns?.[0]||t[5]}</th><th scope="col">{guide.columns?.[1]||t[6]}</th></tr></thead>
     <tbody>{guide.times.map(([area,time])=><tr key={area}><th scope="row">{area}</th><td>{time} {!guide.columns&&(({zh:'分钟',ja:'分',ko:'분'})[lang]||'min')}</td></tr>)}</tbody>
    </table>}
    {paragraphs.map(p=><p key={p}>{p}</p>)}
    {index===0&&<nav>{routes[guide.region].map(slug=>{
     const name=names[slug]||slug.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ');
     const label=guide.relatedLabel || (slug==='south-orange-county'?t[8]:name+(lang==='en'?' to LAX':' ↔ LAX'));
     return <a key={slug} href={localePath('/routes/'+slug+'-lax/',lang)}>{label}</a>
    })}</nav>}
    {index===1&&<a href={booking} data-cta="book">{t[4]}</a>}
    {index===guide.topics.length-1&&<a href={localePath('/faq/',lang)}>{t[7]}</a>}
   </div>
  </section>)}</div>
}
