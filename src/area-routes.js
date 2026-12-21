const languages = ['en','zh','es','ja','ko'];
function area(city, fare, stops, translations) {
  return {city, fare, stops, copy:Object.fromEntries(translations.map(([name, tip],i)=>[languages[i],{name,tip}]))};
}

export const santaBarbaraPath='/routes/santa-barbara-lax/';
export const areaRoutes = {
  [santaBarbaraPath]:area('Santa Barbara',279,'Downtown · Montecito · Goleta / UCSB · Carpinteria',[
    ['Santa Barbara'],['圣巴巴拉'],['Santa Bárbara'],['サンタバーバラ'],['샌타바버라']
  ]),
  '/routes/ventura-county-lax/':area('Ventura County',129,'Thousand Oaks · Ventura · Oxnard · Ojai',[
    ['Ventura County','Ventura is both a city and a county. For an Ojai resort, send the property name and the lobby or cottage entrance. For an Oxnard beach rental, include the street number and the closest vehicle entrance.'],
    ['文图拉县','Ventura 既是县名也是市名。住在 Ojai 度假村，请注明酒店名称，以及在大堂还是独栋客房入口上车。住在 Oxnard 海边民宿，请提供门牌号和车辆能到达的入口。'],
    ['Condado de Ventura','Ventura es una ciudad y también un condado. En Ojai, indica el nombre del hotel y si te recogemos en recepción o en la cabaña. Para una casa de playa en Oxnard, incluye el número y el acceso para vehículos.'],
    ['ベンチュラ郡','ベンチュラは郡名でも市名でもあります。オーハイのリゾートでは施設名と、ロビーかコテージ前かをお知らせください。オックスナードの貸別荘では番地と車が入れる場所をご指定ください。'],
    ['벤투라 카운티','벤투라는 도시 이름이자 카운티 이름입니다. 오하이 리조트에서는 숙소 이름과 로비 또는 별채 입구 중 만날 곳을 알려 주세요. 옥스나드 해변 숙소에서는 번지와 차량 진입 위치가 필요합니다.']
  ]),
  '/routes/san-fernando-valley-lax/':area('San Fernando Valley',109,'Sherman Oaks · Encino · Woodland Hills',[
    ['San Fernando Valley','For apartments along Ventura Boulevard, check whether the car should meet you on a side street. At an office complex in Woodland Hills, give the building number and visitor entrance so the driver can find the right lobby.'],
    ['圣费尔南多谷','在洛杉矶北部 Ventura Boulevard 沿线的公寓上车，请确认车辆是否需要停在侧街。若从 Woodland Hills 办公园区出发，请注明楼号和访客入口，方便司机找到对应的大堂。'],
    ['Valle de San Fernando','En los apartamentos de Ventura Boulevard, confirma si el punto de encuentro está en una calle lateral. En un complejo de oficinas de Woodland Hills, indica el edificio y el acceso de visitantes.'],
    ['サンフェルナンド・バレー','ベンチュラ通り沿いの集合住宅では、乗車場所が脇道側かをご確認ください。ウッドランドヒルズのオフィス街では棟番号と来客用入口をお知らせください。'],
    ['샌퍼낸도 밸리','벤투라 대로변 아파트라면 옆길에서 탑승해야 하는지 확인해 주세요. 우들랜드힐스 업무 단지에서는 건물 번호와 방문객 입구를 알려 주세요.']
  ]),
  '/routes/south-orange-county-lax/':area('South Orange County',139,'Dana Point · San Clemente · Mission Viejo',[
    ['South Orange County','At a Dana Point resort, choose the hotel lobby or the marina entrance before pickup. For a gated community in Mission Viejo, send the visitor gate address and arrange access with the gate attendant.'],
    ['橙县南部','在 Dana Point 度假酒店，请提前约好在酒店大堂还是码头入口上车。住在 Mission Viejo 的门禁社区，请提供访客入口地址，并提前向门卫登记车辆来访。'],
    ['Sur del condado de Orange','En Dana Point, elige entre el vestíbulo del hotel y la entrada del puerto deportivo. En una urbanización privada de Mission Viejo, envía la dirección del acceso de visitantes y avisa a la vigilancia.'],
    ['オレンジ郡南部','デイナポイントではホテルのロビーかマリーナ入口かを事前にお決めください。ミッションビエホのゲート付き住宅地では来客用ゲートの住所を伝え、入構の手配をお願いします。'],
    ['오렌지 카운티 남부','데이나포인트에서는 호텔 로비와 요트 선착장 입구 중 만날 곳을 정해 주세요. 미션비에호의 출입 제한 단지라면 방문객 출입구 주소를 보내고 경비실에 미리 알려 주세요.']
  ]),
  '/routes/high-desert-lax/':area('High Desert',249,'Victorville · Hesperia · Apple Valley',[
    ['High Desert','For a flight out of LAX, check conditions on I-15 through Cajon Pass before leaving Victorville or Hesperia. Allow extra time if there are delays. For pickup in Apple Valley, include the nearest cross street with your address.'],
    ['高沙漠地区','从内陆帝国东部的 Victorville 或 Hesperia 前往 LAX，出发前请查看 I-15 的 Cajon Pass 路况，如有拥堵建议预留更多时间。在 Apple Valley 上车，请在详细地址外注明最近的交叉路口。'],
    ['High Desert','Antes de salir de Victorville o Hesperia hacia LAX, revisa el tráfico en la I-15 por Cajon Pass. Deja más margen si hay demoras. En Apple Valley, añade la intersección más cercana a tu dirección.'],
    ['ハイデザート','ビクタービルやヘスペリアからLAXへ向かう際は、出発前にI-15のカホン峠の道路状況を確認し、渋滞時は余裕を持って出発しましょう。アップルバレーでは住所に最寄りの交差点を添えてください。'],
    ['하이데저트','빅터빌이나 헤스페리아에서 LAX로 출발하기 전 I-15 카혼 패스 구간을 확인하고 정체 시 여유를 두세요. 애플밸리에서는 주소와 가까운 교차로를 함께 알려 주세요.']
  ])
};

