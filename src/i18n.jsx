import {cv,bookLabel,conversionRows,faqConversion,fareAnswer} from './conversion-copy.js';
import {feeCopy} from './fee-copy.js';
import {airportCopy} from './airport-copy.js';
import {Children,createContext,cloneElement,isValidElement} from 'react';
export const languages=[['en','EN','English'],['zh','中文','简体中文'],['es','ES','Español'],['ja','日本語','日本語'],['ko','한국어','한국어']];
export const LanguageContext=createContext('en');
export const PagePathContext=createContext('/');
export function parseLocale(path='/'){const parts=path.split('/').filter(Boolean);const lang=languages.some(([code])=>code===parts[0])?parts.shift():'en';return {lang,path:'/'+parts.join('/')+(parts.length?'/':'')};}
export const localePath=(path,lang)=>lang==='en'?path:`/${lang}${path}`;
const dictionary={};
const add=(en,zh,es,ja,ko)=>dictionary[en]={zh,es,ja,ko};
add('Routes','路线','Rutas','ルート','노선');
add('Private Toyota Sienna airport transfers','Toyota Sienna 私人机场接送','Traslados privados Toyota Sienna','Toyota Sienna のプライベート空港送迎','Toyota Sienna 전용 공항 이동');
add('to and from LAX in Los Angeles, Orange County,','往返 LAX，服务洛杉矶、橙县、','entre LAX y Los Ángeles, Orange County,','LAX とロサンゼルス、オレンジ郡、','LAX 왕복: 로스앤젤레스, 오렌지 카운티,');
add('San Bernardino, and Riverside.','圣贝纳迪诺和河滨地区。','San Bernardino y Riverside.','サンバーナーディーノ、リバーサイド。','샌버너디노 및 리버사이드.');
add('Home','首页','Inicio','ホーム','홈');
add('Our Sienna','Sienna 图片','Nuestra Sienna','Sienna の写真','Sienna 사진');
add('Q&A','常见问题','Preguntas','よくある質問','자주 묻는 질문');
add('Book','预订','Reservar','予約','예약');
add('Book your ride','预订接送','Reserva tu viaje','送迎を予約','차량 예약');
add('From ','起价 ','Desde ','最低料金 ','시작 요금 ');
add('LAX,','LAX，','LAX,','LAX、','LAX,');
add('without the fuss.','轻松往返。','sin complicaciones.','スムーズに。','편안한 공항 이동.');
add('Private Toyota Sienna transfers','Toyota Sienna 私人接送','Traslados privados en Toyota Sienna','Toyota Sienna のプライベート送迎','Toyota Sienna 전용 차량 이동');
add(' to and from LAX.','，往返 LAX。',' hacia y desde LAX.','で LAX へ、LAX から。','으로 LAX 왕복.');
add('Final quote confirmed before booking.','预订前确认最终报价。','Cotización final antes de reservar.','予約前に最終料金をご案内します。','예약 전에 최종 견적을 확인하세요.');
add('Find your route.','找到你的路线。','Encuentra tu ruta.','ルートを選ぶ。','이동 노선을 선택하세요.');
add('Starting rates. Final quote depends on your trip.','以上为起价，最终报价取决于行程。','Tarifas desde. La cotización depende del viaje.','表示は最低料金です。最終料金は行程によって異なります。','시작 요금입니다. 최종 견적은 일정에 따라 달라집니다.');
add('TO / FROM LAX','往返 LAX','HACIA / DESDE LAX','LAX 発着','LAX 왕복');
add('TO / FROM SNA','往返 SNA','HACIA / DESDE SNA','SNA 発着','SNA 왕복');
add('Los Angeles','洛杉矶','Los Ángeles','ロサンゼルス','로스앤젤레스');
add('Orange County','橙县','Orange County','オレンジ郡','오렌지 카운티');
add('San Bernardino','圣贝纳迪诺','San Bernardino','サンバーナーディーノ','샌버너디노');
add('Riverside','河滨地区','Riverside','リバーサイド','리버사이드');
add('View all routes','查看所有路线','Ver todas las rutas','すべてのルート','전체 노선 보기');
add('ONE VEHICLE. YOUR AIRPORT RIDE.','专注 Sienna，轻松接送。','UN VEHÍCULO. TU TRASLADO AL AEROPUERTO.','Sienna で、空港送迎。','Sienna로 편안한 공항 이동.');
add('Meet your Sienna.','认识你的 Sienna。','Conoce tu Sienna.','Sienna をご紹介。','Sienna를 만나보세요.');
add('One vehicle. A simpler airport ride.','一种车型，更简单的机场接送。','Un vehículo. Un traslado más sencillo.','一つの車種で、シンプルな空港送迎。','한 가지 차량으로 더 간편한 공항 이동.');
add('Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Traveling heavy? Text us a photo of your bags. Its spacious, flexible interior suits most travel needs.','最多 6 位乘客。行李：2–3 人可放 6–8 件，4–6 人可放 4–6 件。行李特别多？拍照发给我们确认。','Hasta 6 pasajeros. Equipaje: 2–3 pasajeros, 6–8 maletas; 4–6 pasajeros, 4–6 maletas. ¿Mucho equipaje? Envíanos una foto para confirmarlo. Su interior amplio y flexible se adapta a la mayoría de los viajes.','定員は最大6名です。荷物は2–3名で6–8個、4–6名で4–6個が目安です。荷物が多い場合は写真を送ってご確認ください。広く柔軟な車内空間で、さまざまな移動ニーズに対応します。','최대 6명 탑승. 수하물은 2–3명일 때 6–8개, 4–6명일 때 4–6개입니다. 짐이 많다면 사진을 보내 확인해 주세요. 넓고 유연한 실내 공간으로 대부분의 이동 수요를 충족합니다.');
add('Professional chauffeurs. Professional service.','职业司机，专业服务。','Chóferes profesionales. Servicio profesional.','プロのドライバーによる、確かなサービス。','전문 운전기사, 전문적인 서비스.');
add('Private Toyota Sienna airport transfers.','Toyota Sienna 私人机场接送。','Traslados privados al aeropuerto en Toyota Sienna.','Toyota Sienna のプライベート空港送迎。','Toyota Sienna 전용 공항 이동.');
add('Exterior','外观','Exterior','外観','외관');
add('Interior','内饰','Interior','内装','실내');
add('Front three-quarter view','前侧外观','Vista frontal lateral','斜め前から','전면 측면');
add('Rear three-quarter view','后侧外观','Vista trasera lateral','斜め後ろから','후면 측면');
add('On the road','行驶外观','En carretera','走行イメージ','주행 모습');
add('Front cabin','前排空间','Cabina delantera','前席','앞좌석');
add('Cabin panorama','内饰全景','Vista panorámica del interior','車内全景','실내 파노라마');
add('Business travel','商务出行','Viajes de negocios','ビジネス移動','비즈니스 이동');
add('Family travel','家庭出行','Viajes en familia','家族での移動','가족 이동');
add('Illustrative and Toyota reference images. Vehicle year, color and trim may vary.','场景示意及 Toyota 参考图片，车辆年份、颜色及配置可能不同。','Imágenes ilustrativas y de referencia de Toyota. El año, color y acabado pueden variar.','イメージ画像と Toyota の参考写真です。年式・色・仕様は異なる場合があります。','연출 이미지 및 Toyota 참고 사진입니다. 연식, 색상, 사양은 다를 수 있습니다.');
add('Passenger seating','乘客座椅','Asientos de pasajeros','後部座席','승객 좌석');
add('Dashboard','仪表台','Tablero','ダッシュボード','대시보드');
add('Luggage space','后备箱行李空间','Espacio para equipaje','荷室スペース','수하물 공간');
add('How much complimentary waiting time is included?','接机包含多久的免费等待时间？','¿Cuánto tiempo de espera gratuito se incluye?','空港送迎の無料待機時間は？','공항 픽업 무료 대기 시간은 얼마나 되나요?');
add('Airport pickups include 30 minutes of complimentary waiting for domestic flights and 60 minutes for international flights, starting from the actual landing time.','接机免费等待时间从航班实际落地时间开始计算：国内航班 30 分钟，国际航班 60 分钟。','La espera gratuita comienza con el aterrizaje real: 30 minutos para vuelos nacionales y 60 para internacionales.','実際の着陸時刻から、国内線は30分、国際線は60分の無料待機時間が含まれます。','실제 착륙 시간부터 국내선은 30분, 국제선은 60분의 무료 대기가 포함됩니다.');
add('Can I add buffer time after landing?','可以设置落地后的 buffer time 吗？','¿Puedo añadir tiempo de margen después de aterrizar?','着陸後の余裕時間を設定できますか？','착륙 후 여유 시간(buffer time)을 설정할 수 있나요?');
add('Yes. You can arrange buffer time when booking to allow more time for immigration and baggage collection. Your agreed buffer time is included before additional waiting charges begin. Tell us how much time you need when planning your pickup.','可以。预订时可设置 buffer time，为入境检查和领取行李预留时间。超时等待费将在免费等待时间及约定的缓冲时间结束后开始计算。安排接机时请注明所需时长。','Sí. Al reservar puedes acordar un margen para inmigración y recogida de equipaje. Los cargos adicionales comienzan después de la espera gratuita y del margen acordado. Indica cuánto tiempo necesitas.','予約時に、入国審査や荷物受取のための余裕時間を設定できます。無料待機時間と事前に合意した余裕時間が終わった後に追加料金が発生します。必要な時間をお知らせください。','예약 시 입국 심사와 수하물 수령을 위한 여유 시간을 협의할 수 있습니다. 무료 대기와 합의한 여유 시간이 끝난 후 추가 요금이 발생합니다. 필요한 시간을 알려주세요.');
add('How much does additional waiting cost?','超过免费等待时间如何收费？','¿Cuánto cuesta la espera adicional?','追加待機料金はいくらですか？','추가 대기 요금은 얼마인가요?');
add('After your complimentary waiting period and any agreed buffer time, additional waiting costs $15 per 15 minutes.','免费等待时间及约定的 buffer time 结束后，每 15 分钟收取 $15 等待费。','Después de la espera gratuita y cualquier margen acordado, la espera adicional cuesta $15 por cada 15 minutos.','無料待機時間と合意した余裕時間の終了後、15分ごとに$15の追加待機料金がかかります。','무료 대기와 합의한 여유 시간이 끝나면 15분마다 $15의 추가 대기 요금이 부과됩니다.');
add('What happens if my flight is delayed?','航班延误怎么办？','¿Qué pasa si mi vuelo se retrasa?','フライトが遅延した場合は？','항공편이 지연되면 어떻게 되나요?');
add('Your chauffeur monitors your flight arrival to coordinate pickup. Complimentary waiting starts from actual landing, rather than the scheduled arrival time. Contact us if your flight or itinerary changes.','司机会关注航班到达情况，协调接机。免费等待从实际落地时间开始，而非原定到达时间。若航班或行程变更，请联系我们。','Tu chófer sigue la llegada del vuelo para coordinar la recogida. La espera gratuita comienza con el aterrizaje real. Avísanos si cambia tu vuelo o itinerario.','ドライバーは到着状況を確認してお迎えを調整します。無料待機は予定時刻ではなく実際の着陸時刻から始まります。便や行程の変更はご連絡ください。','운전기사가 항공편 도착 상황을 확인해 픽업을 조율합니다. 무료 대기는 예정 시간이 아닌 실제 착륙부터 시작합니다. 항공편이나 일정이 바뀌면 연락해 주세요.');
add('How many passengers and bags can the Sienna carry?','Sienna 可以承载多少乘客和行李？','¿Cuántos pasajeros y maletas caben en la Sienna?','Sienna の乗車人数と荷物の容量は？','Sienna에 승객과 수하물을 얼마나 실을 수 있나요?');
add('What details should I provide for my airport transfer?','预订机场接送需要提供哪些信息？','¿Qué datos debo facilitar para el traslado?','空港送迎にはどの情報が必要ですか？','공항 이동 예약에 어떤 정보가 필요한가요?');
add('Share your travel date, pickup and drop-off addresses, passenger count and luggage details. For airport pickups, include your flight number and any requested buffer time.','请提供出行日期、上下车地址、乘客人数和行李信息。接机还需提供航班号及所需的 buffer time。','Facilita fecha, direcciones de recogida y destino, número de pasajeros y equipaje. Para recogidas en aeropuerto, añade el número de vuelo y el margen solicitado.','日付・乗降場所・人数・荷物の詳細をお知らせください。空港お迎えの場合は便名と希望する余裕時間も必要です。','날짜, 승하차 주소, 승객 수와 수하물 정보를 알려주세요. 공항 픽업 시 항공편 번호와 원하는 여유 시간도 제공해 주세요.');
add('How do I know my reservation is confirmed?','如何确认预订已经成功？','¿Cómo sé que mi reserva está confirmada?','予約が確定したか確認するには？','예약 확정 여부는 어떻게 확인하나요?');
add('A quote request alone does not confirm a reservation. Make sure you have received a booking confirmation and reviewed your pickup details before traveling. Contact JasperLAX if you need help confirming your trip.','询价不等于预订成功。出行前请确认已收到预订确认信息，并核对接送详情。如需协助确认行程，请联系 JasperLAX。','Solicitar una cotización no confirma una reserva. Antes de viajar, comprueba que recibiste la confirmación y revisa los datos de recogida. Contacta a JasperLAX si necesitas ayuda.','見積もり依頼だけでは予約は確定しません。出発前に予約確認を受け取り、乗降の詳細をご確認ください。不明な点は JasperLAX にお問い合わせください。','견적 요청만으로 예약이 확정되지는 않습니다. 출발 전에 예약 확인을 받았는지 확인하고 픽업 정보를 검토하세요. 도움이 필요하면 JasperLAX에 문의하세요.');
add('Toyota reference photos. Model year, color and trim may vary.','Toyota 车型参考图片，年份、颜色及配置可能不同。','Fotos de referencia de Toyota. El año, color y acabado pueden variar.','Toyota の参考写真です。年式・色・仕様は異なる場合があります。','Toyota 참고 사진입니다. 연식, 색상, 사양은 다를 수 있습니다.');
add('How booking works.','如何预订。','Cómo reservar.','予約の流れ。','예약 방법.');
add('Enter your trip','填写行程','Indica tu viaje','行程を伝える','일정 입력');
add('Share your pickup or drop-off location, date, and time.','提供上下车地点、日期和时间。','Comparte el lugar, la fecha y la hora.','乗降場所・日付・時間をお知らせください。','승하차 장소, 날짜, 시간을 알려주세요.');
add('Review your quote','确认报价','Revisa la cotización','見積もりを確認','견적 확인');
add('Confirm your rate and trip details before booking.','预订前确认价格和行程详情。','Confirma la tarifa y los detalles antes de reservar.','予約前に料金と行程をご確認ください。','예약 전 요금과 일정 정보를 확인하세요.');
add('Complete your reservation.','完成预订。','Completa tu reserva.','予約を完了する。','예약 완료.');
add('Questions','出发前','Preguntas','ご乗車前の','탑승 전');
add(' before your ride?','有问题？',' antes de viajar?','ご質問は？',' 궁금한 점은?');
add('Questions before your ride?','出发前有问题？','¿Preguntas antes de viajar?','ご乗車前のご質問は？','탑승 전 궁금한 점은?');
add('A few answers before you go.','出发前，你可能想知道。','Respuestas antes de salir.','出発前にご確認ください。','출발 전에 확인하세요.');
add('View all questions','查看所有问题','Ver todas las preguntas','すべての質問','전체 질문 보기');
add('Which areas do you serve?','服务哪些地区？','¿Qué zonas cubren?','対応エリアは？','어느 지역에서 이용할 수 있나요?');
add('What vehicle will I ride in?','接送使用什么车型？','¿En qué vehículo viajaré?','車種は何ですか？','어떤 차량을 이용하나요?');
add('Do you offer rides both to and from LAX?','可以往返 LAX 吗？','¿Ofrecen viajes hacia y desde LAX?','LAX 往復に対応していますか？','LAX 왕복 이용이 가능한가요?');
add('How much does a ride cost?','接送费用是多少？','¿Cuánto cuesta el traslado?','料金はいくらですか？','요금은 얼마인가요?');
add('How do I book?','如何预订？','¿Cómo reservo?','予約方法は？','어떻게 예약하나요?');
add('Can I book a different vehicle?','可以预订其他车型吗？','¿Puedo reservar otro vehículo?','別の車種を予約できますか？','다른 차량을 예약할 수 있나요?');
add('JasperLAX offers Toyota Sienna transfers to and from LAX in Los Angeles, Orange County, San Bernardino, and Riverside.','JasperLAX 提供洛杉矶、橙县、圣贝纳迪诺、河滨地区往返 LAX 的 Toyota Sienna 接送。','JasperLAX ofrece traslados en Toyota Sienna entre LAX y Los Ángeles, Orange County, San Bernardino y Riverside.','JasperLAX はロサンゼルス、オレンジ郡、サンバーナーディーノ、リバーサイドと LAX 間の Toyota Sienna 送迎を提供します。','JasperLAX는 로스앤젤레스, 오렌지 카운티, 샌버너디노, 리버사이드와 LAX 간 Toyota Sienna 이동 서비스를 제공합니다.');
add('JasperLAX offers Toyota Sienna airport transfers. For a Cadillac Escalade or group transportation, explore the options at JasperLAXelite.com.','JasperLAX 专注 Toyota Sienna 机场接送。凯雷德或团队出行请查看 JasperLAXelite.com。','JasperLAX ofrece traslados en Toyota Sienna. Para Cadillac Escalade o grupos, visita JasperLAXelite.com.','JasperLAX は Toyota Sienna の空港送迎を提供します。Cadillac Escalade や団体送迎は JasperLAXelite.com をご覧ください。','JasperLAX는 Toyota Sienna 공항 이동을 제공합니다. Cadillac Escalade 및 단체 이동은 JasperLAXelite.com에서 확인하세요.');
add('Yes. JasperLAX serves trips to LAX and pickups from LAX within our service areas.','可以。服务地区内可预订送往 LAX 或从 LAX 接机。','Sí. Ofrecemos traslados a LAX y recogidas en LAX dentro de nuestras zonas de servicio.','はい。対応エリアから LAX への送迎、LAX からのお迎えに対応します。','네. 서비스 지역에서 LAX로 이동하거나 LAX에서 픽업할 수 있습니다.');
add('Los Angeles rides start at $99, Orange County at $119, and San Bernardino and Riverside at $129. Contact us with your trip details for a final quote.','洛杉矶 $99 起，橙县 $119 起，圣贝纳迪诺及河滨地区 $129 起。请提供行程详情以获取最终报价。','Los Ángeles desde $99, Orange County desde $119, San Bernardino y Riverside desde $129. Contáctanos con los detalles para una cotización final.','ロサンゼルス $99〜、オレンジ郡 $119〜、サンバーナーディーノ・リバーサイド $129〜。最終見積もりは行程をお知らせください。','로스앤젤레스 $99부터, 오렌지 카운티 $119부터, 샌버너디노 및 리버사이드 $129부터입니다. 최종 견적은 일정 정보를 보내주세요.');
add('Contact JasperLAX on WhatsApp to discuss your trip. Online booking will be available through our dedicated booking portal when it launches.','通过 WhatsApp 联系 JasperLAX 咨询行程。独立在线预订平台上线后可直接预订。','Contacta a JasperLAX por WhatsApp. Las reservas en línea estarán disponibles cuando lancemos nuestro portal dedicado.','WhatsApp で JasperLAX にご相談ください。専用予約サイトの公開後、オンライン予約が可能になります。','WhatsApp으로 JasperLAX에 문의하세요. 전용 예약 사이트가 열리면 온라인 예약을 이용할 수 있습니다.');
add('For Cadillac Escalade and group transportation options, visit JasperLAXelite.com. JasperLAX focuses on Toyota Sienna airport transfers.','凯雷德与团队用车请访问 JasperLAXelite.com。JasperLAX 专注 Toyota Sienna 机场接送。','Para Cadillac Escalade y grupos, visita JasperLAXelite.com. JasperLAX se centra en Toyota Sienna.','Cadillac Escalade や団体送迎は JasperLAXelite.com へ。JasperLAX は Toyota Sienna の空港送迎に特化しています。','Cadillac Escalade 및 단체 이동은 JasperLAXelite.com을 방문하세요. JasperLAX는 Toyota Sienna 공항 이동에 집중합니다.');
add('Need more than a Sienna?','需要升级你的 ride？','¿Necesitas más que una Sienna?','別の車種をお探しですか？','다른 차량이 필요하신가요?');
add('Upgrade your ride with a Cadillac Escalade. Traveling with a group? Discover more vehicle options at JasperLAXelite.com.','需要凯雷德来升级你的 ride？有团队出行需求？我们在 JasperLAXelite.com 为您提供更多选择。','Mejora tu viaje con un Cadillac Escalade. ¿Viajas en grupo? Descubre más opciones en JasperLAXelite.com.','Cadillac Escalade で送迎をアップグレード。団体での移動にも、JasperLAXelite.com でさらに多くの車種をご案内します。','Cadillac Escalade로 차량을 업그레이드하세요. 단체 이동이 필요하신가요? JasperLAXelite.com에서 더 다양한 차량을 확인하세요.');
add('Explore more rides','更多用车选择','Ver más vehículos','その他の車種','다른 차량 보기');
add('Explore','了解更多','Explorar','ご案内','둘러보기');
add('Support','帮助','Ayuda','サポート','지원');
add('About','关于我们','Nosotros','会社案内','소개');
add('Contact','联系我们','Contacto','お問い合わせ','문의');
add('Policies','服务政策','Políticas','サービス規定','서비스 정책');
add('Privacy','隐私','Privacidad','プライバシー','개인정보');
add('LAX pickup guide','LAX 接机指南','Guía de recogida en LAX','LAX お迎えガイド','LAX 픽업 안내');
add('Chat with us','在线咨询','Chatea con nosotros','チャットで相談','채팅 문의');
add('Chat on WhatsApp','WhatsApp 咨询','Chatea por WhatsApp','WhatsApp で相談','WhatsApp 문의');
add('LET’S PLAN YOUR TRIP','一起安排行程','PLANIFIQUEMOS TU VIAJE','行程のご相談','일정을 계획해 보세요');
add('Your airport ride starts here.','机场接送，从这里开始。','Tu traslado comienza aquí.','空港送迎のご相談はこちら。','공항 이동은 여기서 시작됩니다.');
add('Our dedicated online booking portal is coming soon. For now, chat with JasperLAX about your pickup location, destination, date, and time.','独立在线预订平台即将上线。现在可通过 WhatsApp 告知 JasperLAX 上车地点、目的地、日期及时间。','Nuestro portal de reservas llegará pronto. Por ahora, consulta con JasperLAX el lugar de recogida, destino, fecha y hora.','専用オンライン予約サイトは準備中です。乗車場所・目的地・日付・時間を JasperLAX にご相談ください。','전용 온라인 예약 사이트를 준비 중입니다. 현재는 JasperLAX에 픽업 장소, 목적지, 날짜 및 시간을 알려주세요.');
add('+1 (626) 704-2786 · Rates confirmed before booking.','+1 (626) 704-2786 · 预订前确认报价。','+1 (626) 704-2786 · Tarifa confirmada antes de reservar.','+1 (626) 704-2786 · 予約前に料金確認。','+1 (626) 704-2786 · 예약 전 요금 확인.');
add('PRIVATE TOYOTA SIENNA TRANSFERS','TOYOTA SIENNA 私人接送','TRASLADOS PRIVADOS TOYOTA SIENNA','TOYOTA SIENNA プライベート送迎','TOYOTA SIENNA 전용 이동');
add('Airport rides to and from LAX across four Southern California service areas.','服务南加州四个地区，往返 LAX。','Traslados a LAX desde cuatro zonas del sur de California.','南カリフォルニアの4地域と LAX 間の空港送迎。','남부 캘리포니아 4개 지역에서 LAX 왕복 이동.');
add('Plan your airport ride.','安排机场接送。','Planifica tu traslado.','空港送迎を計画。','공항 이동을 계획하세요.');
add('Share your exact pickup and drop-off addresses, travel date, time, and flight details with JasperLAX so we can discuss your trip. Rates and service details are confirmed before you book.','请提供准确上下车地址、日期、时间和航班信息。预订前我们会确认报价及服务详情。','Comparte las direcciones exactas, fecha, hora y vuelo. Confirmaremos la tarifa y los detalles antes de reservar.','乗降住所・日付・時間・便名をお知らせください。予約前に料金とサービス内容を確認します。','정확한 승하차 주소, 날짜, 시간, 항공편을 알려주세요. 예약 전에 요금과 서비스 정보를 확인합니다.');
add('Ask about this route','咨询这条路线','Consulta esta ruta','このルートを相談','이 노선 문의');
add('Explore the vehicle','查看车辆图片','Ver el vehículo','車両を見る','차량 보기');
add('Plan your LAX pickup','安排 LAX 接机','Planifica tu recogida en LAX','LAX のお迎えを計画','LAX 픽업 계획');
add('Other service areas.','其他服务地区。','Otras zonas de servicio.','その他の対応エリア。','다른 서비스 지역.');
add('One vehicle. A simpler airport ride. Browse exterior and interior photos, then plan your trip.','一种车型，简单接送。查看外观和内饰图片，安排你的行程。','Un vehículo, un traslado sencillo. Mira las fotos y planifica tu viaje.','一つの車種でシンプルな送迎。外観・内装の写真から行程をご検討ください。','한 가지 차량으로 간편한 이동. 외관과 실내 사진을 보고 일정을 계획하세요.');
add('Your trip, your details.','确认你的行程需求。','Tu viaje, tus detalles.','行程とご要望。','일정과 요청사항.');
add('Passenger and luggage requirements depend on vehicle configuration. Contact JasperLAX to confirm that your group and bags can be accommodated before booking.','载客及行李容量取决于车辆配置。请在预订前确认人数与行李是否适合。','La capacidad depende de la configuración. Confirma el número de pasajeros y equipaje antes de reservar.','乗車人数・荷物の容量は車両仕様によります。予約前に人数と荷物についてご確認ください。','승객 및 수하물 수용량은 차량 사양에 따라 다릅니다. 예약 전에 인원과 수하물을 확인하세요.');
add('Clear answers about your vehicle, service areas, and booking.','了解车型、服务地区和预订方式。','Respuestas sobre el vehículo, las zonas y la reserva.','車種・対応エリア・予約に関するご案内。','차량, 서비스 지역 및 예약 안내.');
add('Still have a question?','还有问题？','¿Más preguntas?','他にご質問は？','더 궁금한 점이 있나요?');
add('Chat with us on WhatsApp','WhatsApp 联系我们','Contáctanos por WhatsApp','WhatsApp でお問い合わせ','WhatsApp으로 문의하세요');
add('Information','信息','Información','ご案内','정보');
add('Planning your LAX pickup.','安排 LAX 接机。','Planifica tu recogida en LAX.','LAX のお迎えについて。','LAX 픽업 계획.');
add('Share your flight and destination details with JasperLAX before your trip.','出发前请提供航班及目的地信息。','Comparte tu vuelo y destino antes del viaje.','出発前に便名と目的地をお知らせください。','출발 전에 항공편과 목적지를 알려주세요.');
add('Confirm your meeting instructions with us before arrival. Pickup locations, driver contact details, and waiting arrangements should be agreed before booking.','抵达前请确认会合方式。预订前应确认接机地点、司机联系信息和等待安排。','Confirma las instrucciones antes de llegar. Acuerda el punto de encuentro, contacto del conductor y espera antes de reservar.','到着前に合流方法をご確認ください。乗車場所・運転手の連絡先・待機方法は予約前にご相談ください。','도착 전에 만나는 방법을 확인하세요. 픽업 장소, 기사 연락처 및 대기 사항은 예약 전에 협의하세요.');
add('Your everyday airport ride.','日常机场接送之选。','Tu traslado cotidiano al aeropuerto.','日常の空港送迎に。','일상적인 공항 이동.');
add('JasperLAX focuses on private Toyota Sienna transfers to and from LAX.','JasperLAX 专注 Toyota Sienna 私人 LAX 接送。','JasperLAX se especializa en traslados privados Toyota Sienna a LAX.','JasperLAX は Toyota Sienna による LAX プライベート送迎に特化しています。','JasperLAX는 Toyota Sienna LAX 전용 이동에 집중합니다.');
add('We serve Los Angeles, Orange County, San Bernardino, and Riverside. For a Cadillac Escalade or group transportation, explore the options at JasperLAXelite.com.','服务洛杉矶、橙县、圣贝纳迪诺和河滨地区。凯雷德及团队用车请访问 JasperLAXelite.com。','Cubrimos Los Ángeles, Orange County, San Bernardino y Riverside. Para Escalade o grupos, visita JasperLAXelite.com.','4地域に対応。Cadillac Escalade や団体送迎は JasperLAXelite.com をご覧ください。','로스앤젤레스, 오렌지 카운티, 샌버너디노, 리버사이드에서 이용 가능합니다. Escalade 및 단체 이동은 JasperLAXelite.com을 확인하세요.');
add('Let’s plan your ride.','一起安排接送。','Planifiquemos tu viaje.','送迎をご相談ください。','이동을 계획해 보세요.');
add('Talk to JasperLAX about your airport trip.','向 JasperLAX 咨询机场行程。','Consulta tu viaje con JasperLAX.','空港送迎は JasperLAX へご相談ください。','JasperLAX에 공항 이동을 문의하세요.');
add('Send your pickup location, destination, travel date, and time. We’ll discuss the details before you book.','请发送上车地点、目的地、日期和时间，我们会在预订前确认详情。','Envía el punto de recogida, destino, fecha y hora. Revisaremos los detalles antes de reservar.','乗車場所・目的地・日付・時間をお送りください。予約前に詳細を確認します。','픽업 장소, 목적지, 날짜 및 시간을 보내주세요. 예약 전에 자세한 내용을 협의합니다.');
add('Before you book.','预订须知。','Antes de reservar.','ご予約の前に。','예약 전 안내.');
add('Confirm your trip details and service terms with JasperLAX.','请与 JasperLAX 确认行程及服务条款。','Confirma los detalles y condiciones con JasperLAX.','行程とサービス条件を JasperLAX にご確認ください。','JasperLAX와 일정 및 서비스 조건을 확인하세요.');
add('Before confirming a reservation, request the applicable cancellation, change, waiting-time, flight-delay, and payment terms. These service policies are being finalized.','确认预订前，请了解取消、修改、等待、航班延误及付款条款。服务政策正在完善。','Antes de confirmar, consulta las condiciones de cancelación, cambios, espera, retrasos y pago. Las políticas se están finalizando.','予約前にキャンセル・変更・待機・遅延・支払いの条件をご確認ください。サービス規定は準備中です。','예약 전 취소, 변경, 대기, 항공편 지연 및 결제 조건을 확인하세요. 서비스 정책은 준비 중입니다.');
add('Privacy information.','隐私信息。','Información de privacidad.','プライバシーについて。','개인정보 안내.');
add('This preview does not collect reservations or payment details.','此预览不收集预订或付款信息。','Esta vista previa no recopila reservas ni datos de pago.','このプレビューでは予約・支払い情報を収集しません。','이 미리보기에서는 예약 및 결제 정보를 수집하지 않습니다.');
add('WhatsApp operates under its own privacy terms. A complete JasperLAX privacy notice will be added before the booking service launches.','WhatsApp 使用其自身隐私条款。正式预订服务上线前将添加完整的 JasperLAX 隐私政策。','WhatsApp aplica sus propios términos de privacidad. Añadiremos el aviso completo de JasperLAX antes del lanzamiento.','WhatsApp のプライバシー規定が適用されます。予約サービス開始前に JasperLAX のプライバシーポリシーを追加します。','WhatsApp 자체 개인정보 약관이 적용됩니다. 예약 서비스 시작 전에 JasperLAX 개인정보 안내를 추가합니다.');
add('Chat with JasperLAX','联系 JasperLAX','Contacta a JasperLAX','JasperLAX に相談','JasperLAX 문의');
add('Skip to content','跳到正文','Saltar al contenido','本文へ移動','본문으로 이동');
add('Open menu','打开菜单','Abrir menú','メニューを開く','메뉴 열기');
add('Close menu','关闭菜单','Cerrar menú','メニューを閉じる','메뉴 닫기');
add('Close booking information','关闭预订窗口','Cerrar información de reserva','予約案内を閉じる','예약 안내 닫기');
add('Chat with JasperLAX on WhatsApp','通过 WhatsApp 咨询 JasperLAX','Contacta a JasperLAX por WhatsApp','WhatsApp で JasperLAX に相談','WhatsApp으로 JasperLAX 문의');
add('Previous photo','上一张图片','Foto anterior','前の写真','이전 사진');
add('Next photo','下一张图片','Foto siguiente','次の写真','다음 사진');
add('Online booking is coming soon.','在线预订即将开放。','Las reservas en línea estarán disponibles pronto.','オンライン予約は準備中です。','온라인 예약을 준비 중입니다.');
add('Our booking form will appear here. For now, contact JasperLAX to plan your trip.','预订表单将在这里显示。目前请联系 JasperLAX 安排行程。','El formulario de reserva aparecerá aquí. Por ahora, contacta a JasperLAX para planificar tu viaje.','こちらに予約フォームが表示されます。現在は JasperLAX に行程をご相談ください。','예약 양식이 여기에 표시됩니다. 현재는 JasperLAX에 일정을 문의해 주세요.');
add('JasperLAX online booking','JasperLAX 在线预订','Reservas en línea JasperLAX','JasperLAX オンライン予約','JasperLAX 온라인 예약');
add('Language','语言','Idioma','言語','언어');
add('Airport waiting terms are listed in our Q&A. Confirm cancellation, change and payment terms with JasperLAX before booking.','接机等待政策请查看常见问题。预订前请与 JasperLAX 确认取消、变更及付款条款。','Consulta las condiciones de espera en Preguntas. Confirma las condiciones de cancelación, cambios y pago con JasperLAX antes de reservar.','空港待機の規定はよくある質問をご覧ください。予約前にキャンセル・変更・支払い条件を JasperLAX にご確認ください。','공항 대기 규정은 자주 묻는 질문을 확인하세요. 예약 전 취소, 변경 및 결제 조건을 JasperLAX와 확인하세요.');
add('Vehicle view','车辆图片','Vista del vehículo','車両写真','차량 사진');
add('Sienna photo gallery','Sienna 图片画廊','Galería de Sienna','Sienna フォトギャラリー','Sienna 사진 갤러리');
airportCopy.forEach(row=>add(...row));
export function translate(text,lang){if(typeof text==='string'&&conversionOverrides[text])return cv(conversionOverrides[text],lang);if(['Book your ride','Book Your Ride','Open booking form'].includes(text))return bookLabel(lang);if(lang==='en'||typeof text!=='string')return text;if(dictionary[text]?.[lang])return dictionary[text][lang];
 if(text.startsWith('Toyota Sienna — '))return 'Toyota Sienna — '+translate(text.slice(16),lang);
 if(/^Show photo \d$/.test(text))return ({zh:'显示图片 ',es:'Mostrar foto ',ja:'写真を表示 ',ko:'사진 보기 '}[lang])+text.slice(-1);
 const rate=text.match(/^From \$(\d+)\. Final quote confirmed before booking\.$/);if(rate)return translate('From ',lang)+'$'+rate[1]+(lang==='zh'?'，预订前确认最终报价。':lang==='es'?'. Cotización final antes de reservar.':lang==='ja'?'〜。予約前に最終料金を確認。':'부터. 예약 전 최종 견적 확인.');
 const trip=text.match(/^Private Toyota Sienna airport transfers between (.+) and LAX, in either direction\.$/);if(trip){const city=translate(trip[1],lang);return {zh:`${city}往返 LAX 的 Toyota Sienna 私人机场接送。`,es:`Traslados privados Toyota Sienna entre ${city} y LAX, en ambas direcciones.`,ja:`${city}と LAX 間の Toyota Sienna プライベート送迎。`,ko:`${city}와 LAX 간 Toyota Sienna 전용 공항 이동.`}[lang];}
 return text.split(/(Los Angeles|Orange County|San Bernardino|Riverside)/).map(x=>dictionary[x]?.[lang]||x).join('');}
