import {parts,sourceParts,snapped} from './circuit.mjs?v=466';

const standardParts={
 'power.dc-source':['V',['+','-']],
 'passive.resistor':['R',['1','2']],
 'passive.capacitor':['C',['1','2']],
 'passive.inductor':['L',['1','2']],
 'ground.signal':['G',['0']]
};

export function readSimulatorSchematic(project){
 if(project.schemaVersion!==1)throw Error('Unsupported AdigunSimulator project version');
 if(!Array.isArray(project.components)||!Array.isArray(project.nets))
   throw Error('Invalid AdigunSimulator schematic');

 const terminals=new Map(),origins=new Map();
 const components=project.components.map(component=>{
   const nativeType='simulator:'+component?.libraryId;
   const [type,pinNames]=Object.hasOwn(standardParts,component?.libraryId)?standardParts[component.libraryId]:
     [nativeType,sourceParts[nativeType]?.pins];
   if(!pinNames||!parts[type])throw Error('Unsupported AdigunSimulator component '+(component?.reference||component?.libraryId||''));
   const [x,y]=component.position?.schematic??[];
   if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Missing schematic position for '+component.reference);
   const id=component.instanceId;
   if(typeof id!=='string'||!id||origins.has(id))throw Error('Invalid or duplicate AdigunSimulator component ID');
   origins.set(id,{x,y});
   for(const [pin,name] of pinNames.entries())terminals.set(id+':'+name,{part:id,pin});
   return {id,type,x,y,r:component.geometry?.schematic?.rotation,
     designator:component.reference,value:type==='G'?'':component.value??parts[type][1]};
 });

 let nextWire=0;
 const wireId=()=>{
   let id;
   do{id='simulator-wire-'+(++nextWire)}while(origins.has(id));
   return id;
 };
 const seen=new Set(),wires=[];
 for(const [index,net] of project.nets.entries()){
   if(!Array.isArray(net?.endpoints))throw Error('Invalid AdigunSimulator net');
   const anchors=net.endpoints.map(key=>{
     if(!terminals.has(key))throw Error('Unknown AdigunSimulator terminal '+key);
     if(seen.has(key))throw Error('AdigunSimulator terminal appears more than once: '+key);
     seen.add(key);
     return terminals.get(key);
   });
   if(anchors.length===2)wires.push({id:wireId(),a:anchors[0],b:anchors[1]});
   if(anchors.length<3)continue;
   const total=anchors.reduce((point,{part})=>{
     const {x,y}=origins.get(part);
     return {x:point.x+x,y:point.y+y};
   },{x:0,y:0});
   const junction={...snapped({x:total.x/anchors.length,y:total.y/anchors.length}),j:'simulator-net-'+index};
   for(const endpoint of anchors)wires.push({id:wireId(),a:endpoint,b:junction});
 }
 return {title:project.metadata.name,pages:[{name:'Schematic',parts:components,wires}]};
}
