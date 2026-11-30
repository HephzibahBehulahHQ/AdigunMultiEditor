// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Misc pins.
const variants=[
  ['green','#00dd00','#004400','#006600'],['red','#dd0000','#440000','#660000'],
  ['blue','#ccccff','#0000ff','#000066'],['yellow','#ffff00','#888800','#999900'],
  ['orange','#ffa500','#885000','#997000']
];
const artwork=[
  ['path',{d:'M5 10V25',fill:'none',stroke:'Stem color','stroke-width':3}],
  ['ellipse',{cx:5,cy:5,rx:5,ry:5,fill:'Head color',stroke:'Outline color','stroke-width':2,opacity:.9}],
  ['ellipse',{cx:3.5,cy:3.5,rx:1.5,ry:1.5,fill:'Highlight',opacity:.5}]
];
export const mockupPinFamily={
  slug:'misc',name:'Miscellaneous',fitLongSide:true,
  rows:variants.map(([color,head,shade,outline])=>[
    'pin-'+color,'Pin ('+color+')','mockup pin '+color,null,null,10,25,[[.5,0],[.5,1]],
    [['Head color',head],['Shade',shade],['Outline color',outline],['Highlight','#ffffff'],['Stem color','#666666']],
    artwork,['Head color','Shade','south']
  ])
};

const mobileArtwork=[
  ['rect',{width:10,height:25,fill:'transparent'}],
  ['path',{d:'M5 10V25',fill:'none',stroke:'Stem color','stroke-width':1.5}],
  ['ellipse',{cx:5,cy:5,rx:5,ry:5,fill:'Head color',stroke:'Outline color',opacity:.9}],
  ['ellipse',{cx:3.5,cy:3,rx:1.5,ry:1.5,fill:'Highlight',opacity:.5}]
];
export const mobilePinFamily={
  ...mockupPinFamily,slug:'ios6',name:'Mobile icons',
  rows:mockupPinFamily.rows.map(row=>{
    const mobile=[...row];
    mobile[2]='mobile wireframe '+row[1];
    mobile[9]=mobileArtwork;
    return mobile;
  })
};
