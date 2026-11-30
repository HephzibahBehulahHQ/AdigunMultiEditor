 // DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup tabs.
const variants=[['tab-horizontal','Horizontal Tab Bar',400,200],['tab-vertical','Vertical Tab Bar',400,200],['wedge-bar','Wedge Bar',230,30]];
const tabs=['Tab 1','Tab 2','Tab 3'];
const fields=[...tabs.map(label=>[label,label]),['Selected tab','2'],['Fill color','#ffffff'],['Line color','#666666'],
  ['Active color','#008cff'],['Text color','#666666'],['Active text color','#ffffff']];
const box=(x,y,width,height,paint)=>['rect',{x,y,width,height,...paint}];
const normal={fill:'Fill color',stroke:'Line color'}, accent={fill:'Active color',stroke:'Active color'};
function artworkFor(key,properties){
  const selected=Math.min(3,Math.max(1,Math.trunc(Number(properties?.['Selected tab'])||2)));
  const vertical=key==='tab-vertical',wedge=key==='wedge-bar';
  const artwork=wedge?[]:[vertical?box(67,0,333,200,normal):box(0,32,400,168,normal)];
  for(const [i,field] of tabs.entries()){
    const x=wedge?10+i*75:vertical?0:10+i*65,y=vertical?10+i*30:0;
    const active=i+1===selected,paint=active?accent:normal;
    artwork.push(wedge?['path',{d:'M'+x+' 30V0H'+(x+70)+'V30',...paint}]:box(x,y,60,25,paint));
    artwork.push(['text',{x:x+(wedge?5:30),y:y+(wedge?15:12.5),'font-size':17,
      'dominant-baseline':'central','text-anchor':wedge?'start':'middle',fill:active?'Active text color':'Text color'},{field}]);
  }
  if(!wedge)artwork.push(vertical?box(60,0,7,200,accent):box(0,25,400,7,accent));
  return artwork;
}
const fieldOptions={'Selected tab':{type:'choice',choices:{1:'Tab 1',2:'Tab 2',3:'Tab 3'}}};
export const mockupTabFamilies=variants.map(([key,title,width,height])=>{
  const forms=key==='wedge-bar';
  return {
    slug:forms?'forms':'containers',name:forms?'Forms':'Containers',fitLongSide:true,minScale:1,fieldOptions,
    renderArtwork:{[key]:properties=>artworkFor(key,properties)},
    rows:[[key,title,'mockup tabs '+title,null,null,width,height,[[0,.5],[1,.5]],fields,artworkFor(key)]]
  };
});
