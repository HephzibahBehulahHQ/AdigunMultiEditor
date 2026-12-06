import {cloudXmlShapes,matchCloudXmlShape} from './drawsheet-cloud-xml.mjs';

const stencil='drawsheet:stencil-general:';
const exportShapes={
 rectangle:['shape=rectangle',120,60],
 'rounded-rectangle':['shape=rectangle;rounded=1',120,60],
 square:['shape=rectangle;aspect=fixed',80,80],
 diamond:['shape=rhombus',80,80],
 ellipse:['shape=ellipse',120,80],
 circle:['shape=ellipse;aspect=fixed',80,80],
 cylinder:['shape=cylinder3;boundedLbl=1;backgroundOutline=1',60,80],
 triangle:['shape=triangle;perimeter=trianglePerimeter',60,80,[[0,0],[1,.5],[0,1],[0,.5]]],
 hexagon:['shape=hexagon;perimeter=hexagonPerimeter2;fixedSize=1',120,80],
 cloud:['shape=cloud;perimeter=cloudPerimeter',120,80],
 parallelogram:['shape=parallelogram;perimeter=parallelogramPerimeter;fixedSize=1',120,60,[[.5,0],[11/12,.5],[.5,1],[1/12,.5]]],
 trapezoid:['shape=trapezoid;perimeter=trapezoidPerimeter;fixedSize=1',120,60,[[.5,0],[11/12,.5],[.5,1],[1/12,.5]]],
 step:['shape=step;perimeter=stepPerimeter;fixedSize=1',120,80,[[.5,0],[1,.5],[.5,1],[1/6,.5]]],
 document:['shape=document;boundedLbl=1',120,80,[[.5,0],[1,.5],[.5,.85],[0,.5]]],
 note:['shape=note;backgroundOutline=1;darkOpacity=0.05',80,100],
 card:['shape=card',80,100],
 cube:['shape=cube;boundedLbl=1;backgroundOutline=1;darkOpacity=0.05;darkOpacity2=0.1',120,80],
 'internal-storage':['shape=internalStorage;backgroundOutline=1',80,80],
 tape:['shape=tape',120,100,[[.5,.2],[1,.5],[.5,.8],[0,.5]]],
 'data-storage':['shape=dataStorage;shapeInside=1;fixedSize=1',100,80,[[.5,0],[.8,.5],[.5,1],[0,.5]]]
};
const ports=[[.5,0],[1,.5],[.5,1],[0,.5]];
const shapes=new Map(Object.entries(exportShapes).reverse().map(([kind,[style]])=>[style.slice(6).split(';')[0],kind]));
shapes.set('cylinder','cylinder');shapes.set('cylinder2','cylinder');
const portsFor=type=>cloudXmlShapes.get(type)?.ports??exportShapes[type.slice(stencil.length)]?.[3]??ports;

