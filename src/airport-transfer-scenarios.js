export const guestPickup = {
  en: {
    title: 'Picking up family or friends at LAX?',
    body: 'Book a private pickup for your guest and skip the drive to LAX and terminal parking. Send us their flight number and destination. We’ll coordinate the meeting point directly with your guest.',
    tracking: 'When you book, ask us to arrange live vehicle tracking and an update once your guest is on board. With their permission, we can keep you informed while they ride.',
    action: 'Arrange pickup for my guest',
    message: 'Hi JasperLAX, I’d like to arrange LAX pickup for a guest. Please let me know how I can track the vehicle and confirm that my guest is on board.',
  },
  zh: {
    title: '亲友飞到 LAX，想请人代接？',
    body: '您可以替亲友预订专车接机，省下自己往返机场和在航站楼停车的时间与费用。告诉我们亲友的航班号和目的地，我们会直接和乘客确认会合地点。',
    tracking: '预订时可以请我们安排实时查看车辆位置，并在亲友上车后告知您。经乘客同意，我们可以在行程中与您保持联系。',
    action: '为亲友预约接机',
    message: '您好，我想安排亲友到 LAX 的接机。请告诉我如何实时查看车辆，以及怎样确认亲友已经上车。',
  },
  es: {
    title: '¿Vienen familiares o amigos a LAX?',
    body: 'Reserva un traslado privado para ellos y ahórrate el viaje al aeropuerto y el estacionamiento. Envíanos su número de vuelo y el destino. Coordinaremos directamente con ellos dónde encontrarse con el conductor.',
    tracking: 'Al reservar, pídenos que organicemos el seguimiento del vehículo en tiempo real y un aviso cuando tu invitado suba. Con su permiso, podemos mantenerte al tanto durante el traslado.',
    action: 'Organizar la recogida de un invitado',
    message: 'Hola, JasperLAX. Quisiera reservar una recogida en LAX para un invitado. ¿Cómo puedo seguir el vehículo y saber cuándo sube?',
  },
  ja: {
    title: 'LAXに着くご家族やご友人のお迎えに',
    body: 'ご本人に代わって専用車を予約できます。空港まで往復して駐車する手間が省けます。便名と目的地をお知らせいただければ、待ち合わせ場所はご乗車の方と直接確認します。',
    tracking: 'ご予約時に、車両の現在地をリアルタイムで確認したいことと、乗車後の連絡をご希望の旨をお伝えください。ご乗車の方の同意を得て、移動中の状況をお知らせできます。',
    action: '家族・友人のお迎えを相談',
    message: 'LAXで家族・友人のお迎えをお願いしたいです。車両の位置と、乗車したことをどう確認できるか教えてください。',
  },
  ko: {
    title: 'LAX에 도착하는 가족이나 친구를 맞이하시나요?',
    body: '가족이나 친구 대신 전용 차량을 예약하면 공항을 오가거나 터미널에 주차할 필요가 없습니다. 항공편 번호와 목적지를 알려 주시면 탑승객과 직접 만날 장소를 정합니다.',
    tracking: '예약할 때 차량 위치를 실시간으로 확인하고 탑승 후 연락을 받고 싶다고 알려 주세요. 탑승객이 동의하면 이동 중에도 진행 상황을 안내해 드릴 수 있습니다.',
    action: '가족·친구 공항 픽업 문의',
    message: '가족이나 친구의 LAX 픽업을 예약하고 싶습니다. 차량 위치와 탑승 여부를 어떻게 확인할 수 있는지 알려 주세요.',
  },
};