export function translateTree(node,lang){if(typeof node==='string')return translate(node,lang);if(Array.isArray(node))return Children.map(node,n=>translateTree(n,lang));if(!isValidElement(node))return node;const props={};if(typeof node.type==='string'){for(const a of ['aria-label','title','alt'])if(typeof node.props[a]==='string')props[a]=translate(node.props[a],lang);if(node.type==='a'&&node.props.href?.startsWith('/')){const parsed=parseLocale(node.props.href);props.href=localePath(parsed.path,lang);}}if(node.props.children!==undefined)props.children=translateTree(node.props.children,lang);return cloneElement(node,props);}


add('LAX guide','LAX 接送指引','Guía LAX','LAX 送迎ガイド','LAX 이용 안내');

add('Chat on LINE','通过 LINE 咨询','Chat en LINE','LINE で相談','LINE으로 문의');
add('LINE link coming soon','LINE 链接待接入','Enlace LINE pendiente','LINE リンク準備中','LINE 링크 준비 중');
const bufferNote='Please note: Buffer time delays your chauffeur’s airport arrival. Your chauffeur will not be on standby at the airport before the buffer period ends. For example, with a 30-minute buffer, your chauffeur arrives 30 minutes after actual landing, and your complimentary waiting period then begins.';
add(bufferNote,'请注意：设置 Buffer time 后，司机将在航班实际落地且缓冲时间结束后到机场待命，不会提前到场。例如设置 30 分钟缓冲时间，司机将在航班实际落地 30 分钟后到场，随后开始计算免费等待时间。','Importante: el margen retrasa la llegada del chófer al aeropuerto. No estará esperando antes de que termine ese período. Con un margen de 30 minutos, llegará 30 minutos después del aterrizaje real; entonces comienza la espera gratuita.','ご注意：Buffer time を設定すると、運転手の空港到着時間がその分遅くなります。余裕時間が終了する前に空港で待機することはありません。30分を設定した場合、実際の着陸から30分後に到着し、その時点から無料待機時間が始まります。','참고: Buffer time을 설정하면 기사님의 공항 도착 시간이 그만큼 늦춰집니다. 해당 시간이 끝나기 전에는 공항에서 대기하지 않습니다. 30분으로 설정하면 실제 착륙 30분 후에 도착하며, 그때부터 무료 대기 시간이 시작됩니다.');
const bufferAnswer=airportCopy.find(row=>row[0].startsWith('Set buffer time when booking'));
dictionary[bufferAnswer[0]+' '+bufferNote]=Object.fromEntries(['zh','es','ja','ko'].map((lang,i)=>[lang,bufferAnswer[i+1]+' '+dictionary[bufferNote][lang]]));