export const areaLabels = {
 en:{book:'Book online',quote:'Get a quote',title:'Private airport transfer',plan:'Where to meet your driver',lead:'Private Toyota Sienna for up to 6 passengers. Send your exact address, date, flight, passenger count and bags for a quote and a vehicle capacity check.',message:'Please quote this ride. Address, date, flight, passengers and bags',pickup:'LAX pickup guide'},
 zh:{book:'在线预订',quote:'询价',title:'私人接送机',plan:'在哪里与司机会合？',lead:'Toyota Sienna 专车，最多可坐 6 位乘客。请提供具体地址、日期、航班号、人数和行李件数，我们会按行程报价并确认行李能否放下。',message:'请帮我报价。地址、日期、航班号、人数和行李件数',pickup:'LAX 接机指南'},
 es:{book:'Reservar en línea',quote:'Cotizar',title:'Traslado privado',plan:'Punto de encuentro',lead:'Toyota Sienna privada para hasta 6 pasajeros. Indica dirección exacta, fecha, vuelo, pasajeros y maletas para cotizar el viaje y confirmar el espacio.',message:'Quisiera una cotización. Dirección, fecha, vuelo, pasajeros y maletas',pickup:'Guía de recogida en LAX'},
 ja:{book:'オンライン予約',quote:'見積もり',title:'空港貸切送迎',plan:'ドライバーとの待ち合わせ',lead:'トヨタ・シエナの貸切送迎は最大6名です。住所、日付、便名、人数、荷物の数をお知らせください。料金と荷物の積載可否をご案内します。',message:'見積もりをお願いします。住所、日付、便名、人数、荷物の数',pickup:'LAXお迎えガイド'},
 ko:{book:'온라인 예약',quote:'견적 문의',title:'공항 전용 차량',plan:'기사와 만나는 곳',lead:'토요타 시에나 전용 차량은 최대 6인승입니다. 정확한 주소, 날짜, 항공편, 인원과 짐 개수를 보내 주시면 요금과 적재 가능 여부를 안내해 드립니다.',message:'견적 부탁드립니다. 주소, 날짜, 항공편, 인원 및 짐 개수',pickup:'LAX 픽업 안내'}
};

export function areaRate(path,lang){
  const price='$'+areaRoutes[path].fare;
  return {
    en:'From '+price, zh:price+' 起', es:'Desde '+price, ja:price+'〜', ko:price+'부터'
  }[lang];
}

export const fareNote={
  en:'per vehicle, one way · exact price by address shown before you pay',
  zh:'每车单程起价，按地址在付款前显示准确价格',
  es:'Por vehículo y trayecto · Verás el precio exacto según la dirección antes de pagar',
  ja:'1台あたりの片道料金です。ご指定の住所に基づく正確な料金をお支払い前に表示します。',
  ko:'차량 1대당 편도 요금입니다. 결제 전에 입력한 주소에 따른 정확한 요금이 표시됩니다.'
};

export function areaMeta(path,lang){
  const {name}=areaRoutes[path].copy[lang];
  if(path===santaBarbaraPath){
    const rate=areaRate(path,lang);
    const fare=areaRoutes[path].fare;
    const description={
      en:'Santa Barbara to LAX private car from $'+fare+' per vehicle. Your own Toyota Sienna for up to 6, parking & tolls included. Book online or WhatsApp.',
      zh:'圣巴巴拉往返洛杉矶机场 LAX，单程每车 '+rate+'。Toyota Sienna 专车最多 6 人，含停车费和过路费。在线预订或通过 WhatsApp 询价。',
      es:rate+' por vehículo de Santa Bárbara a LAX. Sienna privada para hasta 6, con estacionamiento y peajes. Reserva en línea o por WhatsApp.',
      ja:'サンタバーバラと LAX 間の貸切送迎は片道1台 '+rate+'。6名まで乗車できるシエナで、駐車料金と通行料込み。オンライン予約または WhatsApp でお見積もり。',
      ko:'샌타바버라와 LAX 간 전용 차량은 편도 한 대 '+rate+'. 최대 6명까지 이용 가능하며 주차료와 통행료가 포함됩니다. 온라인 예약 또는 WhatsApp 문의.'
    };
    return {title:lang==='en'?'Santa Barbara to LAX Private Car Service from $'+fare+' | JasperLAX':name+' ↔ LAX '+areaLabels[lang].title+' · '+rate+' | JasperLAX',description:description[lang]};
  }
  return {title:name+' ↔ LAX '+areaLabels[lang].title+' · '+areaRate(path,lang)+' | JasperLAX',description:name+' ↔ LAX · '+areaRate(path,lang)+' · '+fareNote[lang]};
}
