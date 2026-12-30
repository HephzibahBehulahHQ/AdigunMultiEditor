import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const product = 'multieditor';
const extensions = new Set(['.html','.css','.js','.mjs','.json','.png','.jpg','.jpeg','.svg','.webp','.gif','.ico','.woff','.woff2','.ttf','.webmanifest','.txt','.xml']);
const drawRoot = new Set(['index.html','overview.js','overview.css','image.png']);
const multiImages = new Set(['app-icon-192.png','app-icon-512.png','landing-circuit.png','hb-official.jpg']);
const special = new Set(['CNAME','.nojekyll','_headers','.well-known/hb-product.json','media/multieditor-native-studio.mp4','media/multieditor-native-studio-poster.png','media/multieditor-native-studio.vtt']);
const cinema = new Set(['cinema/components-7314028.mp4','cinema/components-7314028.webm','cinema/components-7314028.jpg','cinema/components-7314028-provenance.json','cinema/traces-6754820.mp4','cinema/traces-6754820.webm','cinema/traces-6754820.jpg','cinema/traces-6754820-provenance.json','cinema/Rajdhani-SemiBold.ttf','cinema/Rajdhani-OFL.txt','cinema/Pexels-license.txt']);
function allowed(file) {
  if (cinema.has(file)) return true;
  if (special.has(file)) return true;
  if (file.split('/').some(part => part.startsWith('.'))) return false;
  if (file === 'adigun-bot.config.json') return false;
  const extension = path.extname(file).toLowerCase();
  if (!extensions.has(extension)) return false;
  if (product === 'multieditor' && ['.png','.jpg','.jpeg','.svg','.webp','.gif','.ico'].includes(extension)) return multiImages.has(file);
  if (product === 'multieditor' && extension === '.json') return false;
  if (product === 'multieditor' && extension === '.txt' && !/(?:license|notice)\.txt$/i.test(file)) return false;
  return product === 'drawsheet' ? drawRoot.has(file) || file.startsWith('workspace/') : !file.includes('/');
}
export function stageSite(root, output, files) {
  root = fs.realpathSync(root); output = path.resolve(output);
  if (fs.existsSync(output) || root === output || root.startsWith(output + path.sep)) throw Error('Use a fresh output directory outside source parents');
  const domain = `adigun${product}.hephzibahbehulah.com`;
  const cname = fs.readFileSync(path.join(root,'CNAME'),'utf8').trim();
  if (cname !== domain) throw Error('Existing product domain differs; refusing to publish elsewhere');
  const metadata = JSON.parse(fs.readFileSync(path.join(root,'.well-known/hb-product.json'),'utf8'));
  const fields = new Set(['version','name','description','division','status','url']);
  if (metadata.version !== 1 || metadata.status !== 'published' || metadata.url !== `https://${domain}/` ||
      !metadata.name || !metadata.description || !['Elektroniker','Trading','AI','Evangelist','Politics'].includes(metadata.division) ||
      Object.keys(metadata).some(key => !fields.has(key))) throw Error('Invalid public metadata');
  files ??= execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
  const selected = [];
  for (const file of files) {
    if (path.isAbsolute(file) || file.includes('\\') || file.split('/').includes('..')) throw Error('Unsafe source path');
    if (!allowed(file)) continue;
    const source = path.join(root,file), actual = fs.realpathSync(source);
    if (!actual.startsWith(root+path.sep) || !fs.lstatSync(source).isFile()) throw Error('Source must be a regular in-repository file');
    selected.push(file);
  }
  for (const required of ['index.html','CNAME','.well-known/hb-product.json']) if (!selected.includes(required)) throw Error('Missing tracked public entry or metadata');
  fs.mkdirSync(output,{recursive:true});
  for (const file of selected) { const to = path.join(output,file); fs.mkdirSync(path.dirname(to),{recursive:true}); fs.copyFileSync(path.join(root,file),to); }
  return {domain,files:selected.sort()};
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
  if (!process.argv[2]) throw Error('Provide a fresh static-output directory');
  const result = stageSite(root,process.argv[2]);
  if(/^[a-f0-9]{40}$/.test(process.env.GITHUB_SHA||''))fs.writeFileSync(path.join(process.argv[2],'release.json'),JSON.stringify({commit:process.env.GITHUB_SHA})+'\n');
  console.log(`Staged ${result.files.length} public assets for ${result.domain}; internal notes, tests and review images excluded.`);
}
