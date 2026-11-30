// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile basic controls.
const variants=[['slider','Slider',150,28,'20'],['download','Download bar',150,32,'30']];
function progress(height,initial,download,properties){
  const input=Number(properties?.Position??initial);
  const x=150*Math.min(100,Math.max(0,Number.isFinite(input)?input:Number(initial)))/100;
  const y=height/2;
  const track=(end,stroke)=>['path',{d:'M0 '+y+'H'+end,fill:'none',stroke,'stroke-width':2,'vector-effect':'non-scaling-stroke'}];
  return [
    ['rect',{width:150,height,fill:'transparent'}],
    track(150,'Track color'),track(x,'Progress color'),
    ...(download?[['text',{x:75,y:5,'font-size':11,'font-weight':700,'text-anchor':'middle',
      'dominant-baseline':'hanging',fill:'Text color'},{field:'Label'}]]:
      [['circle',{cx:x,cy:y,r:5,fill:'Handle color',stroke:'Track color','stroke-width':2}]])
  ];
}
const adjust=[
  ['rect',{width:80,height:24,rx:8,ry:8,fill:'Fill color',stroke:'Line color'}],
  ['path',{d:'M40 0V24',fill:'none',stroke:'Line color'}],
  ...[[8,6.5,9,2],[36.5,3,2,9],[33,6.5,9,2]].map(([x,y,width,height])=>[
    'rect',{x:x*1.6,y:y*1.6,width:width*1.6,height:height*1.6,fill:'Glyph color'}
  ])
];
const anchors=[[0,.5],[1,.5]];
export const iosBasicControlFamily={
  slug:'ios-ui-basic-controls',name:'Mobile utility controls',fitLongSide:true,minScale:1,
  fieldOptions:{Position:{type:'number'},Label:{maximumLength:128}},
  renderArtwork:Object.fromEntries(variants.map(([key,,,height,initial])=>[
    key,properties=>progress(height,initial,key==='download',properties)
  ])),
  rows:[
    ...variants.map(([key,name,width,height,initial])=>{
      const download=key==='download';
      const fields=[['Position',initial],['Track color',download?'#aaaaaa':'#bbbbbb'],['Progress color','#0080f0'],
        ...(download?[['Label','Downloading 2 of 6'],['Text color','#222222']]:[['Handle color','#ffffff']])];
      return [key,name,'mobile wireframe '+name,null,null,width,height,anchors,fields,progress(height,initial,download)];
    }),
    ['adjust','Adjust','mobile wireframe adjust',null,null,80,24,anchors,
      [['Fill color','#ffffff'],['Line color','#000000'],['Glyph color','#0080f0']],adjust]
  ]
};
