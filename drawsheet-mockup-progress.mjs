// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Misc progress and volume controls.
const speaker=[["path",{"d":"M226.25 11.25L228.75 11.25L232.5 7.5L232.5 22.5L228.75 18.75L226.25 18.75Z","fill":"Fill color","stroke":"none","stroke-width":1,"stroke-linecap":"butt","stroke-linejoin":"miter"}],["path",{"d":"M235 11.25A5 7.5 0 0 1 235 18.75M235.625 8.75A5.625 8.75 0 0 1 235.625 21.25M237.5 7.5A6.25 10 0 0 1 237.5 22.5","fill":"Fill color","stroke":"Line color","stroke-width":1,"stroke-linecap":"butt","stroke-linejoin":"miter"}]];

const controls = [
  ['progress','Progress Bar',200,20,200,10,'#99ddff','none'],
  ['volume','Volume Slider',250,30,217.5,7.5,'#ddeeff','#999999']
];

function controlArtwork(width,height,trackHeight,line,withSpeaker,properties) {
  const input=Number(properties?.Position??80);
  const position=width*Math.max(0,Math.min(100,Number.isFinite(input)?input:80))/100;
  const center=height/2;
  const track={x:0,y:center-trackHeight/2,height:trackHeight,rx:5,stroke:line,'stroke-width':1};
  const artwork=[['rect',{...track,width,fill:'Fill color'}]];
  if(position>0)artwork.push(['rect',{...track,width:position,fill:'Progress color'}]);
  if(withSpeaker)artwork.push(['circle',{cx:position,cy:center,r:6.25,fill:'Progress color',stroke:'Line color','stroke-width':1}],...speaker);
  return artwork;
}

const renderArtwork=Object.fromEntries(controls.map(([key,, ,height,width,trackHeight])=>{
  const volume=key==='volume';
  return [key,properties=>controlArtwork(width,height,trackHeight,volume?'none':'Line color',volume,properties)];
}));

export const mockupProgressFamily={
  slug:'misc',name:'Miscellaneous',fitLongSide:true,minScale:1,renderArtwork,
  fieldOptions:{Position:{type:'number'}},
  rows:controls.map(([key,name,width,height,,,progress,line])=>[
    key,name,'mockup '+name,null,null,width,height,[[0,.5],[1,.5]],
    [['Fill color','#cccccc'],['Line color',line],['Progress color',progress],['Position','80']],
    renderArtwork[key]()
  ])
};