add('Without buffer time, airport waiting starts when your flight actually lands. Your chauffeur monitors flight changes and adjusts pickup accordingly.','未设置 Buffer time 时，机场免费等待从航班实际落地开始计算。司机会关注航班变化并相应调整接载时间。','Sin margen, la espera comienza al aterrizar. El chófer sigue los cambios del vuelo y ajusta la recogida.','余裕時間を設定しない場合、無料待機は実際の着陸時刻から始まります。運転手は運航状況を確認し、迎車時刻を調整します。','Buffer time을 설정하지 않으면 실제 착륙 시점부터 무료 대기 시간이 시작됩니다. 기사님은 항공편 변동을 확인하고 픽업 시간을 조정합니다.');

add('Select Book Now to open our Moovs booking form, or book directly on your route page. Enter your trip details and review the quote before completing your reservation. Contact JasperLAX on WhatsApp if you need help.','点击预订接送打开 Moovs 预订表单，或直接在路线页面预订。填写行程信息、确认报价后完成预订。如需帮助，请通过 WhatsApp 联系 JasperLAX。','Selecciona Reserva tu viaje para abrir el formulario de Moovs, o reserva en la página de tu ruta. Introduce los datos y revisa la cotización antes de completar la reserva. Si necesitas ayuda, contacta con JasperLAX por WhatsApp.','送迎を予約から Moovs の予約フォームを開くか、ルートページで直接予約できます。行程を入力し、見積もりを確認して予約を完了してください。ご不明な点は WhatsApp で JasperLAX にお問い合わせください。','차량 예약을 눌러 Moovs 예약 양식을 열거나 노선 페이지에서 바로 예약하세요. 일정을 입력하고 견적을 확인한 후 예약을 완료하세요. 도움이 필요하면 WhatsApp으로 JasperLAX에 문의하세요.');

