import {test,mock} from 'node:test';
import assert from 'node:assert/strict';
import core from '../supabase/functions/adigunmultieditor-accounts/account-core.mjs';
import {createEdgeAccountHandler,PRODUCT_ORIGIN,PROVIDER_ORIGIN} from '../supabase/functions/adigunmultieditor-accounts/edge-transport.mjs';
const env=()=>({SUPABASE_URL:PROVIDER_ORIGIN,SUPABASE_PUBLISHABLE_KEY:'fixture-public',ACCOUNT_SECRET:'a'.repeat(72),ACCOUNT_RPC_PROOF:'b'.repeat(72),ACCOUNT_LIMITER:{limit:async()=>({success:true})}});
const body={step:'begin',mode:'sign-in',email:'synthetic@example.invalid',password:'SYNTHETIC_PRODUCT_PASSWORD'};
const internal=(origin=PRODUCT_ORIGIN,type='application/json')=>new Request(origin+'/api/account',{method:'POST',headers:{Origin:origin,'Content-Type':type},body:JSON.stringify(body)});
test('direct core rejects wrong product/provider context before any privileged fetch',async()=>{
 let calls=0;const stub=mock.method(globalThis,'fetch',async()=>{calls++;throw Error('must not fetch')});
 try{assert.equal((await core.fetch(internal('https://another-product.invalid'),env())).status,403);assert.equal((await core.fetch(internal(),{...env(),SUPABASE_URL:'https://another-project.supabase.co'})).status,503);assert.equal((await core.fetch(internal(PRODUCT_ORIGIN,'application/jsonx'),env())).status,415);assert.equal(calls,0);}finally{stub.mock.restore()}
});
test('edge requires exact provider URL and JSON base type before invoking core',async()=>{
 let calls=0;const handler=createEdgeAccountHandler({env:env(),core:{async fetch(){calls++;return Response.json({step:'fixture-only'})}}});
 const request=(origin,type)=>new Request(origin+'/functions/v1/adigunmultieditor-accounts',{method:'POST',headers:{Origin:PRODUCT_ORIGIN,'Content-Type':type},body:'{"step":"guest"}'});
 assert.equal((await handler(request('https://another-project.supabase.co','application/json'))).status,404);
 for(const type of ['application/jsonx','text/plain','application/json-patch+json'])assert.equal((await handler(request(PROVIDER_ORIGIN,type))).status,415);
 assert.equal(calls,0);assert.equal((await handler(request(PROVIDER_ORIGIN,'Application/JSON ; charset=utf-8'))).status,200);assert.equal(calls,1);
});
test('privileged member/OTP fetches reject redirects and cannot select a preview RPC namespace',async()=>{
 const calls=[];const stub=mock.method(globalThis,'fetch',async(url,init)=>{calls.push(String(url));assert.equal(url.origin,PROVIDER_ORIGIN);assert.equal(init.redirect,'error');if(url.pathname.startsWith('/rest/v1/rpc/')){assert.equal(url.pathname,'/rest/v1/rpc/adigunmultieditor_check_product_password');assert.equal(JSON.parse(init.body).worker_proof,'b'.repeat(72));return Response.json(true)}assert.equal(url.pathname,'/auth/v1/otp');return Response.json({})});
 try{assert.equal((await core.fetch(internal(),env())).status,200);assert.equal(calls.length,2);calls.length=0;assert.equal((await core.fetch(internal(),{...env(),PRODUCT_ACCOUNT_PREFIX:'adigunmultieditor_preview'})).status,503);assert.equal(calls.length,0);}finally{stub.mock.restore()}
});
