// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Text.
const bounds=(width,height)=>['rect',{width,height,fill:'transparent'}];
const box=(width,height)=>['rect',{width,height,fill:'Fill color',stroke:'Line color'}];
const path=(d,fill)=>['path',{d,fill,stroke:'none'}];
const caption=(x,y,size,options={},layout={})=>['text',{
  x,y,'font-size':size,fill:'Text color','dominant-baseline':'central',...options
},{field:'Text',...layout}];
const middle={'text-anchor':'middle'},underlined={...middle,'text-decoration':'underline'};
const paper=[['Fill color','#ffffff'],['Line color','#666666']];
const variants=[
  ['link','Link',150,30,'Link','#0000ff',[],[bounds(150,30),caption(75,15,17,underlined)]],
  ['sticky-note','Sticky Note',200,200,'Note Line 1\nNote Line 2\nNote Line 3','#666666',
    [['Paper color','#ffffcc'],['Tape color','#f62e00']],[
      path('M6 14L178 12A562 584 1 0 0 198 196L18 198A562 584 1 0 1 6 14Z','Paper color'),
      path('M56 0H118L120 24L56 26Z','Tape color'),
      caption(100,81,17,middle,{wrap:20,maxLines:7,leading:19})
    ]],
  ['bulleted-list','Bulleted List',150,135,'-Line 1\n-Line 2\n-Line 3\n-Line 4','#666666',[],
    [bounds(150,135),caption(4,12,17,{}, {wrap:15,maxLines:7,leading:18})]],
  ['text-box','Text Box',150,30,'Line 1','#666666',paper,[box(150,30),caption(4,15,17)]],
  ['captcha','Captcha',150,50,'fG2yQ23','#666666',[...paper,['Pattern color','#88aaff']],[
    box(150,50),path('M0 0H52.5L82.5 42.5L60 37.5ZM105 5L142.5 11.5L150 20V50H120Z','Pattern color'),
    caption(75,25,25,middle)
  ]],
  ['alphanumeric','Alphanumeric',450,50,'0-9 A B C D E F G H I J K L M N O P Q R S T U V W X Y Z','#0000ff',[],
    [bounds(450,50),caption(225,25,17,underlined)]],
  ['paragraph','Paragraph of Text',250,470,'Use this space to describe the proposed design, summarize the decisions behind it, and record any open questions for review.','#666666',[],
    [bounds(250,470),caption(4,10,12,{'font-family':'Helvetica'},{wrap:34,maxLines:31,leading:14.4})]]
];
const options=variants.filter(([, , , , , , ,art])=>art.at(-1)[2]?.wrap)
  .map(([key])=>key);
export const mockupTextFamilies=variants.map(([key,name,width,height,text,color,fields,artwork])=>({
  slug:'text',name:'Text',fitLongSide:true,minScale:1,
  fieldOptions:{Text:{multiline:options.includes(key),maximumLength:options.includes(key)?1024:128}},
  rows:[[key,name,'mockup text '+name,null,null,width,height,[[.5,0],[1,.5],[.5,1],[0,.5]],
    [['Text',text],['Text color',color],...fields],artwork]]
}));
