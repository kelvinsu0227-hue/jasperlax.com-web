import {useContext} from 'react';
import {ArrowRight, WhatsappLogo} from '@phosphor-icons/react';
import {LanguageContext, localePath, translate} from './i18n.jsx';
import {FamilyGuideLink} from './FamilyGuide.jsx';
import {contactNumber} from './transfer-quote.mjs';
import {sanDiegoGuideCopy, sanDiegoGuidePaths} from './san-diego-guide-copy.js';

export const sanDiegoPath = '/routes/san-diego-lax/';
export const sanDiegoPrice = 339;
const fare = '$' + sanDiegoPrice;

const copy = {
  en: {
    downtown: 'Downtown San Diego',
    city: 'San Diego',
    title: 'LAX to Downtown San Diego Private Transfers',
    intro: 'Book a private Toyota Sienna between LAX and Downtown San Diego in either direction. Your group rides together, from the airport to your hotel or back to your airline’s terminal.',
    rate: `From ${fare} per vehicle, one way`,
    terms: 'We confirm your fare and availability for the exact addresses, travel time and any optional services.',
    arrival: 'Send us your flight number and your downtown address. After baggage claim at LAX, text your chauffeur your terminal and the white pickup-column number. Wait at the curbside location your chauffeur confirms.',
    departure: 'Send us the hotel or building name, street address, pickup entrance and departure flight. We’ll confirm the pickup time with you based on the drive and when your airline wants you at the terminal.',
    family: 'Traveling with children or extra bags?',
    familyText: 'The Sienna seats up to six. Child seats are $30 each, subject to availability and suitability. Send each child’s age, height and weight when you request a seat. A standard folded stroller fits. If you’ll use all six seats or bring large bags, send the bag count and folded stroller dimensions so we can check space.',
    request: 'Hi JasperLAX, I’d like a private transfer quote for',
    details: 'Please confirm availability and price.\nTrip date and pickup time:\nFlight number and time:\nPickup and drop-off addresses:\nNumber of passengers and bags:\nChild seats (ages, heights and weights):'
  },
  zh: {
    downtown: '圣地亚哥市中心',
    city: '圣地亚哥',
    title: 'LAX 往返圣地亚哥市中心私人接送',
    intro: '私人 Toyota Sienna 接送洛杉矶国际机场与圣地亚哥市中心，两个方向都可预约。同行乘客同车，直达市中心酒店或所乘航空公司的航站楼。',
    rate: `每车单程 US${fare} 起`,
    terms: '最终报价和车辆供应须按准确地址、出行时间及附加服务确认。',
    arrival: '请提供航班号和圣地亚哥市中心的准确地址。在 LAX 取到行李后，请把航站楼和门外白色接载柱号码发给司机，在司机确认的位置等候。',
    departure: '请提供酒店或楼栋名称、街道地址、上车入口和出发航班。我们会根据路况和航空公司要求的到场时间与你确认上车时间。',
    family: '带孩子、婴儿车或较多行李？',
    familyText: 'Sienna 最多可载 6 位乘客。儿童座椅每个 $30，需提前确认供应及适用性。请提供孩子的年龄、身高和体重。标准折叠婴儿车可放入车内。满座或携带大件行李时，请告知行李数量和婴儿车折叠后的尺寸。',
    request: '您好 JasperLAX，我想咨询私人接送报价：',
    details: '请确认车辆供应和价格。\n出行日期和上车时间：\n航班号和航班时间：\n上下车地址：\n人数和行李件数：\n儿童座椅（年龄、身高、体重）：'
  },
  es: {
    downtown: 'Centro de San Diego',
    city: 'San Diego',
    title: 'Traslados privados entre LAX y el centro de San Diego',
    intro: 'Viaja en una Toyota Sienna privada entre LAX y el centro de San Diego. Tu grupo viaja junto, desde el aeropuerto hasta el hotel o de regreso a la terminal.',
    rate: `Desde US${fare} por vehículo, solo ida`,
    terms: 'Confirmamos la tarifa y la disponibilidad según las direcciones, el horario y los extras solicitados.',
    arrival: 'Indícanos tu vuelo y la dirección en San Diego. Al recoger el equipaje en LAX, envía al conductor tu terminal y el número de la columna blanca. Espera en el punto junto a la acera que confirme.',
    departure: 'Indícanos el nombre del hotel o edificio, la dirección, la entrada y el vuelo de salida. Acordaremos la hora de recogida según el trayecto y la antelación que pida tu aerolínea.',
    family: '¿Viajas con niños o con más equipaje?',
    familyText: 'La Sienna admite hasta seis pasajeros. Las sillas infantiles cuestan $30 cada una y están sujetas a disponibilidad e idoneidad. Indícanos la edad, estatura y peso de cada niño. Cabe un cochecito estándar plegado. Si viajan seis personas o llevas maletas grandes, envíanos la cantidad de bultos y las medidas del cochecito plegado.',
    request: 'Hola JasperLAX, quisiera cotizar un traslado privado para',
    details: 'Por favor, confirmen disponibilidad y tarifa.\nFecha y hora de recogida:\nNúmero y hora del vuelo:\nDirecciones de origen y destino:\nPasajeros y maletas:\nSillas infantiles (edades, estaturas y pesos):'
  },
  ja: {
    downtown: 'サンディエゴ中心部',
    city: 'サンディエゴ',
    title: 'ロサンゼルス国際空港とサンディエゴ中心部の貸切送迎',
    intro: 'LAX とサンディエゴ中心部を貸切の Toyota Sienna で結びます。ご同行の皆さまと一緒に、ホテルまたは航空会社のターミナルへ直行できます。',
    rate: `1台・片道 US${fare} から`,
    terms: '送迎先住所、ご利用時間、追加サービスに応じて、最終料金と空き状況をご案内します。',
    arrival: '便名とサンディエゴの住所をお知らせください。LAX で荷物を受け取ったら、ターミナルと白い乗車用柱の番号をドライバーに送り、指定された場所でお待ちください。',
    departure: 'ホテル名または建物名、住所、入口、出発便をお知らせください。交通状況と航空会社の案内を踏まえて、お迎え時刻を確認します。',
    family: 'お子さまや大きなお荷物がある場合',
    familyText: 'Sienna は最大6名まで乗車できます。チャイルドシートは1台 US$30で、適合性と空き状況の確認が必要です。お子さまの年齢、身長、体重をお知らせください。一般的な折り畳み式ベビーカーは積載できます。6名でのご利用や大型荷物がある場合は、荷物の個数とベビーカーを畳んだ寸法をお知らせください。',
    request: 'JasperLAX 様、以下の貸切送迎の見積もりをお願いします。',
    details: '空き状況と料金をご確認ください。\nご利用日とお迎え時刻：\n便名とフライト時刻：\n乗車・降車場所の住所：\n人数と荷物の個数：\nチャイルドシート（年齢・身長・体重）：'
  },
  ko: {
    downtown: '샌디에이고 다운타운',
    city: '샌디에이고',
    title: 'LAX ↔ 샌디에이고 다운타운 전용 공항 픽업·샌딩',
    intro: '전용 Toyota Sienna로 LAX와 샌디에이고 다운타운을 오갈 수 있습니다. 일행끼리 함께 탑승해 호텔이나 이용 항공사의 터미널로 바로 이동합니다.',
    rate: `차량 1대 편도 US${fare}부터`,
    terms: '자세한 주소, 이용 시간, 추가 서비스에 따라 최종 요금과 차량 이용 가능 여부를 확인합니다.',
    arrival: '항공편 번호와 다운타운 주소를 알려주세요. LAX에서 짐을 찾은 뒤 터미널과 흰색 픽업 기둥 번호를 기사님에게 보내고, 확인된 승차 위치에서 기다려 주세요.',
    departure: '호텔이나 건물 이름, 주소, 만날 입구, 출발 항공편을 알려주세요. 교통 상황과 항공사 안내에 맞춰 픽업 시간을 확인합니다.',
    family: '어린이와 함께 여행하거나 짐이 많으신가요?',
    familyText: 'Sienna는 최대 6명까지 탑승할 수 있습니다. 카시트는 개당 US$30이며 이용 가능 여부와 적합성을 미리 확인합니다. 아이의 나이, 키, 몸무게를 알려주세요. 일반적인 접이식 유모차는 실을 수 있습니다. 6인 탑승이나 큰 짐이 있는 경우 짐 개수와 접은 유모차 크기를 알려주세요.',
    request: '안녕하세요 JasperLAX, 아래 전용 차량 견적을 부탁드립니다.',
    details: '이용 가능 여부와 요금을 확인해 주세요.\n이용 날짜와 픽업 시간:\n항공편 번호와 시간:\n출발 및 도착 주소:\n인원과 짐 개수:\n카시트 (나이, 키, 몸무게):'
  }
};

