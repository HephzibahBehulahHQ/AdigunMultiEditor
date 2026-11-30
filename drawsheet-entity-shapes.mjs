// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Entity-relationship symbols.
const variants=[
 ['List Item 3',60,24,'line',''],['Entity',100,40,'rectangle','Entity'],
 ['Entity (Rounded)',100,40,'rounded','Entity'],['Weak Entity',100,40,'double-rectangle','Entity'],
 ['Attribute',100,40,'ellipse','Attribute'],['Key Attribute',100,40,'ellipse','Attribute','underline'],
 ['Weak Key Attribute',100,40,'ellipse','Attribute','underline'],['Derived Attribute',100,40,'derived','Attribute'],
 ['Multivalue Attribute',100,40,'double-ellipse','Attribute'],['Associative Entity',140,60,'associative','Associative\nEntity'],
 ['Relationship',120,60,'diamond','Relationship'],['Identifying Relationship',120,60,'double-diamond','Relationship'],
 ['Cloud',100,60,'cloud','Cloud'],['Note',100,100,'note','Note']
];
const outline={fill:'Fill color',stroke:'Line color','vector-effect':'non-scaling-stroke'};
const path=(d,attrs={})=>['path',{d,...outline,...attrs}];
const rect=(x,y,width,height,attrs={})=>['rect',{x,y,width,height,...outline,...attrs}];
const ellipse=(rx,ry,attrs={})=>['ellipse',{cx:80,cy:32,rx,ry,...outline,...attrs}];
function shape(kind){
 switch(kind){
  case 'line':return [path('M0 32H160',{fill:'none'})];
  case 'rounded':return [rect(0,0,160,64,{rx:10,ry:10})];
  case 'double-rectangle':return [rect(0,0,160,64),rect(5,5,150,54,{fill:'none'})];
  case 'ellipse':return [ellipse(80,32)];
  case 'derived':return [ellipse(80,32,{'stroke-dasharray':'7 5'})];
  case 'double-ellipse':return [ellipse(80,32),ellipse(73,26,{fill:'none'})];
  case 'associative':return [rect(0,0,160,64),path('M2 32L80 2L158 32L80 62Z',{fill:'none'})];
  case 'diamond':return [path('M80 0L160 32L80 64L0 32Z')];
  case 'double-diamond':return [path('M80 0L160 32L80 64L0 32Z'),path('M12 32L80 7L148 32L80 57Z',{fill:'none'})];
  case 'cloud':return [path('M40 16C8 16 0 32 25.6 35.2C0 42.24 28.8 57.6 49.6 51.2C64 64 112 64 128 51.2C160 51.2 160 38.4 140 32C160 19.2 128 6.4 100 12.8C80 3.2 48 3.2 40 16Z')];
  case 'note':return [path('M0 0H100L160 19.2V64H0Z'),path('M100 0V19.2H160',{fill:'none'})];
  default:return [rect(0,0,160,64)];
 }
}
export const entityShapeFamily={
 namespace:'er',slug:'symbols',name:'Entity and attribute symbols',discipline:'Design',category:'Entity relationships',
 manufacturer:'',prefix:'ER',package:'Entity-relationship diagram',minScale:1,fitLongSide:true,
 fieldOptions:{Caption:{multiline:true,maximumLength:100}},
 rows:variants.map(([name,width,height,kind,caption,decoration])=>{
  const transform='scale('+width/160+' '+height/64+')';
  const artwork=shape(kind).map(([tag,attrs])=>[tag,{...attrs,transform}]);
  const fields=[['Line color','#34465c']];
  if(caption){
   fields.push(['Fill color','#ffffff'],['Text color','#243244'],['Caption',caption]);
   artwork.push(['text',{x:width/2,y:height/2-(caption.includes('\n')?6:0),'font-size':12,
    'text-anchor':'middle','dominant-baseline':'central','text-decoration':decoration,fill:'Text color'},
   {field:'Caption',wrap:20}]);
  }
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  return [key,name,'ER diagram '+name,null,null,width,height,[[0,.5],[1,.5]],fields,artwork];
 })
};
