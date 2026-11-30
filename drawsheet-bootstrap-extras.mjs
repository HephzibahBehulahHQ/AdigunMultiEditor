// Bootstrap extras from DrawSheet workspace/editor.js at 986aa7e.
const templates=[
 ["Alert",800,210,"Title' + \n\t\t\t\t\t\t'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ' + \n\t\t\t\t\t\t'ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt ' + \n\t\t\t\t\t\t'in culpa qui officia deserunt mollit anim id est laborum.' + \n\t\t\t\t\t\t'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et ' + \n\t\t\t\t\t\t'dolore magna aliqua.","rrect","#E0F0D6","none","#59B958",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Pill badge, primary",70,20,"Primary","rect","#0085FC","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, secondary",90,20,"Secondary","rect","#6C767D","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, success",75,20,"Success","rect","#33A64C","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, danger",65,20,"Danger","rect","#DB2843","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, warning",75,20,"Warning","rect","#FFBC26","none","#000000",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, info",45,20,"Info","rect","#1CA5B8","none","#ffffff",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, light",55,20,"Light","rect","#F8F9FA","none","#000000",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, dark",50,20,"Dark","rect","#343A40","none","#ffffff",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Carousel",800,300,"First slide","rect","#777777","none","#555555",40,"center",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Text",170,160,"Some example text that's free-flowing within the dropdown menu.And this is more example text.","rrect","#FFFFFF","#999999","#6C767D",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Range input",800,20,"Example range input","rangeInput","#E3DDD8","#9D968E","#777777",14,"left",{"checked":false,"slider":0.78,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Checkbox without label",10,10,"","checkbox2","#EDEDED",null,null,14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Radio button without label",10,10,"","radioButton2","#EDEDED",null,null,14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Switch",20,10,"Toggle this switch element","switch","#ffffff","#ADB6BD","#212529",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Switch",20,10,"Disabled switch element","switch","#E9ECEF","#ADB6BD","#7D868C",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Range input",800,20,"Example range ","rangeInput","#DEE2E6","#0085FC","#777777",14,"left",{"checked":false,"slider":0.6,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Border spinner",30,30,"","arc",null,"#0085FC",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#6C767D",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#34A64D",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#DB2843",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#FFBC26",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#1CA5B8",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#F8F9FA",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#343A40",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}]
];
const fillField='Fill color',lineField='Line color';
const controlKinds=['checkbox2','radioButton2','switch'];
const fieldOptions={
 Caption:{multiline:true,maximumLength:1000},
 Position:{type:'number',min:0,max:100},
 Selected:{type:'choice',choices:{'0':'Off','1':'On'}}
};

function drawExtra(template,properties={}){
 const [,width,height,caption,kind,,stroke,,size,align,layout]=template;
 const paint={fill:fillField,stroke:lineField,'stroke-width':layout.border};
 const artwork=[['rect',{width,height,fill:'transparent','pointer-events':'all'}]];
 if(kind==='arc'){
  const rx=width*.425,ry=height*27/64;
  const point=value=>[width/2+rx*Math.cos(value*2*Math.PI),height/2+ry*Math.sin(value*2*Math.PI)].join(' ');
  const distance=((layout.end-layout.start)%1+1)%1;
  artwork.push(['path',{...paint,d:`M${point(layout.start)}A${rx} ${ry} 0 ${distance>.5?1:0} 1 ${point(layout.end)}`,
   fill:'none','stroke-linecap':'round'}]);
 }else if(kind==='rangeInput'){
  const position=Number(properties.Position??layout.slider*100);
  const ratio=Number.isFinite(position)?Math.max(0,Math.min(100,position))/100:layout.slider;
  const radius=height*.42;
  artwork.push(['rect',{x:radius,y:height*.36,width:width-2*radius,height:height*.28,rx:height*.14,fill:fillField}],
   ['circle',{cx:radius+(width-2*radius)*ratio,cy:height/2,r:radius,fill:lineField}]);
 }else if(controlKinds.includes(kind)){
  const selected=String(properties.Selected??Number(layout.checked))==='1';
  const frame={...paint,fill:selected?'#0085fc':fillField,stroke:stroke?lineField:'#adb5bd'};
  if(kind==='switch'){
   artwork.push(['rect',{width,height,rx:height/2,...frame}],
    ['circle',{cx:selected?width-height/2:height/2,cy:height/2,r:height*.28,fill:selected?'#ffffff':'#adb6bd'}]);
  }else if(kind==='radioButton2'){
   artwork.push(['ellipse',{cx:width/2,cy:height/2,rx:width*.43,ry:height*.43,...frame}]);
   if(selected)artwork.push(['ellipse',{cx:width/2,cy:height/2,rx:width*.2,ry:height*.2,fill:'#ffffff'}]);
  }else{
   artwork.push(['rect',{x:width*.07,y:height*.07,width:width*.86,height:height*.86,rx:height*.12,...frame}]);
   if(selected)artwork.push(['path',{d:`M${width*.25} ${height*.5}l${width*.16} ${height*.19} ${width*.33} ${-height*.36}`,
    fill:'none',stroke:'#ffffff','stroke-width':height*.11}]);
  }
 }else{
  artwork.push(['rect',{width,height,rx:layout.rounded?height/2:kind==='rrect'?Math.min(6,height/2):0,...paint}]);
 }
 if(caption){
  const beside=kind==='switch',above=kind==='rangeInput',center=layout.rounded||align==='center';
  const top=kind==='rrect';
  artwork.push(['text',{x:beside?width+4:above?0:center?width/2:8,y:above?-4:top?8:height/2,fill:'Text color',
   'font-family':'Arial, sans-serif','font-size':beside?Math.min(size,height):size,
   'text-anchor':center?'middle':'start','dominant-baseline':above||top?'hanging':'central'},
   {field:'Caption',wrap:Math.max(20,Math.floor(width/(size*.52)))}]);
 }
 return artwork;
}

const renderArtwork={};
export const bootstrapExtraFamily={
 namespace:'bootstrap',slug:'extras',name:'Badges, range inputs and spinners',discipline:'Design',category:'Bootstrap',
 manufacturer:'',prefix:'UI',package:'Interface mockup',minScale:1,fitLongSide:true,fieldOptions,renderArtwork,
 rows:templates.map((template,index)=>{
  const [name,width,height,caption,kind,fill,stroke,ink,,,layout]=template;
  const id=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')+'-'+(index+1);
  const fields=[[fillField,fill??'none'],[lineField,stroke??'none']];
  if(caption)fields.push(['Caption',caption],['Text color',ink??'#212529']);
  if(kind==='rangeInput')fields.push(['Position',String(layout.slider*100)]);
  if(controlKinds.includes(kind))fields.push(['Selected',String(Number(layout.checked))]);
  renderArtwork[id]=properties=>drawExtra(template,properties);
  return [id,name,'Bootstrap '+name,null,null,width,height,[[0,.5],[1,.5]],fields,drawExtra(template)];
 })
};
