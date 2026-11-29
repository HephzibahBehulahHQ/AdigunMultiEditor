export const parts = {
 R:['Resistor','10kΩ','M-60 0H-37l6-12 12 24 12-24 12 24 12-24 12 24 8-12H60'],
 C:['Capacitor','100nF','M-60 0H-5M-5-34v68M5-34v68M5 0h55'],
 L:['Inductor','10mH','M-60 0h24a9 9 0 0 1 18 0 9 9 0 0 1 18 0 9 9 0 0 1 18 0 9 9 0 0 1 18 0h24'],
 D:['Diode','1N4148','M-60 0H-15M-15-15V15L15 0ZM15-15V15M15 0H60'],
 V:['Voltage source','5V','M-60 0h18m84 0h18M42 0a42 42 0 1 0-84 0 42 42 0 1 0 84 0M-14-9v18m-9-9h18M16-9v18'],
 Q:['Transistor','NPN','M-60 0h41m0-18v36m0-11L20 20h40m-79-27L20-20h40M5 19l15 1-8-12',[[-60,0],[60,-20],[60,20]]],
 U:['AND gate','AND','M-60-20H-30M-60 20H-30M-30-30H0A30 30 0 0 1 0 30H-30ZM30 0H60',[[-60,-20],[-60,20],[60,0]]],
 IC:['Integrated circuit','IC','M-40-40H40V40H-40ZM-60-20H-40M-60 0H-40M-60 20H-40M40-20H60M40 0H60M40 20H60',[[-60,-20],[-60,0],[-60,20],[60,-20],[60,0],[60,20]]],
 G:['Ground','','M0-20V14M-20 14H20M-14 21H14M-7 28H7',[[0,-20]]]
};
export const snap = n => Math.round(n/20)*20;
export const snapped = ({x,y}) => ({x:snap(x),y:snap(y)});
export const pin = (p,i) => {
 let [x,y]=(parts[p.type][3] || [[-60,0],[60,0]])[i];
 x*=p.fx||1; y*=p.fy||1;
 const angle=(p.r||0)*Math.PI/180;
 return {x:p.x+Math.round(x*Math.cos(angle)-y*Math.sin(angle)),y:p.y+Math.round(x*Math.sin(angle)+y*Math.cos(angle))};
};
export const route = (a,b,bend) => [a,bend?{x:a.x,y:b.y}:{x:b.x,y:a.y},b];
export const endpoint = (doc,a) => a.part ? pin(doc.parts.find(p=>p.id===a.part),a.pin) : a;
export function geometry(doc,w){
 const stops=[endpoint(doc,w.a),...(w.via||[]),endpoint(doc,w.b)];
 return stops.slice(1).flatMap((b,i)=>route(stops[i],b,w.bend).slice(i?1:0));
}
export function nets(doc){
 const parents=new Map();
 const root=k=>{if(!parents.has(k))parents.set(k,k);while(parents.get(k)!==k)k=parents.get(k);return k};
 const key=a=>a.part ? a.part+':'+a.pin : a.j || null;
 for(const w of doc.wires){
   const id=root(w.id);
   for(const a of [w.a,w.b,...(w.via||[])]){
     const k=key(a);
     if(k)parents.set(root(k),root(id));
   }
 }
 return new Map(doc.wires.map(w=>[w.id,root(w.id)]));
}
export function demo(){
 return {parts:[
  {id:'v',type:'V',x:-380,y:20,r:90,designator:'V1',value:'5V'},
  {id:'r',type:'R',x:-20,y:-140,designator:'R1',value:'10kΩ'},
  {id:'c',type:'C',x:340,y:20,r:90,designator:'C1',value:'100nF'},
  {id:'g',type:'G',x:-20,y:240,designator:'G1',value:''}
 ],wires:[
  {id:'w1',a:{part:'v',pin:0},b:{part:'r',pin:0},bend:true},
  {id:'w2',a:{part:'r',pin:1},b:{part:'c',pin:0}},
  {id:'w3',a:{part:'v',pin:1},b:{part:'c',pin:1},via:[{x:-380,y:180},{x:-20,y:180,j:'ground-junction'},{x:340,y:180}]},
  {id:'w4',a:{part:'g',pin:0},b:{x:-20,y:180,j:'ground-junction'}}
 ]};
}

export function normalizeCircuit(input){
 if(!Array.isArray(input?.parts)||!Array.isArray(input?.wires))throw Error('Invalid circuit');
 const ids=new Set(),components=new Map(),junctions=new Map();
 function checkedId(item){
   if(typeof item?.id!=='string'||!item.id||ids.has(item.id))throw Error('Invalid or duplicate circuit ID');
   ids.add(item.id);
 }
 function checkedPoint(point){
   if(!Number.isFinite(point?.x)||!Number.isFinite(point?.y))throw Error('Invalid circuit coordinates');
   return snapped(point);
 }
 const normalizedParts=input.parts.map(part=>{
   checkedId(part);
   if(!Object.hasOwn(parts,part.type))throw Error('Unknown component');
   const rotation=Number.isFinite(part.r)?Math.round(part.r/90)*90:0;
   const normalized={...part,...checkedPoint(part),r:((rotation%360)+360)%360,fx:part.fx<0?-1:1,fy:part.fy<0?-1:1};
   components.set(part.id,normalized);
   return normalized;
 });
 function anchor(value,allowPin){
   if(value?.part!==undefined){
     const component=components.get(value.part);
     const count=component&&(parts[component.type][3]?.length||2);
     if(!allowPin||!count||!Number.isInteger(value.pin)||value.pin<0||value.pin>=count)throw Error('Invalid wire terminal');
     return {part:value.part,pin:value.pin};
   }
   const point=checkedPoint(value);
   if(typeof value.j!=='string'||!value.j)return point;
   if(!junctions.has(value.j))junctions.set(value.j,{...point,j:value.j});
   return junctions.get(value.j);
 }
 const wires=input.wires.map(wire=>{
   checkedId(wire);
   if(wire.via!==undefined&&!Array.isArray(wire.via))throw Error('Invalid wire waypoints');
   return {...wire,a:anchor(wire.a,true),b:anchor(wire.b,true),via:(wire.via||[]).map(point=>anchor(point,false))};
 });
 return {...input,parts:normalizedParts,wires};
}
