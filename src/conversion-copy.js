import {areaRoutes} from './area-routes.js';
export const conversionRows = {
 headline:['Private LAX Car Service — Your Own Sienna, No Shared Rides','LAX 私人专车接送 — 整车独享，不拼车','Traslados privados en LAX — Tu propia Sienna, sin compartir','LAX 貸切送迎 — Sienna を独占、相乗りなし','LAX 전용 차량 — 우리 일행만의 Sienna, 합승 없음'],
 subtitle:['Door-to-terminal for up to 6 passengers. No strangers, no extra stops.','最多 6 人，门到航站楼。不拼陌生人、不绕路。','De tu puerta a la terminal, hasta 6 pasajeros. Solo tu grupo, sin paradas ajenas.','最大6名、玄関からターミナルへ。ほかのお客様の同乗・立ち寄りはありません。','최대 6명, 집에서 터미널까지. 다른 승객이나 경유지 없이 이동하세요.'],
 priceNote:['per vehicle, one way — not per person','每车单程，不按人头','por vehículo, solo ida — no por persona','1台・片道料金（1人あたりではありません）','차량 1대 편도 요금 — 1인당 아님'],
 included:['Parking & tolls included. Flight tracking included. Gratuity optional.','含停车费、过路费、航班追踪。小费随意。','Aparcamiento, peajes y seguimiento del vuelo incluidos. Propina opcional.','駐車料金・通行料・フライト追跡込み。チップは任意です。','주차비·통행료·항공편 확인 포함. 팁은 선택입니다.'],
 helper:["Not sure about bags or price? Text us your route and we'll help you plan.",'不确定行李或价格？把行程发给我们，帮你安排。','¿Dudas sobre equipaje o precio? Envíanos tu ruta y te ayudamos.','荷物や料金が気になる方は、行程をメッセージでご相談ください。','짐이나 요금이 궁금하세요? 경로를 보내주시면 도와드릴게요.'],
 whatsapp:['Get a Quote on WhatsApp','WhatsApp 询价','Cotizar por WhatsApp','WhatsApp で見積もり','WhatsApp 견적 문의'],
 licensed:['Licensed & commercially insured · CPUC TCP 47731','持牌并有商业保险 · CPUC TCP 47731','Con licencia y seguro comercial · CPUC TCP 47731','営業許可取得・事業用自動車保険加入済み · CPUC TCP 47731','운송 허가 및 영업용 자동차보험 가입 · CPUC TCP 47731'],
 sanDiegoHeading:['San Diego to LAX Private Car Service','圣地亚哥至 LAX 私人专车接送','Servicio privado de San Diego a LAX','サンディエゴ発 LAX 行き貸切送迎','샌디에이고에서 LAX까지 전용 차량 서비스'],
 anaheimHeading:['LAX to Anaheim & Disneyland Private Car Service','LAX 至 Anaheim 和 Disneyland 私人专车接送','Traslado privado de LAX a Anaheim y Disneyland','LAX から Anaheim と Disneyland への貸切送迎','LAX에서 Anaheim과 Disneyland까지 전용 차량 서비스'],
 sanDiegoLead:[
  'Book a private Sienna from San Diego to LAX or LAX to San Diego. Downtown service for up to 6 passengers, with parking and tolls included.',
  '圣地亚哥市中心到 LAX 送机、LAX 到圣地亚哥市中心接机均可预订。Sienna 专车最多可坐 6 人，含停车费和过路费。',
  'Viaja del centro de San Diego a LAX o de LAX al centro de San Diego en una Sienna privada para hasta 6 pasajeros. Aparcamiento y peajes incluidos.',
  'サンディエゴ中心部から LAX へも、LAX からサンディエゴ中心部へも、貸切 Sienna で送迎します。最大6名、駐車料金・通行料込み。',
  '샌디에이고 도심에서 LAX까지, LAX에서 샌디에이고 도심까지 전용 Sienna로 모십니다. 최대 6명까지 탑승 가능하며 주차비와 통행료가 포함됩니다.'
 ],
 anaheimLead:[
  'Travel from LAX to Anaheim and Disneyland or back to LAX in a private Sienna for up to 6 passengers. Parking and tolls included.',
  '从 LAX 到阿纳海姆（Anaheim）和迪士尼乐园，或从酒店返回 LAX，均可预订 Sienna 专车。最多可坐 6 人，含停车费和过路费。',
  'Viaja de LAX a Anaheim y Disneyland o de regreso a LAX en una Sienna privada para hasta 6 pasajeros. Aparcamiento y peajes incluidos.',
  'LAX からアナハイムやディズニーランドへ、帰りは LAX まで貸切 Sienna で送迎します。最大6名、駐車料金・通行料込み。',
  'LAX에서 애너하임과 디즈니랜드로 가는 길과 LAX로 돌아오는 길 모두 전용 Sienna를 이용하세요. 최대 6명까지 탑승 가능하며 주차비와 통행료가 포함됩니다.'
 ],
 flight:['Real-time flight tracking','实时航班追踪','Seguimiento del vuelo en tiempo real','リアルタイムのフライト追跡','실시간 항공편 확인'],
 waiting:['Free waiting: 30 min domestic / 60 min international','免费等待：国内 30 分钟／国际 60 分钟','Espera gratis: 30 min nacional / 60 min internacional','無料待機：国内線30分／国際線60分','무료 대기: 국내선 30분 / 국제선 60분'],
 support:['Text, WhatsApp or LINE support','短信、WhatsApp、LINE 均可联系','Atención por SMS, WhatsApp o LINE','SMS・WhatsApp・LINE でお問い合わせ','문자·WhatsApp·LINE 문의'],
 luggage:['Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Your own vehicle with a professional chauffeur.','最多 6 人。行李：2–3 人可放 6–8 件，4–6 人可放 4–6 件。专属车辆，专业司机。','Hasta 6 pasajeros. Equipaje: 6–8 bultos para 2–3 personas; 4–6 bultos para 4–6 personas. Vehículo privado con chófer profesional.','最大6名。荷物の目安：2〜3名で6〜8個、4〜6名で4〜6個。専属ドライバー付きの貸切車両。','최대 6명. 수하물: 2–3명은 6–8개, 4–6명은 4–6개. 전문 기사님과 전용 차량을 이용하세요.'],
 luggageHelp:["Not sure everything fits? Send us your passenger count and a photo of your bags on WhatsApp and we'll confirm the fit.",'不确定是否放得下？通过 WhatsApp 发来人数和行李照片，我们帮你确认。','¿Cabrá todo? Envía por WhatsApp el número de pasajeros y una foto del equipaje para comprobarlo.','荷物が収まるか不安な場合は、人数と荷物の写真を WhatsApp でお送りください。','모두 실을 수 있을까요? WhatsApp으로 인원수와 짐 사진을 보내주시면 확인해 드립니다.'],
 fare:['One price per vehicle. Parking & tolls included. Meet & Greet $30 · Child seat $30. Gratuity optional.','整车计价，含停车费和过路费。举牌接机 $30 · 儿童座椅 $30。小费随意。','Precio por vehículo, aparcamiento y peajes incluidos. Meet & Greet $30 · Silla infantil $30. Propina opcional.','車両1台の料金、駐車料金・通行料込み。出迎え $30・チャイルドシート $30。チップは任意。','차량당 요금, 주차비·통행료 포함. 이름표 미팅 $30 · 카시트 $30. 팁은 선택입니다.'],
 areas:['Los Angeles, Orange County, Inland Empire (San Bernardino & Riverside) and Ventura. Downtown San Diego also available.','洛杉矶、橙县、内陆帝国（圣贝纳迪诺和河滨）及文图拉。也提供圣地亚哥市中心接送。','Los Angeles, Orange County, Inland Empire (San Bernardino y Riverside) y Ventura. También el centro de San Diego.','ロサンゼルス、オレンジ郡、インランド・エンパイア（サンバーナーディーノ・リバーサイド）、ベンチュラ。サンディエゴ中心部にも対応。','로스앤젤레스, 오렌지, 인랜드 엠파이어(샌버너디노·리버사이드), 벤투라. 샌디에이고 다운타운도 이용 가능합니다.'],
 pickup:['Curbside pickup included, or Meet & Greet with a name sign (+$30). We track your flight and adjust pickup for delays.','含路边接机，也可选择举牌迎接（+$30）。我们追踪航班，随延误调整接机时间。','Recogida en la acera incluida o recepción con cartel (+$30). Ajustamos la recogida según tu vuelo.','路上でのお迎え込み。ネームボードでの出迎えは追加 $30。フライトに合わせて迎車時刻を調整します。','도로변 픽업 포함, 이름표 미팅은 +$30. 항공편 지연에 맞춰 픽업을 조정합니다.'],
 exact:['One price per vehicle, parking & tolls included. Review your exact price before you pay.','整车计价，含停车费及过路费。付款前查看准确价格。','Precio por vehículo con aparcamiento y peajes. Revisa el precio exacto antes de pagar.','車両単位、駐車料金・通行料込み。お支払い前に最終料金をご確認ください。','차량당 요금에 주차비·통행료 포함. 결제 전 정확한 요금을 확인하세요.'],
 stepsTitle:['How booking works — 3 steps','三步完成预订','Cómo reservar en 3 pasos','ご予約は3ステップ','예약 방법 — 3단계'],
 step1:['Choose One Way','选择 One Way（单程）','Elige One Way','One Way（片道）を選択','One Way(편도) 선택'],
 step1Text:['Airport Pick Up or Airport Drop Off','Airport Pick Up（接机）或 Airport Drop Off（送机）','Airport Pick Up o Airport Drop Off','Airport Pick Up（迎え）または Airport Drop Off（送り）','Airport Pick Up(픽업) 또는 Airport Drop Off(샌딩)'],
 step2:['Enter your flight & address','填写航班与地址','Introduce el vuelo y la dirección','便名と住所を入力','항공편과 주소 입력'],
 step2Text:['We track your flight.','我们会追踪你的航班。','Seguimos tu vuelo.','フライトを追跡します。','항공편을 확인합니다.'],
 step3:['Review your price & confirm','核对价格并确认','Revisa el precio y confirma','料金を確認して予約','요금 확인 후 예약'],
 step3Text:['Then check your booking confirmation.','然后查看预订确认信息。','Después, comprueba la confirmación de reserva.','予約確認をご確認ください。','예약 확인 내용을 확인하세요.'],
 bookTitle:['Book your private LAX ride','预订 LAX 私人接送','Reserva tu traslado privado LAX','LAX 貸切送迎を予約','LAX 전용 이동 예약'],
 cancel:['Free cancellation more than 48 hours before pickup.','上车前超过 48 小时取消，免费并全额退款。','Cancelación gratuita con más de 48 horas de antelación.','お迎えの48時間を超えて前のキャンセルは無料。','픽업 48시간보다 더 이전에 취소하면 무료입니다.'],
 questions:['Questions first? Text or WhatsApp (626) 704-2786.','还有问题？短信或 WhatsApp 联系 (626) 704-2786。','¿Tienes preguntas? SMS o WhatsApp al (626) 704-2786.','ご質問は SMS または WhatsApp：(626) 704-2786。','궁금한 점은 문자 또는 WhatsApp (626) 704-2786.'],
 closing:['Your airport ride starts here.','从这里，轻松出发。','Tu traslado al aeropuerto empieza aquí.','空港への旅はここから。','공항 이동, 여기서 시작하세요.'],
 comparison:['Private ride vs. shared shuttle','私人专车与共享接驳','Coche privado frente a transporte compartido','貸切送迎と乗合シャトルの比較','전용 차량과 합승 셔틀 비교'],
 private:['JasperLAX Private Sienna','JasperLAX 私人 Sienna','Sienna privada JasperLAX','JasperLAX 貸切 Sienna','JasperLAX 전용 Sienna'],
 shuttle:['Shared shuttle','共享接驳班车','Transporte compartido','乗合シャトル','합승 셔틀'],
 comparisonNote:['Shared shuttle services vary by operator. For a family of 4 on a Los Angeles route from $99, that’s about $25 per person.','共享接驳服务因运营商而异。洛杉矶路线每车 $99 起，四人家庭平均约每人 $25。','Los servicios compartidos varían. En una ruta de Los Angeles desde $99, una familia de 4 paga unos $25 por persona.','乗合サービスは会社により異なります。ロサンゼルス路線 $99〜なら4人家族で1人約 $25。','합승 서비스는 업체마다 다릅니다. 로스앤젤레스 $99부터 노선은 4인 가족 기준 1인 약 $25입니다.'],
 reviewTitle:['5.0★ on Google · What travelers say','Google 5.0★ · 旅客怎么说','5.0★ en Google · Lo que dicen los viajeros','Google 5.0★ · お客様の声','Google 5.0★ · 고객 후기'],
 reviewNote:['7 Google ratings for Jasper Limousine Service, the company behind JasperLAX. Showing reviews with text.','JasperLAX 所属 Jasper Limousine Service 的 7 条 Google 评分，以下展示有文字的评价。','7 valoraciones de Google de Jasper Limousine Service, la empresa de JasperLAX. Mostramos las que tienen texto.','JasperLAX を運営する Jasper Limousine Service の Google 評価7件。本文のある口コミを掲載しています。','JasperLAX 운영사 Jasper Limousine Service의 Google 평점 7개 중 글이 있는 후기를 표시합니다.'],
 about:['JasperLAX is the airport-transfer service of Jasper Limousine Service, a licensed Los Angeles chauffeur company based in San Marino, CA. We do one thing well: private Toyota Sienna rides to and from LAX.','JasperLAX 是 Jasper Limousine Service 的机场接送服务。我们位于加州 San Marino，持牌经营洛杉矶专车服务，专注 Toyota Sienna 私人 LAX 往返接送。','JasperLAX es el servicio de aeropuerto de Jasper Limousine Service, empresa de chóferes con licencia y sede en San Marino, California. Nos centramos en traslados privados Toyota Sienna a y desde LAX.','JasperLAX は、カリフォルニア州 San Marino を拠点とする認可事業者 Jasper Limousine Service の空港送迎サービスです。Toyota Sienna による LAX 貸切送迎を専門としています。','JasperLAX는 캘리포니아 San Marino 소재 허가 운송업체 Jasper Limousine Service의 공항 이동 서비스입니다. Toyota Sienna LAX 전용 왕복 이동에 집중합니다.'],
 upgrade:['For sedan, Cadillac Escalade or larger-group options, visit JasperLAXelite.com.','轿车、Cadillac Escalade 或团队用车，请访问 JasperLAXelite.com。','Para sedanes, Cadillac Escalade o grupos, visita JasperLAXelite.com.','セダン、Cadillac Escalade、団体送迎は JasperLAXelite.com へ。','세단, Cadillac Escalade 또는 단체 이동은 JasperLAXelite.com에서 확인하세요.'],
 notFound:['This page took a wrong turn.','这个页面走错路了。','Esta página tomó un desvío.','ページが道に迷ったようです。','이 페이지가 길을 잘못 들었네요.'],
 notFoundText:['Your ride to LAX is still one click away.','你的 LAX 接送，仍然一键可达。','Tu traslado a LAX sigue a un clic.','LAX への送迎予約はこちらから。','LAX 이동 예약은 여전히 클릭 한 번이면 됩니다.'],
 waitDetails:['How waiting time works','等待时间如何计算','Cómo funciona la espera','待機時間について','대기 시간 안내'],
 bufferTitle:['Flight type / free waiting / with a 30-minute buffer','航班类型／免费等待／设置 30 分钟缓冲','Tipo de vuelo / espera gratis / margen de 30 minutos','便の種類／無料待機／30分の余裕時間','항공편 / 무료 대기 / 30분 버퍼 설정'],
 domestic:['Domestic · 30 min · driver arrives 30 min after landing, then waits 30 min free.','国内 · 30 分钟 · 司机落地后 30 分钟到场，再免费等候 30 分钟。','Nacional · 30 min · llega 30 min tras aterrizar y espera otros 30 min gratis.','国内線・30分：着陸30分後に到着、その後30分無料待機。','국내선 · 30분 · 착륙 30분 후 도착, 이후 30분 무료 대기.'],
 international:['International · 60 min · driver arrives 30 min after landing, then waits 60 min free.','国际 · 60 分钟 · 司机落地后 30 分钟到场，再免费等候 60 分钟。','Internacional · 60 min · llega 30 min tras aterrizar y espera otros 60 min gratis.','国際線・60分：着陸30分後に到着、その後60分無料待機。','국제선 · 60분 · 착륙 30분 후 도착, 이후 60분 무료 대기.'],
 waitNote:['Waiting begins at actual landing unless a buffer is agreed. The driver does not wait at the airport before the buffer ends. Extra waiting: $15 per 15 minutes.','未约定缓冲时间时，免费等待从实际落地开始。设置缓冲后，司机不会提前到机场待命。超时每 15 分钟 $15。','La espera empieza al aterrizar, salvo margen acordado. El conductor no espera antes de que termine el margen. Espera adicional: $15 cada 15 min.','余裕時間の指定がなければ実際の着陸から待機を計算します。指定時はその終了前に待機しません。延長は15分ごと $15。','버퍼 미설정 시 실제 착륙부터 대기를 계산합니다. 버퍼 종료 전에는 공항에서 대기하지 않습니다. 추가 대기 15분당 $15.']
};
const langs=['en','zh','es','ja','ko'];
export const cv=(key,lang='en')=>conversionRows[key][langs.indexOf(lang)]||conversionRows[key][0];
export const bookLabel=(lang='en',price=99)=>({en:`Book Now – From $${price}`,zh:`立即预订 – $${price} 起`,es:`Reservar – Desde $${price}`,ja:`今すぐ予約 – $${price}〜`,ko:`지금 예약 – $${price}부터`}[lang]);
export const routeCatalog={
 'los-angeles-lax':['Los Angeles',99],'orange-county-lax':['Orange County',119],'san-bernardino-lax':['San Bernardino',129],'riverside-lax':['Riverside',129], 'anaheim-lax':['Disneyland',119], 'sna-disneyland':['Disneyland',99], 'san-diego-lax':['Downtown San Diego',339], 'irvine-lax':['Irvine',119], 'pasadena-lax':['Pasadena',99],'downtown-la-lax':['Downtown Los Angeles',99],'hollywood-lax':['Hollywood',99],'santa-monica-lax':['Santa Monica',99],'long-beach-lax':['Long Beach',99],'beverly-hills-lax':['Beverly Hills',99], 'rancho-cucamonga-lax':['Rancho Cucamonga',129],'ontario-lax':['Ontario',129],'chino-lax':['Chino',129],'upland-lax':['Upland',129],'chino-hills-lax':['Chino Hills',129]
};
export function routeInfo(path){return routeCatalog[path.split('/').filter(Boolean).at(-1)]}
export function pageFare(path){return areaRoutes[path]?.fare||routeInfo(path)?.[1]||(path==='/tour-charter/'?480:99)}
export function routeHeading(path,lang='en'){
 const info=routeInfo(path);
 if(!info)return '';
 const airport=path.includes('sna-')?'SNA':'LAX';
 const city=path.includes('anaheim')?({en:'Anaheim and Disneyland',zh:'Anaheim 和 Disneyland',ja:'Anaheim・Disneyland',es:'Anaheim y Disneyland',ko:'Anaheim 및 Disneyland'})[lang]:
  path.includes('san-diego')?({en:'San Diego',zh:'圣地亚哥',es:'San Diego',ja:'サンディエゴ',ko:'샌디에이고'})[lang]:info[0];
 const pair=(path.includes('anaheim')||airport==='SNA')?airport+' ↔ '+city:city+' ↔ '+airport;
 return {en:pair+' Private Car Service',zh:pair+' 私人专车接送',es:'Traslado privado '+pair,ja:pair+' 貸切送迎',ko:pair+' 전용 차량'}[lang];
}
export function routeMeta(path,lang='en'){const info=routeInfo(path);if(!info)return;const [city,price]=info;const title=lang==='en' && path==='/routes/anaheim-lax/'?'LAX to Anaheim & Disneyland Car Service':path==='/routes/san-diego-lax/'?cv('sanDiegoHeading',lang):path==='/routes/anaheim-lax/'?cv('anaheimHeading',lang):routeHeading(path,lang);let full=title+` from $${price} | JasperLAX`;if(lang!=='en')full=title+` · $${price} | JasperLAX`;if(full.length>60 && !['/routes/anaheim-lax/','/routes/san-diego-lax/'].includes(path))full=full.replace(' | JasperLAX','');const airport=path.includes('sna-disneyland')?'SNA':'LAX';const descriptions={en:`Private ${city}–${airport} car service from $${price} per vehicle. Toyota Sienna for up to 6 — no shared rides. Parking & tolls included. Book online.`,zh:`${city} 往返 ${airport} 私人专车，每车 $${price} 起。Toyota Sienna 最多6人，整车独享不拼车。含停车费和过路费，在线预订。`,es:`${city}–${airport} desde $${price} por vehículo. Sienna privada hasta 6 pasajeros, sin compartir. Aparcamiento y peajes incluidos. Reserva online.`,ja:`${city} ⇄ ${airport} 貸切送迎、1台 $${price}〜。Sienna 最大6名、相乗りなし。駐車料金・通行料込み。オンライン予約。`,ko:`${city} ↔ ${airport} 차량당 $${price}부터. 최대 6명 Sienna 전용 이동, 합승 없음. 주차비·통행료 포함. 온라인 예약.`};const regional={
 'Los Angeles':'Los Angeles to LAX private car from $99 per vehicle. Plan your hotel or Union Station pickup and book a Toyota Sienna online.',
 'San Bernardino':'San Bernardino to LAX from $129 per vehicle. Check pickup times for Redlands and the Inland Empire, then book your private Sienna.',
 'Orange County':'Orange County to LAX private car from $119 per vehicle. Check travel times from the coast or Irvine and book online or via WhatsApp.'
};
if(regional[city]){
 const local={
  en:regional[city],
  zh:city+' 往返 LAX 私人接送，单程每车 $'+price+' 起。查看各区车程、上车地点和出发建议，在线预订或通过 WhatsApp 询价。',
  es:'Traslado privado de '+city+' a LAX desde $'+price+' por vehículo. Consulta tiempos y puntos de recogida. Reserva en línea o pide precio por WhatsApp.',
  ja:city+' と LAX 間の貸切送迎は片道1台 $'+price+'〜。地区別の所要時間や乗車場所を確認し、オンラインで予約できます。',
  ko:city+' 지역과 LAX 간 전용 차량 편도 $'+price+'부터. 지역별 소요 시간과 탑승 장소를 확인하고 온라인으로 예약하세요.'
 };
 return {title:full,description:local[lang]};
}
return {title:full,description:descriptions[lang]};}
export const faqConversion=[
 [['Is this a shared shuttle?','这是拼车吗？','¿Es un transporte compartido?','相乗り送迎ですか？','합승 셔틀인가요?'],['No. You get the whole vehicle — only your group rides, with no extra stops.','不是。整车由你的同行人员独享，不拼车、不绕路。','No. Todo el vehículo es para tu grupo, sin paradas ajenas.','いいえ。車両はお客様のグループ専用で、ほかのお客様のための立ち寄りはありません。','아니요. 차량 전체를 일행만 이용하며 다른 승객을 위한 경유는 없습니다.']],
 [['Is the price per person?','价格按人头计算吗？','¿El precio es por persona?','料金は1人あたりですか？','1인당 요금인가요?'],['No, it’s per vehicle. Up to 6 passengers pay the same vehicle fare.','不是，按整车收费。最多6人共享同一整车车费。','No, es por vehículo. Hasta 6 pasajeros comparten la misma tarifa.','いいえ、車両1台の料金です。最大6名まで同じ車両料金でご利用いただけます。','아니요, 차량당 요금입니다. 최대 6명이 같은 차량 요금으로 이용합니다.']],
 [['Are you licensed?','你们有经营许可吗？','¿Tienen licencia?','営業許可はありますか？','운송 허가가 있나요?'],['Yes. Jasper Limousine Service holds CPUC permit TCP 47731.','有，Jasper Limousine Service 持有 CPUC TCP 47731 许可。','Sí. Jasper Limousine Service tiene el permiso CPUC TCP 47731.','はい。Jasper Limousine Service は CPUC TCP 47731 の許可を取得しています。','네. Jasper Limousine Service는 CPUC TCP 47731 허가를 보유하고 있습니다.']]
];
export const fareAnswer=['Prices are per vehicle, one way, parking & tolls included: Los Angeles from $99 · Orange County and Disneyland/Anaheim from $119 · San Bernardino & Riverside from $129 · SNA to Disneyland from $99 · Downtown San Diego from $339. Review your exact price before you pay.','单程整车价，含停车费和过路费：洛杉矶 $99 起，橙县及迪士尼/Anaheim $119 起，圣贝纳迪诺及河滨 $129 起，SNA 往返迪士尼 $99 起，圣地亚哥市中心 $339 起。付款前核对最终价格。','Tarifas por vehículo y trayecto con aparcamiento y peajes: Los Angeles $99, Orange County y Disneyland/Anaheim $119, San Bernardino y Riverside $129, SNA–Disneyland $99, centro de San Diego $339. Precios desde; revisa el total antes de pagar.','1台・片道、駐車料金・通行料込み。ロサンゼルス $99〜、オレンジ郡・Disneyland/Anaheim $119〜、サンバーナーディーノ・リバーサイド $129〜、SNA–Disneyland $99〜、サンディエゴ中心部 $339〜。お支払い前に総額をご確認ください。','차량당 편도 요금, 주차비·통행료 포함: 로스앤젤레스 $99부터, 오렌지·Disneyland/Anaheim $119부터, 샌버너디노·리버사이드 $129부터, SNA–Disneyland $99부터, 샌디에이고 다운타운 $339부터. 결제 전 최종 요금을 확인하세요.'];
