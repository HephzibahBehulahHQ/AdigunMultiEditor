// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android menus and contact badges.
const anchors=[[0,.5],[1,.5]];
const menuThemes=[
 ['dark','#444444','#888888','#ffffff'],
 ['bright','#ffffff','#eeeeee','#333333']
];
const menuFamily={
 slug:'android-menus',name:'Android menus',fitLongSide:true,minScale:1,
 rows:menuThemes.map(([theme,fill,line,ink])=>{
  const name='Menu bar ('+theme+')';
  const fields=[['Fill color',fill],['Line color',line],['Text color',ink]];
  const artwork=[['rect',{width:185,height:50,fill:'Fill color',stroke:'Line color'}]];
  for(let row=0;row<4;row++){
   const y=row*12.5;
   const field='Menu Item '+(row+1);
   fields.push([field,field]);
   if(row)artwork.push(['path',{d:'M0 '+y+'H185',stroke:'Line color'}]);
   artwork.push(['text',{x:12,y:y+6.25,fill:'Text color','font-family':'Arial','font-size':8,
    'dominant-baseline':'central'},{field}]);
  }
  return [theme,name,'Android '+name,null,null,185,50,anchors,fields,artwork];
 })
};
// DrawSheet uses the same focused glyph for all six source entries.
const badgeFamily={
 slug:'android-contact-badges',name:'Android contact badges',fitLongSide:true,minScale:1,
 rows:['Focused','Normal','Pressed'].flatMap(state=>[40,60].map(size=>{
  const name='Contact Badge '+state+' ('+size+')';
  const transform='scale('+size/100+')';
  const fields=[['Fill color','#2d5462'],['Line color','#2f7d9a'],['Glyph color','#3c6373'],['Accent color','#33b5e5']];
  const artwork=[
   ['rect',{width:size,height:size,fill:'Fill color',stroke:'Line color'}],
   ['path',{d:'M10 100A30 30 0 0 1 35 70A35 35 0 0 0 65 70A30 30 0 0 1 90 100Z',transform,fill:'Glyph color'}],
   ['circle',{cx:50,cy:40,r:29,transform,fill:'Glyph color'}],
   ['path',{d:'M30 50H70A22 22 0 0 1 30 50Z',transform,fill:'Fill color'}],
   ['path',{d:'M80 100L100 80V100Z',transform,fill:'Accent color'}]
  ];
  return [state.toLowerCase()+'-'+size,name,'Android '+name,null,null,size,size,anchors,fields,artwork];
 }))
};
export const androidMenuFamilies=[menuFamily,badgeFamily];
