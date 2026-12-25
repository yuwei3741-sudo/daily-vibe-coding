import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist'), types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.txt':'text/plain'};
http.createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)));if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403).end();return}const data=await readFile(f);res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'}).end(data)}catch{res.writeHead(404).end('Not found')}}).listen(8000,'127.0.0.1',()=>console.log('Open http://localhost:8000'));
