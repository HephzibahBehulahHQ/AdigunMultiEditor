// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Graphics point charts.
const width=400,height=200;
const bubbles=[['Series 1','40 55 14,10 20 10,70 30 22'],['Series 2','15 75 19,48 30 12,74 83 10']];
const plots=[['Squares','20 20,30 35,60 56,85 10'],['Triangles','8 35,58 15,72 8'],['Diamonds','32 72,92 55,81 63,51 30']];
const clamp=(value,max=100)=>Math.min(max,Math.max(0,value));
const parse=(value,length)=>String(value).split(',').slice(0,60)
  .map(row=>row.trim().split(/\s+/).filter(Boolean).map(Number))
  .filter(row=>row.length===length&&row.every(Number.isFinite));
const coordinates=(x,y)=>[width*clamp(x)/100,height*(1-clamp(y)/100)];
const artwork=marks=>[
  ['rect',{width,height,fill:'Fill color'}],...marks,
  ['path',{d:'M0 0V200H400',fill:'none',stroke:'Axis color','stroke-width':2}]
];
function bubble(properties){
  return artwork(bubbles.flatMap(([field,initial])=>parse(properties?.[field]??initial,3).map(([x,y,radius])=>{
    const [cx,cy]=coordinates(x,y);
    return ['circle',{cx,cy,r:height*clamp(radius,50)/100,fill:field+' color'}];
  })));
}
function plot(properties){
  return artwork(plots.flatMap(([field,initial])=>parse(properties?.[field]??initial,2).map(([px,py])=>{
    const [x,y]=coordinates(px,py);
    const paint={fill:field+' color',stroke:'Marker outline','stroke-width':1};
    if(field==='Squares')return ['rect',{x:x-3,y:y-3,width:6,height:6,...paint}];
    const d=field==='Triangles'
      ? 'M'+x+' '+(y-3)+'l3 6h-6Z'
      : 'M'+x+' '+(y-4.5)+'l4.5 4.5l-4.5 4.5l-4.5 -4.5Z';
    return ['path',{d,...paint}];
  })));
}
const defaults=[['Fill color','#ffffff'],['Axis color','#666666']];
const anchors=[[.5,0],[1,.5],[.5,1],[0,.5]];
const multiline=Object.fromEntries([...bubbles,...plots].map(([key])=>[key,{multiline:true,maximumLength:2048}]));
export const mockupPointChartFamily={
  slug:'graphics',name:'Graphics',minScale:1,renderArtwork:{bubble,plot},fieldOptions:multiline,
  rows:[
    ['bubble','Bubble Chart','mockup graphics bubble chart',null,null,width,height,anchors,
      [...defaults,...bubbles,['Series 1 color','#008cff'],['Series 2 color','#dddddd']],bubble()],
    ['plot','Plot Chart','mockup graphics plot chart',null,null,width,height,anchors,
      [...defaults,...plots,['Squares color','#99aaff'],['Triangles color','#0022ff'],
        ['Diamonds color','#008cff'],['Marker outline','#aaaaaa']],plot()]
  ]
};
