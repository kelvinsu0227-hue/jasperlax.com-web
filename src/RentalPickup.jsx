const rules = 'https://www.flylax.com/lax-traffic-and-ground-transportation';
const reviewed = '2026-12-21';
const location = '5251 W. 98th St.';
const streets = 'Arbor Vitae St, Aviation Blvd, Century Blvd, La Cienega Blvd';
const lots = '96th Street Lot (6217 96th Street) / Century Lot (5800 W. Century Blvd)';
const copy = {
  en: {
    title: 'Picking someone up at the LAX rental car center',
    where: ['Location', `Rental counters are outside the terminals. The Rental Car Center (ConRAC) is at ${location} near I-405, within the area bounded by these streets: ${streets}.`],
    shuttle: ['From the terminal', 'For companies at the center, catch your rental company’s shuttle at the purple “Rental Car Shuttles” sign outside baggage claim on the lower Arrivals level.'],
    meet: ['Meeting up', 'For a pickup at the rental car center, check flylax.com for current pickup rules before you go.', 'For terminal pickup, meet at the outer curb outside baggage claim on the lower Arrivals level.', 'Free waiting lots'],
    offer: 'Rather not drive to LAX? Book a private pickup – Los Angeles area from $99.',
    checked: 'Checked against flylax.com on'
  },
  zh: {
    title: '如何在洛杉矶机场（LAX）租车中心接人',
    where: ['租车中心位置', `租车柜台在航站楼外。综合租车中心（ConRAC）位于 I-405 附近的 ${location}，周边道路为 ${streets}。`],
    shuttle: ['从航站楼出发', '如果租车公司在中心内，请到下层到达厅行李提取区外，在紫色「Rental Car Shuttles」标志下搭乘该公司的接驳车。'],
    meet: ['在哪里接人', '若约在租车中心见面，请在出发前到 flylax.com 核对最新接人规定。', '若在航站楼接人，请在下层到达厅行李提取区外的外侧路缘会合。', '免费等候停车场'],
    offer: '不想自己开车去 LAX？可预订私人接机，洛杉矶地区 $99 起。',
    checked: '核对来源为 flylax.com，日期为'
  },
  es: {
    title: 'Cómo recoger a alguien en el centro de alquiler de autos de LAX',
    where: ['Ubicación', `Los mostradores están fuera de las terminales. El centro de alquiler de autos (ConRAC) está en ${location}, cerca de la I-405, entre estas calles: ${streets}.`],
    shuttle: ['Desde la terminal', 'Si tu agencia está en el centro, toma su autobús bajo el letrero morado «Rental Car Shuttles» al salir de la zona de equipaje en el nivel inferior de llegadas.'],
    meet: ['Punto de encuentro', 'Si van a encontrarse en el centro de alquiler, consulta las normas vigentes en flylax.com antes de salir.', 'En la terminal, espera al pasajero junto a la acera exterior, frente a la salida de la zona de equipaje del nivel inferior de llegadas.', 'Estacionamientos de espera gratuitos'],
    offer: '¿Prefieres no conducir hasta LAX? Reserva una recogida privada desde $99 en el área de Los Ángeles.',
    checked: 'Verificado en flylax.com el'
  },
  ja: {
    title: 'LAXのレンタカーセンターでのお迎え方法',
    where: ['場所', `レンタカーの受付はターミナルの外にあります。レンタカーセンター（ConRAC）の住所は ${location} です。I-405 の近くで、${streets} に囲まれたエリアにあります。`],
    shuttle: ['ターミナルから', 'センター内の会社を利用する場合は、下の階の到着ロビーで手荷物受取所を出て、屋外の紫色の「Rental Car Shuttles」標識から各社のシャトルに乗ります。'],
    meet: ['待ち合わせ', 'センターでお迎えの場合は、出発前に flylax.com で最新のルールをご確認ください。', 'ターミナルでのお迎えは、下の階の到着フロアで手荷物受取所を出た先の外側の車寄せです。', '無料の待機用駐車場'],
    offer: 'LAXまでの運転を避けたい方は、貸切のお迎えをご予約ください。ロサンゼルス周辺は$99からです。',
    checked: 'flylax.com での確認日'
  },
  ko: {
    title: 'LAX 렌터카 센터에서 일행을 만나는 방법',
    where: ['위치', `렌터카 카운터는 터미널 밖에 있습니다. 렌터카 센터(ConRAC)는 I-405 인근 ${location}에 있으며 주변 도로는 ${streets}입니다.`],
    shuttle: ['터미널에서 이동', '센터에 입점한 업체를 이용한다면 아래층 도착장의 수하물 찾는 곳 밖에 있는 보라색 “Rental Car Shuttles” 표지판에서 해당 업체 셔틀을 타세요.'],
    meet: ['만나는 곳', '렌터카 센터에서 만날 경우 출발 전에 flylax.com에서 최신 픽업 규정을 확인하세요.', '터미널에서는 아래층 도착장 수하물 찾는 곳 밖의 바깥쪽 승차 구역에서 만나세요.', '무료 대기 주차장'],
    offer: 'LAX까지 직접 운전하기 부담스러우세요? 로스앤젤레스 지역 전용 픽업은 $99부터 예약할 수 있습니다.',
    checked: 'flylax.com 확인일'
  }
};

export default function RentalPickup({lang, Book, onBook}) {
  const c = copy[lang];
  const [before, after] = c.meet[1].split('flylax.com');
  return <section id="rental-car-center" aria-labelledby="rental-heading">
    <h2 id="rental-heading">{c.title}</h2>
    <table><tbody>
      {[c.where, c.shuttle].map(([label, text]) =>
        <tr key={label}><th scope="row">{label}</th><td>{text}</td></tr>)}
      <tr><th scope="row">{c.meet[0]}</th><td>
        {before}<a href={rules}>flylax.com</a>{after} {c.meet[2]}
        <br/>{c.meet[3]}: {lots}
      </td></tr>
    </tbody></table>
    <div className="rental-action"><p>{c.offer}</p><Book onBook={onBook}/></div>
    <p className="fine-print">{c.checked} <time dateTime={reviewed}>{reviewed}</time></p>
  </section>;
}
