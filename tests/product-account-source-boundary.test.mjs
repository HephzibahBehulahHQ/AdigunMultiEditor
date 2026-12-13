import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {stageSite} from '../scripts/stage-pages.mjs';
const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const sqlPath='supabase/migrations/DRAFT_adigunmultieditor_product_accounts.sql';
const privateFiles=['tests/product-account-hardening.test.mjs','tests/fixtures/local-postgres-auth-shims.sql','supabase/tests/adigunmultieditor_account_isolation.sql','.github/workflows/backend-source-tests.yml','supabase/ACCOUNT_CHECKPOINT.md',...['product-account-edge.test.mjs','product-account-provider.test.mjs','product-account-source-boundary.test.mjs','product-account-deno-transport.test.ts'].map(n=>'tests/'+n),'supabase/config.toml',sqlPath,...['index.ts','account-core.mjs','edge-transport.mjs','provider-adapter.mjs'].map(n=>'supabase/functions/adigunmultieditor-accounts/'+n)];
test('current public allowlist excludes every server/migration/test source while preserving native entry bytes',()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'multieditor-account-stage-')),input=path.join(temp,'source'),output=path.join(temp,'published');
 try{
  const entry=fs.readFileSync(new URL('../index.html',import.meta.url));
  const publicFiles=['index.html','CNAME','.well-known/hb-product.json'];
  const files=[...publicFiles,...privateFiles];
  for(const name of files){const f=path.join(input,name);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,name==='index.html'?entry:name==='CNAME'?'adigunmultieditor.hephzibahbehulah.com\n':name.endsWith('hb-product.json')?JSON.stringify({version:1,name:'AdigunMultiEditor',description:'Native local workspace.',division:'Elektroniker',status:'published',url:'https://adigunmultieditor.hephzibahbehulah.com/'}):fs.readFileSync(path.join(base,name)))}
  const result=stageSite(input,output,files);assert.deepEqual(result.files,[...publicFiles].sort());assert.deepEqual(fs.readFileSync(path.join(output,'index.html')),entry);
  for(const name of privateFiles)assert.equal(fs.existsSync(path.join(output,name)),false,name);
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
});
test('migration has only owned tables/seven RPCs, immutable server lease, proof guards and no proof seed',()=>{
 const sql=fs.readFileSync(path.join(base,sqlPath),'utf8');
 assert.deepEqual([...sql.matchAll(/create schema ([a-z_]+);/g)].map(x=>x[1]),['adigunmultieditor_private']);
 const tables=[...sql.matchAll(/create table ([a-z_.]+) \(/g)].map(x=>x[1]);assert.equal(tables.length,5);assert(tables.every(x=>x.startsWith('adigunmultieditor_private.')));
 const rpc=[...sql.matchAll(/create function public\.([a-z_]+)\(/g)].map(x=>x[1]);assert.deepEqual(rpc.sort(),['has_verified_product_session','check_product_password','activate_product_account','verify_product_session','reset_product_password','guest_trial_status','account_rate_limit'].map(x=>'adigunmultieditor_'+x).sort());
 assert.match(sql,/expires_ms bigint generated always as \(started_ms \+ 240000\) stored/);assert.match(sql,/on conflict do nothing/);assert.doesNotMatch(sql,/update\s+adigunmultieditor_private\.guest_trials/i);
 assert.match(sql,/worker_is_authorized\(worker_proof\) is not true/);assert.match(sql,/revoke all on adigunmultieditor_private\.guest_trials/);assert.doesNotMatch(sql,/insert into adigunmultieditor_private\.account_worker_key/i);
 assert.doesNotMatch(sql,/\b(?:alter|create|drop)\s+(?:table|schema)\s+auth\./i);
});
test('production entry has independent secret names and exact fqcb provider; native controls are not activated',()=>{
 const directory=path.join(base,'supabase/functions/adigunmultieditor-accounts'),entry=fs.readFileSync(path.join(directory,'index.ts'),'utf8'),adapter=fs.readFileSync(path.join(directory,'provider-adapter.mjs'),'utf8'),core=fs.readFileSync(path.join(directory,'account-core.mjs'),'utf8');
 assert.match(entry,/Deno\.env\.get\('ADIGUNMULTIEDITOR_ACCOUNT_SECRET'\)/);assert.match(entry,/Deno\.env\.get\('ADIGUNMULTIEDITOR_ACCOUNT_RPC_PROOF'\)/);assert.match(adapter,/const PROVIDER = 'https:\/\/fqcbfnktdvqojyezxeis\.supabase\.co'/);
 for(const source of[entry,adapter,core]){assert.doesNotMatch(source,/vnckoocsookbaqalybje|adigunoscilloscope|ADIGUNOSCILLOSCOPE/);assert.doesNotMatch(source,/\.\.\/.*(?:Admin|freedoc|cabin)/i)}
 assert.match(core,/adigunmultieditor:challenge:/);assert.match(core,/adigunmultieditor:" \+ purpose/);
 const config=fs.readFileSync(path.join(base,'supabase/config.toml'),'utf8');assert.match(config,/\[functions\.adigunmultieditor-accounts\]/);assert.match(config,/verify_jwt = false/);
});
