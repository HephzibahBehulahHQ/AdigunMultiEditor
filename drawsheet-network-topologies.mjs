import {networkFamilies} from './drawsheet-network.mjs';
// Network 2018 source layout at 986aa7e. Branch ends are logical ports.
const fields=[['Fill color','#CCCCCC'],['Line color','#6881B3']];
const stroke={stroke:'Line color','stroke-width':2,'vector-effect':'non-scaling-stroke'};
const ringEnds=[[50,0],[85.5,14.5],[100,50],[85.5,85.5],[50,100],[14.5,85.5],[0,50],[14.5,14.5]];
// Match the catalog's grid rounding without changing saved port indices or offsets.
const aligned=(points,width,height,scale)=>points.map(([x,y])=>[
 width/2+Math.round((x-width/2)*scale/20)*20/scale,
 height/2+Math.round((y-height/2)*scale/20)*20/scale
]);
const ringBranches=aligned(ringEnds,100,100,1.2).map(([x,y])=>{
 const dx=x-50,dy=y-50,length=Math.hypot(dx,dy);
 return `M${x} ${y}L${50+25*dx/length} ${50+25*dy/length}`;
}).join('');
const busArtwork=networkFamilies.find(f=>f.slug==='2018').rows.find(r=>r[0]==='bus-1')[9];
const busEnds=[0,140].flatMap(y=>[40,100,160,220].map(x=>[x,y]));
const busBranches=aligned(busEnds,260,140,1).map(([x,y],i)=>`M${x} ${y}V${i<4?60:80}`).join('');
export const networkTopologyFamily={
 slug:'2018-topologies',name:'Network 2018 topologies',minScale:1,fitLongSide:true,
 rows:[
  ['ring-bus','Ring Bus','computer network ring topology',null,null,100,100,ringEnds.map(([x,y])=>[x/100,y/100]),fields,
   [['path',{d:ringBranches,fill:'none',...stroke}],['ellipse',{cx:50,cy:50,rx:25,ry:25,fill:'Fill color',...stroke}]]],
  ['bus-diagram','Bus Diagram','computer network bus topology',null,null,260,140,busEnds.map(([x,y])=>[x/260,y/140]),fields,
   [['path',{d:busBranches,fill:'none',...stroke}],...busArtwork.map(([tag,attrs])=>[tag,{...attrs,transform:'translate(0 60) scale(1.3 1)'}])]]
 ]
};
