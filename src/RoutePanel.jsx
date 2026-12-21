import {Overview,RegionalGuide} from './RegionalGuide.jsx';
import {useContext} from 'react';
import {RouteContext} from './route-content.js';
import {LanguageContext,localePath} from './i18n.jsx';
import {Phone} from '@phosphor-icons/react';
const labels={
 en:['Call us','Toyota Sienna on the road','Passenger seating','Rear view','Front cabin','Toyota model photos. Colors and seating may vary.','Trip questions','Pickup guide','Drop-off guide','Service policies','Private vehicles for larger groups'],
 zh:['电话咨询','Toyota Sienna 车身外观','后排座椅','车尾外观','前排空间','Toyota 官方车型图，实际车辆颜色及座椅布局可能不同。','行程常见问题','接机指南','送机指南','服务政策','团体出行用车'],
 es:['Llamar','Toyota Sienna en carretera','Asientos traseros','Vista trasera','Cabina delantera','Fotos de Toyota. El color y los asientos pueden variar.','Preguntas sobre el viaje','Recogida en LAX','Salida de LAX','Políticas','Vehículos para grupos'],
 ja:['電話で相談','走行中の Toyota Sienna','後部座席','車両後方','前席','トヨタの車種参考写真です。色や座席の配置は異なる場合があります。','よくあるご質問','お迎え案内','お送り案内','ご利用条件','グループ向け車両'],
 ko:['전화 문의','주행 중인 Toyota Sienna','뒷좌석','차량 뒷모습','앞좌석','토요타 제공 사진입니다. 실제 차량의 색상과 좌석 배치는 다를 수 있습니다.','자주 묻는 질문','공항 픽업 안내','공항 출발 안내','이용 정책','단체 차량']
};
export function CallRoute(){
 const lang=useContext(LanguageContext);
 return <a className="route-call" href="tel:+16267042786" data-cta="phone"><Phone size={18}/>{labels[lang][0]}</a>;
}
export function RoutePhoto({name,index=0}){
 const lang=useContext(LanguageContext);
 return <img className="ride-photo" src={'/assets/route-'+['exterior-3','interior-2','exterior-2','interior-1'][index]+'.webp'}
  alt={name+' · '+labels[lang][1+index]} width={index?580:880} height={index?326:495} loading={index?'lazy':'eager'}/>;
}
export function RoutePanel({name,quote,booking}){
 const lang=useContext(LanguageContext),t=labels[lang],n=useContext(RouteContext);
 const regional=n?.guide && {guide:n.guide,lang,quote,booking:booking||localePath('/book/',lang)};
 return <div className="route-panel">
  {regional&&<Overview {...regional}/>}
  {n?.place&&<section className="route-local">
   <h2>{n.place}</h2>
   <div><p>{n.description}</p><p>{n.clock}</p></div>
  </section>}
  <figure className="ride-gallery">
   {[1,2,3].map(i=><div key={i}><RoutePhoto name={name} index={i}/><span>{t[i+1]}</span></div>)}
   <figcaption>{t[5]}</figcaption>
  </figure>
  {n&&<>
   {regional&&<RegionalGuide {...regional}/>}
   {n.sections.length>0&&<div className="trip-chapters">{n.sections.map(([heading,a,b])=><section key={heading}><h3>{heading}</h3><p>{a}</p><p>{b}</p></section>)}</div>}
   <section className="route-answers"><h2>{t[6]}</h2>
    {n.faq.map(([q,a])=><details key={q} className="faq-category"><summary>{q}</summary><p>{a}</p></details>)}
   </section>
   <nav className="guide-jumps">{['/lax-pickup-guide/','/guides/lax-airport-drop-off/','/policies/'].map((p,i)=><a key={p} href={localePath(p,lang)}>{t[i+7]} →</a>)}<a href="https://jasperlaxelite.com/" target="_blank" rel="noopener noreferrer">{t[10]} ↗</a></nav>
  </>}
 </div>
}
