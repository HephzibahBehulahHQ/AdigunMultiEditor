// Dedicated disposable hosted-CI stack only. No production provider/network fallback.
import {readFile} from 'node:fs/promises';import {resolve} from 'node:path';import {randomBytes,createHash} from 'node:crypto';import {spawnSync} from 'node:child_process';
import core from '../../supabase/functions/adigunmultieditor-accounts/account-core.mjs';
import {createEdgeAccountHandler} from '../../supabase/functions/adigunmultieditor-accounts/edge-transport.mjs';
import {productServerEnvironment} from '../../supabase/functions/adigunmultieditor-accounts/provider-adapter.mjs';
export const productOrigin='https://adigunmultieditor.hephzibahbehulah.com',providerOrigin='https://fqcbfnktdvqojyezxeis.supabase.co',providerEndpoint=providerOrigin+'/functions/v1/adigunmultieditor-accounts';
const localProvider='http://127.0.0.1:54321',localMail='http://127.0.0.1:54324';
const migrations=["DRAFT_adigunmultieditor_product_accounts.sql", "20261220132200_multieditor_session_lifecycle.sql", "20261220155000_multieditor_private_workspace.sql"];
export const check=(condition,label)=>{if(!condition)throw Object.assign(Error(label),{safe:true});};
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export function ownedLoopbackURL(input){
  const url=new URL(input instanceof URL?input.href:typeof input==='string'?input:input.url);
  const ownRedirect=url.pathname==='/auth/v1/otp'&&[...url.searchParams.keys()].length===1&&url.searchParams.get('redirect_to')===productOrigin;
  check(url.origin===providerOrigin&&(!url.search||ownRedirect),'Provider transport must remain the fixed owned API');
  check(['/auth/v1/otp','/auth/v1/verify','/auth/v1/user','/auth/v1/logout'].includes(url.pathname)||/^\/rest\/v1\/rpc\/adigunmultieditor_[a-z_]+$/.test(url.pathname),'Another product/provider path is forbidden');
  return new URL(url.pathname+url.search,localProvider);
}
export async function createLocalProductProvider(root){
 check(process.env.CI==='true'&&!!process.env.MAILPIT_STATUS_FILE,'Dedicated hosted CI and private local status file are required');
 const nativeFetch=globalThis.fetch,counts={mailMessages:0,registrations:0,verifiedSignIns:0,recoveries:0,signOuts:0,workspaceCalls:0,otpBegins:0},seen=new Set(),diagnostics=[];let stage='local provider setup',session=null,owner=null,lastProject=null;
 const status=await readFile(process.env.MAILPIT_STATUS_FILE,'utf8');
 const publicKey=status.split(/\r?\n/).map(line=>line.match(/^(PUBLISHABLE_KEY|ANON_KEY)=(?:"([^"]*)"|'([^']*)'|([^\s]+))$/)).filter(Boolean).sort((a,b)=>a[1]==='PUBLISHABLE_KEY'?-1:b[1]==='PUBLISHABLE_KEY'?1:0).map(m=>m[2]??m[3]??m[4])[0];
 check(typeof publicKey==='string'&&publicKey.length>20&&!publicKey.startsWith('sb_secret_'),'Local public publishable key is required');
 const proof=randomBytes(36).toString('hex'),accountSecret=randomBytes(36).toString('hex');
 const sql=[];for(const name of migrations)sql.push(await readFile(resolve(root,'supabase/migrations',name),'utf8'));
 sql.push("insert into adigunmultieditor_private.account_worker_key(singleton,proof_hash) values(true,decode('"+createHash('sha256').update(proof).digest('hex')+"','hex')); notify pgrst,'reload schema';");
 const setup=spawnSync('psql',['-h','127.0.0.1','-p','54322','-U','postgres','-d','postgres','-X','-q','-v','ON_ERROR_STOP=1'],{input:sql.join('\n'),encoding:'utf8',env:{PATH:process.env.PATH,PGPASSWORD:'postgres'},stdio:['pipe','pipe','pipe']});
 check(setup.status===0,'Disposable product-only SQL setup failed');await delay(1500);
 const mappedFetch=async(input,init={})=>{
  const url=ownedLoopbackURL(input);
  const response=await nativeFetch(url,{...init,redirect:'error'});diagnostics.push({layer:'local-provider',path:url.pathname,status:response.status});return response;
 };
 // Only this test process remaps the product's fixed provider transport. Production adapters stay pinned.
 globalThis.fetch=mappedFetch;
 const env=productServerEnvironment({providerURL:providerOrigin,publicKey,accountSecret,workerProof:proof,privateWorkspaceEnabled:true,fetcher:mappedFetch});
 const handler=createEdgeAccountHandler({core,env});
 const readJSON=async(response,label)=>{try{return await response.json();}catch{throw Object.assign(Error(label+' returned invalid JSON'),{safe:true});}};
 async function handle(request){
  if(request.method==='OPTIONS')return handler(request);
  const incoming=await readJSON(request.clone(),'Owned account request');if(incoming.step==='begin')counts.otpBegins++;
  const response=await handler(request),data=await readJSON(response.clone(),'Owned account handler');diagnostics.push({layer:'product',step:['guest','begin','verify','sign-out','workspace'].includes(incoming.step)?incoming.step:'invalid',status:response.status});
  if(data.step==='registered')counts.registrations++;if(data.step==='password-reset')counts.recoveries++;if(data.step==='signed-out')counts.signOuts++;
  if(data.step==='signed-in'&&data.ticketUpdates?.session){session=data.ticketUpdates.session;owner=data.userId;counts.verifiedSignIns++;}
  if(data.step==='workspace'||request.url.endsWith('/workspace')){counts.workspaceCalls++;const project=data.project??data.data;if(project?.id)lastProject=project.id;}
  return response;
 }
 async function direct(body,ticket=session){
  const workspace=true&&body.step==='workspace',request=new Request(providerEndpoint+(workspace?'/workspace':''),{method:'POST',headers:{Origin:productOrigin,'Content-Type':'application/json',Accept:'application/json;hb-account-identity=1'},body:JSON.stringify({...body,tickets:ticket?{session:ticket}:{}})});
  const response=await handle(request);return {ok:response.ok,status:response.status,data:await readJSON(response,'Owned account operation')};
 }
 async function receiveCode(address){
  for(let turn=0;turn<60;turn++){
   const response=await nativeFetch(localMail+'/api/v1/messages',{redirect:'error'});check(response.ok,'Local Mailpit listing is unavailable');const listing=await readJSON(response,'Mailpit listing');
   const message=(listing.messages??listing.Messages??[]).find(m=>!seen.has(m.ID)&&(m.To??[]).some(to=>to.Address===address));
   if(message){const detail=await nativeFetch(localMail+'/api/v1/message/'+encodeURIComponent(message.ID),{redirect:'error'});check(detail.ok,'Local Mailpit message is unavailable');const mail=await readJSON(detail,'Mailpit message');const match=(mail.HTML??mail.html??'').match(/<strong>\s*([0-9]{6,10})\s*<\/strong>/i);check(!!match,'Local mail must contain the actual provider OTP');seen.add(message.ID);counts.mailMessages++;return match[1];}
   await delay(250);
  }throw Object.assign(Error('Fresh local verification email was not delivered'),{safe:true});
 }
 return {handle,direct,receiveCode,beforeSend:()=>delay(1100),phase:value=>{stage=value;},stage:()=>stage,counts,identity:()=>({owner,session}),latestProject:()=>lastProject,diagnostics:()=>diagnostics.slice(-24),freshAddress:label=>label+'-'+randomBytes(12).toString('hex')+'@mailpit.example.invalid',freshPassword:()=>randomBytes(24).toString('hex'),restore:()=>{globalThis.fetch=nativeFetch;}};
}
