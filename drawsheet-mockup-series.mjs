// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Graphics series charts.
const width=400,height=200;
const fields=['Series 1','Series 2'];
const paint=['Series 1 color','Series 2 color'];
const variants=[
  ['bar','Bar Chart',['75,60,95','85,65,80']],
  ['column','Column Chart',['75,60,95','85,65,80']],
  ['line','Line Chart',['0,35,40,65','0,50,26,76']]
];
function values(input){
  return String(input).split(',').slice(0,60).flatMap(item=>{
    const value=Number(item.trim());
    return item.trim()&&Number.isFinite(value)?[Math.min(100,Math.max(0,value))/100]:[];
  });
}
function render(type,defaults,properties){
  const series=fields.map((field,i)=>values(properties?.[field]??defaults[i]));
  const count=Math.max(1,...series.map(row=>row.length));
  const artwork=[['rect',{width,height,fill:'Fill color'}]];
  if(type==='line'){
    for(const i of [1,0]){
      if(!series[i].length)continue;
      const points=series[i].map((value,index)=>[width*.9*index/Math.max(1,count-1),height*(1-value)].join(',')).join(' ');
      artwork.push(['polyline',{points,fill:'none',stroke:paint[i],'stroke-width':2}]);
    }
  }else{
    const horizontal=type==='bar';
    const band=(horizontal?height:width)/(count+1),size=band*.2;
    series.forEach((row,i)=>row.forEach((value,index)=>{
      const position=band*(index+.8)+i*size;
      const box=horizontal?{x:0,y:position,width:width*value,height:size}
        :{x:position,y:height*(1-value),width:size,height:height*value};
      artwork.push(['rect',{...box,fill:paint[i]}]);
    }));
  }
  artwork.push(['path',{d:'M0 0V200H400',fill:'none',stroke:'Axis color','stroke-width':2}]);
  return artwork;
}
const anchors=[[.5,0],[1,.5],[.5,1],[0,.5]];
export const mockupSeriesChartFamily={
  slug:'graphics',name:'Graphics',minScale:1,
  fieldOptions:Object.fromEntries(fields.map(field=>[field,{multiline:true,maximumLength:1024}])),
  renderArtwork:Object.fromEntries(variants.map(([key,,defaults])=>[key,properties=>render(key,defaults,properties)])),
  rows:variants.map(([key,name,defaults])=>[
    key,name,'mockup graphics '+name,null,null,width,height,anchors,
    [...fields.map((field,i)=>[field,defaults[i]]),[paint[0],'#008cff'],[paint[1],'#dddddd'],
      ['Fill color','#ffffff'],['Axis color','#666666']],render(key,defaults)
  ])
};
