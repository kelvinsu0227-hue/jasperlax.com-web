import {areaRoutes} from '../src/area-routes.js';
import {airportSeo,charterSeo,ranchoSeo} from '../src/seo-round1-copy.js';
import {brandCopy} from '../src/brand-copy.js';
import {inlandCityPaths,inlandTransferCopy} from '../src/inland-transfer-copy.js';
import {laTransferCopy,pasadenaRoutePath} from '../src/la-city-routes.js';
import {robotsMeta,robotsFile,siteOrigin} from './seo-policy.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import path from 'node:path';
import {routeNotes,answerForRoute,render,paths,metadata,languages,parseLocale,localePath,questions,guideQuestions,translate} from '../dist/ssr/entry-server.js';
const profile='production';
const root=path.resolve('dist/client');
const publicPaths=new Set(paths);
const base=readFileSync(path.join(root,'index.html'),'utf8');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
for(const url of paths){
 const meta=metadata(url);
 const locale=parseLocale(url);
 const localizedLanguages=languages.filter(([code])=>publicPaths.has(localePath(locale.path,code)));
 const alternates=localizedLanguages.length < 2 ? '' : localizedLanguages.map(([code])=>`<link rel="alternate" hreflang="${code==='zh'?'zh-Hans':code}" href="https://jasperlax.com${localePath(locale.path,code)}"/>`).join('')+`<link rel="alternate" hreflang="x-default" href="https://jasperlax.com${locale.path}"/>`;
 const schema={'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':'https://jasperlax.com/#organization',name:'JasperLAX',url:'https://jasperlax.com/',telephone:'+1-626-704-2786',logo:siteOrigin+'/assets/jasperlax-wordmark.svg',address:{'@type':'PostalAddress',addressLocality:'San Marino',addressRegion:'CA',addressCountry:'US'}},{'@type':'WebSite','@id':siteOrigin+'/#website',url:siteOrigin+'/',name:'JasperLAX.com',publisher:{'@id':siteOrigin+'/#organization'},inLanguage:locale.lang},{'@type':'Service',url:siteOrigin+url,name:'Toyota Sienna LAX airport transfers',provider:{'@id':'https://jasperlax.com/#organization'},areaServed:['Los Angeles County','Orange County','San Bernardino County','Riverside County','Ventura County'],serviceType:'Private airport transfer'},...(locale.path==='/'?[]:[{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:translate('Home',locale.lang),item:siteOrigin+localePath('/',locale.lang)},{'@type':'ListItem',position:2,name:meta.breadcrumbTitle ?? meta.title.split(' | ')[0],item:`https://jasperlax.com${url}`}]}])]};
 const organization=schema['@graph'].find(item=>item['@type']==='Organization');
 organization.name='Jasper Limousine Service';
 organization.url='https://jasperlimo.com/';
 organization.brand=[{'@type':'Brand','@id':siteOrigin+'/#brand',name:'JasperLAX',url:siteOrigin+'/',description:brandCopy[locale.lang].economy},{'@type':'Brand','@id':'https://jasperlimo.com/#brand',name:'Jasper Limousine Service',url:'https://jasperlimo.com/',description:brandCopy[locale.lang].luxury}];
 schema['@graph'].push({'@type':'LocalBusiness','@id':siteOrigin+'/#local-business',name:'JasperLAX — Jasper Limousine Service',url:siteOrigin+'/',telephone:'+1-626-704-2786',address:organization.address,areaServed:['Los Angeles County','Orange County','San Bernardino County','Riverside County','Ventura County'],priceRange:areaRoutes[locale.path]?undefined:'$99–$339',parentOrganization:{'@id':organization['@id']},identifier:'CPUC TCP 47731'});
 organization.contactPoint={'@type':'ContactPoint',telephone:'+1-626-704-2786',contactType:'Reservations and customer support',url:siteOrigin+localePath('/contact/',locale.lang)};
 const service=schema['@graph'].find(item=>item['@type']==='Service');
 service.brand={'@id':siteOrigin+'/#brand'};
 if(locale.path==='/tour-charter/') Object.assign(service,{name:meta.title.split(' | ')[0],description:meta.description,serviceType:'Private chauffeured sightseeing charter',areaServed:['Los Angeles']});
 if(locale.path==='/routes/sna-disneyland/') Object.assign(service,{name:meta.title.split(' | ')[0],description:meta.description,areaServed:['Orange County']});
 if(locale.path==='/routes/san-diego-lax/') Object.assign(service,{name:meta.title.split(' | ')[0],description:meta.description,areaServed:['Los Angeles International Airport','Downtown San Diego']});
 const cityRoute = inlandTransferCopy[locale.path] ?? laTransferCopy[locale.path] ?? areaRoutes[locale.path];
 if(cityRoute) Object.assign(service,{name:meta.title.split(' | ')[0],description:meta.description,areaServed:['Los Angeles International Airport',cityRoute.city]});
 if(areaRoutes[locale.path]){
   service.offers={'@type':'Offer',url:siteOrigin+url,
     priceSpecification:{'@type':'PriceSpecification',minPrice:areaRoutes[locale.path].fare,priceCurrency:'USD'}};
 }
 service['@id']=siteOrigin+url+'#service';
 schema['@graph'].push({'@type':'WebPage','@id':siteOrigin+url+'#webpage',url:siteOrigin+url,name:meta.title,description:meta.description,inLanguage:locale.lang,isPartOf:{'@id':siteOrigin+'/#website'},about:{'@id':service['@id']},publisher:{'@id':siteOrigin+'/#organization'}});
 const notes=routeNotes(url);
 if(notes)schema['@graph'].push({'@type':'FAQPage',mainEntity:notes.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});
 const hasRouteFaq = !notes && locale.path.startsWith('/routes/') && !areaRoutes[locale.path]
  && !['/routes/sna-disneyland/','/routes/san-diego-lax/',...inlandCityPaths].includes(locale.path)
  && (!laTransferCopy[locale.path] || locale.path === pasadenaRoutePath);
 if(locale.path==='/'||locale.path==='/faq/'||locale.path==='/lax-pickup-guide/'||hasRouteFaq) schema['@graph'].push({'@type':'FAQPage',mainEntity:(locale.path==='/lax-pickup-guide/'?guideQuestions:questions).map(([q,a])=>({'@type':'Question',name:translate(q,locale.lang),acceptedAnswer:{'@type':'Answer',text:translate(answerForRoute(locale.path,locale.lang,q,a),locale.lang)}}))});

 const extraFaq=locale.path==='/lax-pickup-guide/'?airportSeo[locale.lang].faqs:locale.path==='/tour-charter/'?charterSeo[locale.lang].faqs:locale.path==='/routes/rancho-cucamonga-lax/'?ranchoSeo[locale.lang].faqs:null;
 if(extraFaq){let faq=schema['@graph'].find(x=>x['@type']==='FAQPage');if(!faq){faq={'@type':'FAQPage',mainEntity:[]};schema['@graph'].push(faq)}faq.mainEntity.unshift(...extraFaq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}})));}
 if(meta.articleTitle) schema['@graph'].push({'@type':'Article',headline:meta.articleTitle,description:meta.description,inLanguage:locale.lang,mainEntityOfPage:{'@id':siteOrigin+url+'#webpage'},author:{'@id':siteOrigin+'/#organization'},publisher:{'@id':siteOrigin+'/#organization'}});
 const social=`<link rel="describedby" type="text/plain" href="${siteOrigin}/llms.txt"/><meta property="og:type" content="${meta.articleTitle ? 'article' : 'website'}"/><meta property="og:site_name" content="JasperLAX.com"/><meta property="og:title" content="${escape(meta.title)}"/><meta property="og:description" content="${escape(meta.description)}"/><meta property="og:url" content="${siteOrigin}${url}"/><meta property="og:image" content="${siteOrigin}/assets/sienna-hero.webp"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${escape(meta.title)}"/><meta name="twitter:description" content="${escape(meta.description)}"/>`;
 const html=base.replace(/<meta name="robots"[^>]+>/,`<meta name="robots" content="${robotsMeta()}" />`).replace('<html lang="en">',`<html lang="${locale.lang}">`).replace(/<title>[\s\S]*?<\/title>/,`<title>${escape(meta.title)}</title>`).replace(/<meta name="description"[^>]+>/,`<meta name="description" content="${escape(meta.description)}" />`).replace('</head>',`${social}<link rel="canonical" href="https://jasperlax.com${url}"/>${alternates}<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>`).replace('<div id="root"></div>',`<div id="root">${render(url)}</div>`);
 const target=url==='/'?root:path.join(root,url.slice(1));mkdirSync(target,{recursive:true});writeFileSync(path.join(target,'index.html'),html);
}
writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(url=>`<url><loc>https://jasperlax.com${url}</loc></url>`).join('')}</urlset>`);
writeFileSync(path.join(root,'robots.txt'),robotsFile());
writeFileSync(path.resolve('dist/seo-build.json'),JSON.stringify({profile,indexablePages:paths.length},null,2));
console.log(`Prerendered ${paths.length} pages. SEO build profile: ${profile}.`);

const errorHtml=base.replace(/<title>[\s\S]*?<\/title>/,'<title>Page not found | JasperLAX</title>').replace(/<meta name="robots"[^>]+>/,'<meta name="robots" content="noindex,follow"/>').replace('<div id="root"></div>',`<div id="root">${render('/404/')}</div>`);
writeFileSync(path.join(root,'404.html'),errorHtml);
