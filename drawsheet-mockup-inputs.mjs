// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Forms input layouts.
const box=(width,height,attrs={})=>['rect',{width,height,fill:'Fill color',stroke:'Line color',...attrs}];
const path=(d,attrs={})=>['path',{d,fill:'none',stroke:'Line color',...attrs}];
const text=(field,x,y,attrs={})=>['text',{x,y,'font-size':17,'dominant-baseline':'central',fill:'Text color',...attrs},{field}];
const center={'text-anchor':'middle'};
const menuFields=['File','Edit','Options','Tools','Window','Help'].map((label,i)=>['Item '+(i+1),label]);
const listFields=Array.from({length:4},(_,i)=>['Item '+(i+1),'Item '+(i+1)]);
function listArtwork(properties){
  const selected=Number(properties?.Selected??3);
  return [box(150,200),path('M0 30H150'),text('Title',75,15,{...center,fill:'Title color'}),
    ...listFields.flatMap(([field],i)=>[
      ...(selected===i+1?[box(148,20,{x:1,y:30+i*20,fill:'Selection color',stroke:'none'})]:[]),
      text(field,7,40+i*20)
    ])];
}
const layouts=[
  ['menu-bar','Menu Bar',540,30,'#ffffff',menuFields,[
    box(540,30),...menuFields.flatMap(([field],i)=>[
      ...(i?[path('M'+i*90+' 0V30')]:[]),text(field,45+i*90,15,center)
    ])
  ]],
  ['combo-box','Combo Box',150,30,'#ddeeff',[['Text','Option 1'],['Button color','#aaddff']],[
    box(150,30,{rx:5}),path('M120 0H145Q150 0 150 5V25Q150 30 145 30H120Z',{fill:'Button color'}),
    path('M128 10L135 20L142 10Z',{fill:'#ffffff',stroke:'none'}),text('Text',5,15)
  ]],
  ['spinner','Spinner',150,60,'#aaddff',[['Value','100']],[
    box(150,60),box(127.5,60,{fill:'#ffffff'}),path('M127.5 30H150'),
    path('M132 20L138.75 10L145.5 20ZM132 40L138.75 50L145.5 40Z',{fill:'#ffffff',stroke:'none'}),
    text('Value',63.75,30,center)
  ]],
  ['list-box','List Box',150,200,'#ffffff',[['Title','Title'],...listFields,['Selected','3'],
    ['Title color','#008cff'],['Selection color','#ddeeff']],listArtwork()],
  ['password-field','Password Field',150,30,'#ffffff',[['Text','********']],[box(150,30),text('Text',5,15)]],
  ['search-box','Search Box',150,30,'#ffffff',[['Text','Search'],['Icon color','#008cff']],[
    box(150,30),['circle',{cx:140,cy:12,r:5,fill:'none',stroke:'Icon color'}],
    path('M131 24L137 16',{stroke:'Icon color'}),text('Text',5,15)
  ]]
];
export const mockupInputFamily={
  slug:'forms',name:'Forms',fitLongSide:true,minScale:1,renderArtwork:{'list-box':listArtwork},
  fieldOptions:{Selected:{type:'choice',choices:{0:'None',1:'Item 1',2:'Item 2',3:'Item 3',4:'Item 4'}}},
  rows:layouts.map(([key,name,width,height,fill,fields,artwork])=>[
    key,name,'mockup form '+name,null,null,width,height,[[0,.5],[1,.5]],
    [['Fill color',fill],['Line color','#999999'],['Text color','#666666'],...fields],artwork
  ])
};
