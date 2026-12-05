import {readDiagramZip} from './diagram-zip.mjs';

const shapes=new Map([
 ['com.gliffy.shape.basic.basic_v1.default.rectangle','rectangle'],
 ['com.gliffy.shape.basic.basic_v1.default.square','square'],
 ['com.gliffy.shape.basic.basic_v1.default.ellipse','ellipse'],
 ['com.gliffy.shape.basic.basic_v1.default.cylinder','cylinder'],
 ['com.gliffy.shape.flowchart.flowchart_v1.default.decision','diamond'],
 ['com.gliffy.shape.flowchart.flowchart_v1.default.preparation','hexagon'],
 ['com.gliffy.shape.flowchart.flowchart_v1.default.input_output','parallelogram']
]);
export async function readGliffyFile(file){
 const sizeLimit=8_000_000;
 if(file.size>sizeLimit)throw Error('Choose a Gliffy diagram up to 8 MB.');
 const header=new Uint8Array(await file.slice(0,4).arrayBuffer());
 if(header[0]!==80||header[1]!==75)return readGliffy(JSON.parse(await file.text()));
 const zip=readDiagramZip(await file.arrayBuffer());
 const revisions=zip.names.flatMap(name=>{
   const match=/^versions\/(\d+)(?:\.(?:gliffy|json))?$/i.exec(name);
   return match?[{name,number:Number(match[1])}]:[];
 });
 revisions.sort((a,b)=>b.number-a.number);
 if(!revisions.length)throw Error('The Gliffy archive contains no diagram versions.');
 return readGliffy(JSON.parse(await zip.text(revisions[0].name,sizeLimit)));
}
const colors={fillColor:'Fill color',strokeColor:'Line color'};
function plainLabel(graphic){
 const html=graphic?.Text?.html;
 if(typeof html!=='string')return '';
 const label=document.createElement('template');
 label.innerHTML=html.replace(/<br\s*\/?\s*>|<\/p>/gi,'\n');
 label.content.querySelectorAll('script,style').forEach(node=>node.remove());
 return label.content.textContent.trim();
}
function captionFor(object,fail){
 const children=object.children??[];
 if(!Array.isArray(children)||children.some(child=>child.graphic?.type!=='Text'||child.children?.length))
   fail('Grouped objects and embedded content are unsupported.');
 return children.map(child=>plainLabel(child.graphic)).filter(Boolean).join('\n');
}
export function readGliffy(project){
 if(project?.contentType!=='application/gliffy+json')throw Error('Choose a Gliffy JSON diagram.');
 const source=Array.isArray(project.pages)?project.pages:[{scene:project.stage}];
 if(!source.length||source.length>100)throw Error('Choose a Gliffy diagram with 1 to 100 pages.');
 const pages=source.map((page,index)=>{
   const name=typeof page.title==='string'&&page.title.trim()?page.title.trim().slice(0,80):'Page-'+(index+1);
   const fail=reason=>{throw Error(name+': '+reason)};
   const objects=page.scene?.objects;
   if(!Array.isArray(objects)||objects.length>10000)fail('Expected up to 10,000 diagram objects.');
   const sourceLayers=page.scene.layers??[];
   if(!Array.isArray(sourceLayers)||sourceLayers.length>60)fail('Unsupported layers.');
   const layers=sourceLayers.map(layer=>{
     if(typeof layer?.guid!=='string'||!layer.guid||typeof layer.name!=='string'||!layer.name.trim())fail('Invalid layer.');
     return {id:layer.guid,name:layer.name.slice(0,80),hidden:layer.visible===false};
   });
   const layerIds=new Set(layers.map(layer=>layer.id));
   const layerId=object=>layerIds.has(object.layerId)?object.layerId:undefined;
   const parts=[],wires=[],vertices=new Map(),ids=new Set();
   for(const object of objects){
     const {id,x,y,rotation=0,graphic}=object??{};
     if(id===undefined||id===null||ids.has(String(id))||![x,y,rotation].every(Number.isFinite)||rotation%90)fail('Invalid object or unsupported rotation.');
     ids.add(String(id));
     if(graphic?.type==='Line')continue;
     const {width,height}=object;
     if(![width,height].every(value=>Number.isFinite(value)&&value>=0))fail('Invalid shape dimensions.');
     const isText=graphic?.type==='Text';
     const kind=graphic?.type==='Shape'?shapes.get(object.uid):undefined;
     if(!isText&&!kind)fail('Unsupported shape '+(object.uid??id)+'.');
     const caption=captionFor(object,fail);
     const properties={Caption:isText?plainLabel(graphic):caption};
     for(const [key,field] of Object.entries(colors)){
       const value=graphic.Shape?.[key];
       if(/^(?:#[0-9a-f]{6}|none)$/i.test(value??''))properties[field]=value;
     }
     const part={id:String(id),type:isText?'drawsheet:stencil-general-text:autosize-text':'drawsheet:stencil-general:'+kind,
       x:x+width/2,y:y+height/2,r:rotation,designator:'',value:'',layerId:layerId(object),locked:object.lockShape===true,properties};
     parts.push(part);vertices.set(part.id,part);
   }
   for(const object of objects){
     if(object.graphic?.type!=='Line')continue;
     const line=object.graphic.Line;
     if(!line||line.interpolationType&&line.interpolationType!=='linear')fail('Unsupported curved connector.');
     const {x,y,width=0,height=0,rotation=0}=object;
     if(!Array.isArray(line.controlPath)||line.controlPath.length<2||![width,height].every(Number.isFinite))fail('Invalid connector path.');
     const center={x:x+width/2,y:y+height/2},angle=rotation*Math.PI/180;
     const points=line.controlPath.map(point=>{
       if(!Array.isArray(point)||point.length<2||!point.slice(0,2).every(Number.isFinite))fail('Invalid connector point.');
       const dx=point[0]-width/2,dy=point[1]-height/2;
       return {x:center.x+dx*Math.cos(angle)-dy*Math.sin(angle),y:center.y+dx*Math.sin(angle)+dy*Math.cos(angle)};
     });
     const anchor=(end,point)=>{
       const constraint=object.constraints?.[end+'Constraint'];
       if(!constraint)return point;
       const data=constraint[(end==='start'?'Start':'End')+'PositionConstraint'];
       const part=vertices.get(String(data?.nodeId));
       if(!part)fail('A connector references an unsupported object.');
       const dx=point.x-part.x,dy=point.y-part.y,rotation=part.r*Math.PI/180;
       const px=Number.isFinite(data.px)?data.px-.5:dx*Math.cos(rotation)+dy*Math.sin(rotation);
       const py=Number.isFinite(data.py)?data.py-.5:-dx*Math.sin(rotation)+dy*Math.cos(rotation);
       const right=px>=0;
       const pin=part.type.endsWith(':autosize-text')?(right?1:0):Math.abs(px)>=Math.abs(py)?(right?1:3):(py>=0?2:0);
       return {part:part.id,pin};
     };
     const caption=captionFor(object,fail);
     wires.push({id:String(object.id),a:anchor('start',points[0]),b:anchor('end',points.at(-1)),via:points.slice(1,-1),layerId:layerId(object),
       style:{...(line.endArrow?{relationship:'uml25-object-flow'}:{}),...(line.dashStyle?{pattern:'Dashed'}:{}),...(caption?{caption}:{})}});
   }
   return {name,parts,wires,layers};
 });
 return {title:typeof project.title==='string'?project.title:'Imported Gliffy diagram',pages};
}
