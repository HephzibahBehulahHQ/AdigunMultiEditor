// Product-local account source review. No draft or historical cinematic receipt grants approval.
import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {resolve,relative,isAbsolute} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {inspectReleaseGate,requiredGates} from './product-release-gate.mjs';
export const accountReview=Object.freeze({"receipt":"development/account-source-authorization.json","gate":"development/release-gate.json","scope":"dormant-native-account-foundation-private-ui-disabled","limits":{"canonicalReleaseGatePassed":false,"runtimeIsolationActivated":false,"privateCloudActivationCertified":false,"realEmailLifecycleAccepted":false,"realTwoUserPrivacyAccepted":false,"allOriginalRequiredCIStillRequired":true},"product":"AdigunMultiEditor","repository":"HephzibahBehulahHQ/AdigunMultiEditor","historicalReceipt":"development/multieditor-reviewed-release.json","gateSHA256":"ae4db5c180367a305ac630645a547d3e2a56f94a41af00754ba221fae1497bb7","historicalSHA256":"7541079d91855e3a696caa0d51f3894835162e4f4a272d534a872904b140a698"});
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const git=(root,args,input)=>execFileSync('git',args,{cwd:root,input,maxBuffer:256*1024*1024,stdio:['pipe','pipe','pipe']});
function pathAllowed(path){return typeof path==='string'&&path&&!isAbsolute(path)&&!path.split(/[\\/]/).some(p=>p==='..'||p==='.'||p==='')&&!path.includes('\0');}
function records(root,commit){
 const output=git(root,commit?['ls-tree','-r','-z','--full-tree',commit]:['ls-files','--stage','-z']).toString('utf8');
 return output.split('\0').filter(Boolean).map(line=>{
  const at=line.indexOf('\t'),meta=line.slice(0,at).split(' '),path=line.slice(at+1);
  if(at<0||!pathAllowed(path)||!['100644','100755'].includes(meta[0])||(commit?meta[1]!=='blob':meta[2]!=='0'))throw Error('Nonregular, unsafe or unmerged tracked source');
  return {path,mode:meta[0],object:meta[commit?2:1]};
 }).filter(row=>row.path!==accountReview.receipt).sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0);
}
export function accountSourceSnapshot(root=process.cwd(),commit){
 const rows=records(root,commit),files=[];
 if(commit){
  const bytes=git(root,['cat-file','--batch'],rows.map(row=>row.object+'\n').join(''));let offset=0;
  for(const row of rows){const end=bytes.indexOf(10,offset);if(end<0)throw Error('Incomplete source object');const header=bytes.subarray(offset,end).toString('ascii').split(' '),size=Number(header[2]);if(header[0]!==row.object||header[1]!=='blob'||!Number.isSafeInteger(size)||size<0)throw Error('Invalid source object');offset=end+1;const body=bytes.subarray(offset,offset+size);if(body.length!==size||bytes[offset+size]!==10)throw Error('Incomplete source bytes');files.push({path:row.path,mode:row.mode,sha256:hash(body)});offset+=size+1;}
  if(offset!==bytes.length)throw Error('Unexpected source objects');
 }else for(const row of rows){const full=resolve(root,row.path),stat=lstatSync(full),rel=relative(realpathSync(root),realpathSync(full));if(stat.isSymbolicLink()||!stat.isFile()||((stat.mode&0o111)?'100755':'100644')!==row.mode||isAbsolute(rel)||rel.startsWith('..'))throw Error('Nonlocal tracked source');files.push({path:row.path,mode:row.mode,sha256:hash(readFileSync(full))});}
 return {files,sha256:hash(JSON.stringify(files))};
}
export function buildAccountSourceProposal(root=process.cwd()){
 return {schemaVersion:1,product:accountReview.product,repository:accountReview.repository,scope:accountReview.scope,decision:{status:'pending'},reviewedCommit:git(root,['rev-parse','HEAD']).toString().trim(),source:accountSourceSnapshot(root),canonicalGateSHA256:accountReview.gateSHA256,limits:structuredClone(accountReview.limits)};
}
export function inspectAccountSourceAuthorization(root,receipt){
 const errors=[];const reject=message=>errors.push(message);
 try{
  if(receipt?.schemaVersion!==1||receipt.product!==accountReview.product||receipt.repository!==accountReview.repository||receipt.scope!==accountReview.scope)reject('Foreign or unsupported account source scope');
  if(JSON.stringify(receipt?.limits)!==JSON.stringify(accountReview.limits))reject('Untruthful activation, acceptance or CI limits');
  if(receipt?.decision?.status!=='approved'||receipt.decision.reviewer!=='/root'||(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(receipt.decision.reviewedAt??'')||!Number.isFinite(Date.parse(receipt.decision.reviewedAt))))reject('Actual /root account source approval is absent');
  if(!/^[a-f0-9]{40}$/.test(receipt?.reviewedCommit??''))reject('Exact reviewed commit is missing');
  else{
   if(git(root,['rev-parse',receipt.reviewedCommit+'^{commit}']).toString().trim()!==receipt.reviewedCommit)reject('Reviewed source is not an immutable commit');
   git(root,['merge-base','--is-ancestor',receipt.reviewedCommit,'HEAD']);
   const committed=accountSourceSnapshot(root,receipt.reviewedCommit);
   if(JSON.stringify(committed)!==JSON.stringify(receipt.source))reject('Reviewed commit and inventory differ');
  }
  const current=accountSourceSnapshot(root);
  if(JSON.stringify(current)!==JSON.stringify(receipt.source))reject('Tracked inventory or source bytes changed');
  const gateBytes=readFileSync(resolve(root,accountReview.gate));
  if(hash(gateBytes)!==accountReview.gateSHA256||receipt.canonicalGateSHA256!==accountReview.gateSHA256)reject('Canonical pending evidence was changed');
  const gate=inspectReleaseGate(JSON.parse(gateBytes),{root});
  if(gate.errors.length||gate.releaseAllowed||JSON.stringify([...gate.pending].sort())!==JSON.stringify([...requiredGates].sort()))reject('Canonical pending gates must remain pending');
  if(hash(readFileSync(resolve(root,accountReview.historicalReceipt)))!==accountReview.historicalSHA256)reject('Historical cinematic receipt changed');
  const index=readFileSync(resolve(root,'index.html'),'utf8');
  const attribute=(tag,name)=>{const match=tag.match(new RegExp('\\b'+name+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'));return match?(match[1]??match[2]??match[3]).toLowerCase():'';};
  if([...index.matchAll(/<meta\b[^>]*>/gi)].some(([tag])=>['multieditor-verified-workspaces','multieditor-private-workspace'].includes(attribute(tag,'name'))&&attribute(tag,'content')==='enabled'))reject('Dormant workspace UI flags must remain off');
 }catch(error){reject('Source authorization unavailable: '+error.message);}
 return {product:accountReview.product,accountSourceAuthorized:errors.length===0,scope:accountReview.scope,...accountReview.limits,errors};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 if(process.argv.includes('--draft')){console.log(JSON.stringify(buildAccountSourceProposal(),null,2));}else try{const result=inspectAccountSourceAuthorization(process.cwd(),JSON.parse(readFileSync(accountReview.receipt,'utf8')));console.log(JSON.stringify(result,null,2));if(!result.accountSourceAuthorized)process.exitCode=1;}catch(error){console.error('Account source authorization unavailable: '+error.message);process.exitCode=1;}
}
