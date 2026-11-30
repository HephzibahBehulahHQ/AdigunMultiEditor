// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Misc rulers.
const length=350, thickness=30;
const fields=[['Major tick spacing','100'],['Unit value','1'],['Fill color','#ffffff'],['Line color','#999999']];

function rulerArtwork(vertical,facing,properties){
  const setting=Number(properties?.['Major tick spacing']??100);
  const spacing=Math.max(1,(Number.isFinite(setting)?setting:100)/10);
  const unit=Number(properties?.['Unit value']??1);
  const sign=facing==='down'?1:-1;
  const edge=sign===1?thickness:0;
  const transform=vertical?'translate(0 350) rotate(-90)':undefined;
  const line={stroke:'Line color','stroke-width':1};
  const artwork=[['rect',{width:length,height:thickness,fill:'Fill color',...line,transform}]];
  const ticks=[];
  for(let i=1;i*spacing<length;i++){
    const x=i*spacing,depth=i%10===0?10:i%5===0?6:4;
    ticks.push('M'+x+' '+(edge-sign*depth)+'v'+(sign*depth));
    const label=i*Math.round(100*unit)/1000;
    if(i%10===0&&Number.isFinite(label)&&label!==0){
      artwork.push(['text',{x,y:(thickness-sign*10)/2,'text-anchor':'middle',
        'dominant-baseline':'central','font-size':12,fill:'#666666',transform},String(label)]);
    }
  }
  artwork.push(['path',{d:ticks.join(' '),fill:'none',...line,transform}]);
  return artwork;
}

const variants=[false,true].flatMap(vertical=>['down','up'].map(facing=>{
  const orientation=vertical?'Vertical':'Horizontal';
  return {vertical, facing,key:orientation.toLowerCase()+'-'+facing,name:orientation+' Ruler ('+facing+')'};
}));
const renderArtwork=Object.fromEntries(variants.map(({vertical,facing,key})=>[
  key,properties=>rulerArtwork(vertical,facing,properties)
]));

export const mockupRulerFamily={
  slug:'misc',name:'Miscellaneous',fitLongSide:true,minScale:1,renderArtwork,
  fieldOptions:{'Major tick spacing':{type:'number'},'Unit value':{type:'number'}},
  rows:variants.map(({vertical,key,name})=>[
    key,name,'mockup ruler '+name,null,null,vertical?thickness:length,vertical?length:thickness,
    vertical?[[.5,0],[.5,1]]:[[0,.5],[1,.5]],fields,renderArtwork[key]()
  ])
};
