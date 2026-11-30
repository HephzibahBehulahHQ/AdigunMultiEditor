// DrawSheet workspace/editor.js at 986aa7e, AWS18 / Arrows.
const variants=[
 ['default','Default','block'],
 ['thin','Open (thin)','openThin'],
 ['open','Open','open']
];
const directions=[
 ['left','left',true,false],
 ['right','right',false,true],
 ['double','double',true,true]
];
export const aws18Arrows=Object.fromEntries(variants.flatMap(([prefix,label,arrow])=>
 directions.map(([suffix,direction,start,end])=>{
  const style={};
  for(const [side,enabled] of [['start',start],['end',end]]){
   if(!enabled)continue;
   style[side+'Arrow']=arrow;
   style[side+'Fill']=arrow==='block'?'1':'0';
   style[side+'Size']=11;
  }
  return ['aws18-arrow-'+prefix+'-'+suffix,{
   name:label+' · '+direction,category:'AWS18 / Arrows',color:'#545b64',width:1,style
  }];
 })
));
