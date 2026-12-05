import {readDiagramZip} from './diagram-zip.mjs';

const shapeTypes=new Map([
 ['rectangle','rectangle'],['process','rectangle'],['decision','diamond'],['diamond','diamond'],
 ['terminator','rounded-rectangle'],['roundedRectangle','rounded-rectangle'],
 ['ellipse','ellipse'],['circle','circle'],['connector','circle'],['database','cylinder'],
 ['text','text']
]);
const fail=message=>{throw Error('Lucidchart import: '+message)};
const validPoint=point=>Number.isFinite(point?.x)&&Number.isFinite(point?.y);
const color=value=>/^#[0-9a-f]{6}$/i.test(value??'')?value:undefined;
function list(value){
 if(value===undefined)return [];
 if(!Array.isArray(value))fail('Invalid item list.');
 return value;
}
function caption(value){
 if(value===undefined)return '';
 if(typeof value!=='string'||value.length>2000)fail('Expected plain text up to 2,000 characters.');
 return value;
}

export async function readLucidFile(file){
 const archiveFile=file.name.toLowerCase().endsWith('.lucid');
 if(file.size>(archiveFile?16_000_000:2_000_000))fail('The document is too large.');
 let json;
 if(archiveFile){
   const archive=readDiagramZip(await file.arrayBuffer());
   if(!archive.names.includes('document.json'))fail('The archive does not contain document.json.');
   json=await archive.text('document.json',2_000_000);
 }else json=await file.text();
 let document;
 try{document=JSON.parse(json)}catch{fail('Invalid document JSON.')}
 if(document?.version!==1||!Array.isArray(document.pages)||document.pages.length<1||document.pages.length>60)
   fail('Choose a Lucid Standard Import version 1 drawing with 1–60 sheets.');
 return {title:file.name.replace(/\.(lucid|json)$/i,'')||'Imported Lucidchart drawing',pages:document.pages.map(readPage)};
}

function readPage(page,index){
 if(!page||typeof page!=='object')fail('Invalid sheet.');
 if(list(page.groups).length||list(page.dataBackedShapes).length||list(page.layers).length)
   fail('Groups, data-backed shapes, and layers are unsupported.');
 const shapes=list(page.shapes),lines=list(page.lines);
 if(shapes.length+lines.length>5000)fail('A sheet contains more than 5,000 objects.');
 const vertices=new Map(),ids=new Set();
 function idOf(item){
   const id=item?.id;
   if(typeof id!=='string'||!id||ids.has(id))fail('Invalid or duplicate object ID.');
   ids.add(id);
   return id;
 }
 const parts=shapes.map(shape=>{
   const id=idOf(shape),kind=shapeTypes.get(shape.type),box=shape.boundingBox;
   if(!kind)fail('Unsupported shape '+String(shape.type)+'.');
   if(!validPoint(box)||![box.w,box.h].every(value=>Number.isFinite(value)&&value>0))fail('Invalid shape bounds.');
   const r=box.rotation??0;
   if(!Number.isFinite(r)||r%90)fail('Only right-angle rotations are supported.');
   const part={id,type:kind==='text'?'drawsheet:stencil-general-text:autosize-text':'drawsheet:stencil-general:'+kind,
     x:box.x+box.w/2,y:box.y+box.h/2,r,designator:'',value:'',properties:{Caption:caption(shape.text)}};
   for(const [value,key] of [[shape.style?.fill?.color,'Fill color'],[shape.style?.stroke?.color,'Line color']]){
     if(color(value))part.properties[key]=value;
   }
   vertices.set(id,part);
   return part;
 });
 function anchor(endpoint,other){
   if(endpoint?.type==='positionEndpoint'&&validPoint(endpoint.position))return endpoint.position;
   const part=vertices.get(endpoint?.shapeId);
   if(endpoint?.type!=='shapeEndpoint'||!part)fail('Unsupported connector endpoint.');
   const target=vertices.get(other?.shapeId)??other?.position??part;
   let x,y;
   if(endpoint.position!==undefined){
     const point=endpoint.position;
     if(!validPoint(point)||[point.x,point.y].some(value=>value<0||value>1))fail('Invalid position on shape.');
     x=point.x-.5;y=point.y-.5;
   }else{
     const dx=target.x-part.x,dy=target.y-part.y,angle=part.r*Math.PI/180;
     x=dx*Math.cos(angle)+dy*Math.sin(angle);y=-dx*Math.sin(angle)+dy*Math.cos(angle);
   }
   const pin=part.type.endsWith(':autosize-text')?(x>=0?1:0):Math.abs(x)>=Math.abs(y)?(x>=0?1:3):(y>=0?2:0);
   return {part:part.id,pin};
 }
 const wires=lines.map(line=>{
   const id=idOf(line);
   if(!['straight','elbow'].includes(line.lineType))fail('Unsupported connector path.');
   const via=list(line.lineType==='elbow'?line.elbowControlPoints:line.joints);
   if(via.length>500||!via.every(validPoint))fail('Invalid connector waypoints.');
   const style={};
   const text=caption(list(line.text).map(entry=>caption(entry?.text)).filter(Boolean).join(' '));
   if(text)style.caption=text;
   if(['arrow','openArrow','hollowArrow'].includes(line.endpoint2?.style))style.relationship='uml25-object-flow';
   if(color(line.stroke?.color))style.color=line.stroke.color;
   return {id,a:anchor(line.endpoint1,line.endpoint2),b:anchor(line.endpoint2,line.endpoint1),via,style};
 });
 return {name:typeof page.title==='string'&&page.title.trim()?page.title:'Page-'+(index+1),parts,wires};
}
