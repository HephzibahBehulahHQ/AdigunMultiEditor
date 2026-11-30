// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · SAP architecture text elements.
const source=[
 {"label":"Big Title (L0)","width":120,"height":30,"autosize":true,"points":[],"text":{"Font":"Arial","Size":16,"Bold":true,"Alignment":"Left","Vertical":"Middle","Font Color":"#1d2d3e","Word Wrap":false}},
 {"label":"Big Name","width":100,"height":30,"autosize":true,"points":[[0,0.5],[0.5,0],[0.5,1],[1,0.5]],"text":{"Font":"Arial","Size":16,"Bold":true,"Alignment":"Center","Vertical":"Middle","Font Color":"#1D2D3E","Word Wrap":false}},
 {"label":"Medium Title","width":110,"height":30,"autosize":true,"points":[],"text":{"Font":"Arial","Size":14,"Bold":true,"Alignment":"Left","Vertical":"Middle","Font Color":"#1d2d3e","Word Wrap":false}},
 {"label":"Service Name","width":130,"height":30,"autosize":false,"points":[[0,0],[0,0.25],[0,0.5],[0,0.75],[0,1],[0.25,0],[0.25,1],[0.5,0],[0.5,1],[0.75,0],[0.75,1],[1,0],[1,0.25],[1,0.5],[1,0.75],[1,1]],"text":{"Font":"Arial","Size":14,"Bold":true,"Alignment":"Center","Vertical":"Top","Font Color":"#1d2d3e","Word Wrap":true}},
 {"label":"Long text","width":70,"height":30,"autosize":true,"points":[],"text":{"Font":"Arial","Size":12,"Bold":false,"Alignment":"Left","Vertical":"Middle","Font Color":"#1D2D3E","Word Wrap":false}},
 {"label":"Name","width":60,"height":30,"autosize":true,"points":[[0,0.5],[0.5,0],[0.5,1],[1,0.5]],"text":{"Font":"Arial","Size":12,"Bold":false,"Alignment":"Center","Vertical":"Middle","Font Color":"#1D2D3E","Word Wrap":false}},
 {"label":"Small descriptive Text","width":120,"height":30,"autosize":true,"points":[],"text":{"Font":"Arial","Size":10,"Bold":false,"Alignment":"Left","Vertical":"Middle","Font Color":"#556B82","Word Wrap":false}},
 {"label":"Label","width":50,"height":30,"autosize":true,"points":[[0,0.5],[0.5,0],[0.5,1],[1,0.5]],"text":{"Font":"Arial","Size":10,"Bold":false,"Alignment":"Center","Vertical":"Middle","Font Color":"#556B82","Word Wrap":false}},
 {"label":"Diagram Title","width":120,"height":30,"autosize":true,"points":[],"text":{"Font":"Arial","Size":16,"Bold":true,"Alignment":"Left","Vertical":"Middle","Font Color":"#0070f2","Word Wrap":false}}
];
export const sapTextFamily={
 namespace:'sap',slug:'text',name:'Text elements',discipline:'IT infrastructure',category:'SAP',
 manufacturer:'SAP',prefix:'SAP',package:'SAP architecture diagram',minScale:1,fitLongSide:true,
 fieldOptions:{Caption:{multiline:true,maximumLength:240},'Font size':{type:'number',min:8,max:72}},
 renderArtwork:Object.fromEntries(source.map(entry=>[id(entry.label),properties=>art(entry,properties)])),
 rows:source.map(entry=>[id(entry.label),entry.label,'SAP text '+entry.label,null,null,entry.width,entry.height,
  entry.points,[['Caption',entry.label],['Text color',entry.text['Font Color']],['Font size',entry.text.Size]],art(entry)])
};
function id(label){return label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}
function art({width,height,text},properties){
 const size=Number(properties?.['Font size']);
 const centered=text.Alignment==='Center';
 return [
  ['rect',{width,height,fill:'transparent','pointer-events':'all'}],
  ['text',{x:centered?width/2:0,y:text.Vertical==='Top'?0:height/2,fill:'Text color',
   'font-family':text.Font,'font-size':size>=8&&size<=72?size:text.Size,'font-weight':text.Bold?'bold':'normal',
   'text-anchor':centered?'middle':'start','dominant-baseline':text.Vertical==='Top'?'hanging':'central'},
   {field:'Caption',wrap:text['Word Wrap']?24:240}]
 ];
}
