import React, {useContext} from 'react';
import {LanguageContext} from './i18n.jsx';
const copy = {
 en: ['Our websites', 'Toyota Sienna airport transfers to & from LAX.', 'Los Angeles Escalade ESV chauffeur service.', 'Luxury sedans, SUVs and group travel.', 'Japan, Korea & China airport transfers and private rides.', 'Private journeys in Japan, China and South Korea.'],
 zh: ['我们的网站', 'Toyota Sienna 私人机场接送，往返 LAX。', '洛杉矶 Escalade ESV 高端接送。', '豪华轿车、SUV 与团队用车。', '日本、韩国、中国机场接送与包车。', '日本、中国与韩国私人定制旅行。'],
 es: ['Nuestros sitios web', 'Traslados Toyota Sienna hacia y desde LAX.', 'Escalade ESV con chófer en Los Ángeles.', 'Sedanes, SUV y transporte de lujo para grupos.', 'Traslados y coche privado en Japón, Corea y China.', 'Viajes privados por Japón, China y Corea del Sur.'],
 ja: ['運営サイト', 'Toyota Sienna による LAX 空港送迎。', 'ロサンゼルスの Escalade ESV 高級送迎。', '高級セダン・SUV・団体送迎。', '日本・韓国・中国の空港送迎と貸切車。', '日本・中国・韓国のプライベート旅行。'],
 ko: ['운영 웹사이트', 'Toyota Sienna LAX 공항 이동.', '로스앤젤레스 Escalade ESV 고급 이동.', '고급 세단, SUV 및 단체 이동.', '일본·한국·중국 공항 이동 및 전용 차량.', '일본·중국·한국 맞춤 프라이빗 여행.']
};
export default function CompanyWebsites() {
 const lang = useContext(LanguageContext);
 const [title, ...descriptions] = copy[lang] || copy.en;
 const sites = [
  ['https://jasperlax.com/', <span className="elite-wordmark">Jasper<span className="wordmark-lax main-site-lax">LAX</span>.com</span>],
  ['https://jasperlaxelite.com/', <span className="elite-wordmark">Jasper<span className="wordmark-lax">LAX</span>elite.com</span>],
  ['https://jasperlimo.com/', 'Jasperlimo.com'],
  ['https://jasperasia.com/', 'JasperAsia.com'],
  ['https://openeasttravel.com/', 'OpenEastTravel.com']
 ];
 return <section className="company-websites" aria-label={title}>
  <h3>{title}</h3>
  <div className="company-websites-grid">{sites.map(([url, name], index) => <div className="company-website" key={url}>
   <a href={url} target="_blank" rel="noopener noreferrer"><span translate="no">{name}</span><span aria-hidden="true">↗</span></a>
   <p>{descriptions[index]}</p>
  </div>)}</div>
 </section>;
}
