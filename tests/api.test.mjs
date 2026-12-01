import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
test('REST contract: success and not found',async()=>{
 const server=createServer((req,res)=>{res.setHeader('Content-Type','application/json');if(req.url==='/users/1'){res.end(JSON.stringify({id:1,name:'Demo'}));}else{res.statusCode=404;res.end(JSON.stringify({error:'Not found'}));}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{const base='http://127.0.0.1:'+server.address().port;
 const ok=await fetch(base+'/users/1');assert.equal(ok.status,200);assert.match(ok.headers.get('content-type'),/json/);assert.deepEqual(await ok.json(),{id:1,name:'Demo'});
 const missing=await fetch(base+'/users/2');assert.equal(missing.status,404);assert.equal((await missing.json()).error,'Not found');
 }finally{await new Promise(resolve=>server.close(resolve));}
});