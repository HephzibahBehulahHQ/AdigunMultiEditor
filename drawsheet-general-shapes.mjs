// General shapes from DrawSheet workspace/editor.js at 986aa7e.
const fill='Fill color',stroke='Line color';
const paint={fill,stroke,'stroke-width':1};
const rect=(width,height,rx=0)=>['rect',{width,height,rx,...paint}];
const ellipse=(width,height)=>['ellipse',{cx:width/2,cy:height/2,rx:width/2,ry:height/2,...paint}];
const path=(d,attrs={})=>['path',{d,...paint,...attrs}];
const detail=d=>path(d,{fill:'none'});
const cardinal=[[.5,0],[1,.5],[.5,1],[0,.5]];
const captionShapes=new Set(['Rectangle','Rounded Rectangle','Square','Diamond','Ellipse','Circle','Cylinder',
 'Triangle','Hexagon','Cloud','Parallelogram','Trapezoid','Step','Document','Note','Card','Cube','Internal Storage','Tape','Data Storage']);
const captionGraphic=(width,height)=>['text',{
 x:width*.15,y:height*.24,fill:'Text color','font-size':12,'font-family':'system-ui',
 'dominant-baseline':'hanging'
},{field:'Caption',wrap:Math.floor(width*.7/6.5),leading:14,maxLines:Math.floor(height*.6/14)}];
const normalized=(width,height,d)=>path(d,{transform:`scale(${width/160} ${height/64})`});
const shapes=[
 ['Rectangle',120,60,[rect(120,60)]],
 ['Rounded Rectangle',120,60,[rect(120,60,9)]],
 ['Square',80,80,[rect(80,80)]],
 ['Ellipse',120,80,[ellipse(120,80)]],
 ['Circle',80,80,[ellipse(80,80)]],
 ['Diamond',80,80,[path('M40 0L80 40L40 80L0 40Z')]],
 ['Triangle',60,80,[path('M0 0L60 40L0 80Z')],[[0,0],[1,.5],[0,1],[0,.5]]],
 ['Hexagon',120,80,[path('M20 0H100L120 40L100 80H20L0 40Z')]],
 ['Parallelogram',120,60,[path('M0 60L20 0H120L100 60Z')],[[.5,0],[11/12,.5],[.5,1],[1/12,.5]]],
 ['Trapezoid',120,60,[path('M0 60L20 0H100L120 60Z')],[[.5,0],[11/12,.5],[.5,1],[1/12,.5]]],
 ['Step',120,80,[path('M0 0H100L120 40L100 80H0L20 40Z')],[[.5,0],[1,.5],[.5,1],[1/6,.5]]],
 ['Process',120,60,[rect(120,60),detail('M12 0V60M108 0V60')]],
 ['Internal Storage',80,80,[rect(80,80),detail('M0 20H80M20 0V80')]],
 ['Cylinder',60,80,[path('M0 15A30 15 0 0 1 60 15V65A30 15 0 0 1 0 65Z'),detail('M60 15A30 15 0 0 1 0 15')]],
 ['Cube',120,80,[path('M0 0H100L120 20V80H20L0 60Z'),
  path('M0 0H100L120 20H20Z',{fill:'#000000',stroke:'none','fill-opacity':.05}),
  path('M0 0L20 20V80L0 60Z',{fill:'#000000',stroke:'none','fill-opacity':.1}),detail('M20 80V20L0 0M20 20H120')]],
 ['Cloud',120,80,[normalized(120,80,'M40 16C8 16 0 32 25.6 35.2C0 42.24 28.8 57.6 49.6 51.2C64 64 112 64 128 51.2C160 51.2 160 38.4 140 32C160 19.2 128 6.4 100 12.8C80 3.2 48 3.2 40 16Z')]],
 ['Document',120,80,[normalized(120,80,'M0 0H160V54.4Q120 37.12 80 54.4Q40 71.68 0 54.4V9.6Z')],[[.5,0],[1,.5],[.5,.85],[0,.5]]],
 ['Tape',120,100,[normalized(120,100,'M0 12.8Q40 35.84 80 12.8Q120 -10.24 160 12.8V51.2Q120 28.16 80 51.2Q40 74.24 0 51.2Z')],[[.5,.2],[1,.5],[.5,.8],[0,.5]]],
 ['Data Storage',100,80,[path('M20 0H100Q60 40 100 80H20Q-20 40 20 0Z')],[[.5,0],[.8,.5],[.5,1],[0,.5]]],
 ['Callout',120,80,[path('M0 0H120V50H80L60 80V50H0Z')]],
 ['Wedge Callout',120,120,[path('M0 0H120V80H55L30 120L35 80H0Z')],[[.5,0],[1,1/3],[.25,1],[0,1/3]]],
 ['Card',80,100,[path('M30 0H80V100H0V30Z')]],
 ['Note',80,100,[path('M0 0H50L80 30V100H0Z'),
  path('M50 0V30H80Z',{fill:'#000000',stroke:'none','fill-opacity':.05}),detail('M50 0V30H80')]],
 ['Actor',30,60,[['ellipse',{cx:15,cy:7.5,rx:7.5,ry:7.5,...paint}],detail('M15 15V40M0 20H30M0 60L15 40L30 60')],
  [[.5,0],[1,1/3],[.5,2/3],[0,1/3]]],
 ['Or',60,80,[path('M0 0Q60 0 60 40Q60 80 0 80Q30 40 0 0Z')],[[0,0],[1,.5],[0,1],[.25,.5]]],
 ['And',60,80,[path('M0 0Q60 0 60 40Q60 80 0 80Z')],[[0,0],[1,.5],[0,1],[0,.5]]],
 ['Container',200,200,[rect(200,200)]],
 ['Vertical Container',200,200,[rect(200,200),detail('M0 40H200')]],
 ['Horizontal Container',200,200,[rect(200,200),detail('M40 0V200')]]
];
export const generalStencilFamily={
 namespace:'stencil',slug:'general',name:'General shapes',discipline:'Design',category:'Diagram shapes',
 manufacturer:'',prefix:'SH',package:'Diagram stencil',minScale:1,fitLongSide:true,
 fieldOptions:{Caption:{multiline:true,maximumLength:200}},
 rows:shapes.map(([name,width,height,artwork,anchors=cardinal])=>[
  name.toLowerCase().replaceAll(' ','-'),name,name,null,null,width,height,anchors,
  [[fill,'#18314a'],[stroke,'#dceaff'],...(captionShapes.has(name)?[['Caption',''],['Text color','#dceaff']]:[])],
  [['rect',{width,height,fill:'transparent','pointer-events':'all'}],...artwork,...(captionShapes.has(name)?[captionGraphic(width,height)]:[])]
 ])
};
const labels=[
 ['text','Text',60,30,'Text',30,15,'middle'],
 ['textbox','Textbox',180,120,'Heading\nLorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',6,6,'start',24],
 ['list-item','List Item',80,30,'List Item',6,15,'start'],
 ['advanced-list-item','Advanced List Item',60,26,'List Item',4,8,'start']
];
const listRows=[
 ['list','List',120,30,true],
 ['advanced-list','Advanced List',110,26,false]
].map(([id,name,height,headerHeight,filled])=>{
 const width=140;
 const caption=(field,x,y,align='start')=>['text',{
  x,y,fill:'Text color','font-size':12,'font-family':'Arial, sans-serif',
  'text-anchor':align,'dominant-baseline':'central'
 },{field}];
 const fields=[['Caption','List'],['Text color','#dceaff'],[stroke,'#dceaff']];
 if(filled)fields.push([fill,'#18314a']);
 const artwork=[['rect',{width,height,fill:filled?fill:'transparent',stroke,'pointer-events':'all'}],
  detail('M0 '+headerHeight+'H'+width),caption('Caption',width/2,headerHeight/2,'middle')];
 for(let i=0;i<3;i++){
  const field='Item '+(i+1);
  fields.push([field,field]);
  artwork.push(caption(field,8,headerHeight+(height-headerHeight)*(i+.5)/3));
 }
 return [id,name,name,null,null,width,height,cardinal,fields,artwork];
});
const advancedContainer=['advanced-container','Advanced Container','Advanced Container',null,null,200,200,cardinal,
 [['Caption','Container'],['Text color','#dceaff'],[fill,'#18314a'],[stroke,'#dceaff']],
 [rect(200,200),detail('M0 40H200'),['text',{x:100,y:20,fill:'Text color','font-size':14,
  'font-family':'Arial, sans-serif','text-anchor':'middle','dominant-baseline':'central'},{field:'Caption'}]]
];
export const autosizeTextType='drawsheet:stencil-general-text:autosize-text';
const font='12px system-ui';
let textContext;
export function autosizeTextLayout({Caption='Text'}={}){
 const lines=String(Caption).split('\n');
 if(!textContext&&typeof OffscreenCanvas!=='undefined'){
  textContext=new OffscreenCanvas(1,1).getContext('2d');
  if(textContext)textContext.font=font;
 }
 const longest=Math.max(...lines.map(line=>textContext?.measureText(line).width??line.length*12));
 const width=Math.max(120,40*Math.ceil((longest+16)/40));
 const height=Math.max(30,Math.ceil(lines.length*12*1.18)+12);
 return {width,height,lines};
}
function autosizeTextArtwork(properties){
 const {width,height,lines}=autosizeTextLayout(properties);
 return [['rect',{x:60-width/2,y:15-height/2,width,height,fill:'transparent','pointer-events':'all'}],
  ...lines.map((line,i)=>['text',{x:60,y:15+(i-(lines.length-1)/2)*14.16,fill:'Text color',
   'font-size':12,'font-family':'system-ui','text-anchor':'middle','dominant-baseline':'central'},line])];
}
const autosizeTextRow=['autosize-text','Autosize Text','Autosize Text',null,null,120,30,[[0,.5],[1,.5]],
 [['Caption','Text'],['Text color','#dceaff']],autosizeTextArtwork()
];
const titleDefault='Autosize Title';
function autosizeTitleArtwork({Caption=titleDefault}={}){
 const lines=String(Caption).split('\n');
 const longest=Math.max(1,...lines.map(line=>line.length));
 const size=Math.min(25,Math.max(1,148/(longest*.66)),Math.max(1,32/(lines.length*1.18)));
 return [['rect',{width:160,height:40,fill:'transparent','pointer-events':'all'}],
  ...lines.map((line,i)=>['text',{x:80,y:20+(i-(lines.length-1)/2)*size*1.18,fill:'Text color',
   'font-size':size,'font-family':'Arial, sans-serif','font-weight':'700','text-anchor':'middle',
   'dominant-baseline':'central'},line])];
}
const autosizeTitleRow=['autosize-title',titleDefault,titleDefault,null,null,160,40,[[0,.5],[1,.5]],
 [['Caption',titleDefault],['Text color','#dceaff']],autosizeTitleArtwork()
];
export const linkAnnotationType='drawsheet:stencil-general-text:link';
export const defaultLinkUrl='https://www.draw.io';
export function linkAnnotationUrl(value){
 try{
  const url=new URL(String(value));
  return ['http:','https:'].includes(url.protocol)&&!url.username&&!url.password?url.href:'';
 }catch{return ''}
}
const linkRow=['link','Link','Hyperlink annotation',null,null,60,40,[[0,.5],[1,.5]],
 [['Caption','Link'],['Text color','#0000ee'],['Destination',defaultLinkUrl]],
 [['rect',{width:60,height:40,fill:'transparent','pointer-events':'all'}],
  ['text',{x:30,y:20,fill:'Text color','font-size':12,'font-family':'Arial, sans-serif',
   'text-anchor':'middle','dominant-baseline':'central','text-decoration':'underline'},{field:'Caption'}]]
];
const curvedTextRow=['curved-text','Curved Text','Curved Text',null,null,70,50,[[0,.5],[1,.5]],
 [['Caption','Curved Text'],['Text color','#dceaff']],
 [['rect',{width:70,height:50,fill:'transparent','pointer-events':'all'}],
  ['text',{fill:'Text color','font-size':12,'font-family':'Arial, sans-serif'},
   {field:'Caption',baselinePath:'M3.5 39Q35 -14 66.5 39'}]]
];
const annotationRows=[
 ...[['left','skewY(30)'],['right','skewY(-30)'],['top','matrix(.866 -.5 .866 .5 0 0)']].map(([side,transform])=>{
  const name='Slanted Text '+side[0].toUpperCase()+side.slice(1);
  return ['slanted-text-'+side,name,name,null,null,100,60,[[0,.5],[1,.5]],
   [['Caption','Text'],['Text color','#dceaff']],
   [['rect',{width:100,height:60,fill:'transparent','pointer-events':'all'}],
    ['text',{x:0,y:0,transform:'translate(50 30) '+transform,fill:'Text color','font-size':14,
     'font-family':'Arial, sans-serif','text-anchor':'middle','dominant-baseline':'central'},{field:'Caption'}]]];
 }),
 ...[['unordered','Unordered List'],['ordered','Ordered List']].map(([kind,name])=>{
  const fields=[['Text color','#dceaff']];
  const artwork=[['rect',{width:100,height:80,fill:'transparent','pointer-events':'all'}]];
  for(let i=1;i<=3;i++){
   const field='Item '+i,y=20+(i-1)*20;
   const attrs={y,fill:'Text color','font-size':13,'font-family':'Arial, sans-serif','dominant-baseline':'central'};
   fields.push([field,'Value '+i]);
   artwork.push(['text',{x:6,...attrs},kind==='ordered'?i+'.':'•'],['text',{x:23,...attrs},{field}]);
  }
  return [kind+'-list',name,name,null,null,100,80,[[0,.5],[1,.5]],fields,artwork];
 })
];
const variableDefaults={Caption:'%name% Text',Name:'Variable'};
function variableArtwork(properties={}){
 const {Caption,Name}={...variableDefaults,...properties};
 return [['rect',{width:80,height:20,fill:'transparent','pointer-events':'all'}],
  ['text',{x:40,y:10,fill:'Text color','font-size':12,'font-family':'Arial, sans-serif',
   'text-anchor':'middle','dominant-baseline':'central'},String(Caption).replaceAll('%name%',()=>String(Name))]];
}
const variableRow=['variable','Variable','Variable text',null,null,80,20,[[0,.5],[1,.5]],
 [...Object.entries(variableDefaults),['Text color','#dceaff']],variableArtwork()
];
const timestampToken='%date{ddd mmm dd yyyy HH:MM:ss}%';
const timestampFormat=new Intl.DateTimeFormat('en-GB',{weekday:'short',month:'short',day:'2-digit',
 year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function timestampArtwork({Caption=timestampToken}={},now=new Date()){
 const {weekday,month,day,year,hour,minute,second}=Object.fromEntries(
  timestampFormat.formatToParts(now).map(({type,value})=>[type,value]));
 const caption=String(Caption).replaceAll(timestampToken,`${weekday} ${month} ${day} ${year} ${hour}:${minute}:${second}`);
 return [['rect',{width:160,height:20,fill:'transparent','pointer-events':'all'}],
  ['text',{x:80,y:10,fill:'Text color','font-size':12,'font-family':'Arial, sans-serif',
   'text-anchor':'middle','dominant-baseline':'central'},caption]];
}
const timestampRow=['timestamp','Timestamp','Timestamp date time',null,null,160,20,[[0,.5],[1,.5]],
 [['Caption',timestampToken],['Text color','#dceaff']],timestampArtwork()
];
export const generalTextFamily={
 ...generalStencilFamily,slug:'general-text',name:'Text and list items',
 fieldOptions:{Caption:{multiline:true,maximumLength:2000},Destination:{maximumLength:2048}},
 renderArtwork:{'autosize-text':autosizeTextArtwork,'autosize-title':autosizeTitleArtwork,variable:variableArtwork,timestamp:timestampArtwork},
 rows:[linkRow,autosizeTextRow,autosizeTitleRow,curvedTextRow,timestampRow,variableRow,advancedContainer,...listRows,...annotationRows,...labels.map(([id,name,width,height,caption,x,y,alignment,wrap])=>[
  id,name,name,null,null,width,height,[[0,.5],[1,.5]],
  [['Caption',caption],['Text color','#dceaff']],
  [['rect',{width,height,fill:'transparent','pointer-events':'all'}],
   ['text',{x,y,fill:'Text color','font-size':12,'font-family':'Arial, sans-serif',
    'text-anchor':alignment,'dominant-baseline':wrap?'hanging':'central'},
    {field:'Caption',...(wrap?{wrap,leading:16}:{}),maxLines:7}]]
 ])]
};
