import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {stageSite} from './stage-pages.mjs';

const product = 'multieditor';
function fixture(t) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(),'public-pages-'));
  t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const root = path.join(base,'source'), out = path.join(base,'site'); fs.mkdirSync(root);
  const domain = `adigun${product}.hephzibahbehulah.com`;
  const metadata = {version:1,name:'Public product',description:'Use the existing editor.',division:'AI',status:'published',url:`https://${domain}/`};
  const data = {'index.html':'<h1>Existing interface</h1>','CNAME':domain+'\n','.well-known/hb-product.json':JSON.stringify(metadata),'hb-shell.js':'const companyChrome = true;','hb-shell.css':'.company{display:flex}','hb-official.jpg':'approved corporate asset','overview.js':'const unchanged = true;','editor.mjs':'export const unchanged = true;','workspace/editor.js':'const workspace = true;','README.md':'Internal notes','.env':'PRIVATE=not-public','scripts/private.js':'do not publish','review.png':'private screenshot','adigun-bot.config.json':'internal capability configuration'};
  for (const [file,body] of Object.entries(data)) {const p=path.join(root,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,body);}
  return {base,root,out,files:Object.keys(data),metadata};
}
test('stage actual public assets and exclude internal source/review material',t=>{
  const f=fixture(t), result=stageSite(f.root,f.out,f.files);
  assert.equal(fs.readFileSync(path.join(f.out,'index.html'),'utf8'),'<h1>Existing interface</h1>');
  assert.deepEqual(fs.readFileSync(path.join(f.out,'.well-known/hb-product.json')),fs.readFileSync(path.join(f.root,'.well-known/hb-product.json')));
  for(const name of ['hb-shell.js','hb-shell.css','hb-official.jpg'])assert.ok(result.files.includes(name));
  for(const name of ['README.md','.env','scripts/private.js','adigun-bot.config.json','review.png'])assert.equal(fs.existsSync(path.join(f.out,name)),false,name);
  if(product==='drawsheet'){assert.equal(fs.existsSync(path.join(f.out,'review.png')),false);assert.ok(result.files.includes('workspace/editor.js'));}
  else assert.ok(result.files.includes('editor.mjs'));
});
test('stage only the reviewed native workflow media, excluding other media',t=>{
 const f=fixture(t), approved=['media/multieditor-native-studio.mp4','media/multieditor-native-studio-poster.png','media/multieditor-native-studio.vtt'];
 for(const name of [...approved,'media/private.png','media/private.mp4']){const file=path.join(f.root,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,'native media fixture');f.files.push(name)}
 const result=stageSite(f.root,f.out,f.files);
 for(const name of approved){assert.ok(result.files.includes(name));assert.deepEqual(fs.readFileSync(path.join(f.out,name)),fs.readFileSync(path.join(f.root,name)))}
 for(const name of ['media/private.png','media/private.mp4'])assert.equal(fs.existsSync(path.join(f.out,name)),false);
});
test('real Pages TAR retains the hidden metadata exactly',t=>{
  const f=fixture(t);stageSite(f.root,f.out,f.files);const tar=path.join(f.base,'artifact.tar');
  execFileSync('tar',['-C',f.out,'-cf',tar,'.']);
  assert.deepEqual(execFileSync('tar',['-xOf',tar,'./.well-known/hb-product.json']),fs.readFileSync(path.join(f.root,'.well-known/hb-product.json')));
});
test('reject a changed or unexpected product domain',t=>{const f=fixture(t);fs.writeFileSync(path.join(f.root,'CNAME'),'other.example');assert.throws(()=>stageSite(f.root,f.out,f.files),/domain differs/);});
test('reject private extra metadata fields',t=>{const f=fixture(t);fs.writeFileSync(path.join(f.root,'.well-known/hb-product.json'),JSON.stringify({...f.metadata,privateNote:'not public'}));assert.throws(()=>stageSite(f.root,f.out,f.files),/metadata/);});
test('reject symlinked public assets',t=>{const f=fixture(t);const name=product==='drawsheet'?'overview.js':'editor.mjs';fs.unlinkSync(path.join(f.root,name));fs.symlinkSync(path.join(f.root,'README.md'),path.join(f.root,name));assert.throws(()=>stageSite(f.root,f.out,f.files),/regular/);});
test('reject traversal paths and preexisting output',t=>{const f=fixture(t);assert.throws(()=>stageSite(f.root,f.out,[...f.files,'../private.js']),/Unsafe/);fs.mkdirSync(f.out);assert.throws(()=>stageSite(f.root,f.out,f.files),/fresh/);});
test('publish only exact reviewed cinematic assets and keep research/private films out',t=>{const f=fixture(t);const approved=['cinema/components-7314028.mp4','cinema/components-7314028.webm','cinema/components-7314028.jpg','cinema/components-7314028-provenance.json','cinema/traces-6754820.mp4','cinema/traces-6754820.webm','cinema/traces-6754820.jpg','cinema/traces-6754820-provenance.json','cinema/Rajdhani-SemiBold.ttf','cinema/Rajdhani-OFL.txt','cinema/Pexels-license.txt'];const rejected=['cinema/private.mp4','cinema/private.json','development/media-research/source.json'];for(const file of[...approved,...rejected]){const p=path.join(f.root,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,'reviewed media fixture');f.files.push(file);}const r=stageSite(f.root,f.out,f.files);for(const name of approved)assert.ok(r.files.includes(name));for(const name of rejected)assert.equal(fs.existsSync(path.join(f.out,name)),false);});
