import {sapWorkzoneArtwork} from './drawsheet-sap-workzone-data.mjs';
import {sapLogo} from './drawsheet-sap-frames.mjs?v=2';

const artworkBase='https://raw.githubusercontent.com/jgraph/drawio/v31.4.2/src/main/webapp/img/lib/sap/';
const color=(value,fallback)=>/^#[\da-f]{6}$/i.test(value)||value==='none'?value:fallback;
const key=name=>name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const assemblies=new Map();
const cellRows=[];
export const workzoneConnectors={};
function makeRow(template){
 const cells=new Map(template.vertices.map(cell=>[cell.id,cell]));
 const bounds=new Map();
 function locate(cell){
  if(bounds.has(cell.id))return bounds.get(cell.id);
  const parent=cells.get(cell.parent),origin=parent?locate(parent):{x:0,y:0};
  const result={x:origin.x+cell.x,y:origin.y+cell.y,width:cell.width,height:cell.height};
  bounds.set(cell.id,result);
  return result;
 }
 const fields=[],artwork=[],placedCells=[],placedEdges=[];
 const templateKey=key(template.name);
 assemblies.set('drawsheet:sap-workzone:'+templateKey,{width:template.width,height:template.height,cells:placedCells,edges:placedEdges});
 for(const cell of template.vertices){
  const box=locate(cell),{x,y,width,height}=box,{style,label}=cell;
  if(style.group)continue;
  const begin=artwork.length,fieldStart=fields.length;
  const transform=style.rotation?'rotate('+style.rotation+' '+(x+width/2)+' '+(y+height/2)+')':undefined;
  const image=style.image==='img/lib/sap/SAP_Logo.svg'?artworkBase+'SAP_Logo.svg':style.image||(style.SAPIcon?artworkBase+encodeURIComponent(style.SAPIcon)+'.svg':undefined);
  if(image)artwork.push(['image',{...box,href:image,transform}]);
  else if(!style.text){
   const fill=color(style.fillColor,'#ffffff'),stroke=color(style.strokeColor,'#475e75');
   const paint={fill,stroke,'stroke-width':Number(style.strokeWidth)||1,transform};
   if(style.ellipse)artwork.push(['ellipse',{cx:x+width/2,cy:y+height/2,rx:width/2,ry:height/2,...paint}]);
   else artwork.push(['rect',{...box,rx:style.rounded==='1'?Number(style.arcSize)||10:0,...paint}]);
  }
  if(label){
   const field='Label '+cell.id;
   fields.push([field,label]);
   const outside=style.labelPosition==='right',below=style.verticalLabelPosition==='bottom';
   const left=outside||style.align==='left',size=Number(style.fontSize)||12;
   artwork.push(['text',{x:outside?x+width+4:left?x+(Number(style.spacingLeft)||4):x+width/2,
    y:below?y+height+size/2:y+height/2,'text-anchor':left?'start':'middle','dominant-baseline':'central',
    'font-size':size,'font-weight':Number(style.fontStyle)&1?'bold':'normal',
    'font-family':style.fontFamily||'Arial',fill:color(style.fontColor,'#1a2733')},{field,wrap:32}]);
  }
  const cellKey=templateKey+'-'+cell.id;
  const cellArt=artwork.slice(begin).map(([tag,attrs,content])=>[tag,{...attrs,transform:'translate('+(-x)+' '+(-y)+') '+(attrs.transform??'')},content]);
  const positions=[[.5,0],[1,.5],[.5,1],[0,.5]];
  cellRows.push([cellKey,label?.trim()||template.name+' frame',template.name,null,null,Math.max(40,width),Math.max(40,height),positions,fields.slice(fieldStart),cellArt]);
  placedCells.push({cell:cell.id,type:'drawsheet:sap-workzone-cells:'+cellKey,x:x+Math.max(40,width)/2,y:y+Math.max(40,height)/2});
 }
 for(const edge of template.edges){
  const parent=bounds.get(edge.parent)??{x:0,y:0};
  const get=point=>typeof point==='string'?bounds.get(point):{x:point.x+parent.x,y:point.y+parent.y,width:0,height:0};
  const a=get(edge.from),b=get(edge.to),style=edge.style;
  const point=(box,other,side)=>{
   if(!box.width&&!box.height)return [box.x,box.y];
   if(style[side+'X']!==undefined&&style[side+'Y']!==undefined)return [box.x+box.width*Number(style[side+'X'])+Number(style[side+'Dx']??0),box.y+box.height*Number(style[side+'Y'])+Number(style[side+'Dy']??0)];
   const dx=other.x+other.width/2-box.x-box.width/2,dy=other.y+other.height/2-box.y-box.height/2;
   return Math.abs(dx)>=Math.abs(dy)?[box.x+(dx>=0?box.width:0),box.y+box.height/2]:[box.x+box.width/2,box.y+(dy>=0?box.height:0)];
  };
  const start=point(a,b,'exit'),end=point(b,a,'entry');
  const turns=edge.bends.map(p=>[p.x+parent.x,p.y+parent.y]);
  if(!turns.length&&style.edgeStyle&&start[0]!==end[0]&&start[1]!==end[1]){
   if(style.elbow==='vertical'){const mid=(start[1]+end[1])/2;turns.push([start[0],mid],[end[0],mid]);}
   else{const mid=(start[0]+end[0])/2;turns.push([mid,start[1]],[mid,end[1]]);}
  }
  const points=[start,...turns,end],weight=Number(style.strokeWidth??1);
  const stroke=color(style.strokeColor,'#000000');
  const relationship='sap-workzone:'+templateKey+'-'+edge.id;
  const dash=style.dashed==='1'?(style.dashPattern??'3 3').split(' ').map(n=>Number(n)*weight).join(' '):undefined;
  workzoneConnectors[relationship]={name:template.name+' / '+edge.id,category:'SAP Work Zone',color:stroke,width:weight,style:{
   dashed:dash?'1':'0',dashPattern:dash,startArrow:style.startArrow&&style.startArrow!=='none'?'blockThin':undefined,
   endArrow:style.endArrow!=='none'?'blockThin':undefined,startSize:4,endSize:4,startFill:'1',endFill:'1'}};
  const anchor=(reference,box,pt)=>{
   if(typeof reference!=='string'||!placedCells.some(cell=>cell.cell===reference))return {x:pt[0],y:pt[1]};
   const sides=[[box.x+box.width/2,box.y],[box.x+box.width,box.y+box.height/2],[box.x+box.width/2,box.y+box.height],[box.x,box.y+box.height/2]];
   const distances=sides.map(([x,y])=>Math.hypot(x-pt[0],y-pt[1]));
   return {cell:reference,pin:distances.indexOf(Math.min(...distances))};
  };
  placedEdges.push({a:anchor(edge.from,a,start),b:anchor(edge.to,b,end),via:turns.map(([x,y])=>({x,y})),relationship});
  artwork.push(['path',{d:'M'+points.map(pt=>pt.join(' ')).join('L'),fill:'none',stroke,
   'stroke-width':weight,'stroke-dasharray':style.dashed==='1'?(style.dashPattern??'3 3').split(' ').map(n=>Number(n)*weight).join(' '):'none'}]);
  if(style.startArrow&&style.startArrow!=='none')arrow(start,points[1],stroke,artwork);
  if(style.endArrow!=='none')arrow(end,points.at(-2),stroke,artwork);
 }
 return [key(template.name),template.name,'SAP Build Work Zone '+template.name,null,null,template.width,template.height,
  [[.5,0],[1,.5],[.5,1],[0,.5]],fields,artwork];
}
function arrow(tip,next,fill,artwork){
 const dx=next[0]-tip[0],dy=next[1]-tip[1],length=Math.hypot(dx,dy);
 if(!length)return;
 const x=dx/length,y=dy/length,base=[tip[0]+x*5,tip[1]+y*5];
 artwork.push(['path',{d:'M'+tip.join(' ')+'L'+[base[0]-y*2,base[1]+x*2].join(' ')+'L'+[base[0]+y*2,base[1]-x*2].join(' ')+'Z',fill}]);
}
const solutionExample={
 name:'Solution Diagram Example',width:920,height:659,edges:[],
 vertices:[
  {id:'frame',x:90,y:49,width:830,height:610,style:{fillColor:'#EBF8FF',strokeColor:'#0070F2',strokeWidth:'1.5',rounded:'1',arcSize:'12'}},
  {id:'panel',x:100,y:99,width:810,height:430,style:{fillColor:'#FFFFFF',strokeColor:'#475E75',strokeWidth:'1.5',rounded:'1',arcSize:'12'}},
  {id:'logo',x:110,y:69,width:37,height:19,style:{image:sapLogo}},
  {id:'brand',x:143,y:69,width:55,height:19,label:'BTP',style:{text:true,align:'left',fontColor:'#002A86',fontSize:'16',fontStyle:'1'}},
  {id:'subaccount',x:106,y:111,width:125,height:20,label:'Subaccount',style:{text:true,align:'left',fontColor:'#000000',fontSize:'16',fontStyle:'1'}},
  {id:'cloud',x:106,y:127,width:110,height:20,label:'Multi-Cloud',style:{text:true,align:'left',fontColor:'#000000',fontSize:'12'}},
  {id:'title',x:4,y:5,width:340,height:24,label:'Solution Diagram Example: Work Zone',style:{text:true,align:'left',fontColor:'#0070F2',fontSize:'16',fontStyle:'1'}}
 ]
};
const templates=[...sapWorkzoneArtwork,solutionExample];
export const sapWorkzoneFamily={
 namespace:'sap',slug:'workzone',name:'Build Work Zone',discipline:'IT infrastructure',category:'SAP',
 manufacturer:'SAP',prefix:'SAP',package:'SAP architecture diagram',minScale:1,fitLongSide:true,
 fieldOptions:Object.fromEntries(templates.flatMap(t=>t.vertices.filter(c=>c.label).map(c=>['Label '+c.id,{multiline:true,maximumLength:240}]))),
 rows:templates.map(makeRow)
};
export const sapWorkzoneCellFamily={...sapWorkzoneFamily,slug:'workzone-cells',hidden:true,rows:cellRows};
export const workzoneAssemblies=assemblies;
