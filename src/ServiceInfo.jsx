import {RouteContext} from './route-content.js';
import {cv} from './conversion-copy.js';
import {BookingSteps,BufferTable} from './ConversionUI.jsx';
import React, {useContext} from 'react';
import {LanguageContext,localePath,translate} from './i18n.jsx';
import {serviceCopy} from './service-copy.js';
import {faqGroups} from './faq.js';
import {feeCopy} from './fee-copy.js';

const contactUrl='https://wa.me/16267042786';
const extras={
 en:'Meet & Greet $30 · Child seat $30 unless waived · Optional gratuity',
 zh:'举牌接机 $30 · 儿童座椅 $30（优惠减免除外）· 小费自愿',
 es:'Recepción con cartel $30 · Silla infantil $30 salvo exención · Propina opcional',
 ja:'出迎え $30・チャイルドシート $30（免除対象を除く）・チップ任意',
 ko:'피켓 마중 $30 · 카시트 $30 (면제 시 제외) · 팁 선택'
};
export function FeeSummary(){
 const notes=useContext(RouteContext);
 const lang=useContext(LanguageContext);const f=feeCopy[lang]||feeCopy.en;
 return <aside className="fee-summary"><h3>{f.title}</h3><p>{notes?extras[lang]:cv("fare",lang)}</p><a className="text-link" href={localePath('/policies/',lang)}>{f.qCancel} →</a></aside>;
}
export function BookingTip(){
 const lang=useContext(LanguageContext);const c=serviceCopy[lang]||serviceCopy.en;
 return <BookingSteps/>;
}
export function ServiceOverview({inner=false}){
 const lang=useContext(LanguageContext);const c=serviceCopy[lang]||serviceCopy.en;
 return <section className={inner?'inner-section service-overview':'section service-overview'} aria-labelledby="service-overview-title"><h2 id="service-overview-title">{c.overview}</h2><dl className="service-facts">{[[c.vehicle,cv("luggage",lang)],[c.areas,cv("areas",lang)],[c.pickup,cv("pickup",lang)],[c.fare,cv("fare",lang)]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><a className="text-link" href={localePath('/policies/',lang)}>{c.details} →</a></section>;
}
export function LuggageCheck({quoteUrl=contactUrl}){
 const lang=useContext(LanguageContext);const c=serviceCopy[lang]||serviceCopy.en;
 return <aside className="luggage-check"><h3>{c.luggageTitle}</h3><p>{cv("luggageHelp",lang)}</p><a className="quote-secondary action-button" data-cta="whatsapp" href={quoteUrl} target="_blank" rel="noopener noreferrer">{cv("whatsapp",lang)} ↗</a></aside>;
}
export default function ServiceInformation({privacy=false}){
 const lang=useContext(LanguageContext);const c=serviceCopy[lang]||serviceCopy.en;
 const f=feeCopy[lang]||feeCopy.en;
 const analyticsCopy={"en": ["Optional analytics and ads measurement", "Choose whether Google Analytics may measure visits and clicks, and Google Ads may measure WhatsApp, phone and new-booking clicks using cookies and ad-click identifiers. Clicks are not completed bookings. We do not send form messages or contact details. No personalized advertising. Booking services use their own cookies. Your choice lasts up to six months. Change it through Analytics preferences at the bottom of any page."], "zh": ["可选网站与广告效果统计", "您可选择是否允许 Google Analytics 统计访问与点击，以及 Google Ads 使用 Cookie 和广告点击标识统计 WhatsApp、电话与新预订入口点击。点击不代表订单完成。我们不发送表单留言或联系方式，不启用个性化广告。预订服务使用其自身的 Cookie。 选择最多保存六个月。您可在任意页面底部的统计偏好设置中更改或撤回同意。"], "es": ["Analítica y medición de anuncios opcionales", "Elige si Google Analytics puede medir visitas y clics, y Google Ads puede medir clics en WhatsApp, teléfono y nuevas reservas mediante cookies e identificadores publicitarios. Los clics no son reservas completadas. No enviamos mensajes ni datos de contacto ni activamos publicidad personalizada. Las reservas usan cookies propias. La elección se guarda hasta seis meses. Puedes cambiarla en las preferencias al final de la página."], "ja": ["任意のアクセス・広告効果測定", "Google Analytics の閲覧・クリック解析と、Google Ads による Cookie・広告クリック識別子を使用した WhatsApp、電話、新規予約入口のクリック測定を選択できます。クリックは予約完了ではありません。連絡先やフォーム本文は送信せず、パーソナライズ広告も有効にしません。予約サービスには独自の Cookie があります。 選択は最長6か月保存されます。各ページ下部の設定から変更・撤回できます。"], "ko": ["선택적 방문 분석 및 광고 측정", "Google Analytics의 방문·클릭 분석과 Google Ads의 쿠키 및 광고 클릭 식별자를 통한 WhatsApp·전화·신규 예약 진입 클릭 측정을 선택하세요. 클릭은 예약 완료가 아닙니다. 연락처와 문의 내용은 전송하지 않으며 맞춤 광고는 활성화하지 않습니다. 예약 서비스는 자체 쿠키를 사용합니다. 선택은 최대 6개월 저장됩니다. 페이지 하단의 설정에서 변경하거나 철회할 수 있습니다。"]};
 const sections=privacy?[[c.provided,c.providedText],[c.providers,c.providersText],[c.cookies,c.cookiesText],[c.requests,c.requestsText]]:[[c.fees,f.label+' '+f.fees],[c.confirmation,c.confirmationText],[c.waiting,null],[c.changes,f.cancel]];
 if(privacy)sections.push(analyticsCopy[lang]||analyticsCopy.en);
 return <main className="inner-page service-information"><div className="breadcrumb"><a href={localePath('/',lang)}>{translate('Home',lang)}</a> / {privacy?c.privacyTitle:c.policyTitle}</div><h1>{privacy?c.privacyTitle:c.policyTitle}</h1><p className="lead">{privacy?c.privacyIntro:c.intro}</p>{sections.map(([title,text])=><section className="information-section" key={title}><h2>{title}</h2>{text?<p>{text}</p>:<><BufferTable/>{[faqGroups[0].items[3][1],faqGroups[1].items[1][1]].map(p=><p key={p}>{translate(p,lang)}</p>)}<a className="text-link" href={localePath('/lax-pickup-guide/',lang)}>{c.guide} →</a></>}</section>)}<div className="information-links"><a data-cta="whatsapp" className="quote-secondary action-button" href={contactUrl} target="_blank" rel="noopener noreferrer">{c.contact} ↗</a>{privacy&&<a className="text-link" href="https://www.moovsapp.com/policy" target="_blank" rel="noopener noreferrer">{c.moovsPrivacy} ↗</a>}</div></main>;
}
