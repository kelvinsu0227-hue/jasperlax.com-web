import {DropOffLink} from './DropOffGuide.jsx';
import {anaheimPlanning} from './anaheim-planning.js';
import {RouteHero} from './ConversionUI.jsx';
import {cv,bookLabel} from './conversion-copy.js';
import React,{useContext} from 'react';
import {CalendarBlank, WhatsappLogo} from '@phosphor-icons/react';
import {LanguageContext,translate} from './i18n.jsx';
import {bookingPortalUrl} from './booking-url.mjs';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import {disneylandRouteSeatOffer} from './disneyland-trip-copy.js';

export const disneyTransfer={
 en:{title:'Private LAX Transfers to and from Disneyland',nav:'Disneyland & Anaheim Hotels',price:'From $119 per vehicle, one way',intro:'A private Toyota Sienna for your Disneyland vacation, with transfers between LAX and Disneyland or Anaheim hotels. Up to 6 passengers.',terms:'Final quote confirmed for your date, addresses and optional services. Parking and highway tolls included; gratuity extra.',directions:['LAX → Disneyland Hotels','Disneyland / Anaheim Hotels → LAX'],book:'Book your ride',plan:'Your Disneyland airport transfer',arrival:'Your chauffeur monitors your flight. After collecting your bags, send your terminal and the white pickup-column number outside to your driver. Meet at the curbside column confirmed by your driver.',departure:'Share your hotel’s full name, street address, meeting entrance and flight departure time. Check traffic for your planned departure and allow time to collect your bags. We’ll confirm the pickup time for your flight and take you to your airline’s terminal.',family:'Traveling with children & luggage',familyText:'For a one-way booking, child seats are $30 each, subject to availability and suitability. Request them before booking and send each child’s age, height and weight. Yes, a standard folded stroller fits in our Sienna. If you’re bringing a double stroller, using all six seats or traveling with several large suitcases, send the stroller’s folded dimensions and the number and sizes of your bags so we can confirm space. Name-sign Meet & Greet is an additional $30.',fields:['Hotel name, address and entrance','Travel date and pickup time','Airline, flight number and flight time','Passengers','Luggage and stroller sizes / quantities','Child seats: number, children’s ages, heights and weights'],request:'Hi JasperLAX, I would like a quote for'},
 zh:{title:'LAX 往返 Disneyland 私人专车接送',nav:'Disneyland 与 Anaheim 酒店',price:'每车单程 US$119 起',intro:'乘坐私人 Toyota Sienna，往返 LAX 与 Disneyland 或 Anaheim 酒店，轻松开启迪士尼假期。最多 6 名乘客。',terms:'最终报价按用车日期、上下车地址及附加服务确认。停车与高速通行费已含，小费另计。',directions:['LAX → Disneyland 酒店','Disneyland / Anaheim 酒店 → LAX'],book:'预订接送',plan:'您的迪士尼机场接送',arrival:'司机监控航班。拿完行李后，请把航站楼和门外白色接载柱号码发给司机，到司机确认的路边柱位上车。',departure:'提供酒店全名、街道地址、会合入口及航班起飞时间。与我们确认上车时间，司机将您送到所乘航空公司的航站楼。',family:'儿童座椅、婴儿车与行李',familyText:'单程预订儿童座椅 US$30/个。请提前告知每个孩子的年龄、身高及体重，确认座椅适用性与供应。有婴儿车或较多行李时，请先确认尺寸和数量。举牌具名接机另加 US$30。',fields:['酒店全名、地址及会合入口','用车日期和上车时间','航空公司、航班号及航班时间','乘客人数','行李和婴儿车尺寸、数量','儿童座椅数量及孩子年龄、身高、体重'],request:'您好，我想咨询以下方向的私人接送报价：'},
 es:{title:'Traslados privados entre LAX y Disneyland',nav:'Disneyland y hoteles de Anaheim',price:'Desde US$119 por vehículo, solo ida',intro:'Una Toyota Sienna privada entre LAX y los hoteles de Disneyland o Anaheim para tus vacaciones. Hasta 6 pasajeros.',terms:'Cotización final según fecha, direcciones y servicios adicionales. Estacionamiento y peajes incluidos; propina aparte.',directions:['LAX → Hoteles de Disneyland','Hoteles de Disneyland / Anaheim → LAX'],book:'Reservar traslado',plan:'Tu traslado al aeropuerto para Disneyland',arrival:'El chófer monitorea tu vuelo. Tras recoger las maletas, envíale la terminal y el número de la columna blanca de recogida exterior. Espera en la columna junto a la acera que confirme el chófer.',departure:'Indica el nombre completo del hotel, dirección, entrada de encuentro y hora de salida del vuelo. Confirma la hora de recogida; el chófer te llevará a la terminal de tu aerolínea.',family:'Niños y equipaje',familyText:'En reservas de solo ida, cada silla infantil cuesta US$30. Comunica edad, estatura y peso de cada niño para confirmar disponibilidad e idoneidad. Confirma dimensiones y cantidades de cochecitos o equipaje adicional. Meet & Greet con cartel de nombre: US$30 adicionales.',fields:['Hotel, dirección y entrada','Fecha y hora de recogida','Aerolínea, número y hora del vuelo','Pasajeros','Maletas y cochecitos: tamaños y cantidades','Sillas infantiles: cantidad, edades, estaturas y pesos'],request:'Hola JasperLAX, quisiera una cotización para'},
 ja:{title:'LAX と Disneyland を結ぶプライベート空港送迎',nav:'Disneyland・Anaheim のホテル',price:'1台・片道 US$119 から',intro:'貸切 Toyota Sienna で LAX と Disneyland・Anaheim のホテルを快適に移動。乗客は最大6名です。',terms:'日付、送迎先住所、追加サービスに応じて最終見積もりを確認します。駐車料金と高速道路通行料込み、チップ別。',directions:['LAX → Disneyland のホテル','Disneyland / Anaheim のホテル → LAX'],book:'送迎を予約',plan:'Disneyland 旅行の空港送迎',arrival:'ドライバーがフライトを確認します。荷物を受け取ったら、ターミナルと屋外の白い乗車用柱の番号を送信してください。ドライバーが指定した路肩の柱で合流します。',departure:'ホテルの正式名称、住所、合流入口、フライト出発時刻をお知らせください。お迎え時刻を確認し、ご利用航空会社のターミナルへお送りします。',family:'お子様とお荷物について',familyText:'片道予約の場合、チャイルドシートは1台 US$30。お子様の年齢・身長・体重を事前に伝え、適合性と空きをご確認ください。ベビーカーや多くの荷物がある場合は寸法と個数を確認してください。ネームボード付き Meet & Greet は追加 US$30。',fields:['ホテル名・住所・合流入口','ご利用日・お迎え時刻','航空会社・便名・フライト時刻','乗客数','荷物・ベビーカーの寸法と個数','チャイルドシート数・お子様の年齢・身長・体重'],request:'JasperLAX 様、次の送迎の見積もりを希望します：'},
 ko:{title:'LAX와 Disneyland 간 전용 공항 픽업·샌딩',nav:'Disneyland 및 Anaheim 호텔',price:'차량 1대 편도 US$119부터',intro:'전용 Toyota Sienna로 LAX와 Disneyland 또는 Anaheim 호텔 사이를 편안하게 이동하세요. 최대 6명 탑승 가능합니다.',terms:'날짜, 주소 및 추가 서비스에 따라 최종 견적을 확인합니다. 주차비와 고속도로 통행료 포함, 팁 별도.',directions:['LAX → Disneyland 호텔','Disneyland / Anaheim 호텔 → LAX'],book:'차량 예약',plan:'Disneyland 여행 공항 이동',arrival:'기사님이 항공편을 확인합니다. 짐을 찾은 후 터미널과 바깥쪽 흰색 픽업 기둥 번호를 기사님에게 보내주세요. 기사님이 확인한 도로변 기둥에서 탑승하세요.',departure:'호텔 정식 이름, 주소, 만날 입구와 항공편 출발 시각을 알려주세요. 픽업 시각을 확인한 뒤 이용 항공사의 터미널로 모셔다드립니다.',family:'어린이와 수하물 안내',familyText:'편도 예약 시 카시트는 개당 US$30입니다. 아이의 나이, 키, 몸무게를 미리 알려 적합성과 이용 가능 여부를 확인하세요. 유모차나 많은 짐은 크기와 수량을 먼저 확인해 주세요. 이름표 Meet & Greet는 US$30 추가입니다.',fields:['호텔 이름, 주소 및 만날 입구','이용 날짜와 픽업 시각','항공사, 항공편 번호 및 시각','승객 수','짐과 유모차 크기 및 수량','카시트 수량 및 아이 나이, 키, 몸무게'],request:'안녕하세요 JasperLAX, 다음 방향의 견적을 요청합니다:'}
};
export function disneyQuoteUrl(lang,direction){const c=disneyTransfer[lang];return `https://wa.me/16267042786?text=${encodeURIComponent(`${c.request} ${c.directions[direction]}\n${c.fields.map(f=>`${f}:`).join('\n')}`)}`;}
const disneyQuoteLabels = {
  en: ['LAX → Disneyland Hotels', 'Disneyland Hotels → LAX'],
  zh: ['LAX → 迪士尼酒店', '迪士尼酒店 → LAX'],
  es: ['LAX → Hoteles de Disneyland', 'Hoteles de Disneyland → LAX'],
  ja: ['LAX → ディズニーランド周辺ホテル', 'ディズニーランド周辺ホテル → LAX'],
  ko: ['LAX → 디즈니랜드 호텔', '디즈니랜드 호텔 → LAX'],
};

