// Arc and Zigzag from DrawSheet workspace/editor.js at 986aa7e.
const lineColor='Line color';
const arcSize=50,radius=(arcSize-7)/2,center=arcSize/2;
const start=.6*Math.PI,end=.2*Math.PI;
const arcPoint=angle=>[center+Math.sin(angle)*radius,center-Math.cos(angle)*radius];
const [x,y]=arcPoint(end);
const tail=(back,side)=>[x-back*Math.cos(end)-side*Math.sin(end),y-back*Math.sin(end)+side*Math.cos(end)];
const arc='M'+arcPoint(start).join(' ')+`A${radius} ${radius} 0 1 1 `+tail(4,0).join(' ');
const head='M'+[[x,y],tail(7,-3.5),tail(5,0),tail(7,3.5)].map(p=>p.join(' ')).join('L')+'Z';
const zigzag='M0 10L'+Array.from({length:16},(_,i)=>[(i+.5)*10,i%2?19:1].join(' ')).join('L')+'L160 10';
const horizontal=[[0,.5],[1,.5]],vertical=[[.5,0],[.5,1]];
const brace='M20 0H20Q10 0 10 10V50Q10 60 0 60H0Q10 60 10 70V110Q10 120 20 120H20';
const parts=[
 ['arc','Arc',arcSize,arcSize,[arcPoint(start),[x,y]].map(p=>p.map(v=>v/arcSize)),arc,head],
 ['zigzag','Zigzag',160,20,horizontal,zigzag],
 ['horizontal-crossbar','Horizontal Crossbar',120,20,horizontal,'M0 0V20M120 0V20M0 10H120'],
 ['vertical-crossbar','Vertical Crossbar',20,120,vertical,'M0 0H20M0 120H20M10 0V120'],
 ['left-curly-brace','Left Curly Brace',20,120,[[1,0],[0,.5],[1,1]],brace],
 ['right-curly-brace','Right Curly Brace',20,120,[[0,0],[1,.5],[0,1]],brace,null,1,'translate(20 0) scale(-1 1)'],
 ['horizontal-line','Horizontal Line',160,10,horizontal,'M0 5H160',null,2],
 ['vertical-line','Vertical Line',10,160,vertical,'M5 0V160',null,2],
 ['horizontal-backbone','Horizontal Backbone',160,10,horizontal,'M0 5H160',null,4],
 ['vertical-backbone','Vertical Backbone',10,160,vertical,'M5 0V160',null,4]
];
export const strokeStencilFamily={
 namespace:'stencil',slug:'strokes',name:'Drawing strokes',discipline:'Design',category:'Diagram shapes',
 manufacturer:'',prefix:'SH',package:'Diagram stencil',minScale:1,fitLongSide:true,
 rows:parts.map(([id,name,width,height,anchors,path,arrowhead,weight=1,transform])=>{
  const artwork=[['rect',{width,height,fill:'transparent','pointer-events':'all'}],
   ['path',{d:path,fill:'none',stroke:lineColor,'stroke-width':weight,...(transform?{transform}:{})}]];
  if(arrowhead)artwork.push(['path',{d:arrowhead,fill:lineColor}]);
  return [id,name,name,null,null,width,height,anchors,[[lineColor,'#dceaff']],artwork];
 })
};
