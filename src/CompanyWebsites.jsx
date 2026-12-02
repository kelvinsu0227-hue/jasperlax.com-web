import React, {useContext} from 'react';
import {LanguageContext} from './i18n.jsx';
const copy = {
 en: ['Our other websites', 'Private Cadillac Escalade ESV transfers and chauffeur service in Los Angeles.', 'Luxury transportation, with sedan, SUV and group travel options.', 'Airport transfers and private car service in Japan, South Korea and China.'],
 zh: ['我们的其他网站', '洛杉矶 Cadillac Escalade ESV 私人接送与高端用车服务。', '豪华用车服务，提供轿车、SUV 及团队出行选择。', '日本、韩国和中国的机场接送与私人包车服务。'],
 es: ['Nuestros otros sitios web', 'Traslados privados y servicio con chófer en Cadillac Escalade ESV en Los Ángeles.', 'Transporte de lujo con opciones de sedán, SUV y viajes en grupo.', 'Traslados al aeropuerto y servicio de coche privado en Japón, Corea del Sur y China.'],
 ja: ['その他の運営サイト', 'ロサンゼルスでの Cadillac Escalade ESV によるプライベート送迎。', 'セダン、SUV、団体向け車両を提供する高級送迎サービス。', '日本・韓国・中国の空港送迎とプライベートチャーター。'],
 ko: ['다른 운영 웹사이트', '로스앤젤레스 Cadillac Escalade ESV 전용 이동 및 기사 서비스.', '세단, SUV 및 단체 이동을 위한 고급 차량 서비스.', '일본, 한국, 중국의 공항 이동 및 전용 차량 서비스.']
};
export default function CompanyWebsites() {
 const lang = useContext(LanguageContext);
 const [title, ...descriptions] = copy[lang] || copy.en;
 const sites = [
  ['https://jasperlaxelite.com/', <span className="elite-wordmark">Jasper<span className="wordmark-lax">LAX</span>elite.com</span>],
  ['https://jasperlimo.com/', 'Jasperlimo.com'],
  ['https://jasperasia.com/', 'JasperAsia.com']
 ];
 return <section className="company-websites" aria-label={title}>
  <h3>{title}</h3>
  <div className="company-websites-grid">{sites.map(([url, name], index) => <div className="company-website" key={url}>
   <a href={url} target="_blank" rel="noopener noreferrer"><span translate="no">{name}</span><span aria-hidden="true">↗</span></a>
   <p>{descriptions[index]}</p>
  </div>)}</div>
 </section>;
}
