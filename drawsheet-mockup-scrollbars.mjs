// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Navigation scrollbars.
const length=200, thickness=20, handleWidth=60;
const fields=[['Position','20'],['Control fill','#99ddff'],['Control stroke','none'],
  ['Track fill','#ffffff'],['Track stroke','#999999']];
const variants=[
  ['scroll-horizontal','Horizontal Scroll Bar',false],
  ['scroll-vertical','Vertical Scroll Bar',true]
];

function scrollbar(vertical,properties){
  const input=Number(properties?.Position??20);
  const position=Math.min(100,Math.max(0,Number.isFinite(input)?input:20))/100;
  const transform=vertical?'translate(0 200) rotate(-90)':undefined;
  const outline={stroke:'Track stroke','stroke-width':1,transform};
  const control={fill:'Control fill',stroke:'Control stroke','stroke-width':1,transform};
  return [
    ['rect',{width:length,height:thickness,fill:'Track fill',...outline}],
    ['path',{d:'M20 0V20M180 0V20',fill:'none',...outline}],
    ['path',{d:'M4 10L16 4V16ZM196 10L184 4V16Z',...control}],
    ['rect',{x:20+(length-40-handleWidth)*position,y:3,width:handleWidth,height:14,rx:5,...control}]
  ];
}
const renderArtwork=Object.fromEntries(variants.map(([key,,vertical])=>[key,properties=>scrollbar(vertical,properties)]));
export const mockupScrollbarFamily={
  slug:'navigation',name:'Navigation',fitLongSide:true,minScale:1,renderArtwork,fieldOptions:{Position:{type:'number'}},
  rows:variants.map(([key,name,vertical])=>[
    key,name,'mockup navigation '+name,null,null,vertical?thickness:length,vertical?length:thickness,
    vertical?[[.5,0],[.5,1]]:[[0,.5],[1,.5]],fields,scrollbar(vertical)
  ])
};
