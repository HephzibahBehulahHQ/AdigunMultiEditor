// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Breadcrumb and Step Bar layouts.
const labels=Array.from({length:4},(_,i)=>'Layer '+(i+1));
const layers=labels.map(label=>[label,label]);
const caption=(x,y,size,fill,content,extra={})=>['text',{x,y,'font-size':size,fill,
  'text-anchor':'middle','dominant-baseline':'central',...extra},content];
const crumb=labels.flatMap((field,i)=>[
  caption(30+i*80,15,17,i===3?'Active color':'Text color',{field},{'font-weight':700}),
  ...(i<3?[caption(70+i*80,15,24,'Separator color','>',{'font-weight':700})]:[])
]);
const disc=(cx,cy,r,fill,stroke=fill,width=1)=>['circle',{cx,cy,r,fill,stroke,'stroke-width':width}];
const bar=(x,y,width,height,fill)=>['rect',{x,y,width,height,fill}];
function steps(table,properties){
  const active=Math.min(4,Math.max(1,Math.trunc(Number(properties?.['Current step'])||3)))-1;
  const size=Math.min(120,Math.max(1,Number(properties?.['Text size'])||17));
  const widths=labels.map(key=>20+(table?0:Math.ceil(String(properties?.[key]??key).length*size*.53)));
  const total=widths.reduce((sum,w)=>sum+w,0),width=Math.max(300,total),y=size*2;
  let offset=0;
  const points=widths.map(w=>{const x=(offset+w/2)*width/total;offset+=w;return x});
  const artwork=points.map(x=>disc(x,y,10,'Track color'));
  artwork.push(bar(points[0],y-2,points[3]-points[0],4,'Track color'));
  if(active>0)artwork.push(bar(points[0],y-1.125,points[active]-points[0],2.25,'Completed color'));
  points.forEach((x,i)=>{
    if(i<active)artwork.push(disc(x,y,7.5,'Track color','Completed color'),disc(x,y,4.5,'Track color','Completed color',.5));
    if(i===active)artwork.push(disc(x,y,7.5,'Halo color'),disc(x,y,5.25,'Active color','Active color',.5));
    artwork.push(caption(x,size/2,size,(table?i===active:i>=active)?'Active color':'Text color',{field:labels[i]}));
  });
  return artwork;
}
const fields=[...layers,['Current step','3'],['Text size','17'],['Text color','#666666'],
  ['Active color','#008cff'],['Halo color','#ffffff'],['Track color','#c4c4c4'],['Completed color','#666666']];
const anchors=[[0,.5],[1,.5]];
const stepRows=[['step-bar','Step Bar',false],['table-steps','Step Bar (table labels)',true]];
export const mockupStepsFamily={
  slug:'navigation',name:'Navigation',fitLongSide:true,minScale:1,
  fieldOptions:{'Text size':{type:'number'},'Current step':{type:'choice',choices:{1:'1',2:'2',3:'3',4:'4'}}},
  renderArtwork:Object.fromEntries(stepRows.map(([key,,table])=>[key,properties=>steps(table,properties)])),
  rows:[
    ['breadcrumb','Breadcrumb','mockup navigation breadcrumb',null,null,300,30,anchors,
      [...layers,['Active color','#008cff'],['Text color','#666666'],['Separator color','#aaaaaa']],crumb],
    ...stepRows.map(([key,name,table])=>[key,name,'mockup navigation step bar',null,null,300,50,anchors,fields,steps(table)])
  ]
};
