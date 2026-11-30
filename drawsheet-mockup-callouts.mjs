// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Text callouts.
const directions=['NW','NE','SW','SE'];
function callout(initial,properties){
  const requested=String(properties?.Direction??initial).trim().toUpperCase();
  const direction=directions.includes(requested)?requested:initial;
  const left=direction.endsWith('W'),top=direction.startsWith('N');
  const start=left?0:200,ledge=left?70:130;
  const style=String(properties?.Style??'Line').trim().toLowerCase();
  const boxed=style==='rectangle'||style==='rounded rectangle';
  const artwork=[];
  if(boxed)artwork.push(['rect',{x:left?0:130,y:top?0:74.5,width:70,height:25.5,
    rx:style==='rectangle'?0:6.375,fill:'Fill color',stroke:'Line color'}]);
  const d=boxed
    ? 'M'+(left?35:165)+' '+(top?25.5:74.5)+'L'+(200-start)+' '+(top?100:0)
    : 'M'+start+' '+(top?25.5:100)+'H'+ledge+'L'+(200-start)+' '+(top?100:0);
  artwork.push(['path',{d,fill:'none',stroke:'Line color'}]);
  artwork.push(['text',{x:boxed?(left?35:165):(left?4:196),y:top?12.75:87.25,fill:'Text color',
    'font-size':17,'dominant-baseline':'central','text-anchor':boxed?'middle':left?'start':'end'},{field:'Text'}]);
  return artwork;
}
const key=direction=>'callout-'+direction.toLowerCase();
export const mockupCalloutFamily={
  slug:'text',name:'Text',minScale:1,
  fieldOptions:{Direction:{type:'choice',choices:Object.fromEntries(directions.map(d=>[d,d]))},
    Style:{type:'choice',choices:{Line:'Line',Rectangle:'Rectangle','Rounded Rectangle':'Rounded Rectangle'}}},
  renderArtwork:Object.fromEntries(directions.map(direction=>[key(direction),properties=>callout(direction,properties)])),
  rows:directions.map(direction=>[
    key(direction),'Callout ('+direction+')','mockup text callout',null,null,200,100,
    [[0,0],[1,0],[1,1],[0,1]],
    [['Direction',direction],['Style','Line'],['Text','Callout'],['Fill color','#ffffff'],
      ['Line color','#666666'],['Text color','#666666']],callout(direction)
  ])
};
