// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Video Player.
const path=(d,stroke,fill='none')=>['path',{d,stroke,fill,'stroke-width':1}];
const icons=[
  path('M9 180.5L18 185L9 189.5Z','Control color','Control color'),
  path('M31.5 182L34.5 182L39 177.5L39 192.5L34.5 188L31.5 188Z','Control color','Control color'),
  path('M42 180.5A6 9 0 0 1 42 189.5M42.75 177.5A6.75 10.5 0 0 1 42.75 192.5','Control color'),
  path('M264 182L264 179L268.5 179M264 188L264 191L268.5 191M288 182L288 179L283.5 179M288 188L288 191L283.5 191','Control color')
];
function videoArtwork(properties){
  const value=Number(properties?.Position??20);
  const x=8+284*Math.min(100,Math.max(0,Number.isFinite(value)?value:20))/100;
  return [
    path('M0 0H300V200H0Z','Line color','Fill color'),...icons,
    path('M0 170H'+x,'Progress color'),path('M'+x+' 170H300','Control color'),
    ...[8,4].map(r=>['circle',{cx:x,cy:170,r,fill:'Fill color',stroke:'Line color','stroke-width':r/8}])
  ];
}
export const mockupVideoFamily={
  slug:'containers',name:'Containers',minScale:1,renderArtwork:{'video-player':videoArtwork},
  fieldOptions:{Position:{type:'number'}},
  rows:[['video-player','Video Player','mockup video player playback',null,null,300,200,
    [[.5,0],[1,.5],[.5,1],[0,.5]],
    [['Fill color','#ffffff'],['Line color','#666666'],['Progress color','#008cff'],['Control color','#c4c4c4'],['Position','20']],
    videoArtwork()]]
};
