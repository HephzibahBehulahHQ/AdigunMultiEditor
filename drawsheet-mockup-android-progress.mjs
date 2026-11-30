// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android progress and quickscroll.
const controls=[
 ['progress-bar','Progress Bar',185,5,'progress'],
 ['scrubber-disabled','Progress Scrubber Disabled',185,16,'disabled'],
 ['scrubber-focused','Progress Scrubber Focused',185,16,'focused'],
 ['scrubber-pressed','Progress Scrubber Pressed',185,16,'pressed'],
 ['quickscroll-wide','Quickscroll (Wide)',58,320,'wide'],
 ['quickscroll-narrow','Quickscroll (Narrow)',6,320,'narrow']
];
const percent=(value,fallback)=>{
 const number=value==null||value===''?fallback:Number(value);
 return Number.isFinite(number)?Math.max(0,Math.min(100,number)):fallback;
};
function drawControl(width,height,kind,properties){
 const art=[['rect',{width,height,fill:'transparent'}]];
 if(kind==='wide'||kind==='narrow'){
  const wide=kind==='wide',inset=wide?20:10;
  const y=Math.max(inset,Math.min(height-inset,height*percent(properties?.Position,50)/100));
  const x=wide?width-3:width/2;
  art.push(['path',{d:'M'+x+' 0V'+height,stroke:'#cccccc'}],
   ['rect',{x:x-3,y:y-10,width:6,height:20,rx:1,fill:'Accent color',stroke:'Thumb outline'}]);
  if(wide){
   const base=width-18;
   art.push(['rect',{y:y-20,width:base,height:40,fill:'#cccccc'}],
    ['path',{d:'M'+base+' '+(y-20)+'L'+(width-6)+' '+y+'L'+base+' '+(y+20)+'Z',fill:'#666666'}],
    ['text',{x:base/2,y,fill:'#000000','font-family':'Arial','font-size':12,
     'text-anchor':'middle','dominant-baseline':'central'},{field:'Caption'}]);
  }
  return art;
 }
 const y=height/2,x=width*percent(properties?.Progress,kind==='progress'?60:30)/100;
 const track=(end,stroke,opacity=1)=>['path',{d:'M0 '+y+'H'+end,fill:'none',stroke,opacity}];
 art.push(track(width,'#444444'));
 if(kind==='progress'){
  const buffered=Math.max(x,width*percent(properties?.Buffered,80)/100);
  art.push(track(buffered,'Accent color'),track(buffered,'#000000',.2),track(x,'Accent color'));
 }else{
  const radius=Math.min(height,width*.1)/2;
  art.push(['circle',{cx:x,cy:y,r:radius,fill:kind==='disabled'?'#666666':'Accent color',
   opacity:kind==='focused'?.75:.5,stroke:kind==='pressed'?'Accent color':'none'}]);
  if(kind!=='disabled')art.push(track(x,'Accent color'));
  art.push(['circle',{cx:x,cy:y,r:radius/4,fill:'Accent color'}]);
 }
 return art;
}
const range={type:'number',min:0,max:100};
export const androidProgressFamily={
 slug:'android-progress',name:'Android progress and scrolling',minScale:1,fitLongSide:true,
 fieldOptions:{Progress:range,Buffered:range,Position:range},
 renderArtwork:Object.fromEntries(controls.map(([key,,width,height,kind])=>[key,p=>drawControl(width,height,kind,p)])),
 rows:controls.map(([key,name,width,height,kind])=>{
  const scroll=height>width;
  const fields=[['Accent color','#33b5e5']];
  if(scroll){
   fields.push(['Position',50],['Thumb outline','#66d5f5']);
   if(kind==='wide')fields.push(['Caption','Aa']);
  }else{
   fields.push(['Progress',kind==='progress'?60:30]);
   if(kind==='progress')fields.push(['Buffered',80]);
  }
  return [key,name,'Android '+name,null,null,width,height,scroll?[[.5,0],[.5,1]]:[[0,.5],[1,.5]],fields,
   drawControl(width,height,kind)];
 })
};
