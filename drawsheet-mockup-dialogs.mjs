// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup dialog containers.
const rect=(x,y,width,height,attrs={})=>['rect',{x,y,width,height,fill:'Fill color',stroke:'Line color',...attrs}];
const caption=(field,x,y,attrs={},layout={})=>['text',{
  x,y,'font-size':17,'text-anchor':'middle','dominant-baseline':'central',fill:'Text color',...attrs
},{field,...layout}];
const appearance=[['Fill color','#ffffff'],['Line color','#666666'],['Text color','#666666'],
  ['Indicator color','#008cff'],['Button outline','#c4c4c4']];
const variants=[
  ['dialog-confirm',140,'Dialog Title','Some default\ndialog\ntext.',[['Cancel',17.5,90],['OK',142.5,90]]],
  ['dialog-message',160,'Message Title','Some default\nmessage\ntext.',[['OK',65,120]]]
];
export const mockupDialogFamily={
  slug:'containers',name:'Containers',minScale:1,
  fieldOptions:{Message:{multiline:true,maximumLength:500}},
  rows:variants.map(([key,height,title,message,buttons])=>{
    const fields=[...appearance,['Title',title],['Message',message],...buttons.map(([label])=>[label,label])];
    const artwork=[
      rect(0,0,250,height),rect(0,0,250,30,{fill:'none'}),
      caption('Title',8,15,{'text-anchor':'start'}),
      ['circle',{cx:235,cy:15,r:10,fill:'none',stroke:'Indicator color'}],
      caption('Message',125,49,{'dominant-baseline':'auto'},{wrap:26,leading:20,maxLines:Math.floor((height-73)/20)}),
      ...buttons.flatMap(([label,x,w])=>[
        rect(x,height-33,w,25,{stroke:'Button outline'}),caption(label,x+w/2,height-20.5,{'font-size':16})
      ])
    ];
    return [key,'Dialog Box','mockup dialog '+title,null,null,250,height,[[.5,0],[1,.5],[.5,1],[0,.5]],fields,artwork,
      null,null,key==='dialog-message'?'Message dialog':'Confirmation dialog'];
  })
};
