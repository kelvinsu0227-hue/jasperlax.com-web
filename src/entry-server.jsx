import React from 'react';
import {renderToString} from 'react-dom/server';
import {App, paths, metadata} from './App.jsx';
export {paths, metadata};
export {questions,guideQuestions} from './App.jsx';
export {languages,parseLocale,localePath,translate} from './i18n.jsx';
import {RouteContext,routeKey,unpack} from './route-content.js';
import {parseLocale} from './i18n.jsx';
export {answerForRoute} from './route-content.js';
const pages=import.meta.glob('./route-notes/*.js',{eager:true});
export function routeNotes(url){
 const {path,lang}=parseLocale(url);
 const key=routeKey(path);
 return key?unpack(pages['./route-notes/'+key+'.js'].default[lang]):null;
}
export function render(path){return renderToString(<RouteContext.Provider value={routeNotes(path)}><App initialPath={path}/></RouteContext.Provider>);}
