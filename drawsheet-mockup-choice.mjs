// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Forms choice controls.
const variants=[
  ['checkbox','Checkbox',105,24,1,false,''],
  ['checkboxes','Checkboxes',150,120,4,false,'3'],
  ['radio','Radiobutton',105,24,1,true,'0'],
  ['radio-group','Radiobutton Group',150,120,4,true,'3']
];

function choiceArtwork(height,count,radio,initial,properties){
  const selected=radio
    ? [Number(properties?.Selected??initial)]
    : String(properties?.Checked??initial).split(',').map(Number);
  const artwork=[];
  for(let i=1;i<=count;i++){
    const y=(i-.5)*height/count,active=selected.includes(i);
    const paint={fill:active?'Active fill':'Inactive fill',stroke:active?'Active stroke':'Inactive stroke'};
    if(radio){
      artwork.push(['circle',{cx:7.5,cy:y,r:7.5,...paint}]);
      if(active)artwork.push(['circle',{cx:7.5,cy:y,r:4.5,fill:'Active stroke'}]);
    }else{
      artwork.push(['rect',{x:0,y:y-7.5,width:15,height:15,...paint}]);
      if(active)artwork.push(['path',{d:'M3 '+y+'l3 3 6 -6',fill:'none',stroke:'Active stroke','stroke-width':2}]);
    }
    artwork.push(['text',{x:19,y,'dominant-baseline':'central','font-size':17,fill:'Text color'},
      {field:(radio?'Setting ':'Option ')+i}]);
  }
  return artwork;
}

const renderArtwork=Object.fromEntries(variants.map(([key,,,height,count,radio,initial])=>[
  key,properties=>choiceArtwork(height,count,radio,initial,properties)
]));
const colors=[['Active fill','#aaaaaa'],['Inactive fill','#eeeeee'],['Active stroke','#444444'],
  ['Inactive stroke','#999999'],['Text color','#666666']];
export const mockupChoiceFamily={
  slug:'forms',name:'Forms',fitLongSide:true,minScale:1,renderArtwork,
  fieldOptions:{Selected:{type:'number'}},
  rows:variants.map(([key,name,width,height,count,radio,initial])=>{
    const labels=Array.from({length:count},(_,i)=>(radio?'Setting ':'Option ')+(i+1));
    return [key,name,'mockup form '+name,null,null,width,height,[[0,.5],[1,.5]],
      [...labels.map(label=>[label,label]),[radio?'Selected':'Checked',initial],...colors],renderArtwork[key]()];
  })
};
