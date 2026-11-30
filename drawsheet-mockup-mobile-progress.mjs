// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile progress wireframes.
const variants=[
  ['slider','Slider',150,10,20],
  ['progress','Progress bar',150,10,40],
  ['cloud-progress','Cloud progress bar',150,10,20],
  ['download','Download bar',174,30,30]
];
const normal=[['Track top','#444444','Track bottom','#ffffff'],['Progress top','#96d1ff','Progress bottom','#003377']];
const download=[['Track top','#003377','Track bottom','#96d1ff'],['Progress top','#ffffff','Progress bottom','#aaaaaa'],
  ['Background top','#00ccff','Background bottom','#0066cc']];
function render(key,width,height,initial,properties){
  const input=Number(properties?.Position??initial);
  const fraction=Math.min(100,Math.max(0,Number.isFinite(input)?input:initial))/100;
  const cloud=key==='cloud-progress',label=key==='download',thumb=key==='slider';
  const x=label?width*.1:0,span=width-2*x,y=height*(label?.65:.5),progress=span*fraction;
  const artwork=[
    ['rect',{width,height,fill:label?'Background top':'transparent'}],
    ['rect',{x,y:y-2.5,width:span,height:5,rx:cloud?0:2.5,fill:'Track top'}]
  ];
  if(progress>0){
    const end=x+progress,radius=Math.min(2.5,progress/2);
    if(thumb)artwork.push(['path',{d:'M'+(x+radius)+' '+(y-2.5)+'H'+end+'V'+(y+2.5)+'H'+(x+radius)+
      'A'+radius+' 2.5 0 0 1 '+(x+radius)+' '+(y-2.5)+'Z',fill:'Progress top'}]);
    else artwork.push(['rect',{x,y:y-2.5,width:progress,height:5,rx:cloud?0:radius,fill:'Progress top'}]);
  }
  if(thumb)artwork.push(['circle',{cx:x+progress,cy:y,r:5,fill:'Thumb top',stroke:'Thumb outline'}]);
  if(label)artwork.push(['text',{x:width/2,y:7.5,'font-size':8,'text-anchor':'middle',
    'dominant-baseline':'central',fill:'Text color'},{field:'Label'}]);
  return artwork;
}
export const mobileProgressFamily={
  slug:'ios6',name:'Mobile forms',fitLongSide:true,fieldOptions:{Position:{type:'number'}},
  renderArtwork:Object.fromEntries(variants.map(([key,,w,h,position])=>[key,p=>render(key,w,h,position,p)])),
  rows:variants.map(([key,name,w,h,position])=>{
    const gradients=key==='download'?download:key==='slider'?[...normal,['Thumb top','#ffffff','Thumb bottom','#444444']]:
      key==='cloud-progress'?[]:normal;
    const fields=[['Position',String(position)],...gradients.flatMap(([a,av,b,bv])=>[[a,av],[b,bv]])];
    if(key==='cloud-progress')fields.push(['Track top','#5c6e86'],['Progress top','#8ad155']);
    if(key==='slider')fields.push(['Thumb outline','#999999']);
    if(key==='download')fields.push(['Label','Downloading 2 of 6'],['Text color','#ffffff']);
    return [key,name,'mobile wireframe '+name,null,null,w,h,[[0,.5],[1,.5]],fields,
      render(key,w,h,position),gradients.length?gradients.map(([a,,b])=>[a,b,'south']):null];
  })
};
