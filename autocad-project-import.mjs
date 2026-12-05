import {autoCadPinLayouts} from './autocad-import-pin-layouts.mjs';

const fail=message=>{throw Error('AiAutoCad import: '+message)};
const same=(a,b)=>a.x===b.x&&a.y===b.y;
const point=(x,y)=>{
 if(!Number.isFinite(x)||!Number.isFinite(y))fail('Invalid object coordinates.');
 return {x:Number(x.toFixed(7)),y:Number(y.toFixed(7))};
};
const coordinateKey=({x,y})=>JSON.stringify([x,y]);
const terminalKey=({part,pin},{x,y})=>JSON.stringify([part,pin,x,y]);
const color=value=>/^(?:#[0-9a-f]{6}|none)$/i.test(value??'')?value:undefined;
let nativeLayouts;

export function readAutoCadProject(value,{sourceParts,parts}){
 if(value?.version!==2||value.format!=='adigun-ai-autocad-workspace')
   fail('Choose an AiAutoCad workspace version 2 file.');
 const sheets=value.projectModel?.sheets?.length?value.projectModel.sheets:value.sheets;
 if(!Array.isArray(sheets)||!sheets.length||sheets.length>150||!Array.isArray(value.objects)||value.objects.length>20000)
   fail('Expected up to 150 sheets and 20,000 drawing objects.');
 const entries=new Map();
 for(const sheet of sheets){
   if(typeof sheet?.id!=='string'||!sheet.id||entries.has(sheet.id))fail('Invalid or duplicate sheet ID.');
   entries.set(sheet.id,[]);
 }
 for(const object of value.objects){
   const objects=entries.get(object?.sheetId??value.activeSheet??(sheets.length===1?sheets[0].id:undefined));
   if(!objects)fail('An object references an unknown sheet.');
   objects.push(object);
 }
 const pages=sheets.map((sheet,index)=>{
   const name=typeof sheet.name==='string'&&sheet.name.trim()?sheet.name.trim().slice(0,80):'Page-'+(index+1);
   try{return {...readPage(entries.get(sheet.id),sourceParts,parts),name}}
   catch(error){throw Error(name+': '+error.message)}
 });
 attachContinuations(value.crossSheetConnections??value.projectModel?.crossSheetConnections??[],sheets,entries,pages);
 return {title:value.projectModel?.name??value.project??'Imported AiAutoCad project',pages};
}

function attachContinuations(links,sheets,entries,pages){
 if(!Array.isArray(links)||links.length>2000)fail('Invalid cross-sheet connection list.');
 const bySheet=new Map(sheets.map((sheet,index)=>[
   sheet.id,{native:new Map(entries.get(sheet.id).filter(item=>item.kind==='wire').map(wire=>[wire.id,wire])),
     wires:new Map(pages[index].wires.map(wire=>[wire.id,wire]))}
 ])),seen=new Set();
 for(const link of links){
   if(typeof link?.id!=='string'||!link.id.trim()||seen.has(link.id)||typeof link.name!=='string'||!link.name.trim()||
     !Array.isArray(link.endpoints)||new Set(link.endpoints.map(end=>end?.sheetId)).size<2)
     fail('Invalid cross-sheet connection.');
   seen.add(link.id);
   for(const end of link.endpoints){
     const sheet=bySheet.get(end?.sheetId),original=sheet?.native.get(end?.wireId),wire=sheet?.wires.get(end?.wireId);
     if(!original||!wire)fail('Cross-sheet connection refers to a missing wire.');
     const position=point(end.point?.x,end.point?.y);
     let side;
     if(same(position,point(original.x1,original.y1)))side='a';
     else if(same(position,point(original.x2,original.y2)))side='b';
     else fail('Cross-sheet connection does not identify a wire endpoint.');
     wire.continuations??=[];
     if(wire.continuations.some(connection=>connection.side===side))fail('Repeated cross-sheet connection at a wire endpoint.');
     const targetRef=typeof end.connector?.targetRef==='string'?end.connector.targetRef.slice(0,80):undefined;
     wire.continuations.push({id:link.id,name:link.name.trim().slice(0,160),side,
       direction:end.connector?.direction==='left'?'left':'right',targetRef});
   }
 }
}

function readPage(objects,sourceParts,definitions){
 const parts=[],wires=[],graphics=[],byId=new Map(),ids=new Set(),routes=[],sourcePins=new Map();
 for(const object of objects.filter(item=>item.kind==='wire'||item.kind==='component-instance')){
   if(typeof object.id!=='string'||!object.id||ids.has(object.id))fail('Invalid or duplicate electrical object ID.');
   ids.add(object.id);
 }
 for(const [index,object] of objects.entries()){
   const {id,kind}=object;
   let annotationId='autocad-annotation-'+(index+1);
   while(ids.has(annotationId))annotationId+='-';
   if(kind==='component-instance'){
     const type='autocad:'+object.componentId;
     if(!Object.hasOwn(definitions,type))fail('Unsupported component '+object.componentId+'.');
     const r=object.rotation??0;
     if(!Number.isFinite(r)||r%90)fail('Unsupported rotation on '+object.ref+'.');
     parts.push({id,type,...point(object.x,object.y),r,fx:object.mirrorX?-1:1,fy:object.mirrorY?-1:1,
       designator:object.ref??'',value:definitions[type][1]??'',properties:object.properties??{}});
     byId.set(id,type);
     for(const entry of sourcePinPositions(object,sourceParts[type]?.terminals??[])){
       const key=coordinateKey(entry.point);
       if(!sourcePins.has(key))sourcePins.set(key,[]);
       sourcePins.get(key).push(entry);
     }
   }else if(kind==='wire'){
     routes.push({object,points:routePoints(object)});
   }else if(kind==='text'){
     if(typeof object.text!=='string'||object.text.length>2000)fail('Unsupported drawing text.');
     parts.push({id:annotationId,type:'drawsheet:stencil-general-text:autosize-text',...point(object.x,object.y),designator:'',value:'',
       properties:{Caption:object.text,...(color(object.stroke)?{'Text color':object.stroke}:{})}});
   }else if(kind==='dimension'){
     const a=point(object.x1,object.y1),b=point(object.x2,object.y2);
     parts.push({id:annotationId,type:'drafting:linear-dimension',...a,designator:'',value:'',properties:{deltaX:b.x-a.x,deltaY:b.y-a.y}});
   }else if(['line','rect','circle','ellipse'].includes(kind)){
     const a=point(object.x1??object.x,object.y1??object.y),b=point(object.x2,object.y2);
     const radius=kind==='circle'?Math.hypot(b.x-a.x,b.y-a.y):0;
     graphics.push({kind:kind==='rect'?'rectangle':kind==='line'?'line':'ellipse',
       x1:a.x-radius,y1:a.y-radius,x2:radius?a.x+radius:b.x,y2:radius?a.y+radius:b.y,
       color:color(object.stroke),fillColor:color(object.fill),strokeWidth:object.strokeWidth});
   }else fail('Unsupported drawing object '+String(kind)+'.');
 }
 if(routes.length>750)fail('A sheet contains more than 750 wires.');
 function terminal(attachment,position){
   if(attachment==null)return sourcePins.get(coordinateKey(position))?.[0]?.anchor;
   const type=byId.get(attachment.instanceId);
   const pin=sourceParts[type]?.terminals?.findIndex(terminal=>terminal.id===attachment.pinId);
   if(pin==null||pin<0)fail('Unsupported terminal '+attachment.pinId+' on '+attachment.instanceId+'.');
   return {part:attachment.instanceId,pin};
 }
 const directPins=new Set();
 for(const route of routes){
   route.first=terminal(route.object.pinAttachments?.start,route.points[0]);
   route.last=terminal(route.object.pinAttachments?.end,route.points.at(-1));
   if(route.first)directPins.add(terminalKey(route.first,route.points[0]));
   if(route.last)directPins.add(terminalKey(route.last,route.points.at(-1)));
 }
 const junctions=findJunctions(routes,ids,sourcePins,directPins);
 for(const {object,points,first,last} of routes){
   const start=points[0],end=points.at(-1);
   const a=first??junctions.get(coordinateKey(start))??start;
   const b=last??junctions.get(coordinateKey(end))??end;
   const stops=[];
   for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i];
     const hits=[...junctions.values()].filter(p=>onSegment(p,a,b)&&!same(p,a)&&!same(p,b))
       .sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y));
     stops.push(...hits);
     if(i<points.length-1||last&&junctions.has(coordinateKey(b)))stops.push(junctions.get(coordinateKey(b))??b);
   }
   if(first&&junctions.has(coordinateKey(start)))stops.unshift(junctions.get(coordinateKey(start)));
   const width=object.strokeWidth,stroke=color(object.stroke);
   wires.push({id:object.id,a,b,via:stops,style:{
     ...(stroke&&stroke!=='none'?{color:stroke}:{}),...(Number.isFinite(width)&&width>0?{width}:{}),
     ...(typeof object.name==='string'?{caption:object.name.slice(0,160)}:{})
   }});
 }
 let branchNumber=1;
 for(const [key,junction] of junctions)for(const {anchor,point} of sourcePins.get(key)??[]){
   if(directPins.has(terminalKey(anchor,point)))continue;
   while(ids.has('autocad-terminal-branch-'+branchNumber))branchNumber++;
   wires.push({id:'autocad-terminal-branch-'+branchNumber++,a:anchor,b:junction});
 }
 return {parts,wires,graphics};
}