export const flightTiming = {
  en: {
    title: 'What time should I leave for an early or late flight?',
    intro: 'Start with the time your airline asks you to be at the terminal. Count back for the drive, loading bags and a traffic buffer. These are examples using assumed drive times. Check your own route and flight before booking.',
    early: ['6:30 a.m. flight', 'If you need to be at LAX at 4:30 a.m., allow 75 minutes for the drive, 15 for bags and 20 as a buffer. That puts your pickup at 2:40 a.m.'],
    late: ['11:00 p.m. flight', 'If you need to be at LAX at 8:00 p.m., allow 90 minutes for the drive, 15 for bags and 30 as a buffer. That puts your pickup at 5:45 p.m., during the evening commute.'],
  },
  zh: {
    title: '坐早班机或深夜航班，几点出发？',
    intro: '先确认航空公司要求几点到航站楼，再往前倒推车程、装行李和交通缓冲时间。下面的车程是算时间用的示例，预订前请按自己的路线和航班确认。',
    early: ['早上 6:30 起飞', '如果要在凌晨 4:30 到 LAX，按车程 75 分钟、装行李 15 分钟、缓冲 20 分钟计算，建议凌晨 2:40 上车。'],
    late: ['晚上 11:00 起飞', '如果要在晚上 8:00 到 LAX，按车程 90 分钟、装行李 15 分钟、缓冲 30 分钟计算，建议下午 5:45 上车，记得考虑下班高峰。'],
  },
  es: {
    title: '¿A qué hora salir para un vuelo temprano o nocturno?',
    intro: 'Parte de la hora a la que la aerolínea te pide estar en la terminal y réstale el trayecto, la carga del equipaje y un margen por tráfico. Estos ejemplos usan tiempos de viaje supuestos. Confirma los de tu ruta y vuelo al reservar.',
    early: ['Vuelo a las 6:30 a. m.', 'Si debes estar en LAX a las 4:30 a. m., calcula 75 minutos de trayecto, 15 para cargar el equipaje y 20 de margen. La recogida sería a las 2:40 a. m.'],
    late: ['Vuelo a las 11:00 p. m.', 'Si debes estar en LAX a las 8:00 p. m., calcula 90 minutos de trayecto, 15 para el equipaje y 30 de margen. La recogida sería a las 5:45 p. m., en hora punta.'],
  },
  ja: {
    title: '早朝便・深夜便なら、何時に出発？',
    intro: '航空会社が案内するターミナル到着時刻から、移動時間、荷物の積み込み、渋滞に備える時間を引きます。以下の所要時間は計算例です。予約前に出発地と便に合わせてご確認ください。',
    early: ['朝6:30発の便', 'LAXに朝4:30までに着く必要があり、移動75分、荷物の積み込み15分、余裕20分を見込むなら、お迎えは午前2:40です。'],
    late: ['夜11:00発の便', 'LAXに夜8:00までに着く必要があり、移動90分、積み込み15分、余裕30分を見込むなら、お迎えは夕方の混雑時間帯にあたる午後5:45です。'],
  },
  ko: {
    title: '이른 아침이나 늦은 밤 비행기라면 몇 시에 출발할까요?',
    intro: '항공사가 안내한 터미널 도착 시각에서 이동 시간, 짐 싣는 시간, 교통 여유 시간을 빼세요. 아래는 이동 시간을 가정한 계산 예시입니다. 예약 전에 실제 경로와 항공편을 확인해 주세요.',
    early: ['오전 6:30 출발 항공편', '오전 4:30까지 LAX에 도착해야 한다면 이동 75분, 짐 싣기 15분, 여유 20분을 잡아 오전 2:40에 출발하는 일정이 됩니다.'],
    late: ['오후 11:00 출발 항공편', '오후 8:00까지 LAX에 도착해야 한다면 이동 90분, 짐 싣기 15분, 여유 30분을 잡아 퇴근 시간대인 오후 5:45에 출발하는 일정이 됩니다.'],
  },
};

export const cruiseTransfer = {
  en: {
    rate: 'To or from LAX, from $99 per vehicle, one way',
    title: 'LAX transfers to and from the cruise terminals',
    intro: 'Check the terminal on your cruise documents before booking. San Pedro and Long Beach are separate ports. We confirm the route, pickup timing and fare for your sailing.',
    request: 'Hi JasperLAX, I’d like a private transfer quote for',
    details: 'Ship and sailing date:\nBoarding or disembarkation time:\nFlight number and time:\nPassengers, bags and child seats:',
  },
  zh: {
    rate: '往返 LAX，两个方向均为每车单程 $99 起',
    title: 'LAX 往返邮轮码头专车接送',
    intro: '预订前先看船票上的码头。San Pedro 和 Long Beach 是两个不同的港口。我们会按您的船期确认接送路线、时间和报价。',
    request: '您好，我想咨询这条邮轮码头专车路线',
    details: '船名和航次日期：\n登船或下船时间：\n航班号和时间：\n人数、行李件数和儿童座椅需求：',
  },
  es: {
    rate: 'Desde $99 por vehículo y trayecto, en ambos sentidos con LAX',
    title: 'Traslados entre LAX y las terminales de cruceros',
    intro: 'Revisa la terminal que figura en tus documentos de crucero. San Pedro y Long Beach son puertos distintos. Confirmaremos el trayecto, la hora de recogida y la tarifa para tu viaje.',
    request: 'Hola, JasperLAX. Quisiera una cotización de traslado privado para',
    details: 'Barco y fecha de salida:\nHora de embarque o desembarque:\nNúmero y hora del vuelo:\nPasajeros, maletas y sillas infantiles:',
  },
  ja: {
    rate: 'LAX発・LAX行きとも、片道1台 $99から',
    title: 'LAXとクルーズターミナル間の専用車送迎',
    intro: '予約前に乗船書類でターミナルをご確認ください。サンペドロとロングビーチは別の港です。船のスケジュールに合わせてルート、お迎え時刻、料金をご案内します。',
    request: '次のクルーズターミナル送迎の見積もりをお願いします。',
    details: '船名と出航日：\n乗船または下船時刻：\n便名と時刻：\n人数・荷物の数・チャイルドシート：',
  },
  ko: {
    rate: 'LAX 출발·도착 모두 차량 1대당 편도 $99부터',
    title: 'LAX와 크루즈 터미널 간 전용 차량',
    intro: '예약 전에 승선 서류에서 터미널을 확인해 주세요. 샌피드로와 롱비치는 서로 다른 항구입니다. 크루즈 일정에 맞춰 경로, 픽업 시간과 요금을 확인해 드립니다.',
    request: '다음 크루즈 터미널 전용 차량의 견적을 받고 싶습니다.',
    details: '선박 이름과 출항일:\n승선 또는 하선 시간:\n항공편 번호와 시간:\n인원, 짐 개수, 카시트:',
  },
};
