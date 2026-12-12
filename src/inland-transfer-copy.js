import {inlandCityCopy} from './inland-city-copy.js';
import {ranchoCucamongaCopy, ranchoCucamongaPath} from './rancho-cucamonga-copy.js';
import {riversideCopy, riversidePath} from './riverside-transfer-copy.js';

export const inlandStartingFare = 129;
export const inlandCountyPath = '/routes/san-bernardino-lax/';

export const inlandTransferCopy = {
  [ranchoCucamongaPath]: {city: 'Rancho Cucamonga', copy: ranchoCucamongaCopy},
  ...inlandCityCopy,
  [riversidePath]: {city: 'Riverside', copy: riversideCopy}
};

export const inlandCityPaths = Object.keys(inlandTransferCopy).filter(path => path !== riversidePath);

export const inlandSharedCopy = {
  en: {
    rate: fare => `From $${fare} per vehicle, one way`,
    terms: 'Send your exact addresses, travel date, passenger count and luggage details. We’ll confirm the fare and availability before you book.',
    family: 'Passengers, luggage and child seats',
    familyText: 'Up to 6 passengers. Luggage: 2–3 passengers fit 6–8 bags; 4–6 passengers fit 4–6 bags. Traveling heavy? Text us a photo of your bags. Share the count and sizes of your bags, especially if all six seats are in use or you’re bringing a stroller. Child seats are $30 each, subject to availability and suitability. Send each child’s age, height and weight so we can confirm the seat.',
    request: 'Hi JasperLAX, I’d like a private transfer quote for',
    details: 'Trip date and pickup time:\nFlight number and time:\nPickup and drop-off addresses:\nPassengers and bags:\nChild seats (ages, heights and weights):',
    planning: 'Plan your transfer',
    curbside: 'At LAX, collect your bags and go to the designated passenger pickup curb outside your terminal. Text your chauffeur your terminal and white pickup-column number and wait at the location they confirm.'
  },
  zh: {
    rate: fare => `每车单程 US$${fare} 起`,
    terms: '请提供准确的上下车地址、用车日期、人数和行李详情。我们会在预订前确认价格和车辆供应。',
    family: '乘客、行李与儿童座椅',
    familyText: '最多 6 位乘客。行李：2–3 人可放 6–8 件，4–6 人可放 4–6 件。行李特别多？拍照发给我们确认。请告知行李件数和尺寸，尤其是满座或携带婴儿车时。儿童座椅每个 $30，须确认供应及适用性。请提供每位儿童的年龄、身高和体重，以便确认座椅。',
    request: '您好 JasperLAX，我想咨询私人接送报价：',
    details: '用车日期和上车时间：\n航班号和航班时间：\n上下车地址：\n人数和行李件数：\n儿童座椅（年龄、身高、体重）：',
    planning: '规划您的接送行程',
    curbside: '在 LAX 取完行李后，前往航站楼外指定的路边接客区，把航站楼和白色接载柱号码发给司机，并在司机确认的位置等候。'
  },
  es: {
    rate: fare => `Desde US$${fare} por vehículo, solo ida`,
    terms: 'Envíanos las direcciones exactas, la fecha del viaje, el número de pasajeros y los datos del equipaje. Confirmaremos la tarifa y la disponibilidad antes de reservar.',
    family: 'Pasajeros, equipaje y sillas infantiles',
    familyText: 'Hasta 6 pasajeros. Equipaje: 2–3 pasajeros, 6–8 maletas; 4–6 pasajeros, 4–6 maletas. ¿Mucho equipaje? Envíanos una foto para confirmarlo. Indícanos la cantidad y el tamaño de las maletas, sobre todo si ocupas los seis asientos o llevas un cochecito. Las sillas infantiles cuestan US$30 cada una y están sujetas a disponibilidad e idoneidad. Indícanos la edad, estatura y peso de cada menor para confirmar la silla.',
    request: 'Hola JasperLAX, quisiera cotizar un traslado privado para',
    details: 'Fecha y hora de recogida:\nNúmero y hora del vuelo:\nDirecciones de origen y destino:\nPasajeros y equipaje:\nSillas infantiles (edades, estaturas y pesos):',
    planning: 'Planifica tu traslado',
    curbside: 'En LAX, recoge tu equipaje y dirígete a la zona señalizada de recogida junto a la acera de tu terminal. Envía al chófer tu terminal y el número de la columna blanca y espera en el lugar que te confirme.'
  },
  ja: {
    rate: fare => `1台・片道 US$${fare} から`,
    terms: '送迎先の正確な住所、ご利用日、人数、荷物の詳細をお知らせください。ご予約前に料金と空き状況をご案内します。',
    family: '乗車人数・荷物・チャイルドシート',
    familyText: '最大6名。荷物は2–3名で6–8個、4–6名で4–6個。荷物が多い場合は写真を送ってご確認ください。6名でのご利用やベビーカーをお持ちの場合は、特に荷物の個数と寸法をお知らせください。チャイルドシートは1台 US$30で、空き状況と適合性の確認が必要です。お子さまの年齢、身長、体重をお伝えください。',
    request: 'JasperLAX 様、以下の貸切送迎の見積もりをお願いします。',
    details: 'ご利用日とお迎え時刻：\n便名とフライト時刻：\n乗車・降車場所の住所：\n人数と荷物の個数：\nチャイルドシート（年齢・身長・体重）：',
    planning: '送迎のご利用案内',
    curbside: 'LAX で荷物を受け取ったら、ターミナル外の指定乗車場所へお進みください。ターミナルと白い乗車用柱の番号をドライバーに送り、案内された場所でお待ちください。'
  },
  ko: {
    rate: fare => `차량 1대 편도 US$${fare}부터`,
    terms: '정확한 승하차 주소, 이용 날짜, 인원과 짐 정보를 알려주세요. 예약 전에 요금과 차량 이용 가능 여부를 확인해 드립니다.',
    family: '탑승 인원, 짐 및 카시트',
    familyText: '최대 6명. 수하물은 2–3명일 때 6–8개, 4–6명일 때 4–6개입니다. 짐이 많다면 사진을 보내 확인해 주세요. 특히 6명이 탑승하거나 유모차를 가져오실 경우 짐 개수와 크기를 알려주세요. 카시트는 개당 US$30이며 이용 가능 여부와 적합성을 미리 확인합니다. 카시트 확인을 위해 아이의 나이, 키와 몸무게를 알려주세요.',
    request: '안녕하세요 JasperLAX, 아래 전용 차량 견적을 부탁드립니다.',
    details: '이용 날짜와 픽업 시간:\n항공편 번호와 시간:\n출발 및 도착 주소:\n인원과 짐 개수:\n카시트 (나이, 키, 몸무게):',
    planning: '공항 이동 계획',
    curbside: 'LAX에서 짐을 찾은 뒤 터미널 밖 지정된 승차 구역으로 이동하세요. 기사님에게 터미널과 흰색 픽업 기둥 번호를 보내고 안내받은 위치에서 기다려 주세요.'
  },
};
