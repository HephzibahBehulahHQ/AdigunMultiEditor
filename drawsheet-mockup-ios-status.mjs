// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · iOS UI app bars.
const fields=[['Carrier','CARRIER'],['Time','11:55PM'],['Battery','98%'],
  ['Fill color','#ffffff'],['Glyph color','#222222'],['Text color','#aaaaaa']];
const scale='scale(1.6)';
function appBar(width){
  const dots=[6.5,10.5,14.5,18.5,22.5].map(cx=>['circle',{cx,cy:7.5,r:1.5,fill:'Glyph color',transform:scale}]);
  const trailing=scale+' translate('+width+' 7.5)';
  const labels=[['Carrier',26,4,'start'],['Time',width/2-5,8,'middle'],['Battery',width-19,6,'end']];
  return [
    ['rect',{width,height:15,fill:'Fill color',transform:scale}],...dots,
    ['circle',{cx:55,cy:10.5,r:1,fill:'Glyph color',transform:scale}],
    ['path',{d:'M52 8.5A3.5 3.5 0 0 1 58 8.5 M50 6.5A6 6 0 0 1 60 6.5',
      stroke:'Glyph color','stroke-width':2,fill:'none',transform:scale}],
    ['path',{d:'M-44 -2.5L-36 2.5L-40 5V-5L-36 -2.5L-44 2.5 M-20 -3H-5V-1H-3.5V1H-5V3H-20Z',
      stroke:'Glyph color',fill:'none',transform:trailing}],
    ['rect',{x:-19,y:-2,width:13,height:4,fill:'Glyph color',transform:trailing}],
    ...labels.map(([field,x,size,anchor])=>['text',{
      x,y:9.5,'font-size':size,'text-anchor':anchor,fill:'Text color',transform:scale
    },{field}])
  ];
}
export const iosStatusFamily={
  slug:'ios-ui-status',name:'Mobile forms',fitLongSide:true,minScale:1,
  rows:[['portrait',175],['landscape',280]].map(([orientation,width])=>[
    'app-bar-'+orientation,'App Bar ('+orientation+')','mobile wireframe app status bar '+orientation,
    null,null,width*1.6,24,[[0,.5],[1,.5]],fields,appBar(width)
  ])
};
