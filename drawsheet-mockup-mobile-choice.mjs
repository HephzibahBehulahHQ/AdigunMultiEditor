// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile selection wireframes.
const rows=[1,2,3,4];
const variants=[['mobile-radio','Radio buttons','Option',true],['mobile-checkbox','Checkboxes','Setting',false]];
function choices(prefix,radio,properties){
  const artwork=[['rect',{width:165,height:50,rx:3,fill:'Fill color',stroke:'Line color'}]];
  for(const row of rows){
    const y=(row-.5)*12.5;
    const selected=String(properties?.['Selected '+row]??(row===3?'1':'0'))==='1';
    const paint={fill:selected?'Selected color':'Unselected color',stroke:'Line color','stroke-width':.65};
    artwork.push(radio?['circle',{cx:5.5,cy:y,r:2.5,...paint}]:
      ['rect',{x:3,y:y-2.5,width:5,height:5,...paint}]);
    if(selected&&!radio)artwork.push(['path',{d:'M7 '+(y-1.5)+'L5 '+(y+1.5)+'L4.25 '+(y+.5),
      fill:'none',stroke:'Line color','stroke-width':.65}]);
    artwork.push(['text',{x:10,y,fill:'Text color','font-size':8,'dominant-baseline':'central'},{field:prefix+' '+row}]);
  }
  return artwork;
}
export const mockupMobileChoiceFamily={
  slug:'ios6',name:'Mobile forms',
  fieldOptions:Object.fromEntries(rows.map(row=>['Selected '+row,{type:'choice',choices:{0:'No',1:'Yes'}}])),
  renderArtwork:Object.fromEntries(variants.map(([key,,prefix,radio])=>[key,p=>choices(prefix,radio,p)])),
  rows:variants.map(([key,name,prefix,radio])=>[
    key,name,'mobile wireframe '+name,null,null,165,50,[[0,.5],[1,.5]],
    [['Fill color','#ffffff'],['Line color','#666666'],['Text color','#666666'],
      ['Selected color',radio?'#444444':'#999999'],['Unselected color','#dddddd'],
      ...rows.flatMap(row=>[[prefix+' '+row,prefix+' '+row],['Selected '+row,row===3?'1':'0']])],
    choices(prefix,radio)
  ])
};
