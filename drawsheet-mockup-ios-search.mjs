// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · iOS UI search panels.
const variants=[
  ['labels','Labels','#f6f6f8'],
  ['search-box','Search Box','#e0e0e0','#ffffff','#e0e0e0'],
  ['search-box-two','Search Box (2)','#f6f6f6','#e4e4e4','#878789']
];
const caption=(field,x,size,fill,anchor)=>['text',{x,y:11,'font-size':size,fill,
  'text-anchor':anchor,'dominant-baseline':'central'},{field}];
const searchIcon={fill:'none',stroke:'Ink color','stroke-width':1,transform:'translate(65 7) scale(.06)'};
export const iosSearchFamily={
  slug:'ios-ui-search',name:'Mobile forms',fitLongSide:true,minScale:1,
  rows:variants.map(([key,name,fill,inset,ink])=>{
    const artwork=[['rect',{width:164,height:20,fill:'Fill color'}]];
    const fields=[['Fill color',fill]];
    if(inset){
      fields.push(['Inset color',inset],['Ink color',ink],['Caption 1','Search']);
      artwork.push(
        ['rect',{x:5,y:5,width:154,height:10,rx:3,fill:'Inset color'}],
        ['ellipse',{cx:40,cy:40,rx:40,ry:40,...searchIcon}],
        ['path',{d:'M68 68L100 100',...searchIcon}],
        caption('Caption 1',72,6,'Ink color','start')
      );
    }else{
      fields.push(['Caption 1','Label'],['Caption 2','Label'],['Text color','#222222'],['Accent color','#0080f0']);
      artwork.push(caption('Caption 1',82,10,'Text color','middle'),caption('Caption 2',160,10,'Accent color','end'));
    }
    return [key,name,'mobile wireframe '+name,null,null,164,20,[[0,.5],[1,.5]],fields,artwork];
  })
};