export function sanDiegoMetadata(lang) {
  const c = copy[lang];
  return {title:`${c.title} | JasperLAX.com`, description:`${c.rate}. ${c.intro}`};
}

export function sanDiegoLabel(lang) {
  return copy[lang].downtown;
}

export default function SanDiegoTransfer() {
  const lang = useContext(LanguageContext);
  const c = copy[lang];
  const directions = [`LAX → ${c.downtown}`, `${c.downtown} → LAX`];
  const buttonLabels = [`LAX → ${c.city}`, `${c.city} → LAX`];

  return <main className="inner-page city-route-page">
    <div className="breadcrumb">
      <a href={localePath('/',lang)}>{translate('Home',lang)}</a> / <a href={localePath('/routes/',lang)}>{translate('Routes',lang)}</a> / {c.downtown}
    </div>
    <section className="disney-transfer-hero">
      <h1>{c.title}</h1>
      <p className="lead">{c.intro}</p>
      <p className="disney-transfer-price">{c.rate}</p>
      <p className="muted">{c.terms}</p>
      <p className="san-diego-quote-label" id="san-diego-quote-label">{translate('Request a quote',lang)} · WhatsApp</p>
      <nav className="san-diego-quote-links" aria-labelledby="san-diego-quote-label">
        {directions.map((direction,index) => <a className="quote-secondary" key={direction} href={`https://wa.me/${contactNumber}?text=${encodeURIComponent(`${c.request} ${direction}\n${c.details}`)}`} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={16} aria-hidden="true"/><span>{buttonLabels[index]}</span>
        </a>)}
      </nav>
    </section>
    <div className="city-planning city-planning-grid">
      {[c.arrival,c.departure].map((text,index) => <section key={directions[index]}><h2>{directions[index]}</h2><p>{text}</p></section>)}
    </div>
    <section className="fee-summary">
      <h2>{c.family}</h2>
      <p>{c.familyText}</p>
      <FamilyGuideLink/>
    </section>
    <nav className="guide-jumps" aria-label={c.downtown}>
      {Object.entries(sanDiegoGuidePaths).map(([key,path]) =>
        <a key={path} href={localePath(path,lang)}>{sanDiegoGuideCopy[lang][key].title}<ArrowRight size={17} aria-hidden="true"/></a>
      )}
    </nav>
  </main>;
}
