import {createAccountClient,createAccountStore} from './account-state-client.mjs?v=0b988f8deacaf095';
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
export function createEdgeStateTransport({changed=()=>{}}={}){
 const store=createAccountStore({randomUUID:()=>{const legacy=localStorage.getItem('adigunmultieditor:trial-installation');return uuid.test(legacy||'')?legacy:crypto.randomUUID();}});let challenge;
 const client=createAccountClient({store,onTicketChange:changed});
 return {key:'adigunmultieditor-account-v1',invalidate:()=>client.invalidate(),async request(body){
  if(body.step==='cancel'){await client.clearChallenge(challenge);challenge=null;return {response:{ok:true},result:{step:'challenge-cleared',clientChallengePending:false}};}
  const result=await client.request(body,body.step==='verify'?{expectedChallenge:challenge}:{});
  if(result.pendingChallenge)challenge=result.record.tickets.challenge;
  return {response:{ok:true},result:{...result.data,clientChallengePending:result.pendingChallenge}};
 }};
}
