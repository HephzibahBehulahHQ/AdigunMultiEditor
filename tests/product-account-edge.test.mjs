import {test, mock} from 'node:test';
import assert from 'node:assert/strict';
import core from '../supabase/functions/adigunmultieditor-accounts/account-core.mjs';
import {createEdgeAccountHandler, PRODUCT_ORIGIN} from '../supabase/functions/adigunmultieditor-accounts/edge-transport.mjs';
const endpoint='https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adigunmultieditor-accounts';
const installationId='ffb7a09c-afbe-4c09-9bad-40dc2159e8ee';
function fixture() {
  const leases=new Map();let now=Date.now(),claims=0,reads=0;
  const env={SUPABASE_URL:'https://fqcbfnktdvqojyezxeis.supabase.co',SUPABASE_PUBLISHABLE_KEY:'test-public',ACCOUNT_SECRET:'test-only-encryption-key',ACCOUNT_RPC_PROOF:'test-only-proof',ACCOUNT_LIMITER:{limit:async()=>({success:true})},GUEST_TRIALS:{
    async claim(key){claims++;if(!leases.has(key))leases.set(key,{startedAt:now,expiresAt:now+240000});return {...leases.get(key),serverNow:now};},
    async read(key){reads++;return leases.has(key)?{...leases.get(key),serverNow:now}:null;}}};
  const handler=createEdgeAccountHandler({core,env});
  const post=async(body,origin=PRODUCT_ORIGIN)=>{
    const response=await handler(new Request(endpoint,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)}));
    return {response,data:await response.json()};
  };
  return {env,handler,post,leases,advance:ms=>{now+=ms;},stats:()=>({claims,reads})};
}
test('public landing/status/preflight never starts a guest trial',async()=>{
  const f=fixture();let r=await f.post({step:'guest'});assert.equal(r.data.trialAvailable,true);assert.equal(r.data.remainingMs,0);assert.deepEqual(f.stats(),{claims:0,reads:0});
  const preflight=await f.handler(new Request(endpoint,{method:'OPTIONS',headers:{Origin:PRODUCT_ORIGIN,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type'}}));assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),PRODUCT_ORIGIN);assert.equal(preflight.headers.has('Access-Control-Allow-Credentials'),false);
  assert.equal((await f.handler(new Request(endpoint,{headers:{Origin:PRODUCT_ORIGIN}}))).status,405);assert.deepEqual(f.stats(),{claims:0,reads:0});
});
test('real encrypted trial is exactly240000ms and tabs, reload and expiry never remint the lease',async()=>{
  const f=fixture();const first=await f.post({step:'guest',allowStart:true,installationId});
  assert.equal(first.response.status,200);assert.equal(first.data.expiresAt-first.data.startedAt,240000);assert.equal(first.data.remainingMs,240000);assert.match(first.data.leaseId,/^[a-f0-9]{64}$/);
  assert.match(first.data.ticketUpdates.trial,/^[0-9a-f]{24}\./);assert.equal(first.response.headers.has('Set-Cookie'),false);
  assert.equal(first.response.headers.get('Cache-Control'),'no-store');
  const tickets={trial:first.data.ticketUpdates.trial};f.advance(1);
  const replay=await f.post({step:'guest',allowStart:true,installationId,tickets});assert.equal(replay.data.remainingMs,239999);assert.equal(replay.data.expiresAt,first.data.expiresAt);assert.equal(replay.data.leaseId,first.data.leaseId);
  const otherTab=await f.post({step:'guest',allowStart:true,installationId});assert.equal(otherTab.data.expiresAt,first.data.expiresAt);assert.equal(f.leases.size,1);
  f.advance(239999);
  for(const payload of [{step:'guest',tickets},{step:'guest',tickets,allowStart:true,installationId:'f02f2343-50ab-4492-a83b-88cc832a5244'},{step:'guest',allowStart:true,installationId}]){
    const expired=await f.post(payload);assert.equal(expired.data.remainingMs,0);assert.equal(expired.data.trialAvailable,false);assert.equal(expired.data.expiresAt,first.data.expiresAt);
  }
  assert.equal(f.leases.size,1);
});
test('strict origin, route, envelope and request-size checks do not invoke the account core',async()=>{
  const f=fixture();const calls=[];const handler=createEdgeAccountHandler({core:{fetch:async()=>{calls.push(1);throw Error('must not run');}},env:f.env});
  for(const origin of ['https://another-product.example', 'null','']) assert.equal((await handler(new Request(endpoint,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:'{}'}))).status,403);
  const request=(body,path=endpoint)=>new Request(path,{method:'POST',headers:{Origin:PRODUCT_ORIGIN,'Content-Type':'application/json'},body});
  for(const body of ['[]','null','{"step":"guest","provider":"evil"}',JSON.stringify({step:'guest',leaseId:'not-an-access-credential'}),JSON.stringify({step:'guest',tickets:{session:'fake'}}),JSON.stringify({step:'guest',tickets:{another:'fake'}}),JSON.stringify({step:'guest',password:'x'.repeat(17000)})])assert.equal((await handler(request(body))).status,400);
  assert.equal((await handler(request('{}',endpoint+'?token=forbidden'))).status,404);assert.equal(calls.length,0);
});
test('missing store, invalid DB deadlines and unavailable throttle fail closed without local trial fallback',async()=>{
  const f=fixture();delete f.env.GUEST_TRIALS;assert.equal((await f.post({step:'guest',allowStart:true,installationId})).response.status,503);
  const g=fixture();g.env.GUEST_TRIALS.claim=async()=>({startedAt:1000,expiresAt:240999,serverNow:1000});assert.equal((await g.post({step:'guest',allowStart:true,installationId})).response.status,503);
  const h=fixture();h.env.ACCOUNT_LIMITER.limit=async()=>({success:false});assert.equal((await h.post({step:'guest',allowStart:true,installationId})).response.status,429);assert.equal(h.leases.size,0);
});
test('syntactically valid forged encrypted ticket cannot create a fresh trial',async()=>{
  const f=fixture();const bad='00'.repeat(12)+'.'+'00'.repeat(32);const r=await f.post({step:'guest',allowStart:true,installationId,tickets:{trial:bad}});assert.equal(r.data.remainingMs,0);assert.equal(r.data.trialAvailable,false);assert.equal(f.leases.size,0);
});
for(const mode of ['sign-in','register','reset-password']) test(mode+' requires fresh verified identity and own-session signout',async()=>{
 const f=fixture();const first=await f.post({step:'guest',allowStart:true,installationId});f.advance(240000);let sends=0,currentMode=mode;const user={id:'11111111-1111-4111-8111-111111111111',email:'synthetic@example.test',email_confirmed_at:'2026-01-01',is_anonymous:false};
 const stub=mock.method(globalThis,'fetch',async(url,init)=>{
  const payload=init.body?JSON.parse(init.body):{};
  if(url.pathname==='/auth/v1/otp'){assert.equal(payload.create_user,currentMode==='register');sends++;return Response.json({});}
  if(url.pathname==='/auth/v1/verify')return Response.json({access_token:'synthetic-provider-access',refresh_token:'synthetic-refresh',user});
  if(url.pathname==='/auth/v1/user')return Response.json(user);
  assert.equal(url.hostname,'fqcbfnktdvqojyezxeis.supabase.co');assert.ok(url.pathname.startsWith('/rest/v1/rpc/adigunmultieditor_'));if(!url.pathname.endsWith('_has_verified_product_session'))assert.equal(payload.worker_proof,'test-only-proof');return Response.json(true);
 });
 try{
  async function beginVerify(){const begin=await f.post({step:'begin',mode:currentMode,email:user.email,password:'Only synthetic product password'});assert.equal(begin.data.step,'verify');return f.post({step:'verify',code:'123456',tickets:{challenge:begin.data.ticketUpdates.challenge}});}
  let verified=await beginVerify();if(mode!=='sign-in'){assert.equal(verified.data.step,mode==='register'?'registered':'password-reset');assert.equal(verified.data.ticketUpdates.session,null);currentMode='sign-in';verified=await beginVerify();}
  assert.equal(verified.data.step,'signed-in');assert.equal(verified.data.ticketUpdates.challenge,null);assert.ok(verified.data.ticketUpdates.session);assert.equal(verified.data.expiresAt-verified.data.serverNow,8*60*60*1000);assert.equal(verified.data.remainingMs,8*60*60*1000);
  const tickets={session:verified.data.ticketUpdates.session,trial:first.data.ticketUpdates.trial};const active=await f.post({step:'guest',tickets});assert.equal(active.data.step,'signed-in');assert.ok(active.data.remainingMs>240000);
  const out=await f.post({step:'sign-out',tickets});assert.deepEqual(out.data.ticketUpdates,{session:null,challenge:null});assert.equal(sends,mode==='sign-in'?1:2);for(const privateValue of ['synthetic-provider-access','synthetic-refresh','test-only-proof','test-only-encryption-key'])assert.ok(!JSON.stringify(verified.data).includes(privateValue));
 }finally{stub.mock.restore();}
});

test('valid trial tampering and another product signing secret cannot unlock or remint',async()=>{
  const owner=fixture();const first=await owner.post({step:'guest',allowStart:true,installationId});
  const original=first.data.ticketUpdates.trial,last=original.at(-1),tampered=original.slice(0,-1)+(last==='0'?'1':'0');
  const changed=await owner.post({step:'guest',allowStart:true,installationId,tickets:{trial:tampered}});
  assert.equal(changed.data.remainingMs,0);assert.equal(changed.data.trialAvailable,false);assert.equal(owner.leases.size,1);
  const other=fixture();other.env.ACCOUNT_SECRET='independently-scoped-other-product-secret';
  const rejected=await other.post({step:'guest',allowStart:true,installationId,tickets:{trial:original}});
  assert.equal(rejected.data.remainingMs,0);assert.equal(rejected.data.trialAvailable,false);assert.equal(other.leases.size,0);
});
test('concurrent transport claims share the same first-entry deadline; provider DB atomicity is a separate acceptance gate',async()=>{
  const f=fixture();const replies=await Promise.all(Array.from({length:8},()=>f.post({step:'guest',allowStart:true,installationId})));
  assert.equal(new Set(replies.map(r=>r.data.expiresAt)).size,1);assert.equal(new Set(replies.map(r=>r.data.leaseId)).size,1);assert.equal(f.leases.size,1);
});
test('all other named product origins are denied and browser cookies are not a bearer transport',async()=>{
  const f=fixture();for(const product of ['drawsheet','oscilloscope','iot','machinelearning','cyberspace'])assert.equal((await f.post({step:'guest'},'https://adigun'+product+'.hephzibahbehulah.com')).response.status,403);
  const first=await f.post({step:'guest',allowStart:true,installationId});const before=f.stats();
  const response=await f.handler(new Request(endpoint,{method:'POST',headers:{Origin:PRODUCT_ORIGIN,'Content-Type':'application/json',Cookie:'__Host-adigunmultieditor-trial='+first.data.ticketUpdates.trial},body:JSON.stringify({step:'guest'})}));
  const data=await response.json();assert.equal(data.remainingMs,0);assert.equal(data.trialAvailable,true);assert.deepEqual(f.stats(),before);assert.equal(response.headers.has('Set-Cookie'),false);
});
test('unavailable Deno-compatible getSetCookie response contract fails closed without leaking a session',async()=>{
  const response=Response.json({step:'signed-in',remainingMs:1000});Object.defineProperty(response.headers,'getSetCookie',{value:undefined});
  const f=fixture(),handler=createEdgeAccountHandler({core:{fetch:async()=>response},env:f.env});
  const result=await handler(new Request(endpoint,{method:'POST',headers:{Origin:PRODUCT_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify({step:'guest'})}));
  assert.equal(result.status,503);assert.deepEqual(await result.json(),{error:'account-unavailable'});
});


test('another product crypto purpose is rejected even with the same test-only secret',async()=>{
  const f=fixture(),first=await f.post({step:'guest',allowStart:true,installationId});
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('adigunoscilloscope:challenge:'+f.env.ACCOUNT_SECRET));
  const key=await crypto.subtle.importKey('raw',digest,'AES-GCM',false,['encrypt']);
  const iv=new Uint8Array(12);iv[0]=1;
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify({kind:'guest',installationKey:first.data.leaseId,expiresAt:first.data.expiresAt})));
  const hex=b=>Buffer.from(b).toString('hex'),foreign=hex(iv)+'.'+hex(cipher);
  const denied=await f.post({step:'guest',allowStart:true,installationId,tickets:{trial:foreign}});
  assert.equal(denied.data.remainingMs,0);assert.equal(denied.data.trialAvailable,false);assert.equal(f.leases.size,1);
});

test('opt-in identity uses a bounded opaque envelope, live UUID/product checks and own-session revoke; legacy clients stay compatible',async()=>{
 const f=fixture(),A='11111111-1111-4111-8111-111111111111',secretToken='synthetic-provider-token-'+ 'x'.repeat(1400);let userStatus=200,revokes=0,providerSeconds=600;const user={id:A,email:'synthetic@example.test',email_confirmed_at:'2026-01-01',is_anonymous:false};
 const stub=mock.method(globalThis,'fetch',async(url,init)=>{const body=init.body?JSON.parse(init.body):{};if(url.pathname==='/auth/v1/otp')return Response.json({});if(url.pathname==='/auth/v1/verify')return Response.json({access_token:secretToken,refresh_token:'private-refresh',expires_at:Math.floor(Date.now()/1000)+providerSeconds,user});if(url.pathname==='/auth/v1/user')return userStatus===200?Response.json(user):Response.json({},{status:userStatus});if(url.pathname.endsWith('_revoke_own_product_session')){revokes++;assert.equal(body.worker_proof,'test-only-proof');assert.equal(init.headers.Authorization,'Bearer '+secretToken);}return Response.json(true);});
 const post=async(body,optin=true)=>{const r=await f.handler(new Request(endpoint,{method:'POST',headers:{Origin:PRODUCT_ORIGIN,'Content-Type':'application/json',...(optin?{Accept:'application/json;hb-account-identity=1, application/json;q=0.9'}:{})},body:JSON.stringify(body)}));return {response:r,data:await r.json()}};
 async function signin(optin){const begin=await post({step:'begin',mode:'sign-in',email:user.email,password:'Synthetic product password only'},optin);return post({step:'verify',code:'123456',tickets:{challenge:begin.data.ticketUpdates.challenge}},optin);}
 try{const old=await signin(false);assert.equal(old.data.privateSessionReady,false);assert.equal(old.data.userId,null);assert(old.data.ticketUpdates.session.length<1024);const verified=await signin(true);assert.equal(verified.data.step,'signed-in');assert.equal(verified.data.userId,A);assert.equal(verified.data.privateSessionReady,true);assert.equal(verified.data.privateStorageReady,false);assert(verified.data.remainingMs>599000&&verified.data.remainingMs<=600000);assert(verified.data.ticketUpdates.session.length>2048);assert.match(verified.data.ticketUpdates.session,/^[0-9a-f]{24}\.(?:[0-9a-f]{2}){17,8192}$/);assert(!JSON.stringify(verified.data).includes(secretToken));const tickets={session:verified.data.ticketUpdates.session};assert.equal((await post({step:'guest',tickets})).data.userId,A);userStatus=503;const retry=await post({step:'guest',tickets});assert.equal(retry.response.status,503);assert.equal(retry.data.ticketUpdates.session,undefined);userStatus=401;const revoked=await post({step:'guest',tickets});assert.equal(revoked.response.status,401);assert.equal(revoked.data.ticketUpdates.session,null);userStatus=200;const out=await post({step:'sign-out',tickets});assert.equal(out.data.serverSessionRevoked,true);assert.equal(revokes,1);assert.deepEqual(out.data.ticketUpdates,{session:null,challenge:null});providerSeconds=-1;assert.equal((await signin(true)).response.status,401);providerSeconds=600;userStatus=401;assert.equal((await signin(true)).response.status,401);userStatus=503;assert.equal((await signin(true)).response.status,503);}finally{stub.mock.restore()}
});

test('provider Retry-After passes through OTP send and verify, without inventing a delay or changing limits',async()=>{for(const retry of['17','Sun, 20 Dec 2026 15:00:00 GMT',null]){const f=fixture();let step='send';const stub=mock.method(globalThis,'fetch',async url=>url.pathname==='/auth/v1/otp'&&step==='verify'?Response.json({}):new Response('{}',{status:429,headers:retry?{'Retry-After':retry}:{}}));try{let r=await f.post({step:'begin',mode:'register',email:'synthetic@example.test',password:'Synthetic password only'});assert.equal(r.response.status,429);assert.equal(r.response.headers.get('Retry-After'),retry);if(retry)assert.equal(r.response.headers.get('Access-Control-Expose-Headers'),'Retry-After');step='verify';const b=await f.post({step:'begin',mode:'register',email:'synthetic@example.test',password:'Synthetic password only'});r=await f.post({step:'verify',code:'123456',tickets:{challenge:b.data.ticketUpdates.challenge}});assert.equal(r.response.status,429);assert.equal(r.response.headers.get('Retry-After'),retry);}finally{stub.mock.restore()}}});

test('a replaced challenge cannot bind guest consent from another attempt, and restore reveals no email or password',async()=>{const f=fixture(),A='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',B='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';let verified=0;const stub=mock.method(globalThis,'fetch',async url=>{if(url.pathname==='/auth/v1/verify')verified++;return Response.json({});});try{const a=await f.post({step:'begin',mode:'register',attemptId:A,email:'a@example.test',password:'Synthetic password only'});const b=await f.post({step:'begin',mode:'register',attemptId:B,email:'b@example.test',password:'Synthetic password only'});assert.equal(a.data.attemptId,A);assert.equal(b.data.attemptId,B);const stale=await f.post({step:'verify',code:'123456',attemptId:A,tickets:{challenge:b.data.ticketUpdates.challenge}});assert.equal(stale.response.status,409);assert.equal(verified,0);const restored=await f.post({step:'guest',tickets:{challenge:b.data.ticketUpdates.challenge}});assert.equal(restored.data.clientChallengePending,true);assert.equal(restored.data.attemptId,B);assert.equal(f.leases.size,0);assert(!JSON.stringify(restored.data).includes('b@example.test'));assert(!JSON.stringify(restored.data).includes('password'));}finally{stub.mock.restore()}});
