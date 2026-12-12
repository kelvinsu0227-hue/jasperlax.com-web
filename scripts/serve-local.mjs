import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist/client');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'};
http.createServer(async(req,res)=>{
 try{const url=new URL(req.url,'http://localhost');let pathname=decodeURIComponent(url.pathname);let file=path.resolve(root,'.'+pathname);if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403);res.end();return;}let status=200;
 try{const info=await stat(file);if(info.isDirectory())file=path.join(file,'index.html');await stat(file);}catch{status=404;file=path.join(root,'404.html');}
 const body=await readFile(file);res.writeHead(status,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:body);
 }catch{res.writeHead(500);res.end('Unable to serve preview');}
}).listen(Number(process.env.PORT||4178),'127.0.0.1',()=>console.log('Local build preview: http://127.0.0.1:'+(process.env.PORT||4178)));
