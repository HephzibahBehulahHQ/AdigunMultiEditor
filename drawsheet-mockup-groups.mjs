// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Containers.
const fields=[['Fill color','#ffffff'],['Line color','#666666'],['Header color','#008cff'],
  ['Text color','#666666'],['Active text color','#ffffff']];
const rect=(x,y,width,height,attrs={})=>['rect',{x,y,width,height,fill:'Fill color',stroke:'Line color',...attrs}];
const caption=(field,x,y,attrs)=>['text',{x,y,'font-size':17,'dominant-baseline':'central',...attrs},{field}];
const group=[
  rect(0,10,150,190,{rx:5}),rect(5,0,90,30,{rx:6,fill:'Header color',stroke:'none'}),
  caption('Title',11,15,{fill:'Active text color','text-anchor':'start'})
];
function accordion(properties){
  const active=Math.min(4,Math.max(1,Math.trunc(Number(properties?.['Expanded group'])||3)));
  return Array.from({length:4},(_,i)=>{
    const index=i+1,y=i*26+(index>active?116:0),selected=index===active;
    return [
      rect(0,y,100,26,selected?{fill:'Header color',stroke:'Header color'}:{}),
      caption('Group '+index,50,y+13,{fill:selected?'Active text color':'Text color','text-anchor':'middle','font-weight':700}),
      ...(selected?[rect(0,y+26,100,116)]:[])
    ];
  }).flat();
}
const anchors=[[.5,0],[1,.5],[.5,1],[0,.5]];
export const mockupGroupFamily={
  slug:'containers',name:'Containers',minScale:1,renderArtwork:{accordion},
  fieldOptions:{'Expanded group':{type:'choice',choices:{1:'Group 1',2:'Group 2',3:'Group 3',4:'Group 4'}}},
  rows:[
    ['group','Group','mockup group container',null,null,150,200,anchors,
      [...fields.filter(([field])=>field!=='Text color'),['Title','Group']],group],
    ['accordion','Accordion','mockup accordion container',null,null,100,220,anchors,
      [...fields,...Array.from({length:4},(_,i)=>['Group '+(i+1),'Group '+(i+1)]),['Expanded group','3']],accordion()]
  ]
};