add('My Booking','我的预订','Mis reservas','予約確認','내 예약');
add('Rewards','会员奖励','Recompensas','会員特典','회원 혜택');

add('Sign in to Moovs to view your reservations.','登录 Moovs，查看您的预订。','Inicia sesión en Moovs para ver tus reservas.','Moovs にログインして予約を確認できます。','Moovs에 로그인하여 예약을 확인하세요.');
add('Already booked?','已经预订？','¿Ya has reservado?','予約済みですか？','이미 예약하셨나요?');
add('Open the Moovs customer portal below.','点击下方按钮打开 Moovs 客户页面。','Abre el portal de clientes de Moovs con el botón inferior.','下のボタンから Moovs の顧客ページを開いてください。','아래 버튼으로 Moovs 고객 페이지를 여세요.');
add('If you see a booking form, select Login. Use the phone number or email address from your reservation and enter the verification code.','如果看到预订表单，请点击 Login。使用预订时的手机号或邮箱，并输入验证码登录。','Si aparece un formulario de reserva, selecciona Login. Usa el teléfono o correo de tu reserva e introduce el código de verificación.','予約フォームが表示された場合は Login を選択し、予約時の電話番号またはメールアドレスと確認コードでログインしてください。','예약 양식이 보이면 Login을 선택하세요. 예약에 사용한 전화번호 또는 이메일과 인증 코드로 로그인하세요.');
add('Once signed in, select Orders from the account menu to view your bookings.','登录后，在账户菜单中选择 Orders，即可查看您的预订。','Tras iniciar sesión, selecciona Orders en el menú de cuenta para ver tus reservas.','ログイン後、アカウントメニューの Orders から予約を確認してください。','로그인 후 계정 메뉴에서 Orders를 선택하여 예약을 확인하세요.');
add('Open Moovs · My bookings','前往 Moovs · 查看预订','Abrir Moovs · Mis reservas','Moovs で予約を確認','Moovs에서 예약 확인');
add('Moovs redirects guests to its booking form before login. Your reservations are available after you sign in.','Moovs 会将未登录的用户跳转到预订表单；登录后才能查看已有预订。','Moovs redirige a los usuarios sin sesión al formulario. Tus reservas están disponibles después de iniciar sesión.','Moovs は未ログインの場合、予約フォームに移動します。ログイン後に既存の予約を確認できます。','Moovs는 비로그인 사용자를 예약 양식으로 이동시킵니다. 기존 예약은 로그인 후 확인할 수 있습니다.');
add('Need help finding your booking?','找不到预订？','¿Necesitas ayuda para encontrar tu reserva?','予約が見つかりませんか？','예약을 찾는 데 도움이 필요하신가요?');
add('You can also use the reservation link in your confirmation email, or contact our team.','您也可以通过预订确认邮件中的链接查看，或联系我们协助查询。','También puedes usar el enlace del correo de confirmación o contactar con nuestro equipo.','予約確認メールのリンクから確認するか、当社にお問い合わせください。','예약 확인 이메일의 링크를 이용하거나 저희에게 문의하세요.');

