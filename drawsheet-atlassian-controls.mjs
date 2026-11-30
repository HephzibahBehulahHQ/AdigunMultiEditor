// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Atlassian primitive wireframes.
const controls=[
 ["Avatar (Large)",96,96,"MM","#6554C0","none","#ffffff",46,true,false,true,"center"],
 ["Avatar (Main)",48,48,"MM","#0065FF","none","#ffffff",25,true,false,true,"center"],
 ["Avatar (Normal)",32,32,"MM","#36B37E","none","#ffffff",17,true,false,true,"center"],
 ["Avatar (Small)",24,24,"MM","#FFAB00","none","#ffffff",12,true,false,true,"center"],
 ["Avatar (Tiny)",16,16,"M","#FF5630","none","#ffffff",10,true,false,true,"center"],
 ["Container Avatar (Large)",40,40,"</>","#0065FF","none","#ffffff",14,false,true,true,"center"],
 ["Container Avatar (Medium)",32,32,"</>","#0065FF","none","#ffffff",12,false,true,true,"center"],
 ["Container Avatar (Small)",24,24,"</>","#0065FF","none","#ffffff",10,false,true,true,"center"],
 ["Dot Badge",10,10,"","#0065FF","none",null,0,true,false,false,null],
 ["Bold Badge",40,25,"13","#0065FF","none","#ffffff",18,false,true,true,"center"],
 ["Subtle Badge",40,25,"+1","#E3FCEF","none","#016745",18,false,true,false,"center"],
 ["Breadcrumb",360,25,"Atlassian / Atlassian Connect / atlassian-connect-js-extra","none","none","#596780",12,false,false,false,"left"],
 ["Button (Primary)",86,33,"Primary","#0057D8","none","#ffffff",12,false,true,false,"center"],
 ["Button (Standard)",86,33,"Standard","#F1F2F4","none","#596780",12,false,true,false,"center"],
 ["Button (Link)",86,33,"Link button","none","none","#0057D8",12,false,false,false,"center"],
 ["Checkbox (off)",12,12,"Text","#F0F2F5","#D8DCE3",null,12,false,true,false,"left"],
 ["Lozenge (state, subtle)",70,20,"DEFAULT",null,"#DFE1E6","#42526E",12,false,true,true,"center"],
 ["Lozenge (state, bold)",70,20,"DEFAULT","#DFE1E6","#DFE1E6","#42526E",12,false,true,true,"center"],
 ["Lozenge (success, subtle)",70,20,"SUCCESS",null,"#008364","#008364",12,false,true,true,"center"],
 ["Lozenge (success, bold)",70,20,"SUCCESS","#008364","#008364","#ffffff",12,false,true,true,"center"],
 ["Lozenge (problem, subtle)",70,20,"REMOVED",null,"#BA3200","#BA3200",12,false,true,true,"center"],
 ["Lozenge (problem, bold)",70,20,"REMOVED","#BA3200","#BA3200","#ffffff",12,false,true,true,"center"],
 ["Lozenge (current, subtle)",100,20,"IN PROGRESS",null,"#0057D8","#0057D8",12,false,true,true,"center"],
 ["Lozenge (current, bold)",100,20,"IN PROGRESS","#0057D8","#0057D8","#ffffff",12,false,true,true,"center"],
 ["Lozenge (new, subtle)",50,20,"NEW",null,"#6554C0","#6554C0",12,false,true,true,"center"],
 ["Lozenge (new, bold)",50,20,"NEW","#6554C0","#6554C0","#ffffff",12,false,true,true,"center"],
 ["Lozenge (moved, subtle)",60,20,"MOVED",null,"#FFAB00","#42526E",12,false,true,true,"center"],
 ["Lozenge (moved, bold)",60,20,"MOVED","#FFAB00","#FFAB00","#42526E",12,false,true,true,"center"],
 ["Tag",60,20,"Tag text","#F0F2F5","none","#596780",11,false,true,true,"center"],
 ["Tag link",60,20,"Tag link","#F0F2F5","none","#3384FF",11,false,true,true,"center"],
 ["Tooltip",65,20,"Tooltip","#172B4D","none","#ffffff",11,false,true,false,"center"]
];
export const atlassianControlFamily={
 namespace:'atlassian',slug:'controls',name:'Interface controls',discipline:'Design',category:'Atlassian',
 manufacturer:'Atlassian',prefix:'UI',package:'Interface mockup',minScale:1,fitLongSide:true,
 fieldOptions:{Caption:{maximumLength:120}},
 rows:controls.map(([name,width,height,caption,fill,stroke,ink,size,ellipse,rounded,bold,align])=>{
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  const checkbox=name==='Checkbox (off)',bounds=checkbox?64:width;
  const fields=[['Fill color',fill??'none'],['Line color',stroke]];
  const paint={fill:'Fill color',stroke:'Line color'};
  const artwork=[['rect',{width:bounds,height,fill:'transparent','pointer-events':'all'}],
   ellipse?['ellipse',{cx:width/2,cy:height/2,rx:width/2,ry:height/2,...paint}]:
    ['rect',{width,height,rx:rounded?(name.includes('Badge')?height/2:Math.min(4,height/3)):0,...paint}]];
  if(caption){
   fields.push(['Caption',caption],['Text color',ink??'#172b4d']);
   artwork.push(['text',{x:checkbox?width+5:align==='left'?3:width/2,y:height/2,fill:'Text color','font-size':size,
    'font-weight':bold?'bold':'normal','text-anchor':align==='left'?'start':'middle',
    'dominant-baseline':'central','font-family':'Arial, sans-serif'},{field:'Caption'}]);
  }
  return [key,name,'Atlassian '+name,null,null,bounds,height,[[0,.5],[1,.5]],fields,artwork];
 })
};
