export function collectWiringNets(sheet,{nets,sourceParts}){
 const byId=new Map(sheet.parts.map(part=>[part.id,part]));
 // A wiring reference stays the same when a relay or switch changes state.
 const roots=nets({parts:[],wires:sheet.wires}),groups=new Map();
 for(const wire of sheet.wires){
   const root=roots.get(wire.id);
   if(!groups.has(root))groups.set(root,{wireIds:[],terminals:new Map(),looseEnds:[],junctions:new Map()});
   const group=groups.get(root);
   group.wireIds.push(wire.id);
   for(const anchor of [wire.a,wire.b]){
     if(anchor.part){
       const part=byId.get(anchor.part),source=sourceParts[part?.type];
       if(!part||source?.logical||source?.source==='AdigunDrawSheet')continue;
       const terminal=part.customTerminals?.[anchor.pin]??source?.terminals?.[anchor.pin];
       group.terminals.set(JSON.stringify([part.id,anchor.pin]),{
         partId:part.id,type:part.type,designator:part.designator||part.type,pin:anchor.pin,
         terminalId:terminal?.id??String(anchor.pin+1),label:terminal?.label??String(anchor.pin+1)
       });
     }else if(!anchor.j)group.looseEnds.push({wireId:wire.id,x:anchor.x,y:anchor.y});
   }
   for(const anchor of [wire.a,wire.b,...(wire.via??[])]){
     if(anchor.j&&!group.junctions.has(anchor.j))group.junctions.set(anchor.j,{id:anchor.j,x:anchor.x,y:anchor.y});
   }
 }
 return [...groups.values()].filter(group=>group.terminals.size).map((group,index)=>({
   name:'N'+(index+1),wireIds:group.wireIds,
   terminals:[...group.terminals.values()].sort((a,b)=>a.designator.localeCompare(b.designator)||a.pin-b.pin),
   looseEnds:group.looseEnds,junctions:[...group.junctions.values()]
 }));
}