add('Booking & service','预订与服务','Reservas y servicio','予約・サービス','예약 및 서비스');
add('Airport pickup','机场接机','Recogida en aeropuerto','空港お迎え','공항 픽업');
add('Airport drop-off','机场送机','Traslado al aeropuerto','空港お送り','공항 샌딩');

add('Before you book','预订须知','Antes de reservar','ご予約の前に','예약 전 안내');
add('Booking a single airport transfer?','预订单程机场接送？','¿Reservas un traslado de aeropuerto de un solo trayecto?','片道の空港送迎をご予約ですか？','편도 공항 이동을 예약하시나요?');
add('In Moovs, select One Way, then Airport Pick Up for arrivals or Airport Drop Off for departures. Set the airport as your pickup or drop-off location and include your flight number. If Hourly is selected, switch to One Way; no hourly duration is needed.','在 Moovs 中选择 One Way（单程），接机选择 Airport Pick Up，送机选择 Airport Drop Off。将机场设为上车或下车地点，并填写航班号。如果当前选中 Hourly（按小时），请切换为 One Way，无需填写小时数。','En Moovs, selecciona One Way y después Airport Pick Up para recogidas o Airport Drop Off para traslados al aeropuerto. Indica el aeropuerto como origen o destino e incluye el número de vuelo. Si aparece Hourly, cambia a One Way; no necesitas indicar horas.','Moovs で One Way（片道）を選び、空港お迎えは Airport Pick Up、空港送りは Airport Drop Off を選択してください。空港を乗車地または降車地に指定し、便名を入力してください。Hourly が選択されている場合は One Way に変更してください。時間数の入力は不要です。','Moovs에서 One Way(편도)를 선택한 후 공항 픽업은 Airport Pick Up, 공항 샌딩은 Airport Drop Off를 선택하세요. 공항을 출발지 또는 도착지로 지정하고 항공편 번호를 입력하세요. Hourly가 선택되어 있으면 One Way로 변경하세요. 시간 수를 입력할 필요가 없습니다.');
add('Airport arrivals','机场接机','Llegadas al aeropuerto','空港到着時のお迎え','공항 도착 픽업');
add('Departures & point-to-point rides','机场送机与点对点接送','Salidas y traslados punto a punto','空港送り・地点間送迎','공항 샌딩 및 지점 간 이동');
add('Meet-and-greet & included fees','举牌接机与费用说明','Recepción y cargos incluidos','出迎えサービス・料金内訳','미팅 서비스 및 포함 요금');
add('Confirmation & payment','预订确认与付款','Confirmación y pago','予約確認・お支払い','예약 확인 및 결제');
add('Select Meet & Greet if you would like your chauffeur to welcome you with a name sign in the arrivals hall. Check your quote for any additional service charges and confirm which fees are included before booking.','如需司机在到达大厅举牌迎接，请选择 Meet & Greet。预订前请查看报价中的额外服务费用，并确认已包含的费用项目。','Selecciona Meet & Greet si deseas que tu chófer te reciba con un cartel en la sala de llegadas. Revisa los cargos adicionales y confirma qué incluye la cotización antes de reservar.','到着ロビーでネームボードによる出迎えをご希望の場合は Meet & Greet を選択してください。予約前に追加サービス料金と見積もりに含まれる費用をご確認ください。','도착장에서 이름이 적힌 팻말로 맞이하는 서비스를 원하면 Meet & Greet를 선택하세요. 예약 전에 추가 서비스 요금과 견적에 포함된 항목을 확인하세요.');
add('Review the final quote and payment instructions shown in Moovs before completing your reservation. Contact JasperLAX if any charge or booking detail is unclear.','完成预订前，请核对 Moovs 显示的最终报价及付款说明。如对费用或预订信息有疑问，请联系 JasperLAX。','Antes de completar la reserva, revisa la cotización final y las instrucciones de pago en Moovs. Contacta con JasperLAX si tienes dudas sobre algún cargo o detalle.','予約完了前に、Moovs に表示される最終見積もりと支払い案内をご確認ください。料金や予約内容に不明な点がある場合は JasperLAX にお問い合わせください。','예약을 완료하기 전에 Moovs에 표시된 최종 견적과 결제 안내를 확인하세요. 요금이나 예약 내용이 불분명하면 JasperLAX에 문의하세요.');

