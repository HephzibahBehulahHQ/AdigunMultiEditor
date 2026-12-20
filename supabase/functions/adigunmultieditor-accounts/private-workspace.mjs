// Server-only adapter; inactive unless the caller explicitly enables reviewed storage.
import {confirmedIdentity,validMemberId} from './private-identity.mjs';
import {nativeDocument,label} from './native-document.mjs';
const requireValid=v=>{if(!v)throw Error('invalid');};
const revision=value=>Number.isSafeInteger(value)&&value>0;
export function workspacePayload(operation,input){
 requireValid(input&&typeof input==='object'&&!Array.isArray(input));
 if(operation==='project-list'||operation==='profile-read')return {};
 const {id,expectedRevision}=input;if(operation.startsWith('project-'))requireValid(label(id,200));
 if(operation==='project-read')return {id};
 requireValid(revision(expectedRevision)||(expectedRevision===null&&operation.endsWith('-save')));
 if(operation==='project-save')return {id,expectedRevision,document:nativeDocument(input.document,id)};
 if(operation==='project-delete')return {id,expectedRevision};
 if(operation==='profile-delete')return {expectedRevision};
 if(operation==='profile-save'){const {displayName,avatar}=input;requireValid(label(displayName,100)&&(avatar===null||typeof avatar==='string'&&avatar.length<=350000&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(avatar)));return {displayName:displayName.trim(),avatar,expectedRevision};}
 throw Error('invalid');
}
export async function privateWorkspace({session,command,provider,workerProof}){
 const denied={ok:false,error:'unauthorized'},current=()=>session?.kind==='session'&&Number.isSafeInteger(session.expiresAt)&&session.expiresAt>Date.now()&&validMemberId(session.userId)&&command?.userId===session.userId;
 if(!current())return denied;
 let sessionId,payload;try{const pieces=session.accessToken.split('.');requireValid(pieces.length===3);sessionId=JSON.parse(atob(pieces[1].replace(/-/g,'+').replace(/_/g,'/'))).session_id;requireValid(validMemberId(sessionId));payload=workspacePayload(command.operation,command.payload);}catch{return {ok:false,error:'invalid'};}
 try{
  if(await confirmedIdentity(session,provider)!==session.userId||!current())return denied;
  const response=await provider('/rest/v1/rpc/adigunmultieditor_workspace',{worker_proof:workerProof,operation:command.operation,expected_owner:session.userId,expected_session:sessionId,payload},session.accessToken,'public');
  if([401,403].includes(response.status)||!current())return denied;
  if(response.status===429)return {ok:false,error:'wait-and-retry',retryAfter:response.headers.get('Retry-After')};
  if(!response.ok)return {ok:false,error:'unavailable'};
  const result=await response.json();if(!current())return denied;
  if(result?.ok!==true)return {ok:false,error:['unauthorized','invalid','conflict','not-found','limit'].includes(result?.error)?result.error:'unavailable'};
  if(['project-read','project-save'].includes(command.operation)){const p=result.project;requireValid(p?.id===payload.id&&revision(p.revision));const document=nativeDocument(p.document,payload.id);return {ok:true,project:{id:p.id,name:document.name,document,revision:p.revision,updatedAt:p.updatedAt}};}
  if(command.operation==='project-list'){requireValid(Array.isArray(result.projects)&&result.projects.length<=25);return {ok:true,projects:result.projects.map(p=>{requireValid(label(p.id,200)&&label(p.name,240)&&revision(p.revision));return {id:p.id,name:p.name,revision:p.revision,updatedAt:p.updatedAt};})};}
  if(['profile-read','profile-save'].includes(command.operation)){if(command.operation==='profile-read'&&result.profile===null)return {ok:true,profile:null};const p=result.profile;requireValid(revision(p?.revision));workspacePayload('profile-save',{...p,expectedRevision:p.revision});return {ok:true,profile:{displayName:p.displayName,avatar:p.avatar,revision:p.revision,updatedAt:p.updatedAt}};}
  return {ok:true};
 }catch(error){return {ok:false,error:error?.status===429?'wait-and-retry':'unavailable',...(error?.retryAfter?{retryAfter:error.retryAfter}:{})};}
}
