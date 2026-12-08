import {test} from 'node:test';
import assert from 'node:assert/strict';
import {quote} from '../src/catalog.mjs';
import {createApi} from '../src/server.mjs';
test('server-owned integer prices and quantities',()=>assert.equal(quote([{id:'atlas-mug',quantity:2,priceCents:1}]).totalCents,3600));
test('invalid, duplicate and out-of-stock items rejected',()=>{for(const items of [[],[null],[{id:'nope',quantity:1}],[{id:'atlas-mug',quantity:25}],[{id:'atlas-mug',quantity:0}],[{id:'atlas-mug',quantity:1.5}],[{id:'atlas-mug',quantity:1},{id:'atlas-mug',quantity:1}]])assert.throws(()=>quote(items));});
test('real HTTP routes',async t=>{const s=createApi();await new Promise(r=>s.listen(0,'127.0.0.1',r));t.after(()=>s.close());const b=`http://127.0.0.1:${s.address().port}`;assert.equal((await (await fetch(b+'/v1/products')).json()).products.length,3);const q=await fetch(b+'/v1/quotes',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({items:[{id:'atlas-tote',quantity:1}]})});assert.equal(q.status,200);assert.equal((await q.json()).totalCents,2200);assert.equal((await fetch(b+'/v1/quotes',{method:'POST',headers:{'content-type':'application/json'},body:'{'})).status,400);assert.equal((await fetch(b+'/missing')).status,404);});
