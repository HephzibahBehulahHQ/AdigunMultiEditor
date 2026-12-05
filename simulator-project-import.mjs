import {parts,sourceParts,snapped} from './circuit.mjs?v=468';

const standardParts={
 'power.dc-source':['V',['+','-']],
 'passive.resistor':['R',['1','2']],
 'passive.capacitor':['C',['1','2']],
 'passive.inductor':['L',['1','2']],
 'ground.signal':['G',['0']]
};
const pairKey=(a,b)=>JSON.stringify([a,b].sort());

function readWires(project,terminals,componentIds){
 const readPoint=point=>{
   if(!Array.isArray(point)||!Number.isFinite(point[0])||!Number.isFinite(point[1]))
     throw Error('Invalid AdigunSimulator wire coordinate');
   return snapped({x:point[0],y:point[1]});
 };
 const readAnchor=key=>{
   if(!terminals.has(key))throw Error('Unknown AdigunSimulator terminal '+key);
   return terminals.get(key);
 };
 let nextWire=0;
 const wireId=()=>{
   let id;
   do{id='simulator-wire-'+(++nextWire)}while(componentIds.has(id));
   return id;
 };
 const routes=new Map(),junctionsByWire=new Map(),bridges=new Set(),wires=[],seen=new Set();
 for(const junction of project.schematicJunctions??[]){
   const anchor={...readPoint(junction.point),j:'source-junction:'+junction.id};
   for(const id of junction.wires){
     if(!junctionsByWire.has(id))junctionsByWire.set(id,[]);
     junctionsByWire.get(id).push({point:junction.point,anchor});
   }
   for(const [a,b] of junction.bridges??[])bridges.add(pairKey(a,b));
 }
 function addRoute(route){
   const junctions=junctionsByWire.get(route.id)??[];
   const matched=new Set();
   const routed=point=>{
     const location=readPoint(point);
     const matches=junctions.filter(item=>Math.hypot(point[0]-item.point[0],point[1]-item.point[1])<1e-7);
     if(matches.length>1)throw Error('Multiple AdigunSimulator junctions on one route point');
     if(!matches.length)return location;
     matched.add(matches[0]);
     return matches[0].anchor;
   };
   const a=readAnchor(route.from),via=(route.waypoints??[]).map(routed);
   const b=route.to===null?routed(route.end):readAnchor(route.to);
   if(matched.size!==junctions.length)throw Error('AdigunSimulator junction is missing its route waypoint');
   wires.push({id:wireId(),a,b,via});
 }
 for(const route of project.schematicWires??[]){
   if(route.to===null){addRoute(route);continue}
   const key=pairKey(route.from,route.to);
   if(routes.has(key))throw Error('Duplicate AdigunSimulator wire route');
   routes.set(key,route);
 }
 for(const net of project.nets){
   if(!Array.isArray(net?.endpoints))throw Error('Invalid AdigunSimulator net');
   for(const key of net.endpoints){
     readAnchor(key);
     if(seen.has(key))throw Error('AdigunSimulator terminal appears more than once: '+key);
     seen.add(key);
   }
   const edges=net.connections??net.endpoints.slice(1).map(endpoint=>[net.endpoints[0],endpoint]);
   const endpoints=new Set(net.endpoints);
   for(const [from,to] of edges){
     if(!endpoints.has(from)||!endpoints.has(to))throw Error('AdigunSimulator connection is outside its net');
     const key=pairKey(from,to),route=routes.get(key);
     if(bridges.has(key))continue; // Already connected by the explicit routed junction.
     if(route){addRoute(route);routes.delete(key)}
     else wires.push({id:wireId(),a:readAnchor(from),b:readAnchor(to)});
   }
 }
 if(routes.size)throw Error('AdigunSimulator route has no matching net connection');
 return wires;
}

export function readSimulatorSchematic(project){
 if(project.schemaVersion!==1)throw Error('Unsupported AdigunSimulator project version');
 if(!Array.isArray(project.components)||!Array.isArray(project.nets))
   throw Error('Invalid AdigunSimulator schematic');

 const terminals=new Map(),componentIds=new Set();
 const components=project.components.map(component=>{
   const nativeType='simulator:'+component?.libraryId;
   const [type,pinNames]=Object.hasOwn(standardParts,component?.libraryId)?standardParts[component.libraryId]:
     [nativeType,sourceParts[nativeType]?.pins];
   if(!pinNames||!parts[type])throw Error('Unsupported AdigunSimulator component '+(component?.reference||component?.libraryId||''));
   const [x,y]=component.position?.schematic??[];
   if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Missing schematic position for '+component.reference);
   const id=component.instanceId;
   if(typeof id!=='string'||!id||componentIds.has(id))throw Error('Invalid or duplicate AdigunSimulator component ID');
   componentIds.add(id);
   for(const [pin,name] of pinNames.entries())terminals.set(id+':'+name,{part:id,pin});
   return {id,type,x,y,r:component.geometry?.schematic?.rotation,
     designator:component.reference,value:type==='G'?'':component.value??parts[type][1]};
 });

 const wires=readWires(project,terminals,componentIds);
 return {title:project.metadata.name,pages:[{name:'Schematic',parts:components,wires}]};
}