function sourcePinPositions(object,terminals){
 if(!nativeLayouts){
   nativeLayouts=new Map();
   for(const [pins,ids] of autoCadPinLayouts)for(const id of ids.split(' '))nativeLayouts.set(id,pins);
 }
 const layout=nativeLayouts.get(object.componentId)??[];
 const scale=object.symbolScale??1,grid=object.pinGridInterval;
 const angle=(object.rotation??0)*Math.PI/180,cos=Math.cos(angle)*scale,sin=Math.sin(angle)*scale;
 const mirror=object.mirrorX?-1:1,localGrid=grid/scale;
 const used=new Set();
 return layout.flatMap(([pinId,x,y])=>{
   const pin=terminals.findIndex(terminal=>terminal.id===pinId);
   if(pin<0)return [];
   if(Number.isFinite(localGrid)&&localGrid>0){
     const column=Math.round(x/localGrid),row=Math.round(y/localGrid);
     if(Math.max(Math.abs(column),Math.abs(row))<=Number.MAX_SAFE_INTEGER-layout.length){
       search: for(let ring=0;;ring++)for(let dy=-ring;dy<=ring;dy++)for(let dx=-ring;dx<=ring;dx++){
         if(Math.max(Math.abs(dx),Math.abs(dy))!==ring)continue;
         const key=(column+dx)+','+(row+dy);
         if(used.has(key))continue;
         used.add(key);x=(column+dx)*localGrid;y=(row+dy)*localGrid;
         break search;
       }
     }
   }
   return [{anchor:{part:object.id,pin},point:point(object.x+x*cos*mirror-y*sin,object.y+x*sin*mirror+y*cos)}];
 });
}
function routePoints(wire){
 const start=point(wire.x1,wire.y1),end=point(wire.x2,wire.y2),bends=wire.bends??[];
 if(!Array.isArray(bends)||bends.length>100)fail('Invalid wire bends.');
 const route=[start],targets=[...bends.map(p=>point(p?.x,p?.y)),end];
 for(const [index,b] of targets.entries()){
   const a=route.at(-1),prev=route.at(-2);
   if(a.x!==b.x&&a.y!==b.y){
     const reverse=prev?.x===a.x&&(a.y-prev.y)*(b.y-a.y)<0;
     route.push(bends.length&&index===targets.length-1&&!reverse?{x:a.x,y:b.y}:{x:b.x,y:a.y});
   }
   if(!same(route.at(-1),b))route.push(b);
 }
 if(route.length<2)fail('A wire has no length.');
 return route;
}

