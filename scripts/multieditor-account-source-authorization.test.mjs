// Approval records below are isolated /tmp fixtures, never production review decisions.
import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync,symlinkSync,chmodSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {accountReview,accountSourceSnapshot,buildAccountSourceProposal,inspectAccountSourceAuthorization} from './multieditor-account-source-authorization.mjs';
const original=process.cwd(),roots=[];
after(()=>{for(const root of roots)rmSync(root,{recursive:true,force:true});});
function fixture(){
 const root=mkdtempSync(resolve(tmpdir(),'multieditor-account-review-'));roots.push(root);
 const write=(path,text)=>{mkdirSync(dirname(resolve(root,path)),{recursive:true});writeFileSync(resolve(root,path),text);};
 for(const path of [accountReview.gate,accountReview.historicalReceipt])write(path,readFileSync(resolve(original,path)));
 write('index.html','<!doctype html><html></html>');
 if(accountReview.product==='AdigunIoT')write('supabase/functions/adiguniot-accounts/index.ts',readFileSync(resolve(original,'supabase/functions/adiguniot-accounts/index.ts')));
 write('native-model.mjs','export const nativeFormat="preserved";');write(accountReview.receipt,'{}');
 const git=args=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
 git(['init','-q']);git(['add','.']);
 const commit=()=>{git(['-c','user.name=Isolated acceptance fixture','-c','user.email=fixture@example.invalid','commit','-qm','Isolated source review fixture']);return git(['rev-parse','HEAD']);};
 const reviewedCommit=commit();
 const record={schemaVersion:1,product:accountReview.product,repository:accountReview.repository,scope:accountReview.scope,decision:{status:'approved',reviewer:'/root',reviewedAt:'2026-12-20T12:00:00Z'},reviewedCommit,source:accountSourceSnapshot(root),canonicalGateSHA256:accountReview.gateSHA256,limits:structuredClone(accountReview.limits)};
 return {root,record,write,git,commit,inspect:()=>inspectAccountSourceAuthorization(root,record)};
}
test('isolated actual-commit source and full inventory fixture is accepted only with a root decision',()=>{
 const f=fixture();assert.equal(f.inspect().accountSourceAuthorized,true);
 f.record.decision={status:'pending'};assert.equal(f.inspect().accountSourceAuthorized,false);
});
test('repository draft has no active root approval and cannot authorize publication',()=>{
 const draft=buildAccountSourceProposal(original);assert.equal(draft.decision.status,'pending');assert.equal(Object.hasOwn(draft.decision,'reviewer'),false);
 assert.equal(inspectAccountSourceAuthorization(original,draft).accountSourceAuthorized,false);
});
test('foreign product, repository, scope, reviewer, false acceptance claims and tampered digest fail closed',()=>{
 const f=fixture();
 for(const patch of [r=>r.product='Another product',r=>r.repository='Other/repository',r=>r.scope='cinematic-only',r=>r.decision.reviewer='agent',r=>r.decision.reviewedAt='invalid',r=>r.source.sha256='0'.repeat(64),r=>r.source.files.pop(),r=>r.limits.realTwoUserPrivacyAccepted=true,r=>r.limits.allOriginalRequiredCIStillRequired=false]){
  const r=structuredClone(f.record);patch(r);assert.equal(inspectAccountSourceAuthorization(f.root,r).accountSourceAuthorized,false);
 }
});
test('actual source edits, new tracked files and executable mode changes invalidate approval',()=>{
 const f=fixture();f.write('native-model.mjs','changed');assert.equal(f.inspect().accountSourceAuthorized,false);
 f.write('native-model.mjs','export const nativeFormat="preserved";');assert.equal(f.inspect().accountSourceAuthorized,true);
 f.write('extra-runtime.mjs','unreviewed');f.git(['add','extra-runtime.mjs']);assert.equal(f.inspect().accountSourceAuthorized,false);
 f.git(['reset','-q','HEAD','extra-runtime.mjs']);chmodSync(resolve(f.root,'native-model.mjs'),0o755);assert.equal(f.inspect().accountSourceAuthorized,false);
});
test('a stale commit cannot authorize new source even if the current digest was recomputed',()=>{
 const f=fixture();f.write('native-model.mjs','new unreviewed content');f.git(['add','.']);f.commit();f.record.source=accountSourceSnapshot(f.root);
 assert.ok(f.inspect().errors.includes('Reviewed commit and inventory differ'));
 f.record.reviewedCommit='a'.repeat(40);assert.equal(f.inspect().accountSourceAuthorized,false);
});
test('canonical evidence and historical cinematic receipts cannot be repurposed',()=>{
 const f=fixture();f.write(accountReview.gate,readFileSync(resolve(f.root,accountReview.gate),'utf8')+' ');
 assert.ok(f.inspect().errors.includes('Canonical pending evidence was changed'));
 f.write(accountReview.historicalReceipt,'{"approval":"repurposed"}');assert.ok(f.inspect().errors.includes('Historical cinematic receipt changed'));
});
test('tracked symlinks are refused instead of reading outside the source tree',()=>{
 const f=fixture();symlinkSync('/etc/hostname',resolve(f.root,'outside'));f.git(['add','outside']);assert.throws(()=>accountSourceSnapshot(f.root),/Nonregular/);
});
test('dormant native flags remain off even with recomputed source metadata',()=>{
 const f=fixture();for(const content of ['<meta content=enabled name=multieditor-verified-workspaces>','<meta name="multieditor-private-workspace" content="enabled">']){f.write('index.html',content);assert.ok(f.inspect().errors.includes('Dormant workspace UI flags must remain off'));}
});
