import {resolveBackplaneCpu,sourceParts} from './circuit.mjs?v=7e31a458da854d19';

export function linkedSimulationCircuit(sheets,activeIndex){
 const active=sheets[activeIndex];
 if(!active.wires.some(wire=>wire.continuations?.length))return active;

 const links=new Map();
 const linksBySheet=sheets.map((sheet,index)=>{
   const ids=new Set();
   for(const wire of sheet.wires)for(const link of wire.continuations??[]){
     if(!links.has(link.id))links.set(link.id,{name:link.name,indices:new Set()});
     links.get(link.id).indices.add(index);
     ids.add(link.id);
   }
   return ids;
 });
 const connected=new Set([activeIndex]);
 for(const index of connected)for(const id of linksBySheet[index]){
   const link=links.get(id);
   if(link.indices.size<2)throw Error('Missing matching sheet for connection '+link.name);
   for(const peer of link.indices)connected.add(peer);
 }

 // Reserve the active sheet's identifiers for its property and results panels.
 const existing=new Set([...active.parts,...active.wires].map(item=>String(item.id)));
 for(const wire of active.wires)for(const anchor of [wire.a,wire.b,...(wire.via??[])]){
   if(anchor.j)existing.add(String(anchor.j));
 }
 let prefix='@simulation:';
 while([...existing].some(id=>id.startsWith(prefix)))prefix='@'+prefix;
 const unique=(index,id)=>index===activeIndex?id:prefix+index+':'+id;
 const parts=[],wires=[];
 for(const index of connected){
   const sheet=sheets[index],name=sheet.name?.trim()||'Page-'+(index+1);
   for(const part of sheet.parts){
     if(sourceParts[part.type]?.logical)continue;
     const cpu=resolveBackplaneCpu(sheet,part);
     const {backplaneCpu,linkedCoilId}=part.properties??{};
     const properties=backplaneCpu||linkedCoilId?{
       ...part.properties,
       ...(backplaneCpu?{backplaneCpu:cpu?'id:'+unique(index,cpu.id):''}:{}),
       ...(linkedCoilId?{linkedCoilId:unique(index,linkedCoilId)}:{})
     }:part.properties;
     parts.push({...part,id:unique(index,part.id),properties,
       designator:index===activeIndex?part.designator:name+' / '+part.designator});
   }
   const anchor=point=>point.part?{...point,part:unique(index,point.part)}
     :point.j?{...point,j:unique(index,point.j)}:point;
   for(const wire of sheet.wires){
     // Virtual junctions participate in connectivity only. Canvas routes stay on their original sheets.
     const shared=(wire.continuations??[]).map(link=>({j:prefix+'link:'+link.id}));
     wires.push({...wire,id:unique(index,wire.id),a:anchor(wire.a),b:anchor(wire.b),
       via:[...(wire.via??[]).map(anchor),...shared]});
   }
 }
 return {...active,parts,wires};
}
