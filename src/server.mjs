import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { products, quote } from './catalog.mjs';
export function createApi() {
  return createServer(async (req,res) => {
    const send=(status,data)=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(data));};
    if(req.method==='GET' && req.url==='/health') return send(200,{status:'ok',mode:'demo'});
    if(req.method==='GET' && req.url==='/v1/products') return send(200,{products});
    if(req.method==='POST' && req.url==='/v1/quotes') {
      if(!/^application\/json(?:[ \t]*;[ \t]*charset[ \t]*=[ \t]*(?:utf-8|"utf-8"))?$/i.test(String(req.headers['content-type']||'').trim())) return send(415,{error:'json required'});
      let bytes=0;const chunks=[];
      try { for await (const chunk of req) {bytes+=chunk.length;if(bytes>16384){send(413,{error:'body too large'});return;}chunks.push(chunk);} return send(200,quote(JSON.parse(Buffer.concat(chunks)).items)); }
      catch {return send(400,{error:'invalid quote request'});}
    }
    send(404,{error:'not found'});
  });
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) createApi().listen(4100,'127.0.0.1',()=>console.log('Demo API http://127.0.0.1:4100'));
