// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Buttons and Text.
const labels=Array.from({length:4},(_,i)=>'Button '+(i+1));
const selection=[...labels.map(label=>[label,label]),['Selected button','1']];
const rect=(x,y,width,height,fill,stroke='none',rx=0)=>['rect',{x,y,width,height,fill,stroke,rx}];
const caption=(field,x,y,fill,size=17,bold=true)=>['text',{x,y,fill,'font-size':size,'font-weight':bold?700:400,
  'dominant-baseline':'central','text-anchor':'middle'},{field}];
function bar(width,height,vertical,plain,properties){
  const active=Math.max(1,Math.min(4,Math.trunc(Number(properties?.['Selected button'])||1)));
  const w=vertical?width:width/4,h=vertical?height/4:height;
  const artwork=[rect(0,0,width,height,'Fill color','Line color',plain?0:10)];
  for(const [i,field] of labels.entries()){
    const x=vertical?0:i*w,y=vertical?i*h:0,selected=i+1===active;
    if(plain)artwork.push(rect(x,y,w,h,selected?'Active color':'Fill color',selected?'Active color':'Line color'));
    else{
      if(selected){
        const edge=i===0||i===3;
        artwork.push(rect(x,y,w,h,'Active color','none',edge?10:0));
        if(edge)artwork.push(vertical?rect(x,y+(i===0?10:0),w,h-10,'Active color'):rect(x+(i===0?10:0),y,w-10,h,'Active color'));
      }
      if(i)artwork.push(['path',{d:vertical?'M0 '+y+'H'+width:'M'+x+' 0V'+height,fill:'none',stroke:'Line color'}]);
    }
    artwork.push(caption(field,x+w/2,y+h/2,selected?'Active text color':'Text color',17,!plain));
  }
  return artwork;
}
const chevron='M0 5A5.58 5.555 0 0 1 5.01 0H115.2A10.83 10.8 0 0 1 120.21 1.995L148.5 22.925A13.5 5 0 0 1 148.5 27.075L120.21 47.84A10.83 10.8 0 0 1 115.2 50H5.01A5.58 5.555 0 0 1 0 45Z';
function button(formatted,properties){
  const paint={fill:'Fill color',stroke:'Line color'};
  const shape=properties?.Style==='Chevron'?['path',{d:chevron,...paint}]:rect(0,0,150,50,paint.fill,paint.stroke,10);
  return [shape,...(formatted?[caption('Main Text',75,18,'Text color',16),caption('Sub Text',75,35,'Text color',12)]:
    [caption('Text',75,25,'Text color')])];
}
function toggle(properties){
  const on=properties?.State!=='Off',x=on?0:37.5;
  return [rect(0,0,150,50,'Fill color','Line color',10),rect(x,0,112.5,50,on?'Active color':'Fill color','Line color',10),
    caption(on?'On text':'Off text',x+56.25,25,on?'Active text color':'Text color')];
}
const palette=(fill='#ffffff',line='#666666',text='#666666')=>[
  ['Fill color',fill],['Line color',line],['Text color',text]
];
const active=[['Active color','#008cff'],['Active text color','#ffffff']];
const layouts=[
  ['horizontal-button-bar','Horizontal Button Bar',500,50,[...selection,...palette(),...active],p=>bar(500,50,false,false,p)],
  ['vertical-button-bar','Vertical Button Bar',120,200,[...selection,...palette(),...active],p=>bar(120,200,true,false,p)],
  ['button','Button',150,50,[['Text','Button Text'],['Style','Round'],...palette('#008cff','#666666','#ffffff')],p=>button(false,p)],
  ['formatted-button','Formatted Button',150,50,[['Main Text','Main Text'],['Sub Text','Sub Text'],['Style','Round'],...palette('#008cff','#666666','#ffffff')],p=>button(true,p)],
  ['on-off-button','On-off button',150,50,[['State','On'],['On text','ON'],['Off text','OFF'],...palette('#ffffff','#999999','#999999'),...active],toggle]
];
const fieldOptions={
  'Selected button':{type:'choice',choices:{1:'1',2:'2',3:'3',4:'4'}},
  State:{type:'choice',choices:{On:'On',Off:'Off'}},
  Style:{type:'choice',choices:{Round:'Round',Chevron:'Chevron'}}
};
function family(slug,name,entries){
  return {slug,name,minScale:1,fitLongSide:true,fieldOptions,
    renderArtwork:Object.fromEntries(entries.map(([key,,,,,render])=>[key,render])),
    rows:entries.map(([key,label,width,height,fields,render])=>[
      key,label,'mockup button '+label,null,null,width,height,[[.5,0],[1,.5],[.5,1],[0,.5]],fields,render()
    ])
  };
}
export const mockupButtonFamilies=[
  family('buttons','Buttons',layouts),
  family('text','Text',[
    ['horizontal-button-bar','Horizontal Button Bar',500,25,[...selection,...palette('#ffffff','#666666','#0000ff'),...active],p=>bar(500,25,false,true,p)]
  ])
];
