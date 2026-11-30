// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android selection controls.
const variants=[
 ['checkboxes','Checkboxes','Setting'],
 ['radio-buttons','Radio buttons','Option']
];
const rows=[1,2,3,4];
const defaultSelection=row=>row===3?'1':'0';
function drawRows(prefix,radio,properties){
 const artwork=[['rect',{width:165,height:50,fill:'Fill color','pointer-events':'all'}]];
 for(const row of rows){
  const middle=(row-.5)*12.5,y=middle-.25;
  const selected=String(properties?.['Selected '+row]??defaultSelection(row))==='1';
  const outline={fill:'none',stroke:'Line color','stroke-width':1};
  if(radio)artwork.push(['circle',{cx:5,cy:y,r:2.5,...outline,fill:selected?'Text color':'none'}]);
  else{
   artwork.push(['rect',{x:2.5,y:y-2.5,width:5,height:5,...outline}]);
   if(selected)artwork.push(['path',{d:'M6.5 '+(y-1.5)+'L4.5 '+(y+1.5)+'L3.75 '+(y+.5),...outline}]);
  }
  artwork.push(['text',{x:12,y:middle,fill:'Text color','font-size':8,'font-family':'Arial, sans-serif',
   'dominant-baseline':'central'},{field:prefix+' '+row}]);
 }
 return artwork;
}
export const androidSelectionFamily={
 slug:'android-selection',name:'Android selection',minScale:1,fitLongSide:true,
 fieldOptions:Object.fromEntries(rows.map(row=>['Selected '+row,{type:'choice',choices:{0:'No',1:'Yes'}}])),
 renderArtwork:Object.fromEntries(variants.map(([key,,prefix])=>[key,p=>drawRows(prefix,key==='radio-buttons',p)])),
 rows:variants.map(([key,name,prefix])=>[
  key,name,'Android '+name,null,null,165,50,[[0,.5],[1,.5]],
  [['Fill color','none'],['Line color','#33b5e5'],['Text color','#33b5e5'],
   ...rows.flatMap(row=>[[prefix+' '+row,prefix+' '+row],['Selected '+row,defaultSelection(row)]])],
  drawRows(prefix,key==='radio-buttons')
 ])
};