add('Book a private Toyota Sienna transfer to or from LAX. Enter your trip details and review your quote in Moovs.','预订 Toyota Sienna 私人 LAX 接送。在 Moovs 中填写行程信息并核对报价。','Reserva un traslado privado Toyota Sienna a o desde LAX. Introduce tu viaje y revisa la cotización en Moovs.','Toyota Sienna による LAX プライベート送迎を予約。Moovs で行程を入力し、見積もりを確認できます。','Toyota Sienna LAX 전용 이동을 예약하세요. Moovs에 일정을 입력하고 견적을 확인하세요.');

add(feeCopy.en.qFees,...["zh","es","ja","ko"].map(lang=>feeCopy[lang].qFees));
add(feeCopy.en.qCancel,...["zh","es","ja","ko"].map(lang=>feeCopy[lang].qCancel));
add(feeCopy.en.label+" "+feeCopy.en.fees,...["zh","es","ja","ko"].map(lang=>feeCopy[lang].label+" "+feeCopy[lang].fees));
add(feeCopy.en.cancel,...["zh","es","ja","ko"].map(lang=>feeCopy[lang].cancel));
add("JasperLAX offers Toyota Sienna transfers to and from LAX in Los Angeles, Orange County, San Bernardino, Riverside and Ventura counties. For other destinations, contact our team to confirm availability.","JasperLAX 提供往返 LAX 的 Toyota Sienna 接送，覆盖洛杉矶县、橙县、圣贝纳迪诺县、河滨县及文图拉县。其他地区请联系客服确认。","JasperLAX ofrece traslados Toyota Sienna entre LAX y los condados de Los Angeles, Orange County, San Bernardino, Riverside y Ventura. Consulta otros destinos.","JasperLAX は LAX とロサンゼルス郡、オレンジ郡、サンバーナーディーノ郡、リバーサイド郡、ベンチュラ郡の Toyota Sienna 送迎を提供します。他の目的地はお問い合わせください。","JasperLAX는 LAX와 로스앤젤레스, 오렌지, 샌버너디노, 리버사이드 및 벤투라 카운티 간 Toyota Sienna 이동을 제공합니다. 다른 지역은 문의하세요.");

