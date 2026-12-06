export function wireJunctionGroups(wires){
 const parent=wires.map((_,index)=>index),junctions=new Map(),groups=new Map();
 function root(index){
   while(parent[index]!==index){
     parent[index]=parent[parent[index]];
     index=parent[index];
   }
   return index;
 }
 for(const [index,wire] of wires.entries()){
   for(const anchor of [wire.a,wire.b,...(wire.via??[])]){
     if(!anchor.j)continue;
     if(junctions.has(anchor.j))parent[root(index)]=root(junctions.get(anchor.j));
     else junctions.set(anchor.j,index);
   }
 }
 for(const [index,wire] of wires.entries()){
   const key=root(index);
   if(!groups.has(key))groups.set(key,{indices:[],anchors:[]});
   const group=groups.get(key);
   group.indices.push(index);group.anchors.push(wire.a,wire.b);
 }
 return [...groups.values()];
}

export function wireTranslationPlan(wires,movement,{selected,freeShift}={}){
 const plan=[];
 for(const {indices,anchors} of wireJunctionGroups(wires)){
   const attached=anchors.filter(anchor=>anchor.part);
   if(!attached.length&&freeShift&&indices.every(index=>selected?.has(wires[index].id))){
     for(const index of indices)plan.push({index,shift:freeShift});
     continue;
   }
   const shift=movement.get(attached[0]?.part);
   if(!shift||(!shift.x&&!shift.y)||anchors.some(anchor=>!anchor.part&&!anchor.j))continue;
   if(!attached.every(anchor=>{
     const current=movement.get(anchor.part);
     return current?.x===shift.x&&current?.y===shift.y;
   }))continue;
   for(const index of indices)plan.push({index,shift});
 }
 return plan;
}

export function translateWireRoutes(wires,original,plan,uniformOffset){
 for(const {index,shift} of plan){
   const {x,y}=uniformOffset??shift;
   const wire=wires[index],before=original[index];
   const move=anchor=>anchor.part?anchor:{...anchor,x:anchor.x+x,y:anchor.y+y};
   Object.assign(wire,{a:move(before.a),b:move(before.b),via:before.via?.map(move)});
 }
}
