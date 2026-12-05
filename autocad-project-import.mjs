const fail=message=>{throw Error('AiAutoCad import: '+message)};
const same=(a,b)=>a.x===b.x&&a.y===b.y;
const point=(x,y)=>{
 if(!Number.isFinite(x)||!Number.isFinite(y))fail('Invalid object coordinates.');
 return {x,y};
};
const coordinateKey=({x,y})=>JSON.stringify([x,y]);
const color=value=>/^(?:#[0-9a-f]{6}|none)$/i.test(value??'')?value:undefined;

export function readAutoCadProject(value,{sourceParts,parts}){
 if(value?.version!==2||value.format!=='adigun-ai-autocad-workspace')
   fail('Choose an AiAutoCad workspace version 2 file.');
 if(value.crossSheetConnections?.length||value.projectModel?.crossSheetConnections?.length)
   fail('This project has cross-sheet electrical connections. Open it in AiAutoCad to preserve them.');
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
 return {title:value.projectModel?.name??value.project??'Imported AiAutoCad project',pages};
}

function readPage(objects,sourceParts,definitions){
 const parts=[],wires=[],graphics=[],byId=new Map(),ids=new Set(),routes=[];
 for(const object of objects){
   const {id,kind}=object;
   if(typeof id!=='string'||!id||ids.has(id))fail('Invalid or duplicate object ID.');
   ids.add(id);
   if(kind==='component-instance'){
     const type='autocad:'+object.componentId;
     if(!Object.hasOwn(definitions,type))fail('Unsupported component '+object.componentId+'.');
     const r=object.rotation??0;
     if(!Number.isFinite(r)||r%90)fail('Unsupported rotation on '+object.ref+'.');
     parts.push({id,type,...point(object.x,object.y),r,fx:object.mirrorX?-1:1,fy:object.mirrorY?-1:1,
       designator:object.ref??'',value:definitions[type][1]??'',properties:object.properties??{}});
     byId.set(id,type);
   }else if(kind==='wire'){
     routes.push({object,points:routePoints(object)});
   }else if(kind==='text'){
     if(typeof object.text!=='string'||object.text.length>2000)fail('Unsupported drawing text.');
     parts.push({id,type:'drawsheet:stencil-general-text:autosize-text',...point(object.x,object.y),designator:'',value:'',
       properties:{Caption:object.text,...(color(object.stroke)?{'Text color':object.stroke}:{})}});
   }else if(kind==='dimension'){
     const a=point(object.x1,object.y1),b=point(object.x2,object.y2);
     parts.push({id,type:'drafting:linear-dimension',...a,designator:'',value:'',properties:{deltaX:b.x-a.x,deltaY:b.y-a.y}});
   }else if(['line','rect','circle','ellipse'].includes(kind)){
     const a=point(object.x1??object.x,object.y1??object.y),b=point(object.x2,object.y2);
     const radius=kind==='circle'?Math.hypot(b.x-a.x,b.y-a.y):0;
     graphics.push({kind:kind==='rect'?'rectangle':kind==='line'?'line':'ellipse',
       x1:a.x-radius,y1:a.y-radius,x2:radius?a.x+radius:b.x,y2:radius?a.y+radius:b.y,
       color:color(object.stroke),fillColor:color(object.fill),strokeWidth:object.strokeWidth});
   }else fail('Unsupported drawing object '+String(kind)+'.');
 }
 if(routes.length>750)fail('A sheet contains more than 750 wires.');
 if(byId.size&&routes.length&&!routes.some(({object})=>object.pinAttachments?.start||object.pinAttachments?.end))
   fail('This sheet uses positional terminal connections. A file with explicit pin attachments is required.');
 const junctions=findJunctions(routes,ids);
 function anchor(attachment,position){
   if(attachment==null)return junctions.get(coordinateKey(position))??position;
   const type=byId.get(attachment.instanceId);
   const pin=sourceParts[type]?.terminals?.findIndex(terminal=>terminal.id===attachment.pinId);
   if(pin==null||pin<0)fail('Unsupported terminal '+attachment.pinId+' on '+attachment.instanceId+'.');
   return {part:attachment.instanceId,pin};
 }
 for(const {object,points} of routes){
   const start=points[0],end=points.at(-1),first=anchor(object.pinAttachments?.start,start),last=anchor(object.pinAttachments?.end,end);
   const stops=[];
   for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i];
     const hits=[...junctions.values()].filter(p=>onSegment(p,a,b)&&!same(p,a)&&!same(p,b))
       .sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y));
     stops.push(...hits);
     if(i<points.length-1||last.part&&junctions.has(coordinateKey(b)))stops.push(junctions.get(coordinateKey(b))??b);
   }
   if(first.part&&junctions.has(coordinateKey(start)))stops.unshift(junctions.get(coordinateKey(start)));
   const width=object.strokeWidth,stroke=color(object.stroke);
   wires.push({id:object.id,a:first,b:last,via:stops,style:{
     ...(stroke&&stroke!=='none'?{color:stroke}:{}),...(Number.isFinite(width)&&width>0?{width}:{}),
     ...(typeof object.name==='string'?{caption:object.name.slice(0,160)}:{})
   }});
 }
 return {parts,wires,graphics};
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
function findJunctions(routes,ids){
 const candidates=new Map(),segments=new Map(),junctions=new Map();
 for(const [index,{points}] of routes.entries()){
   for(const p of points)candidates.set(coordinateKey(p),p);
   for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i],vertical=a.x===b.x,key=vertical?'x'+a.x:'y'+a.y;
     if(!segments.has(key))segments.set(key,[]);
     segments.get(key).push({index,a,b});
   }
 }
 let number=1;
 for(const [key,p] of candidates){
   const touched=new Set();
   for(const line of ['x'+p.x,'y'+p.y])for(const {index,a,b} of segments.get(line)??[]){
     if(onSegment(p,a,b))touched.add(index);
   }
   if(touched.size<2)continue;
   while(ids.has('autocad-junction-'+number))number++;
   junctions.set(key,{...p,j:'autocad-junction-'+number++});
 }
 return junctions;
}