add("Request a quote","询价","Solicitar cotización","見積もり依頼","견적 요청");
add("Ventura County ↔ LAX","文图拉县 ↔ LAX","Ventura County ↔ LAX","ベンチュラ郡 ↔ LAX","벤투라 카운티 ↔ LAX");
add("San Bernardino · Riverside · Ventura","圣贝纳迪诺 · 河滨 · 文图拉","San Bernardino · Riverside · Ventura","サンバーナーディーノ · リバーサイド · ベンチュラ","샌버너디노 · 리버사이드 · 벤투라");
add("San Bernardino, Riverside and Ventura.","圣贝纳迪诺、河滨及文图拉地区。","San Bernardino, Riverside y Ventura.","サンバーナーディーノ、リバーサイド、ベンチュラ。","샌버너디노, 리버사이드 및 벤투라.");
add("Airport rides to and from LAX across five Southern California counties.","往返 LAX 的机场接送，覆盖南加州五县。","Traslados a y desde LAX en cinco condados del sur de California.","南カリフォルニア5郡と LAX 間の空港送迎。","남부 캘리포니아 5개 카운티와 LAX 간 공항 이동.");
add("We serve Los Angeles, Orange County, San Bernardino, Riverside and Ventura counties. For other destinations, contact our team. For a Cadillac Escalade or group transportation, explore JasperLAXelite.com.","我们服务洛杉矶县、橙县、圣贝纳迪诺县、河滨县及文图拉县。其他地区请联系客服。如需 Cadillac Escalade 或团体接送，请查看 JasperLAXelite.com。","Servimos los condados de Los Angeles, Orange County, San Bernardino, Riverside y Ventura. Consulta otros destinos. Para Cadillac Escalade o grupos, visita JasperLAXelite.com.","ロサンゼルス郡、オレンジ郡、サンバーナーディーノ郡、リバーサイド郡、ベンチュラ郡に対応します。他の目的地はお問い合わせください。Cadillac Escalade や団体送迎は JasperLAXelite.com をご覧ください。","로스앤젤레스, 오렌지, 샌버너디노, 리버사이드 및 벤투라 카운티를 서비스합니다. 다른 지역은 문의하세요. Cadillac Escalade나 그룹 이동은 JasperLAXelite.com에서 확인하세요.");