export function writeDrawSheetXml(project,wireGeometry,electricalShape){
 const xml=document.implementation.createDocument(null,'mxfile');
 const append=(parent,tag,attributes={})=>{
   const node=xml.createElement(tag);
   for(const [key,value] of Object.entries(attributes))node.setAttribute(key,String(value));
   parent.append(node);return node;
 };
 xml.documentElement.setAttribute('name',project.title);
 for(const [index,page] of project.pages.entries()){
   const pageId='Page-'+(index+1),name=page.name||pageId;
   const fail=reason=>{throw Error(name+': '+reason+' Export native JSON to keep the full project.');};
   if(page.graphics?.length||page.format?.backgroundImage)fail('Freehand strokes and background images cannot be exported to DrawSheet XML.');
   const diagram=append(xml.documentElement,'diagram',{id:pageId,name});
   const root=append(append(diagram,'mxGraphModel'),'root');
   append(root,'mxCell',{id:'0'});
   const layers=new Map();
   for(const [i,layer] of [{name:'Default'},...(page.layers??[])].entries()){
     const id='layer-'+i;
     append(root,'mxCell',{id,parent:'0',value:layer.name,visible:layer.hidden?'0':'1'});
     layers.set(layer.id,id);
   }
   const layerFor=item=>layers.get(item.layerId)??layers.get(undefined);
   const vertexIds=new Map(page.parts.map((part,index)=>[part.id,'vertex-'+index]));
   const partIds=new Map(),groups=new Map();
   for(const part of page.parts){
     const kind=part.type.startsWith(stencil)?part.type.slice(stencil.length):'';
     const cloud=cloudXmlShapes.get(part.type);
     const electrical=!cloud&&!Object.hasOwn(exportShapes,kind)?electricalShape?.(part):undefined;
     if((!Object.hasOwn(exportShapes,kind)&&!cloud?.asset&&!cloud?.shape&&!electrical)||part.containerId)fail('Unsupported diagram shape or container.');
     const [shape,width,height]=electrical?['shape=image;image='+electrical.image,electrical.width,electrical.height]:cloud?
       [cloud.asset?'shape=image;image='+cloud.asset:'shape='+cloud.shape,cloud.width,cloud.height]:exportShapes[kind];
     const props=part.properties??{}, style=[shape,'html=0','whiteSpace=wrap'];
     if(cloud)style.push('adigunStencil='+cloud.marker);
     for(const [key,field] of [['fillColor','Fill color'],['strokeColor','Line color'],['fontColor','Text color']]){
       const color=props[field];
       if(/^(?:#[0-9a-f]{6}|none)$/i.test(color??''))style.push(key+'='+color);
     }
     if(part.r)style.push('rotation='+part.r);
     if(part.fx===-1)style.push('flipH=1');
     if(part.fy===-1)style.push('flipV=1');
     const id=vertexIds.get(part.id);
     const cpuReference=typeof props.backplaneCpu==='string'?props.backplaneCpu.trim():'';
     const cpu=cpuReference.startsWith('id:')?vertexIds.get(cpuReference.slice(3)):undefined;
     partIds.set(part.id,{id,ports:electrical?.ports??portsFor(part.type),electrical:Boolean(electrical)});
     const node=append(root,'mxCell',{id,parent:layerFor(part),vertex:1,
       value:electrical?[part.designator,part.value].filter(Boolean).join(' '):
         cloud?(part.value||part.designator||''):(props.Caption??part.designator??''),style:style.join(';')+';',
       ...(electrical?{'adigun-electrical':JSON.stringify({
         type:part.type,designator:part.designator,value:part.value,
         symbolStyle:part.symbolStyle,labelStyle:part.labelStyle,
         properties:cpuReference.startsWith('id:')?{...props,backplaneCpu:cpu?'id:'+cpu:''}:part.properties
       })}:{})});
     const bounds={x:part.x-width/2,y:part.y-height/2,width,height};
     const geometry=append(node,'mxGeometry',{...bounds,as:'geometry'});
     if(part.groupId){
       const members=groups.get(part.groupId)??[];
       members.push({node,geometry,bounds,layer:layerFor(part)});
       groups.set(part.groupId,members);
     }
   }
   for(const [index,members] of [...groups.values()].entries()){
     const groupId='group-'+index;
     const byLayer=new Map();
     for(const member of members){
       const layerMembers=byLayer.get(member.layer)??[];
       layerMembers.push(member);
       byLayer.set(member.layer,layerMembers);
     }
     for(const [layer,layerMembers] of byLayer){
       if(layerMembers.length===1){
         layerMembers[0].node.setAttribute('adigun-group',groupId);
         continue;
       }
       const id=groupId+'-'+layer;
       const x=Math.min(...layerMembers.map(({bounds})=>bounds.x));
       const y=Math.min(...layerMembers.map(({bounds})=>bounds.y));
       const width=Math.max(...layerMembers.map(({bounds})=>bounds.x+bounds.width))-x;
       const height=Math.max(...layerMembers.map(({bounds})=>bounds.y+bounds.height))-y;
       const node=append(root,'mxCell',{id,parent:layer,vertex:1,connectable:0,style:'group;', 'adigun-group':groupId});
       root.insertBefore(node,layerMembers[0].node);
       append(node,'mxGeometry',{x,y,width,height,as:'geometry'});
       for(const member of layerMembers){
         member.node.setAttribute('parent',id);
         member.geometry.setAttribute('x',member.bounds.x-x);
         member.geometry.setAttribute('y',member.bounds.y-y);
       }
     }
   }
   const junctions=new Map();
   for(const wire of page.wires){
     for(const point of [wire.a,...(wire.via??[]),wire.b]){
       if(!point.j||junctions.has(point.j))continue;
       const id='junction-'+junctions.size;
       junctions.set(point.j,{id,ports:[[0.5,0.5]],junction:true});
       const node=append(root,'mxCell',{id,parent:layerFor(wire),vertex:1,'adigun-junction':1,
         style:'shape=ellipse;fillColor=#172635;strokeColor=none;perimeter=none;'});
       append(node,'mxGeometry',{x:point.x-4,y:point.y-4,width:8,height:8,as:'geometry'});
     }
   }
   for(const [i,wire] of page.wires.entries()){
     const source=wire.a.j?junctions.get(wire.a.j):partIds.get(wire.a.part);
     const target=wire.b.j?junctions.get(wire.b.j):partIds.get(wire.b.part);
     const a=source?.ports[source.junction?0:wire.a.pin],b=target?.ports[target.junction?0:wire.b.pin];
     const free=point=>!point.part&&!point.j&&Number.isFinite(point.x)&&Number.isFinite(point.y);
     if((!a&&!free(wire.a))||(!b&&!free(wire.b))||(source&&source===target))fail('Unsupported connector.');
     const style=wire.style??{};
     if(style.relationship&&style.relationship!=='uml25-object-flow')fail('Unsupported connector style.');
     const attrs=['edgeStyle=orthogonalEdgeStyle','html=0','startArrow=none',style.relationship?'endArrow=classic':'endArrow=none',
       ...(a?['exitX='+a[0],'exitY='+a[1]]:[]),...(b?['entryX='+b[0],'entryY='+b[1]]:[])];
     if(style.pattern==='Dashed'||style.pattern==='Dotted')attrs.push('dashed=1');
     if(style.pattern==='Dotted')attrs.push('dashPattern=2 5');
     if(style.pattern==='Solid')attrs.push('dashed=0');
     if(/^#[0-9a-f]{6}$/i.test(style.color??''))attrs.push('strokeColor='+style.color);
     const strokeWidth=Number(style.width);
     if(Number.isFinite(strokeWidth)&&strokeWidth>=1&&strokeWidth<=12)attrs.push('strokeWidth='+strokeWidth);
     const edge=append(root,'mxCell',{id:'edge-'+i,parent:layerFor(wire),edge:1,value:style.caption??'',style:attrs.join(';')+';',
       'adigun-bend':wire.bend?'vertical':'horizontal',
       ...(source?{source:source.id}:{}),...(target?{target:target.id}:{}),
       ...(wire.continuations?.length?{'adigun-continuations':JSON.stringify(wire.continuations)}:{}),
       ...(source?.electrical?{'adigun-source-pin':wire.a.pin}:{}),
       ...(target?.electrical?{'adigun-target-pin':wire.b.pin}:{})});
     const geometry=append(edge,'mxGeometry',{relative:1,as:'geometry'});
     if(!source)append(geometry,'mxPoint',{x:wire.a.x,y:wire.a.y,as:'sourcePoint'});
     if(!target)append(geometry,'mxPoint',{x:wire.b.x,y:wire.b.y,as:'targetPoint'});
     const points=wireGeometry(page,wire).slice(1,-1);
     if(points.length){
       const array=append(geometry,'Array',{as:'points'});
       const waypoints=new Set(wire.via??[]);
       for(const point of points){
         const {x,y,j}=point;
         append(array,'mxPoint',{x,y,...(j?{'adigun-junction-ref':junctions.get(j).id}:{}),
           ...(!waypoints.has(point)&&!j?{'adigun-auto-point':1}:{})});
       }
     }
   }
 }
 return new XMLSerializer().serializeToString(xml);
}

function parseXml(source){
 if(source.length>8_000_000||/<!DOCTYPE|<!ENTITY/i.test(source))throw Error('Choose a DrawSheet XML file without a document type, up to 8 MB.');
 const root=new DOMParser().parseFromString(source,'application/xml').documentElement;
 if(root.localName==='parsererror')throw Error('Invalid DrawSheet XML.');
 return root;
}
async function inflatePage(payload,budget){
 let reader;
 try{
   const bytes=Uint8Array.from(atob(payload),character=>character.charCodeAt(0));
   reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
   const decoder=new TextDecoder('utf-8',{fatal:true});
   const chunks=[];
   for(;;){
     const {done,value}=await reader.read();
     if(done)break;
     budget.remaining-=value.byteLength;
     if(budget.remaining<0)throw Error('Decompressed XML exceeds 8 MB.');
     chunks.push(decoder.decode(value,{stream:true}));
   }
   chunks.push(decoder.decode());
   return decodeURIComponent(chunks.join(''));
 }catch(error){
   if(budget.remaining<0)throw error;
   throw Error('Invalid compressed DrawSheet data or unsupported browser compression.');
 }finally{
   if(reader){await reader.cancel().catch(()=>{});reader.releaseLock()}
 }
}
export async function readDrawSheetXml(source,electricalPins){
 const root=parseXml(source);
 const models=root.localName==='mxfile'?[...root.children]:root.localName==='mxGraphModel'?[root]:[];
 if(!models.length||models.length>100)throw Error('Expected DrawSheet XML with 1 to 100 pages.');
 const pages=[],budget={remaining:8_000_000};
 for(const [index,entry] of models.entries()){
   const fail=message=>{throw Error((entry.getAttribute('name')||'Page '+(index+1))+': '+message)};
   let model=entry.localName==='diagram'?entry.firstElementChild:entry;
   if(!model&&entry.localName==='diagram'&&entry.textContent.trim()){
     try{model=parseXml(await inflatePage(entry.textContent.trim(),budget))}
     catch(error){fail(error.message)}
   }
   const graph=model?.querySelector(':scope > root');
   if(model?.localName!=='mxGraphModel'||!graph)fail('Expected an mxGraphModel.');
   const cells=new Map(),layers=[],parts=[],wires=[],vertices=new Map(),junctions=new Map();
   for(const cell of graph.children){
     const id=cell.getAttribute('id');
     if(cell.localName!=='mxCell'||!id||cells.has(id))fail('Unsupported cell wrapper or duplicate ID.');
     cells.set(id,cell);
   }
   const rootCells=[...cells.values()].filter(cell=>!cell.hasAttribute('parent'));
   if(rootCells.length!==1)fail('Expected one graph root.');
   const rootId=rootCells[0].getAttribute('id');
   for(const [id,cell] of cells){
     if(cell.getAttribute('parent')===rootId&&cell.getAttribute('vertex')!=='1'&&cell.getAttribute('edge')!=='1'){
       layers.push({id,name:cell.getAttribute('value')||'Default',hidden:cell.getAttribute('visible')==='0'});
     }
   }
   const layerIds=new Set(layers.map(layer=>layer.id));
   const baseLayer=layers.find(layer=>layer.id==='layer-0'&&layer.name==='Default'&&!layer.hidden);
   const groups=new Map();
   const layerFor=cell=>{
     const parent=cell.getAttribute('parent');
     const layer=groups.get(parent)?.layer??parent;
     return layer===baseLayer?.id?undefined:layer;
   };
   const styles=cell=>new Map((cell.getAttribute('style')||'').split(';').filter(token=>token.includes('=')).map(token=>{
     const separator=token.indexOf('=');return [token.slice(0,separator),token.slice(separator+1)];
   }));
   const number=(node,name,fallback=0)=>{
     const val=node.hasAttribute(name)?Number(node.getAttribute(name)):fallback;
     if(!Number.isFinite(val))fail('Invalid '+name+' coordinate.');
     return val;
   };
   for(const [id,cell] of cells){
     if((cell.getAttribute('style')??'').split(';')[0]!=='group')continue;
     const layer=cell.getAttribute('parent'),bounds=cell.querySelector(':scope > mxGeometry');
     if(cell.getAttribute('vertex')!=='1'||!layerIds.has(layer)||!bounds||bounds.getAttribute('relative')==='1')
       fail('Expected a group directly on a layer.');
     groups.set(id,{layer,id:cell.getAttribute('adigun-group')||id,x:number(bounds,'x'),y:number(bounds,'y')});
   }
   for(const [id,cell] of cells){
     if(id===rootId||layerIds.has(id)||groups.has(id)||cell.getAttribute('edge')==='1')continue;
     const parent=cell.getAttribute('parent'),group=groups.get(parent);
     if(cell.getAttribute('vertex')!=='1'||(!layerIds.has(parent)&&!group))fail('Unsupported shape parent.');
     const style=styles(cell),bare=(cell.getAttribute('style')||'').split(';')[0];
     const shape=style.get('shape')||(shapes.has(bare)?bare:'rectangle');
     let kind=shapes.get(shape);
     if(shape==='rectangle'&&style.get('rounded')==='1')kind='rounded-rectangle';
     else if(style.get('aspect')==='fixed'&&shape==='rectangle')kind='square';
     else if(style.get('aspect')==='fixed'&&shape==='ellipse')kind='circle';
     const bounds=cell.querySelector(':scope > mxGeometry');
     if(!bounds||bounds.getAttribute('relative')==='1')fail('Expected absolute shape geometry.');
     const width=number(bounds,'width'),height=number(bounds,'height');
     if(width<=0||height<=0)fail('Expected a positive shape size.');
     if(cell.getAttribute('adigun-junction')==='1'){
       if(shape!=='ellipse')fail('Invalid electrical junction in cell '+id+'.');
       junctions.set(id,{j:id,x:number(bounds,'x')+width/2,y:number(bounds,'y')+height/2});
       continue;
     }
     const nativeMetadata=cell.getAttribute('adigun-electrical');
     let electrical;
     if(nativeMetadata!==null){
       try{electrical=JSON.parse(nativeMetadata)}catch{fail('Invalid electrical component in cell '+id+'.')}
       if(shape!=='image'||typeof electrical?.type!=='string'||!electricalPins?.(electrical.type)||
         typeof electrical.designator!=='string'||typeof electrical.value!=='string')
         fail('Unsupported electrical component in cell '+id+'.');
     }
     const cloud=electrical?undefined:matchCloudXmlShape(style,shape,width,height);
     if(!electrical&&((!cloud&&(!kind||(bare&&!bare.includes('=')&&!shapes.has(bare))||style.has('image')||style.has('adigunStencil')))||
       (!cloud&&style.get('html')==='1')||style.get('sketch')==='1'||style.get('container')==='1'||
       style.has('direction')&&style.get('direction')!=='east'))
       fail('Unsupported shape or rich text in cell '+id+'.');
     const x=number(bounds,'x')+width/2+(group?.x??0),y=number(bounds,'y')+height/2+(group?.y??0);
     const rotation=Number(style.get('rotation')||0);
     if(!Number.isFinite(rotation)||rotation%90)fail('Only right-angle rotations are supported.');
     const caption=cell.getAttribute('value')||'',properties=electrical?{...electrical.properties}:cloud?{}:{Caption:caption};
     for(const [key,field] of [['fillColor','Fill color'],['strokeColor','Line color'],['fontColor','Text color']]){
       const value=style.get(key);
       if(/^(?:#[0-9a-f]{6}|none)$/i.test(value??''))properties[field]=value;
     }
     const part={id,type:electrical?.type??cloud?.type??stencil+kind,x,y,r:rotation,fx:style.get('flipH')==='1'?-1:1,fy:style.get('flipV')==='1'?-1:1,
       designator:electrical?.designator??'',value:electrical?.value??(cloud?caption:''),layerId:layerFor(cell),properties};
     for(const key of ['symbolStyle','labelStyle']){
       const settings=electrical?.[key];
       if(settings&&typeof settings==='object'&&!Array.isArray(settings))part[key]=settings;
     }
     const groupId=group?.id??cell.getAttribute('adigun-group');
     if(groupId)part.groupId=groupId;
     parts.push(part);vertices.set(id,part);
   }
   for(const [id,cell] of cells){
     if(cell.getAttribute('edge')!=='1')continue;
     const style=styles(cell),bounds=cell.querySelector(':scope > mxGeometry');
     const vertex=(attribute,pointName)=>{
       const id=cell.getAttribute(attribute);
       if(id!==null)return vertices.get(id)??junctions.get(id);
       const point=bounds?.querySelector(':scope > mxPoint[as="'+pointName+'"]');
       if(point?.hasAttribute('x')&&point.hasAttribute('y'))return {x:number(point,'x'),y:number(point,'y')};
     };
     const a=vertex('source','sourcePoint'),b=vertex('target','targetPoint');
     if(!a||!b||a===b||!layerIds.has(cell.getAttribute('parent')))fail('Invalid connector endpoint on edge '+id+'.');
     if(style.get('curved')==='1'||style.get('html')==='1')fail('Curved connectors and rich text are unsupported.');
     const bend=cell.getAttribute('adigun-bend');
     const nativeRoute=bend==='vertical'||bend==='horizontal';
     const pointNodes=[...(bounds?.querySelectorAll(':scope > Array[as="points"] > mxPoint')??[])];
     const renderedPoints=pointNodes.map(point=>{
       const ref=point.getAttribute('adigun-junction-ref');
       if(ref===null)return {x:number(point,'x'),y:number(point,'y')};
       if(!junctions.has(ref))fail('Unknown electrical junction on edge '+id+'.');
       return junctions.get(ref);
     });
     const via=nativeRoute?renderedPoints.filter((_,index)=>pointNodes[index].getAttribute('adigun-auto-point')!=='1'):renderedPoints;
     const terminal=(part,target,prefix)=>{
       const pinCount=electricalPins?.(part.type);
       if(pinCount){
         const attribute=cell.getAttribute(prefix==='exit'?'adigun-source-pin':'adigun-target-pin');
         const pin=Number(attribute);
         if(attribute===null||!Number.isInteger(pin)||pin<0||pin>=pinCount)fail('Invalid electrical terminal on edge '+id+'.');
         return pin;
       }
       const px=style.get(prefix+'X'),py=style.get(prefix+'Y');
       const explicit=px!==undefined&&py!==undefined?portsFor(part.type).findIndex(([x,y])=>Math.abs(x-Number(px))<.001&&Math.abs(y-Number(py))<.001):-1;
       if(explicit>=0)return explicit;
       const angle=part.r*Math.PI/180,dx=target.x-part.x,dy=target.y-part.y;
       const x=(dx*Math.cos(angle)+dy*Math.sin(angle))*part.fx;
       const y=(-dx*Math.sin(angle)+dy*Math.cos(angle))*part.fy;
       if(!cloudXmlShapes.has(part.type))return Math.abs(x)>=Math.abs(y)?(x>=0?1:3):(y>=0?2:0);
       const anchors=portsFor(part.type);
       const score=([px,py])=>(px-.5)*x+(py-.5)*y;
       return anchors.reduce((best,anchor,index)=>score(anchor)>score(anchors[best])?index:best,0);
     };
     const caption=cell.getAttribute('value');
     const anchor=(vertex,near,prefix)=>vertex.id?{part:vertex.id,pin:terminal(vertex,near,prefix)}:vertex;
     let continuations;
     const continuationData=cell.getAttribute('adigun-continuations');
     if(continuationData!==null){
       try{continuations=JSON.parse(continuationData)}catch{fail('Invalid cross-sheet connection on edge '+id+'.')}
       if(!Array.isArray(continuations))fail('Invalid cross-sheet connection on edge '+id+'.');
     }
     const wireStyle={};
     if(style.get('endArrow')!=='none')wireStyle.relationship='uml25-object-flow';
     if(style.get('dashed')==='1')wireStyle.pattern=/^2\s+5$/.test(style.get('dashPattern')?.trim()??'')?'Dotted':'Dashed';
     else if(style.get('dashed')==='0')wireStyle.pattern='Solid';
     const color=style.get('strokeColor'),strokeWidth=Number(style.get('strokeWidth'));
     if(/^#[0-9a-f]{6}$/i.test(color??''))wireStyle.color=color;
     if(Number.isFinite(strokeWidth)&&strokeWidth>=1&&strokeWidth<=12)wireStyle.width=strokeWidth;
     if(caption)wireStyle.caption=caption;
     wires.push({id,a:anchor(a,renderedPoints[0]??b,'exit'),b:anchor(b,renderedPoints.at(-1)??a,'entry'),
       via,layerId:layerFor(cell),...(nativeRoute?{bend:bend==='vertical'}:{}),
       ...(continuations?{continuations}:{}),style:wireStyle});
   }
   pages.push({name:entry.getAttribute('name')||'Page-'+(index+1),parts,wires,layers:layers.filter(layer=>layer!==baseLayer)});
 }
 return {title:root.getAttribute('name')||'Imported DrawSheet',pages};
}