function onSegment(p,a,b){
 return (a.x===b.x?p.x===a.x&&p.y>=Math.min(a.y,b.y)&&p.y<=Math.max(a.y,b.y):
   p.y===a.y&&p.x>=Math.min(a.x,b.x)&&p.x<=Math.max(a.x,b.x));
}
function findJunctions(routes,ids,sourcePins,directPins){
 const candidates=new Map(),segments=new Map(),junctions=new Map();
 for(const [index,{points}] of routes.entries()){
   for(const p of points)candidates.set(coordinateKey(p),p);
   for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i],vertical=a.x===b.x,key=vertical?'x'+a.x:'y'+a.y;
     if(!segments.has(key))segments.set(key,[]);
     segments.get(key).push({index,a,b});
   }
 }
 for(const [key,entries] of sourcePins)if(!candidates.has(key))candidates.set(key,entries[0].point);
 let number=1;
 for(const [key,p] of candidates){
   const touched=new Set();
   for(const line of ['x'+p.x,'y'+p.y])for(const {index,a,b} of segments.get(line)??[]){
     if(onSegment(p,a,b))touched.add(index);
   }
   const hasInteriorPin=(sourcePins.get(key)??[]).some(({anchor,point})=>!directPins.has(terminalKey(anchor,point)));
   if(touched.size<2&&!(touched.size&&hasInteriorPin))continue;
   while(ids.has('autocad-junction-'+number))number++;
   junctions.set(key,{...p,j:'autocad-junction-'+number++});
 }
 return junctions;
}
