import {readDiagramZip} from './diagram-zip.mjs';

const officeRelationship='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const visioShapes=new Map([
 ['process','rectangle'],['rectangle','rectangle'],['rounded rectangle','rounded-rectangle'],
 ['decision','diamond'],['diamond','diamond'],['terminator','rounded-rectangle'],
 ['start/end','rounded-rectangle'],['ellipse','ellipse'],['oval','ellipse'],
 ['circle','circle'],['square','square']
]);
const connectorNames=new Set(['dynamic connector','connector','line']);
const fail=message=>{throw Error('Visio import: '+message)};
const children=(element,name)=>[...(element?.children??[])].filter(child=>child.localName===name);
const first=(element,name)=>children(element,name)[0];
const attr=(element,name)=>element?.getAttribute(name);
const number=(cells,name,fallback)=>{
 const value=cells.get(name);
 if(value==null&&fallback!==undefined)return fallback;
 if(value==null||!value.trim()||!Number.isFinite(Number(value)))fail('Missing or invalid '+name+'.');
 return Number(value);
};
const nameKey=name=>(name??'').trim().toLowerCase().replace(/\.\d+$/,'');
const position=(x,y)=>({x:x*96,y:-y*96});

export async function readVisioFile(file){
 if(file.size>16_000_000)fail('Choose a .vsdx file up to 16 MB.');
 const archive=readDiagramZip(await file.arrayBuffer());
 const names=new Set(archive.names);
 let remaining=12_000_000;
 async function xml(path,rootName){
   if(!names.has(path))fail('Missing '+path+'.');
   const source=await archive.text(path,Math.min(3_000_000,remaining));
   remaining-=source.length;
   if(/<!\s*(?:DOCTYPE|ENTITY)\b/i.test(source))fail('XML declarations for entities are unsupported.');
   const doc=new DOMParser().parseFromString(source,'application/xml');
   if(doc.querySelector('parsererror')||doc.documentElement?.localName!==rootName)fail('Invalid '+path+'.');
   return doc.documentElement;
 }
 const index=await xml('visio/pages/pages.xml','Pages');
 const rels=await xml('visio/pages/_rels/pages.xml.rels','Relationships');
 const targets=new Map(children(rels,'Relationship')
   .filter(rel=>attr(rel,'TargetMode')!=='External')
   .map(rel=>[attr(rel,'Id'),attr(rel,'Target')]));
 const masters=new Map();
 if(names.has('visio/masters/masters.xml')){
   const root=await xml('visio/masters/masters.xml','Masters');
   for(const master of children(root,'Master'))masters.set(attr(master,'ID'),attr(master,'NameU')??attr(master,'Name'));
 }
 const entries=children(index,'Page');
 if(!entries.length||entries.length>60)fail('Expected between 1 and 60 drawing pages.');
 const pages=[];
 for(const [i,page] of entries.entries()){
   const relation=first(page,'Rel');
   const id=relation?.getAttributeNS(officeRelationship,'id');
   const target=targets.get(id);
   if(!/^(?:\/visio\/pages\/)?page\d+\.xml$/i.test(target??''))fail('Missing or unsupported page relationship.');
   const path=target.startsWith('/')?target.slice(1):'visio/pages/'+target;
   pages.push(readPage(await xml(path,'PageContents'),attr(page,'Name')||'Page-'+(i+1),masters));
 }
 return {title:file.name.replace(/\.vsdx$/i,'')||'Imported Visio drawing',pages};
}

function readPage(root,name,masters){
 const parts=[],wires=[],vertices=new Map(),edges=new Map(),ids=new Set();
 const shapes=children(first(root,'Shapes'),'Shape');
 if(shapes.length>5000)fail('A page contains more than 5,000 objects.');
 for(const shape of shapes){
   const id=attr(shape,'ID');
   if(!id||ids.has(id))fail('Missing or duplicate shape ID.');
   ids.add(id);
   if(attr(shape,'Type')==='Group'||first(shape,'Shapes'))fail('Grouped shapes are unsupported ('+name+').');
   const master=attr(shape,'Master');
   const shapeName=nameKey(masters.get(master)??attr(shape,'NameU')??attr(shape,'Name'));
   const cells=new Map(children(shape,'Cell').map(cell=>[attr(cell,'N'),attr(cell,'V')]));
   const text=first(shape,'Text')?.textContent.trim()??'';
   if(text.length>2000)fail('A shape label exceeds 2,000 characters.');
   if(cells.has('BeginX')||cells.has('EndX')||connectorNames.has(shapeName)){
     const style={};
     if(text)style.caption=text;
     if(Number(cells.get('EndArrow'))>0)style.relationship='uml25-object-flow';
     edges.set(id,{style,begin:position(number(cells,'BeginX'),number(cells,'BeginY')),
       end:position(number(cells,'EndX'),number(cells,'EndY')),attached:{}});
     continue;
   }
   const kind=visioShapes.get(shapeName);
   const isText=shapeName==='text'||shapeName==='text box';
   if(!kind&&!isText)fail('Unsupported shape '+(shapeName||id)+' ('+name+').');
   const degrees=-number(cells,'Angle',0)*180/Math.PI;
   const rotation=Math.round(degrees/90)*90;
   if(Math.abs(degrees-rotation)>0.001)fail('Only right-angle shape rotations are supported.');
   const part={id,type:isText?'drawsheet:stencil-general-text:autosize-text':'drawsheet:stencil-general:'+kind,
     ...position(number(cells,'PinX'),number(cells,'PinY')),r:rotation,
     fx:cells.get('FlipX')==='1'?-1:1,fy:cells.get('FlipY')==='1'?-1:1,
     designator:'',value:'',properties:{Caption:text}};
   for(const [cell,key] of [['FillForegnd','Fill color'],['LineColor','Line color']]){
     const color=cells.get(cell);
     if(/^#[0-9a-f]{6}$/i.test(color??''))part.properties[key]=color;
   }
   vertices.set(id,part);
   parts.push(part);
 }
 for(const link of children(first(root,'Connects'),'Connect')){
   const edge=edges.get(attr(link,'FromSheet'));
   const end={BeginX:'begin',EndX:'end'}[attr(link,'FromCell')];
   if(!edge||!['begin','end'].includes(end))continue;
   const part=vertices.get(attr(link,'ToSheet'));
   if(!part)fail('A connector is glued to an unsupported object.');
   if(edge.attached[end]&&edge.attached[end]!==part)fail('A connector has conflicting targets.');
   edge.attached[end]=part;
 }
 function anchor(edge,end,other){
   const part=edge.attached[end];
   if(!part)return edge[end];
   let dx=edge[end].x-part.x,dy=edge[end].y-part.y;
   if(Math.hypot(dx,dy)<0.001){dx=edge[other].x-part.x;dy=edge[other].y-part.y}
   const angle=part.r*Math.PI/180;
   const x=(dx*Math.cos(angle)+dy*Math.sin(angle))*part.fx;
   const y=(-dx*Math.sin(angle)+dy*Math.cos(angle))*part.fy;
   const pin=part.type.endsWith(':autosize-text')?(x>=0?1:0):Math.abs(x)>=Math.abs(y)?(x>=0?1:3):(y>=0?2:0);
   return {part:part.id,pin};
 }
 for(const [id,edge] of edges)wires.push({id,a:anchor(edge,'begin','end'),b:anchor(edge,'end','begin'),style:edge.style});
 return {name,parts,wires};
}
