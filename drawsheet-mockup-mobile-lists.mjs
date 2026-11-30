// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile button lists.
const variants=[['button-list','Button bar',50,8,'#666666',145,5,1],['button-list-large','Button bar (2)',80,12,'#999999',140,12,3]];
const items=Array.from({length:4},(_,i)=>'Item '+(i+1));
const gradient=['Selection top','Selection bottom','south'];
function list(height,size,arrowX,arrowHeight,arrowWidth,properties){
  const active=Math.max(0,Math.min(4,Number.parseInt(properties?.['Selected row']??'2',10)||0));
  const h=height/4;
  const artwork=[['rect',{width:165,height,rx:5,fill:'Fill color',stroke:'Line color'}]];
  for(const [i,field] of items.entries()){
    const y=i*h,center=y+h/2,selected=i+1===active;
    if(selected){
      const d=i===0?'M0 5Q0 0 5 0H160Q165 0 165 5V'+h+'H0Z':
        i===3?'M0 '+y+'H165V'+(height-5)+'Q165 '+height+' 160 '+height+'H5Q0 '+height+' 0 '+(height-5)+'Z':
        'M0 '+y+'H165V'+(y+h)+'H0Z';
      artwork.push(['path',{d,fill:'Selection top',stroke:'Line color'}]);
    }else if(i)artwork.push(['path',{d:'M0 '+y+'H165',fill:'none',stroke:'Line color'}]);
    artwork.push(['text',{x:10,y:center,'font-size':size,'dominant-baseline':'central',
      fill:selected?'Selected text color':'Text color'},{field}]);
    artwork.push(['path',{d:'M'+arrowX+' '+(center-arrowHeight/2)+'l6 '+arrowHeight/2+' -6 '+arrowHeight/2,
      fill:'none',stroke:'Arrow color','stroke-width':arrowWidth}]);
  }
  return artwork;
}
const renderer=([,,height,size,,x,h,w])=>properties=>list(height,size,x,h,w,properties);
export const mobileListFamily={
  slug:'ios6',name:'Mobile forms',
  fieldOptions:{'Selected row':{type:'choice',choices:{0:'None',1:'1',2:'2',3:'3',4:'4'}}},
  renderArtwork:Object.fromEntries(variants.map(variant=>[variant[0],renderer(variant)])),
  rows:variants.map(variant=>{
    const [key,name,height,,color]=variant;
    return [key,name,'mobile wireframe button list',null,null,165,height,[[.5,0],[.5,1]],
      [...items.map(field=>[field,field]),['Selected row','2'],['Fill color','#ffffff'],['Line color','#c4c4c4'],
        ['Text color',color],['Selected text color','#ffffff'],['Arrow color','#c4c4c4'],
        ['Selection top','#5d7585'],['Selection bottom','#008cff']],
      renderer(variant)(),gradient];
  })
};

const groupWidth=165,groupHeight=12.5,segment=groupWidth/4;
const groupPaint={fill:'Fill color',stroke:'Line color'};
function buttonGroup(properties){
  const selected=Math.max(0,Math.min(4,Number.parseInt(properties?.['Selected button']??'2',10)||0));
  return [
    ['rect',{width:groupWidth,height:groupHeight,rx:3,...groupPaint}],
    ...(selected?[['rect',{x:segment*(selected-1),y:0,width:segment,height:groupHeight,
      rx:selected===1||selected===4?3:0,fill:'Selection top',stroke:'Line color'}]]:[]),
    ...items.flatMap((field,i)=>[
      ...(i?[['path',{d:'M'+segment*i+' 0V'+groupHeight,fill:'none',stroke:'Line color'}]]:[]),
      ['text',{x:segment*(i+.5),y:groupHeight/2,'font-size':8,'text-anchor':'middle',
        'dominant-baseline':'central',fill:i+1===selected?'Selected text color':'Text color'},{field}]
    ])
  ];
}
export const mobileButtonGroupFamily={
  slug:'ios6',name:'Mobile forms',fitLongSide:true,minScale:1,
  fieldOptions:{'Selected button':mobileListFamily.fieldOptions['Selected row']},
  renderArtwork:{'horizontal-button-group':buttonGroup},
  rows:[['horizontal-button-group','Button group, horizontal','mobile wireframe horizontal button group',null,null,
    groupWidth,groupHeight,[[0,.5],[1,.5]],
    [...items.map(field=>[field,field]),['Selected button','2'],['Fill color','#ffffff'],['Line color','#444444'],
      ['Text color','#999999'],['Selected text color','#ffffff'],['Selection top','#5d7585'],['Selection bottom','#008cff']],
    buttonGroup(),gradient]]
};
