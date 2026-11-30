// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · iOS UI segmented bars.
const variants=[
  ['button-bar','Horizontal button bar',164,12.5,0,['Item 1','Item 2','Item 3','Item 4']],
  ['select-two','Select Bar',165,27,75,['Select','Select All']],
  ['select-three','Select Bar (2)',165,27,50,['Select','Select All','Paste']]
];
const captionField=i=>'Caption '+(i+1);
function segmentedArtwork(width,height,field,captions,scale){
  const line={fill:'none',stroke:'Line color','stroke-width':field?2:1};
  const artwork=field?[
    ['path',{d:'M115 27H5A5 5 0 0 1 0 22V5A5 5 0 0 1 5 0H160A5 5 0 0 1 165 5V22A5 5 0 0 1 160 27H125L120 32Z',
      fill:'Fill color',stroke:'Line color','stroke-width':2}],
    ...Array.from({length:Math.floor(144/field)},(_,i)=>['path',{d:'M'+((i+1)*field)+' 0V27',...line}]),
    ['path',{d:'M145 0V27',...line}],
    ['path',{d:'M152 9L160 13.5L152 18Z',fill:'Line color'}]
  ]:[
    ['rect',{width,height,rx:3,fill:'Fill color',stroke:'Line color'}],
    ['rect',{x:41,width:41,height,fill:'Line color'}],
    ['path',{d:'M41 0V12.5 M82 0V12.5 M123 0V12.5',...line}]
  ];
  captions.forEach((_,i)=>artwork.push(['text',{
    x:(i+.5)*(field||41),y:height/2,'font-size':field===75?12:field?10:6,
    'dominant-baseline':'central','text-anchor':'middle',
    fill:field||i===1?'Selected text color':'Text color'
  },{field:captionField(i)}]));
  return artwork.map(([tag,attrs,content])=>[tag,{...attrs,transform:'scale('+scale+')'},content]);
}
export const iosSegmentedFamily={
  slug:'ios-ui-segmented',name:'Mobile forms',fitLongSide:true,minScale:1,
  rows:variants.map(([key,name,width,height,field,captions])=>{
    const scale=Math.max(1,24/height);
    return [key,name,'mobile wireframe segmented '+name,null,null,width*scale,field?32:height*scale,[[0,.5],[1,.5]],
      [...captions.map((value,i)=>[captionField(i),value]),['Fill color',field?'#222222':'#ffffff'],
        ['Line color',field?'#ffffff':'#0080f0'],['Selected text color','#ffffff'],...(field?[]:[['Text color','#222222']])],
      segmentedArtwork(width,height,field,captions,scale)];
  })
};