add("Private Toyota Sienna transfers to and from LAX for up to 6 passengers. Serving five Greater Los Angeles counties; parking and tolls included. Get a trip quote.","Toyota Sienna 私人 LAX 接送，最多 6 名乘客，覆盖大洛杉矶五县。已含停车费和过路费，欢迎咨询行程报价。","Traslados privados Toyota Sienna a y desde LAX para hasta 6 pasajeros. Cinco condados de Los Angeles; aparcamiento y peajes incluidos. Solicita cotización.","最大6名の Toyota Sienna プライベート LAX 送迎。ロサンゼルス地域5郡に対応、駐車料金・通行料込み。行程をお見積もりします。","최대 6명 Toyota Sienna LAX 전용 이동. 로스앤젤레스 지역 5개 카운티 서비스, 주차비와 통행료 포함. 일정 견적을 문의하세요.");

add("Starting price per vehicle. Final quote confirmed before booking.","整车起价，预订前确认最终报价。","Tarifa inicial por vehículo. Cotización final antes de reservar.","車両1台あたりの最低料金。予約前に最終見積もりを確認します。","차량 전체 시작 요금. 예약 전에 최종 견적을 확인하세요.");
add("City airport transfers","城市机场接送","Traslados por ciudad","都市別空港送迎","도시별 공항 이동");

add('Learn about JasperLAX private Toyota Sienna airport transfers, service across five Southern California counties and how to book your LAX trip.','了解 JasperLAX 的 Toyota Sienna 私人机场接送、南加州五县服务范围及 LAX 行程预订流程。','Conoce los traslados privados Toyota Sienna de JasperLAX, sus cinco condados de servicio y cómo reservar tu viaje LAX.','JasperLAX の Toyota Sienna プライベート空港送迎、南カリフォルニア5郡の対応エリアと LAX 送迎の予約方法をご案内します。','JasperLAX Toyota Sienna 전용 공항 이동, 남부 캘리포니아 5개 카운티 서비스와 LAX 예약 방법을 확인하세요.');
add('Contact JasperLAX by text, WhatsApp or LINE for a private LAX transfer quote, luggage questions or help with an existing reservation.','通过短信、WhatsApp 或 LINE 联系 JasperLAX，咨询 LAX 私人接送报价、行李空间或已有预订。','Contacta a JasperLAX por SMS, WhatsApp o LINE para cotizar tu traslado privado LAX, consultar equipaje o recibir ayuda con tu reserva.','SMS・WhatsApp・LINE で JasperLAX にお問い合わせください。LAX プライベート送迎の見積もり、荷物スペース、既存予約のご相談に対応します。','문자, WhatsApp 또는 LINE으로 JasperLAX에 LAX 전용 이동 견적, 수하물 공간 또는 기존 예약을 문의하세요.');

add('Text','短信','SMS','SMS','문자');

add('For airport transfers, select One Way and Airport Pick Up or Airport Drop Off. Under Pick-up for arrivals or Drop-off for departures, select Airport, then enter the airport, airline and flight number. If Hourly is selected, switch to One Way.','机场接送请选择 One Way，并选择 Airport Pick Up（接机）或 Airport Drop Off（送机）。接机在 Pick-up、送机在 Drop-off 下切换为 Airport，再填写机场、航空公司和航班号。如当前选中 Hourly，请切换为 One Way。','Para traslados de aeropuerto, selecciona One Way y Airport Pick Up o Airport Drop Off. En Pick-up para llegadas o Drop-off para salidas, elige Airport e introduce aeropuerto, aerolínea y número de vuelo. Si aparece Hourly, cambia a One Way.','空港送迎は One Way と Airport Pick Up（お迎え）または Airport Drop Off（お送り）を選択してください。お迎えは Pick-up、お送りは Drop-off の下で Airport に切り替え、空港・航空会社・便名を入力してください。Hourly が選ばれている場合は One Way に変更してください。','공항 이동은 One Way와 Airport Pick Up(픽업) 또는 Airport Drop Off(샌딩)를 선택하세요. 픽업은 Pick-up, 샌딩은 Drop-off 아래에서 Airport로 전환하고 공항, 항공사와 항공편 번호를 입력하세요. Hourly가 선택되어 있으면 One Way로 변경하세요.');

// Shared approved conversion copy overrides legacy strings without touching URLs.
const conversionOverrides={
 'Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Traveling heavy? Text us a photo of your bags. Its spacious, flexible interior suits most travel needs.':'luggage',
 'Starting rates. Final quote depends on your trip.':'exact',
 'Get a Quote':'whatsapp','Ask about your trip':'whatsapp','Ask about this route':'whatsapp','Discuss your itinerary':'whatsapp','Ask About My Transfer':'whatsapp'
};
for(const row of Object.values(conversionRows))add(...row);
for(const [q,a] of faqConversion){add(...q);add(...a)}
add(...fareAnswer);
