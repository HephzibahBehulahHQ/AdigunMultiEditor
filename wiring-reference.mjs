const fixedLinkCategories=new Set([
 'Terminal Blocks','Terminals and wiring','Wiring & Cables',
 'Electrical · Verified DIN-rail terminal','Electrical · Verified protective-earth terminal',
 'Installation connectors','PCB connectors','Connectors and interconnects'
]);

export function collectWiringNets(sheet,{nets,sourceParts,includeEmpty=false}){
 const byId=new Map(sheet.parts.map(part=>[part.id,part]));
 // Only fixed terminal and cable links belong in a wiring report.
 const fixedLinks=sheet.parts.filter(part=>{
   const source=sourceParts[part.type];
   return source?.modelId==='ideal-terminal-block'&&source.wiring?.length&&!source.knife&&
     !source.switchingSequence&&!source.switchedContacts&&
     fixedLinkCategories.has(source.category);
 });
 const roots=nets({parts:fixedLinks,wires:sheet.wires}),groups=new Map();
 for(const wire of sheet.wires){
   const root=roots.get(wire.id);
   if(!groups.has(root))groups.set(root,{wireIds:[],conductors:[],terminals:new Map(),ends:[],junctions:new Map()});
   const group=groups.get(root);
   group.wireIds.push(wire.id);
   const {sizeMm2,gaugeAwg}=wire.sourceConductor??{};
   if(Number.isFinite(sizeMm2)&&sizeMm2>0){
     group.conductors.push({wireId:wire.id,sizeMm2,
       ...(Number.isInteger(gaugeAwg)&&gaugeAwg>=0&&gaugeAwg<=40?{gaugeAwg}:{}),
       ...(/^#[0-9a-f]{6}$/i.test(wire.style?.color??'')?{color:wire.style.color}:{})});
   }
   for(const side of ['a','b']){
     const anchor=wire[side];
     if(anchor.part){
       const part=byId.get(anchor.part),source=sourceParts[part?.type];
       if(!part||source?.logical||source?.source==='AdigunDrawSheet')continue;
       const terminal=part.customTerminals?.[anchor.pin]??source?.terminals?.[anchor.pin];
       const terminalNumber=terminal?.localNumber??(/^[0-9]+$/.test(terminal?.id??'')?terminal.id:undefined);
       const number=terminal?.localNumber??source?.pins?.[anchor.pin]??String(anchor.pin+1);
       group.terminals.set(JSON.stringify([part.id,anchor.pin]),{
         partId:part.id,type:part.type,designator:part.designator||part.type,pin:anchor.pin,
         terminalId:terminal?.id??number,label:terminal?.label??number,
         ...(terminalNumber===undefined?{}:{terminalNumber})
       });
     }else if(!wire.continuations?.some(link=>link.side===side)){
       group.ends.push({wireId:wire.id,x:anchor.x,y:anchor.y,j:anchor.j});
     }
   }
   for(const anchor of [wire.a,wire.b,...(wire.via??[])]){
     if(!anchor.j)continue;
     if(!group.junctions.has(anchor.j))group.junctions.set(anchor.j,{id:anchor.j,x:anchor.x,y:anchor.y,wires:new Set()});
     group.junctions.get(anchor.j).wires.add(wire.id);
   }
 }
 return [...groups.values()].filter(group=>includeEmpty||group.terminals.size).map((group,index)=>({
   name:'N'+(index+1),wireIds:group.wireIds,
   ...(group.conductors.length?{conductors:group.conductors}:{}),
   terminals:[...group.terminals.values()].sort((a,b)=>a.designator.localeCompare(b.designator)||a.pin-b.pin),
   looseEnds:group.ends.filter(({j})=>!j||group.junctions.get(j).wires.size<2).map(({wireId,x,y})=>({wireId,x,y})),
   junctions:[...group.junctions.values()].map(({id,x,y})=>({id,x,y}))
 }));
}

export function collectCrossSheetLinks(pages,utilities){
 const links=new Map();
 for(const [index,sheet] of pages.entries()){
   const wired=sheet.wires.filter(wire=>wire.continuations?.length);
   if(!wired.length)continue;
   const netByWire=new Map();
   for(const net of collectWiringNets(sheet,{...utilities,includeEmpty:true})){
     for(const id of net.wireIds)netByWire.set(id,net);
   }
   for(const wire of wired)for(const link of wire.continuations){
     if(!links.has(link.id))links.set(link.id,{id:link.id,name:link.name,endpoints:[]});
     links.get(link.id).endpoints.push({index,sheet:sheet.name||'Page-'+(index+1),wireId:wire.id,
       side:link.side,targetRef:link.targetRef,net:netByWire.get(wire.id)});
   }
 }
 return [...links.values()];
}
