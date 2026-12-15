import {useContext} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import {tripPaths} from './disneyland-trip-copy.js';

export const dropOffPath='/guides/lax-airport-drop-off/';
const guides={
 en:{
  title:'LAX Drop-Off Guide: When to Leave for Your Flight',
  link:'What time should I leave for LAX?',
  intro:'Start with the time you want to be inside your departure terminal. Subtract the drive, the approach to the terminal and the time you’ll need to unload.',
  plan:'Work backward from your flight',
  steps:['Check the operating airline’s recommended arrival time and its check-in and bag-drop deadlines. Aim to reach the counter before it closes.','Estimate the drive for the same weekday and time as your trip. If the estimate ends at the airport entrance, allow extra time for traffic inside LAX.','Collect stored bags before leaving your hotel. At home, agree on a gate or entrance your driver can reach.','Check the departure terminal again on travel day. Tell your driver if the airline changes it.'],
  example:'When should I arrive for a 10 a.m. flight?',times:['Domestic flight · aim to arrive 2 hours early','International flight · aim to arrive 3 hours early'],
  note:'These are suggested arrival times at LAX. Follow your airline’s guidance and subtract your estimated travel time to plan pickup.',
  map:'Terminal map',advice:'Arrival guidance',checked:'Checked on flylax.com, December 15, 2026',
  quote:'Confirm your pickup time',details:'Send your address and entrance, date, flight number, departure time, passenger count and bags. Mention any stroller, child seat or oversized luggage so we can check the fit.',
  contact:'Ask about your pickup',back:'Leaving Disneyland for LAX'
 },
 zh:{
  title:'LAX 送机指南｜去洛杉矶机场几点出发？',link:'去 LAX 赶飞机，几点出发合适？',
  intro:'先确定希望几点走进出发航站楼，再往前扣掉路上行车、进入机场后开到航站楼和卸行李的时间。',
  plan:'从航班时间往前推',
  steps:['查看实际承运航空公司建议的到达时间，以及值机和托运行李的截止时间。记得给柜台排队留出时间。','参考相同星期、相同时段的路况估算车程。如果导航只算到机场入口，另加机场内的通行时间。','从酒店出发，提前取回寄存行李。从家里出发，和司机约好车辆能进入的小区门口或楼栋入口。','出发当天再核对一次航站楼。如有变化，请及时通知司机。'],
  example:'上午 10 点起飞，建议几点到机场？',times:['美国国内航班，建议提前 2 小时到达','国际航班，建议提前 3 小时到达'],
  note:'这是建议抵达 LAX 的时间。请以航空公司要求为准，再根据当天预计车程往前推算上车时间。',
  map:'航站楼与航空公司查询',advice:'建议到达时间',checked:'已于 2026 年 12 月 15 日对照 flylax.com 核实',
  quote:'和我们确认上车时间',details:'请发来上车地址和入口、出行日期、航班号、起飞时间、人数和行李件数。如有婴儿车、儿童座椅需求或超大行李，请一并告知，方便确认空间。',
  contact:'咨询送机时间',back:'从迪士尼酒店返回 LAX'
 },
 es:{
  title:'Guía de salidas de LAX: ¿a qué hora salir hacia el aeropuerto?',link:'¿A qué hora debo salir hacia LAX?',
  intro:'Decide a qué hora quieres estar dentro de la terminal. Resta el trayecto, el acceso a la terminal y el tiempo para bajar el equipaje.',
  plan:'Calcula la hora de recogida',
  steps:['Consulta la hora de llegada recomendada por la aerolínea que opera el vuelo y los límites de facturación y entrega de equipaje. Cuenta con la fila.','Calcula el trayecto para el mismo día de la semana y horario. Si termina en la entrada de LAX, añade el tráfico hasta la terminal.','Recoge las maletas en el hotel antes de salir. En casa, acuerda una entrada accesible para el conductor.','Vuelve a comprobar la terminal ese día y avisa al conductor si cambia.'],
  example:'¿Cuándo llegar a LAX para un vuelo de las 10:00?',times:['Vuelo nacional · se recomienda llegar 2 horas antes','Vuelo internacional · se recomienda llegar 3 horas antes'],
  note:'Son horas de llegada orientativas. Sigue las indicaciones de la aerolínea y resta el trayecto previsto para calcular la recogida.',
  map:'Mapa de terminales',advice:'Antelación recomendada',checked:'Verificado en flylax.com el 15 de diciembre de 2026',
  quote:'Confirma la hora de recogida',details:'Indica dirección y entrada, fecha, número y hora de salida del vuelo, pasajeros y maletas. Menciona cochecitos, sillas infantiles y equipaje voluminoso para comprobar el espacio.',
  contact:'Consultar la hora de recogida',back:'De Disneyland a LAX'
 },
 ja:{
  title:'LAXへのお送りガイド｜空港へは何時に出発する？',link:'LAXへは何時に出発すればいい？',
  intro:'出発ターミナルの中に着きたい時刻から、空港までの移動、空港内の走行、荷下ろしにかかる時間を引いて考えます。',
  plan:'フライトから逆算する手順',
  steps:['運航航空会社が推奨する到着時刻と、チェックイン・手荷物預け入れの締切を確認します。列に並ぶ時間も見込みましょう。','出発日と同じ曜日・時間帯の所要時間を調べます。空港入口までの予測なら、ターミナルまでの渋滞も考慮します。','ホテルに預けた荷物は先に受け取り、ご自宅なら車が入れる場所で待ち合わせます。','当日も出発ターミナルを確認し、変更があればドライバーにお知らせください。'],
  example:'朝10時発の便なら何時に空港に着く？',times:['米国内線は出発の2時間前が目安','国際線は出発の3時間前が目安'],
  note:'空港到着時刻の目安です。航空会社の案内を優先し、予想所要時間を引いてお迎え時刻を決めてください。',
  map:'ターミナル案内',advice:'空港到着の目安',checked:'2026年12月15日にflylax.comで確認',
  quote:'お迎え時刻のご相談',details:'住所と入口、ご利用日、便名、出発時刻、人数、荷物の数をお知らせください。ベビーカーやチャイルドシート、大型荷物がある場合は車内スペースを確認します。',
  contact:'お迎え時刻を相談する',back:'ディズニーランドからLAXへ'
 },
 ko:{
  title:'LAX 출국 가이드 | 공항으로 몇 시에 출발해야 할까요?',link:'LAX로 몇 시에 출발해야 할까요?',
  intro:'출발 터미널 안에 도착하고 싶은 시각에서 공항까지의 이동 시간, 공항 안에서 터미널까지 가는 시간과 짐을 내리는 시간을 빼세요.',
  plan:'항공편에 맞춰 출발 시간 정하기',
  steps:['실제 운항 항공사의 권장 도착 시간과 체크인 및 수하물 접수 마감 시간을 확인하세요. 줄을 서는 시간도 고려하세요.','같은 요일과 시간대의 예상 소요 시간을 확인하세요. 공항 입구까지의 예상 시간이라면 터미널까지의 정체도 고려하세요.','호텔에 맡긴 짐은 미리 찾으세요. 자택에서는 차량 진입이 가능한 입구에서 만나세요.','출발 당일 터미널을 다시 확인하고 변경되면 기사에게 알려 주세요.'],
  example:'오전 10시 항공편이라면 언제 도착해야 할까요?',times:['미국 국내선은 2시간 전 도착 권장','국제선은 3시간 전 도착 권장'],
  note:'공항 도착 권장 시각입니다. 항공사 안내를 먼저 확인하고 예상 이동 시간을 빼서 픽업 시각을 정하세요.',
  map:'터미널 지도',advice:'공항 도착 안내',checked:'2026년 12월 15일 flylax.com에서 확인',
  quote:'픽업 시간 확인',details:'주소와 출입구, 날짜, 항공편명, 출발 시각, 인원과 짐 개수를 알려 주세요. 유모차, 카시트나 대형 짐이 있으면 차량 공간을 확인해 드립니다.',
  contact:'픽업 시간 문의',back:'디즈니랜드에서 LAX로'
 }
};
export function dropOffMetadata(lang){
 const {title,intro,link}=guides[lang];
 return {title,description:intro,articleTitle:link};
}
export function DropOffLink(){
 const lang=useContext(LanguageContext);
 return <a className="text-link" href={localePath(dropOffPath,lang)}>{guides[lang].link}<ArrowRight size={17}/></a>;
}
export default function DropOffGuide(){
 const lang=useContext(LanguageContext), c=guides[lang];
 return <main className="inner-page airport-guide travel-article">
  <div className="breadcrumb"><a href={localePath('/',lang)}>{translate('Home',lang)}</a> / LAX</div>
  <article>
   <h1>{c.link}</h1><p className="lead">{c.intro}</p>
   <section className="guide-section"><h2>{c.plan}</h2>
    <ol className="travel-checklist">{c.steps.map(step=><li key={step}>{step}</li>)}</ol>
    <div className="travel-quote"><h3>{c.example}</h3>
     <dl className="departure-times">{['08:00','07:00'].map((time,i)=><div key={time}><dt>{time}</dt><dd>{c.times[i]}</dd></div>)}</dl>
     <p>{c.note}</p>
     <p><a className="text-link" href="https://www.flylax.com/lax-terminal-maps">{c.map}</a> · <a className="text-link" href="https://www.flylax.com/crisis-faq">{c.advice}</a></p>
     <time className="fine-print" dateTime="2026-12-15">{c.checked}</time>
    </div>
   </section>
   <section className="guide-section"><h2>{c.quote}</h2><p>{c.details}</p>
    <a className="primary" href={localePath('/contact/',lang)}>{c.contact}<ArrowRight size={18}/></a>
    <p><a className="text-link" href={localePath(tripPaths.return,lang)}>{c.back}<ArrowRight size={17}/></a></p>
    <FamilyGuideLink/>
   </section>
  </article>
 </main>;
}
