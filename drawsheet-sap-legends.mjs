// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · SAP Essentials legends and title blocks.
const templates=[
 {"name":"Legend Short","width":180,"height":110,"parts":[[0,0,180,110,"Legend","#F5F6F7","none","#000000",12,true,true,false,null,true,8,{"font":"Helvetica, Arial","vertical":"top","top":5}],[15,45,65,10,"","none","#0070F2",null,10,false,false,false,"line",false,2,{"strokeWidth":1.5}],[15,70,65,0,"","none","#188918",null,10,false,false,false,"sap-legend-arrow",false,2,{"dash":"4.5 4.5"}],[15,90,65,0,"","none","#475E75",null,10,false,false,false,"sap-legend-arrow",false,2],[90,40,90,20,"SAP","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[90,60,90,20,"Authentication","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[90,80,90,20,"Data Flow","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}]]},
 {"name":"Legend","width":340,"height":125,"parts":[[0,0,340,125,"Legend","#F5F6F7","none","#000000",12,true,true,false,null,true,8,{"font":"Helvetica, Arial","vertical":"top","top":5}],[15,45,65,10,"","none","#0070F2",null,10,false,false,false,"line",false,2,{"strokeWidth":1.5}],[15,65,65,10,"","none","#475E75",null,10,false,false,false,"line",false,2,{"strokeWidth":1.5}],[15,83.25,60,16,"API","#ffffff","#0070f3","#0A74F3",10,false,true,true,null,true,2,{"font":"Helvetica, Arial","radius":8,"strokeWidth":1.5}],[90,40,90,20,"SAP","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[90,60,90,20,"Non-SAP","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[90,80,90,20,"Interface","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[240,40,90,20,"Trust","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[240,60,90,20,"Authentication","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[240,80,90,20,"Data Flow","none","none","#556B82",10,true,false,false,null,true,2,{"font":"Helvetica, Arial"}],[190,50,40,0,"","none","#CB00DC",null,10,false,false,false,"sap-legend-arrow",false,2],[190,70,40,0,"","none","#188918",null,10,false,false,false,"sap-legend-arrow",false,2],[190,90,40,0,"","none","#475E75",null,10,false,false,false,"sap-legend-arrow",false,2]]},
 {"name":"Diagram Title","width":120,"height":30,"parts":[[0,0,120,30,"Diagram Title","none","none","#0070F2",16,true,true,false,null,true,2,{"font":"Helvetica, Arial"}]]},
 {"name":"Diagram Title (Wide)","width":500,"height":50,"parts":[[0,0,500,50,"Diagram Level L1\nText for short description of diagram which should not exceed 3 lines of texts.\nAdvice: Keep it short and simple and just explain what it is, not every single step of the flow.","none","none","#475E75",12,true,false,false,null,true,2,{"font":"Arial","wrap":true,"captionStyles":[["Diagram Level L1",{"font-weight":"700"}]]}]]}
];
export const sapLegendFamily={
 namespace:'sap',slug:'essentials-legends',name:'Essentials legends and titles',discipline:'IT infrastructure',category:'SAP',
 manufacturer:'SAP',prefix:'SAP',package:'SAP architecture diagram',minScale:1,fitLongSide:true,
 fieldOptions:Object.fromEntries(Array.from({length:8},(_,i)=>['Caption '+(i+1),{multiline:true,maximumLength:280}])),
 rows:templates.map(({name,width,height,parts})=>{
  const artwork=[['rect',{width,height,fill:'transparent','pointer-events':'all'}]],fields=[];
  let count=0;
  for(const [x,y,w,h,value,fill,stroke,ink,size,left,bold,rounded,kind,caption,inset,opts={}] of parts){
   const weight=opts.strokeWidth??1.5;
   if(kind==='line'||kind==='sap-legend-arrow'){
    const end=x+w;
    artwork.push(['path',{d:'M'+x+' '+(y+h/2)+'H'+end,stroke,fill:'none','stroke-width':weight,'stroke-dasharray':opts.dash??'none'}]);
    if(kind==='sap-legend-arrow')artwork.push(['path',{d:'M'+end+' '+y+'L'+(end-5)+' '+(y-3)+'V'+(y+3)+'Z',fill:stroke}]);
   }else if(fill!=='none'||stroke!=='none'){
    artwork.push(['rect',{x,y,width:w,height:h,rx:opts.radius??(rounded?8:0),fill,stroke,'stroke-width':weight}]);
   }
   if(caption&&value){
    const field='Caption '+(++count);
    const top=opts.vertical==='top'||value.includes('\n');
    fields.push([field,value],['Text color '+count,ink]);
    artwork.push(['text',{x:left?x+inset:x+w/2,y:top?y+(opts.top??0):y+h/2,
     fill:'Text color '+count,'font-size':size,'font-family':opts.font??'Arial','font-weight':bold?'bold':'normal',
     'text-anchor':left?'start':'middle','dominant-baseline':top?'hanging':'central'},{field,wrap:opts.wrap?86:280}]);
   }
  }
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  return [key,name,'SAP Essentials '+name,null,null,width,height,[[0,.5],[1,.5]],fields,artwork];
 })
};

const componentFields=[['Title','Legend'],['Panel color','#f5f6f7'],['Title color','#000000'],
 ['Text color','#556b82'],['Arrow color','#354a5f']];
const componentArtwork=[
 ['rect',{width:210,height:130,fill:'Panel color'}],
 ['text',{x:8,y:17,fill:'Title color','font-family':'Arial','font-size':12,'font-weight':'bold'},{field:'Title'}]
];
for(const [index,y] of [50,70,90,110].entries()){
 const field='Caption '+(index+1);
 componentFields.push([field,'Description #1']);
 componentArtwork.push(
  ['path',{d:'M15 '+y+'H80',fill:'none',stroke:'Arrow color','stroke-width':1.5}],
  ['path',{d:'M80 '+y+'L75 '+(y-2.5)+'V'+(y+2.5)+'Z',fill:'Arrow color'}],
  ['text',{x:92,y:y+3,fill:'Text color','font-family':'Arial','font-size':10},{field}]
 );
}
sapLegendFamily.rows.push(['components-legend','Components Legend','SAP Components Legend',null,null,
 210,130,[[0,.5],[1,.5]],componentFields,componentArtwork]);
