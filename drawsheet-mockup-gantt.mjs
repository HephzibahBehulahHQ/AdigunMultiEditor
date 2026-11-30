// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Graphics Gantt Chart.
const columns=[
  ['Number','#',0,20],['Task','Task',20,40],['Start','Start',60,130],['Effort','Effort',190,50]
];
const weeks=[['Week 1','20//10//2014',240,210],['Week 2','27//10//2014',450,150]];
const days=[...'MTWTFSSMTWTF'].map((day,i)=>['Day '+(i+1),day,240+i*30,30]);
const bars=['10 130','10 40','40 100','100 70'];
const tasks=bars.map((bar,i)=>[
  ['Number '+(i+1),String(i+1)],['Task '+(i+1),'Task '+(i+1)],
  ['Start '+(i+1),'20//10//2014 8:00 AM'],['Effort '+(i+1),'40h'],['Bar '+(i+1),bar]
]);
const rect=(x,y,width,height,fill='Fill color',stroke='Line color')=>['rect',{x,y,width,height,fill,stroke}];
const text=(field,x,y)=>['text',{x,y,'font-size':12,'text-anchor':'middle','dominant-baseline':'central',fill:'Text color'},{field}];
const header=(field,x,y,width,height)=>[rect(x,y,width,height),text(field,x+width/2,y+height/2)];
const frame=[
  rect(0,0,600,300,'none'),
  ...columns.flatMap(([key,,x,w])=>header(key+' heading',x,0,w,40)),
  ...weeks.flatMap(([key,,x,w])=>header(key,x,0,w,20)),
  ...days.flatMap(([key,,x,w])=>header(key,x,20,w,20)),
  rect(0,40,240,260),...Array.from({length:6},(_,i)=>rect(240+i*60,40,60,260))
];
function gantt(properties){
  return [...frame,...tasks.flatMap((row,i)=>{
    const y=50+i*20;
    const labels=columns.map(([, ,x,width],j)=>text(row[j][0],x+width/2,y));
    const [key,initial]=row[4];
    const pair=String(properties?.[key]??initial).split(',').map(tuple=>tuple.trim().split(/\s+/).map(Number))
      .find(values=>values.length===2&&values.every(Number.isFinite));
    if(!pair)return labels;
    const start=Math.min(360,Math.max(0,pair[0]));
    return [...labels,rect(240+start,y-5,Math.min(360-start,Math.max(0,pair[1])),10,'Bar color','none')];
  })];
}
const fields=[
  ...columns.map(([key,value])=>[key+' heading',value]),
  ...[...weeks,...days].map(([key,value])=>[key,value]),...tasks.flat(),
  ['Fill color','#ffffff'],['Line color','#999999'],['Bar color','#aaddff'],['Text color','#666666']
];
export const mockupGanttFamily={
  slug:'graphics',name:'Graphics',minScale:1,renderArtwork:{gantt},
  rows:[['gantt','Gantt Chart','mockup graphics gantt schedule',null,null,600,300,
    [[.5,0],[1,.5],[.5,1],[0,.5]],fields,gantt()]]
};