export function DisneylandTransferHero(){
  const lang = useContext(LanguageContext);
  const c = disneyTransfer[lang];
  const [laxSeatOffer,,seatRequest] = disneylandRouteSeatOffer[lang];
  return <RouteHero bookingHref={bookingPortalUrl} bookingProps={{"data-booking-portal":"true"}}>
    <p className="fee-summary"><strong>{laxSeatOffer}</strong> {seatRequest}</p>
    <p className="disney-quote-label" id="disney-quote-label">{translate('Request a quote',lang)}</p>
    <div className="disney-direction-actions" role="group" aria-labelledby="disney-quote-label">
      {disneyQuoteLabels[lang].map((label,i)=><a key={label} className="quote-secondary" data-cta="whatsapp" href={disneyQuoteUrl(lang,i)} target="_blank" rel="noopener noreferrer">
        <WhatsappLogo size={22} aria-hidden="true"/><span>{label}</span>
      </a>)}
    </div>

  </RouteHero>;
}
export function DisneylandTransferPlanning(){const lang=useContext(LanguageContext),c=disneyTransfer[lang];return <section className="inner-section city-planning"><h2>{c.plan}</h2><div className="city-planning-grid">{[c.arrival,c.departure].map((text,i)=><article key={text}><h3>{c.directions[i]}</h3><p>{text}</p></article>)}</div>
  <article className="fee-summary" id="anaheim-home">
    <h3>{anaheimPlanning[lang].home}</h3>
    <p>{anaheimPlanning[lang].address}</p>
    <DropOffLink/>
  </article>
  <article className="fee-summary"><h3>{c.family}</h3><p>{c.familyText}</p><FamilyGuideLink/></article></section>;}
