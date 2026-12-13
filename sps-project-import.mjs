import {parts,sourceParts,isSpsAuxiliaryCoil} from './circuit.mjs?v=4e052340c0bf76de';

const aliases={
 sitopPSU100C:'autocad:siemens-sitop-psu100c-6ep1332-5ba00',
 ifmPN2070:'autocad:ifm-pn2070',
 phoenixPT25PE:'sps:phoenix-contact:3209536',
 phoenixPT25FeedThrough:'sps:phoenix-contact:3209510',
 schneiderXB5AA31GreenPushbutton:'autocad:schneider-electric-xb5aa31',
 schneiderXB5AA42RedPushbuttonNC:'autocad:schneider-electric-xb5aa42',
 pushbuttonNO:'electrocad:pushbutton.start-no',
 pushbuttonNC:'electrocad:pushbutton.stop-nc',
 phoenixPlcRsc24Dc21:'autocad:phoenix-contact-2966171',
 siemensSirius3RV20111JA10:'autocad:siemens-3rv2011-1ja10'
};

function importProperties(component,definition,inputs){
 const fields=definition.fields??{};
 const properties=Object.fromEntries(Object.entries(fields).flatMap(([key,{type}])=>{
   const value=component[key];
   return (type==='number'&&Number.isFinite(value)||type!=='number'&&typeof value==='string')?[[key,value]]:[];
 }));
 const active=inputs?.[component.tag||component.reference];
 if(fields.backplaneCpu&&typeof component.backplaneCpuId==='string'&&component.backplaneCpuId)
   properties.backplaneCpu='id:'+component.backplaneCpuId;
 if(fields.knifePosition&&(typeof component.closed==='boolean'||component.tripped||active===true)){
   const closed=component.closed??(fields.knifePosition.default==='closed');
   properties.knifePosition=closed&&!component.tripped&&active!==true?'closed':'open';
 }
 if(fields.pressed&&typeof active==='boolean')properties.pressed=String(active);
 if(fields.actuated&&typeof active==='boolean')properties.actuated=String(active);
 if(!component.coilRef&&fields.switchingStep?.choices?.[2]==='Actuated'&&typeof active==='boolean')
   properties.switchingStep=active?'2':'1';
 if(fields.switchingStep&&component.type==='selectorSwitch')
   properties.switchingStep=component.selectorPosition==='II'||!component.selectorPosition&&active===true?'2':'1';
 if(component.type==='overloadNC'||component.type==='siemens3RU21264BC0OverloadRelay')
   properties.switchingStep=component.tripped||active===true?'2':'1';
 if(component.type==='siemensSirius3RV20111JA10')
   properties.switchingStep=component.breakerOpen||active===true?'2':'1';
 return properties;
}

export function readSpsElectricalProject(project){
 const diagram=project.electrical;
 if(!Array.isArray(diagram?.components)||!Array.isArray(diagram.wires))
   throw Error('Invalid AdigunSPs electrical schematic');
 const byId=new Map();
 const components=diagram.components.map(component=>{
   const type=Object.hasOwn(aliases,component?.type)?aliases[component.type]:'sps:'+component?.type;
   const definition=sourceParts[type];
   if(!definition||!parts[type])throw Error('Unsupported AdigunSPs device '+(component?.reference||component?.type||''));
   byId.set(component.id,{component,definition});
   return {id:component.id,type,x:component.x,y:component.y,r:component.rotation,
     designator:component.reference,value:parts[type][1],
     properties:importProperties(component,definition,diagram.inputStates)};
 });
 const coils=new Map();
 const referenceKey=reference=>String(reference??'').trim().toUpperCase();
 for(const part of components.filter(isSpsAuxiliaryCoil)){
   const key=referenceKey(part.designator);
   coils.set(key,coils.has(key)?null:part.id);
 }
 for(const part of components){
   if(!sourceParts[part.type].fields?.linkedCoilId)continue;
   const reference=referenceKey(byId.get(part.id).component.coilRef);
   if(!reference)continue;
   const coilId=coils.get(reference);
   if(!coilId)throw Error('Missing or ambiguous AdigunSPs coil '+reference+' for '+part.designator);
   part.properties.linkedCoilId=coilId;
 }
 const endpoint=({componentId,terminal}={})=>{
   const device=byId.get(componentId);
   if(!device)throw Error('AdigunSPs wire refers to a missing component');
   const {component,definition}=device;
   if(component.type==='selectorSwitch'&&terminal==='13')terminal='11';
   if(component.type==='sitopPSU100C'&&terminal==='−A')terminal='-';
   const pin=definition.pins.indexOf(terminal);
   if(pin<0)throw Error('Unknown terminal '+terminal+' on '+component.reference);
   return {part:componentId,pin};
 };
 // AdigunSPs saves unfinished routes without a destination. Import completed wires only.
 const wires=diagram.wires.filter(wire=>!wire?.draft).map(wire=>({
   id:wire.id,a:endpoint(wire.from),b:endpoint(wire.to),via:wire.waypoints
 }));
 return {title:project.name,pages:[{name:'Electrical schematic',parts:components,wires}]};
}
