// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android action bars, buttons, and section headers.
const controls=[
 ["Action Bar",185,30,"","#1a1a1a",null,"#ffffff",2],
 ["Action Bar (Bright)",185,30,"","#e6e6e6",null,"#333333",2],
 ["Action Bar Landscape",320,30,"","#1a1a1a",null,"#ffffff",2],
 ["Action Bar Landscape (Bright)",320,30,"","#e6e6e6",null,"#333333",2],
 ["Button (Normal)",105.5,16.88,"Normal","#666666","#4d4d4d","#ffffff",1],
 ["Button (Focused)",105.5,16.88,"Focused","#666666","#999999","#ffffff",1],
 ["Button (Pressed)",105.5,16.88,"Pressed","#999999","#666666","#ffffff",2],
 ["Button (Focused, Disabled)",105.5,16.88,"Focused disabled","#333333","#4d4d4d","#666666",1],
 ["Button (Disabled)",105.5,16.88,"Disabled","#333333","#333333","#666666",1],
 ["Button (Normal, Bright)",105.5,16.88,"Normal","#e6e6e6","#e6e6e6","#333333",1],
 ["Button (Focused, Bright)",105.5,16.88,"Focused","#e6e6e6","#b3b3b3","#333333",1],
 ["Button (Pressed, Bright)",105.5,16.88,"Pressed","#b3b3b3","#e6e6e6","#333333",2],
 ["Button (Focused, Disabled, Bright)",105.5,16.88,"Focused disabled","#f4f4f4","#e6e6e6","#cccccc",1],
 ["Button (Disabled, Bright)",105.5,16.88,"Disabled","#f4f4f4","#f4f4f4","#cccccc",1],
 ["Section Header (Normal)",168.8,16.88,"Normal","#1a1a1a","#1a1a1a","#ffffff",1],
 ["Section Header (Pressed)",168.8,16.88,"Pressed","#4d4d4d","#4d4d4d","#ffffff",1],
 ["Section Header (Activated)",168.8,16.88,"Activated","#33b5e5","#33b5e5","#ffffff",1],
 ["Section Header (Focused)",168.8,16.88,"Focused","#006699","#33b5e5","#ffffff",1],
 ["Section Header (Disabled focused)",168.8,16.88,"Disabled focused","#006699","#33b5e5","#b3b3b3",1],
 ["Section Header (Disabled)",168.8,16.88,"Disabled","#1a1a1a","#1a1a1a","#b3b3b3",1],
 ["Section Header (Normal, Bright)",168.8,16.88,"Normal","#ffffff","#ffffff","#4d4d4d",1],
 ["Section Header (Pressed, Bright)",168.8,16.88,"Pressed","#f6f6f6","#f6f6f6","#4d4d4d",1],
 ["Section Header (Activated, Bright)",168.8,16.88,"Activated","#33b5e5","#33b5e5","#4d4d4d",1],
 ["Section Header (Focused, Bright)",168.8,16.88,"Focused","#99e5ff","#33b5e5","#4d4d4d",1],
 ["Section Header (Disabled focused, Bright)",168.8,16.88,"Disabled focused","#99e5ff","#33b5e5","#b3b3b3",1],
 ["Section Header (Disabled, Bright)",168.8,16.88,"Disabled","#ffffff","#ffffff","#b3b3b3",1]
];
export const androidControlFamily={
 slug:'android-controls',name:'Android controls',minScale:1,fitLongSide:true,
 rows:controls.map(([name,width,height,caption,fill,stroke,textColor,lineWidth])=>{
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  const fields=[['Fill color',fill]];
  const header=name.startsWith('Section Header');
  const artwork=[];
  if(caption){
   fields.push(['Stroke color',stroke],['Text color',textColor],['Caption',caption]);
   artwork.push(['rect',{width,height,rx:header?0:height*.15,fill:'Fill color',stroke:'Stroke color','stroke-width':lineWidth}]);
   artwork.push(['text',{x:header?4:width/2,y:height/2,'text-anchor':header?'start':'middle',
    'dominant-baseline':'central','font-family':'Arial','font-size':10,fill:'Text color'},{field:'Caption'}]);
  }else{
   const landscape=width>200,baseWidth=landscape?280:174;
   const transform='scale('+width/baseWidth+' 1)';
   fields.push(['Icon color','#999999']);
   artwork.push(['rect',{width,height,fill:'Fill color'}]);
   artwork.push(['path',{d:'M10 8L5 15L10 22',transform,fill:'none',stroke:'Icon color','stroke-width':2}]);
   for(const y of [6,12.5,19])artwork.push(['rect',{x:landscape?260:155,y,width:5,height:5,transform,fill:'Icon color'}]);
  }
  return [key,name,'Android '+name,null,null,width,height,[[0,.5],[1,.5]],fields,artwork];
 })
};
