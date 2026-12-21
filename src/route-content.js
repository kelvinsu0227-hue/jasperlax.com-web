import {createContext} from 'react';
import {pageFare,cv} from './conversion-copy.js';

export const RouteContext=createContext(null);
export const routeKeys=['santa-barbara','los-angeles','orange-county','san-bernardino','anaheim','san-diego','long-beach','ontario'];
export function routeKey(path){
 const key=path.split('/')[2]?.replace(/-lax$/,'');
 return path==='/routes/'+key+'-lax/' && routeKeys.includes(key)?key:null;
}
export function answerForRoute(path,lang,q,a){
 if(q!=='How much does a ride cost?'|| !/^\/routes\/[^/]+\/$/.test(path))return a;
 const rate='$'+pageFare(path);
 return ({en:'From '+rate,zh:rate+' 起',es:'Desde '+rate,ja:rate+'〜',ko:rate+'부터'})[lang]+' · '+cv('priceNote',lang)+' · '+cv('exact',lang);
}
export function unpack(row){
 if(!Array.isArray(row))return row;
 const [place,description,clock,...rest]=row;
 return {place,description,clock,guide:rest.find(x=>x.region),sections:rest.filter(x=>x.length===3),faq:rest.filter(x=>x.length===2)};
}
