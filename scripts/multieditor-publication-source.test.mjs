// All approved account decisions below are disposable fixtures, never product receipts.
import test,{after} from 'node:test';import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {resolve,dirname} from 'node:path';import {execFileSync} from 'node:child_process';
import {accountReview,accountSourceSnapshot} from './multieditor-account-source-authorization.mjs';
import {inspectPublicationSource} from './multieditor-publication-source.mjs';
const original=process.cwd(),roots=[];after(()=>{for(const root of roots)rmSync(root,{recursive:true,force:true});});
function fixture(historical=false){
 const root=mkdtempSync(resolve(tmpdir(),'multieditor-publication-'));roots.push(root);const git=args=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:'pipe'}).trim();
 execFileSync('git',['clone','--shared','--no-checkout','--quiet',original,root],{stdio:'pipe'});
 if(historical){git(['checkout','--detach','--quiet','13b98b84d8512fd653226197fb369429c826508d']);return {root};}
 const write=(path,data)=>{mkdirSync(dirname(resolve(root,path)),{recursive:true});writeFileSync(resolve(root,path),data);};
 for(const path of [accountReview.gate,accountReview.historicalReceipt])write(path,readFileSync(resolve(original,path)));
 write('index.html','<!doctype html><html></html>');if(accountReview.product==='AdigunIoT')write('supabase/functions/adiguniot-accounts/index.ts',readFileSync(resolve(original,'supabase/functions/adiguniot-accounts/index.ts')));
 write(accountReview.receipt,'{}');git(['add','.']);git(['-c','user.name=Isolated source fixture','-c','user.email=fixture@example.invalid','commit','-qm','Local fixture']);
 const receipt={schemaVersion:1,product:accountReview.product,repository:accountReview.repository,scope:accountReview.scope,decision:{status:'pending'},reviewedCommit:git(['rev-parse','HEAD']),source:accountSourceSnapshot(root),canonicalGateSHA256:accountReview.gateSHA256,limits:structuredClone(accountReview.limits)};
 const save=()=>write(accountReview.receipt,JSON.stringify(receipt));save();return {root,receipt,save,write};
}
test('historical exact source keeps only its separate historical approval regardless of live account receipt state',()=>{
 const f=fixture(true),r=inspectPublicationSource(f.root);assert.equal(r.publicationSourceAuthorized,true);assert.equal(r.sourceScope,'historical-exact-cinematic-source');assert.equal(r.accountSourceAuthorized,false);assert.equal(r.canonicalReleaseGatePassed,false);
});
test('pending account source is held until an independent root decision without reusing cinematic approval',()=>{
 const f=fixture();assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,false);f.receipt.decision={status:'approved',reviewer:'/root',reviewedAt:'2026-12-20T12:00:00Z'};f.save();const r=inspectPublicationSource(f.root);assert.equal(r.publicationSourceAuthorized,true);assert.equal(r.sourceScope,accountReview.scope);assert.equal(r.historicalCinematicSourceAuthorized,false);assert.equal(r.canonicalReleaseGatePassed,false);assert.equal(r.allOriginalRequiredCIStillRequired,true);
});
test('foreign reviewer and changed runtime cannot use the account publication path',()=>{
 const f=fixture();f.receipt.decision={status:'approved',reviewer:'agent',reviewedAt:'2026-12-20T12:00:00Z'};f.save();assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,false);f.receipt.decision.reviewer='/root';f.save();assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,true);f.write('index.html','unreviewed runtime');assert.equal(inspectPublicationSource(f.root).publicationSourceAuthorized,false);
});


import { inspectPublicMetadataSource, publicMetadataEvidencePaths, publicMetadataRecordPath, publicMetadataSourceFiles, trustedPublicMetadataLineage } from "./multieditor-public-metadata-source.mjs";
import { requiredGates } from "./product-release-gate.mjs";

test("exact public metadata source is allowed without certifying canonical or account gates", () => {
  const root = mkdtempSync(resolve(tmpdir(), "multieditor-public-metadata-"));
  const git = (args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: "pipe" }).trim();
  const write = (path, data) => {
    mkdirSync(dirname(resolve(root, path)), { recursive: true });
    writeFileSync(resolve(root, path), data);
  };
  try {
    execFileSync("git", ["init", "--quiet", root], { stdio: "pipe" });
    git(["config", "user.name", "Metadata fixture"]);
    git(["config", "user.email", "metadata-fixture@example.invalid"]);
    write("development/release-gate.json", JSON.stringify({
      schemaVersion: 1,
      product: "AdigunMultiEditor",
      gates: requiredGates.map((id) => ({ id, status: "pending", verification: "mixed", note: "Pending product evidence" })),
    }));
    for (const path of publicMetadataSourceFiles) write(path, "baseline public metadata\n");
    git(["add", "-A"]);
    git(["commit", "-qm", "base"]);
    const baseCommit = git(["rev-parse", "HEAD"]);
    for (const path of publicMetadataSourceFiles) write(path, "reviewed public metadata: " + path + "\n");
    git(["add", "-A"]);
    git(["commit", "-qm", "review exact public metadata"]);
    const sourceHead = git(["rev-parse", "HEAD"]);
    const sourceBlobs = Object.fromEntries(publicMetadataSourceFiles.map((path) => [path, git(["rev-parse", "HEAD:" + path])]));
    const lineage = {
      ...trustedPublicMetadataLineage,
      baseCommit,
      sourceHead,
      sourceFiles: publicMetadataSourceFiles,
    };
    const changedPaths = [...new Set([...publicMetadataSourceFiles, ...publicMetadataEvidencePaths])].sort();
    const record = {
      schemaVersion: 1,
      kind: "adigunmultieditor-public-metadata-source-2026-12-30",
      product: lineage.product,
      repository: lineage.repository,
      authorization: lineage.authorization,
      scope: lineage.scope,
      ownerInstruction: lineage.ownerInstruction,
      baseCommit,
      sourceHead,
      sourceFiles: publicMetadataSourceFiles,
      sourceBlobs,
      changedPaths,
      canonicalReleaseGatePassed: false,
      liveAccountTested: false,
      twoUserPrivacyTested: false,
      pendingCanonicalGates: [...requiredGates].sort(),
      allOriginalRequiredCIStillRequired: true,
    };
    for (const path of publicMetadataEvidencePaths) write(path, path === publicMetadataRecordPath ? JSON.stringify(record) : "scope evidence\n");
    git(["add", "-A"]);
    git(["commit", "-qm", "bind public metadata scope"]);
    const result = inspectPublicMetadataSource(root, record, { lineage });
    assert.equal(result.scopedPublicMetadataAllowed, true);
    assert.equal(result.canonicalReleaseGatePassed, false);
    assert.equal(result.pendingCanonicalGates.length, requiredGates.length);
    write("index.html", "changed after review\n");
    git(["add", "index.html"]);
    git(["commit", "-qm", "tamper"]);
    assert.equal(inspectPublicMetadataSource(root, record, { lineage }).scopedPublicMetadataAllowed, false);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
