// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile screen controls.
const outline={fill:'Fill color',stroke:'Line color'};
const gradient=['Gloss top','Gloss bottom','south',undefined,[.8,.1]];
const appearance=[['Fill color','#000000'],['Text color','#ffffff'],['Gloss top','#ffffff'],['Gloss bottom','#ffffff']];
const caption=(x,y,size)=>['text',{x,y,'font-size':size,'text-anchor':'middle','dominant-baseline':'central',fill:'Text color'},{field:'Text'}];
const header=[['rect',{width:174,height:25,...outline}],['rect',{width:174,height:12.5,fill:'Gloss top'}],caption(87,12.5,10)];
const bubbleTop='M0 5A5 5 0 0 1 5 0H35A5 5 0 0 1 40 5';
function copy(area,properties){
  const value=Number(properties?.['Area opacity']??30);
  const opacity=Math.min(100,Math.max(0,Number.isFinite(value)?value:30))/100;
  const transform=area?'translate(10 0)':undefined;
  return [
    ...(area?[['rect',{y:27.5,width:60,height:52.5,fill:'Area color',opacity}]]:[]),
    ['path',{d:bubbleTop+'V15A5 5 0 0 1 35 20H27.5L20 27.5L12.5 20H5A5 5 0 0 1 0 15Z',transform,...outline}],
    ['path',{d:bubbleTop+'V10H0Z',transform,fill:'Gloss top'}],
    caption(area?30:20,10,9)
  ];
}
function grid(properties){
  const count=key=>Math.min(1000,Math.max(1,Math.trunc(Number(properties?.[key])||3)));
  const columns=count('Columns'),rows=count('Rows');
  const width=150/(columns*1.5-.5),height=150/(rows*1.5-.5);
  return Array.from({length:Math.min(1000,columns*rows)},(_,i)=>{
    const x=Math.floor(i/rows)*width*1.5,y=i%rows*height*1.5;
    return [
      ['rect',{x,y,width,height,...outline}],
      ['path',{d:'M'+x+' '+y+'l'+width+' '+height+'m0 '+(-height)+'l'+(-width)+' '+height,fill:'none',stroke:'Line color'}]
    ];
  }).flat();
}
const ends=[[0,.5],[1,.5]],around=[[.5,0],[1,.5],[.5,1],[0,.5]];
const menuFields=[['Text','Copy'],['Line color','#000000'],...appearance];
export const mobileScreenFamily={
  slug:'ios6',name:'Mobile forms',fitLongSide:true,minScale:1,
  fieldOptions:Object.fromEntries(['Columns','Rows','Area opacity'].map(field=>[field,{type:'number'}])),
  renderArtwork:{'copy-area':p=>copy(true,p),'icon-grid':grid},
  rows:[
    ['screen-name','Screen name bar','mobile screen title',null,null,174,25,ends,
      [['Text','Screen Name'],['Line color','none'],...appearance],header,gradient],
    ['copy','Copy','mobile copy menu',null,null,40,27.5,ends,menuFields,copy(false),gradient],
    ['copy-area','Copy Area','mobile copy selection area',null,null,60,80,around,
      [...menuFields,['Area color','#2266ff'],['Area opacity','30']],copy(true),gradient],
    ['icon-grid','Icon grid','mobile screen icon grid',null,null,150,150,around,
      [['Columns','3'],['Rows','3'],['Fill color','#ffffff'],['Line color','#000000']],grid()]
  ]
};
