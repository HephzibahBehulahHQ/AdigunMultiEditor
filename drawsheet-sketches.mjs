// DrawSheet miscellaneous sketch outlines and 8-unit patterns at 986aa7e.
const sketches=[
 ['rectangle','Rectangle Sketch','#1ba1e2','rect',{width:120,height:60,rx:9},'stripe'],
 ['ellipse','Ellipse Sketch','#990000','ellipse',{cx:60,cy:30,rx:60,ry:30},'dots'],
 ['diamond','Diamond Sketch','#006600','path',{d:'M60 0L120 30L60 60L0 30Z'},'cross']
];
export const sketchFamily={
 namespace:'stencil',slug:'sketches',name:'DrawSheet sketches',discipline:'Design',category:'Diagram shapes',
 manufacturer:'',prefix:'SH',package:'Diagram stencil',minScale:1,fitLongSide:true,
 rows:sketches.map(([id,name,color,tag,geometry,pattern])=>[
  id,name,name,null,null,120,60,[[.5,0],[1,.5],[.5,1],[0,.5]],
  [['Fill color',color],['Line color','#dceaff']],
  [[tag,{...geometry,fill:'Fill color',stroke:'Line color','stroke-width':2,'pointer-events':'all'},{sketchPattern:pattern}]]
 ])
};
