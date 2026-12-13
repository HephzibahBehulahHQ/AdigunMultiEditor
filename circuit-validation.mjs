export function validateSchematic(sheet,{nets,normalizeCircuit,pinOffsets,sourceParts,isDcSource,isSpsAuxiliaryCoil,resolveBackplaneCpu}){
 let circuit;
 try{circuit=normalizeCircuit(sheet)}catch(error){
   return [{severity:'Error',message:error.message,ids:[]}];
 }
 const findings=[],electrical=circuit.parts.filter(part=>!sourceParts[part.type]?.logical);
 const partsById=new Map(electrical.map(part=>[part.id,part]));
 const electricalIds=new Set(electrical.map(part=>part.id));
 const label=part=>part.designator||part.type;
 const add=(severity,message,ids=[])=>findings.push({severity,message,ids});
 const roots=nets(circuit),terminals=new Map(),wiredNets=new Set(),junctions=new Map();
 const terminalKey=(id,pin)=>JSON.stringify([id,pin]);
 for(const wire of circuit.wires){
   for(const anchor of [wire.a,wire.b]){
     if(!anchor.part)continue;
     terminals.set(terminalKey(anchor.part,anchor.pin),roots.get(wire.id));
     if(electricalIds.has(anchor.part))wiredNets.add(roots.get(wire.id));
   }
   for(const anchor of [wire.a,wire.b,...wire.via]){
     if(!anchor.j)continue;
     if(!junctions.has(anchor.j))junctions.set(anchor.j,new Set());
     junctions.get(anchor.j).add(wire.id);
   }
 }
 const designators=new Map();
 for(const part of electrical){
   const definition=sourceParts[part.type],name=typeof part.designator==='string'?part.designator.trim():'';
   if(name){
     const key=name.toUpperCase();
     if(!designators.has(key))designators.set(key,[]);
     designators.get(key).push(part.id);
   }else add('Warning','Missing reference designator for '+part.type+'.',[part.id]);
   const open=pinOffsets(part).flatMap((_,index)=>{
     const terminal=definition?.terminals?.[index]??part.customTerminals?.[index];
     const pin=terminal?.label??terminal?.localNumber??definition?.pins?.[index]??String(index+1);
     const wired=terminals.has(terminalKey(part.id,index));
     const electricalType=terminal?.electricalType??terminal?.kind;
     const noConnect=electricalType==='no-connect'||/^no (?:connect|connection)$/i.test(terminal?.name??terminal?.description??'');
     if(noConnect&&wired)add('Error',label(part)+' has a wire on no-connect pin '+(terminal.localNumber??terminal.id)+'.',[part.id]);
     if(noConnect||terminal?.optional||wired||(!electricalType&&/^(?:n\.?c\.?|reserved|no connect)$/i.test(pin)))return [];
     return [pin];
   });
   if(open.length)add('Warning',label(part)+' has unconnected terminals: '+open.join(', ')+'.',[part.id]);
   const coilId=definition?.fields?.linkedCoilId&&part.properties?.linkedCoilId;
   if(coilId&&!isSpsAuxiliaryCoil(partsById.get(coilId)))
     add('Error',label(part)+' has an unavailable linked coil.',[part.id]);
   if(definition?.fields?.backplaneCpu&&part.properties?.backplaneCpu&&!resolveBackplaneCpu(circuit,part))
     add('Error',label(part)+' has an unavailable backplane CPU.',[part.id]);
   for(const [key,field] of Object.entries(definition?.fields??{})){
     const value=part.properties?.[key];
     if(value==null)continue;
     if(field.type==='number'){
       if(field.default===''&&typeof value==='string'&&!value.trim())continue;
       const number=Number(value);
       if(!['number','string'].includes(typeof value)||String(value).trim()===''||!Number.isFinite(number)||
         (field.integer&&!Number.isInteger(number))||(field.min!==undefined&&number<field.min)||(field.max!==undefined&&number>field.max))
         add('Error',label(part)+' has an invalid value for '+(field.label??key)+'.',[part.id]);
     }else if(field.type==='choice'&&field.choices&&!Object.hasOwn(field.choices,String(value))){
       add('Error',label(part)+' has an invalid choice for '+(field.label??key)+'.',[part.id]);
     }
   }
 }
 for(const [name,ids] of designators)if(ids.length>1)add('Error','Duplicate reference designator '+name+'.',ids);
 for(const wire of circuit.wires){
   if(!wiredNets.has(roots.get(wire.id)))continue;
   const open=['a','b'].some(side=>{
     const anchor=wire[side];
     return !wire.continuations?.some(link=>link.side===side)&&!anchor.part&&(!anchor.j||junctions.get(anchor.j).size<2);
   });
   if(open)add('Warning','A wire on an electrical net has a loose end.',[wire.id]);
 }
 const sources=electrical.filter(isDcSource);
 const grounds=electrical.filter(part=>part.type==='G');
 if(sources.length&&!grounds.some(part=>terminals.has(terminalKey(part.id,0))))
   add('Warning','This DC sheet has no wired ground reference.',[...sources,...grounds].map(part=>part.id));
 for(const source of sources){
   const positive=terminals.get(terminalKey(source.id,0)),negative=terminals.get(terminalKey(source.id,1));
   if(positive!==undefined&&positive===negative)add('Error',label(source)+' has positive and negative terminals on the same net.',[source.id]);
 }
 return findings.sort((a,b)=>a.severity===b.severity?0:a.severity==='Error'?-1:1);
}
