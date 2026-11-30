// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Bootstrap primitive controls.
const controls=[
 ["Alert",800,40,"A simple primary alert!","#CCE7FE","#B8DCFE","#004583",0,5,"left",10,false],
 ["Alert",800,40,"A simple secondary alert!","#E2E3E5","#D6D8DB","#383D41",0,5,"left",10,false],
 ["Alert",800,40,"A simple success alert!","#E0F0D6","none","#59B958",0,5,"left",10,false],
 ["Alert",800,40,"A simple danger alert!","#F8D6DA","#F4C5CB","#711623",0,5,"left",10,false],
 ["Alert",800,40,"A simple warning alert!","#FFF1CF","#FFECBC","#856110",0,5,"left",10,false],
 ["Alert",800,40,"A simple info alert!","#D1EDF1","#BFE6EB","#0E5560",0,5,"left",10,false],
 ["Alert",800,40,"A simple light alert!","#FEFEFE","#FDFDFE","#818182",0,5,"left",10,false],
 ["Alert",800,40,"A simple dark alert!","#D6D8D9","#C6C8CA","#1B1E21",0,5,"left",10,false],
 ["Badge",60,40,"New","#6C767D","none","#FFFFFF",18,5,"left",10,true],
 ["Badge, primary",60,20,"Primary","#0085FC","none","#FFFFFF",14,5,"left",0,true],
 ["Badge, secondary",80,20,"Secondary","#6C767D","none","#FFFFFF",14,5,"left",0,true],
 ["Badge, success",65,20,"Success","#33A64C","none","#FFFFFF",14,5,"left",0,true],
 ["Badge, danger",60,20,"Danger","#DB2843","none","#FFFFFF",14,5,"left",0,true],
 ["Badge, warning",65,20,"Warning","#FFBC26","none","#000000",14,5,"left",0,true],
 ["Badge, info",35,20,"Info","#1CA5B8","none","#FFFFFF",14,5,"left",0,true],
 ["Badge, light",45,20,"Light","#F8F9FA","none","#000000",14,5,"left",0,true],
 ["Badge, dark",40,20,"Dark","#343A40","none","#FFFFFF",14,5,"left",0,true],
 ["Breadcrumb, one level",800,40,"Home","#E9ECEF","none","#6C757D",14,5,"left",0,false],
 ["Breadcrumb, two level",800,40,"Home / Library","#E9ECEF","none","#6C757D",14,5,"left",0,false],
 ["Breadcrumb, three level",800,40,"Home / Library / Data","#E9ECEF","none","#6C757D",14,5,"left",0,false],
 ["Button, primary",80,40,"Primary","#0085FC","none","#FFFFFF",16,5,"center",0,false],
 ["Button, secondary",100,40,"Secondary","#6C767D","none","#FFFFFF",16,5,"center",0,false],
 ["Button, success",90,40,"Success","#33A64C","none","#FFFFFF",16,5,"center",0,false],
 ["Button, danger",80,40,"Danger","#DB2843","none","#FFFFFF",16,5,"center",0,false],
 ["Button, warning",90,40,"Warning","#FFBC26","none","#FFFFFF",16,5,"center",0,false],
 ["Button, info",50,40,"Info","#1CA5B8","none","#FFFFFF",16,5,"center",0,false],
 ["Button, light",60,40,"Light","#F8F9FA","none","#000000",16,5,"center",0,false],
 ["Button, dark",60,40,"Dark","#343A40","none","#ffffff",16,5,"center",0,false],
 ["Button, link",60,40,"Link","none","none","#0085FC",16,5,"center",0,false],
 ["Button, primary",80,40,"Primary","none","#0085FC","#0085FC",16,5,"center",0,false],
 ["Button, secondary",100,40,"Secondary","none","#6C767D","#6C767D",16,5,"center",0,false],
 ["Button, success",90,40,"Success","none","#33A64C","#33A64C",16,5,"center",0,false],
 ["Button, danger",80,40,"Danger","none","#DB2843","#DB2843",16,5,"center",0,false],
 ["Button, warning",90,40,"Warning","none","#FFBC26","#FFBC26",16,5,"center",0,false],
 ["Button, info",50,40,"Info","none","#1CA5B8","#1CA5B8",16,5,"center",0,false],
 ["Button, light",60,40,"Light","none","#F8F9FA","#F8F9FA",16,5,"center",0,false],
 ["Button, dark",60,40,"Dark","none","#343A40","#343A40",16,5,"center",0,false],
 ["Block level button",800,40,"Block level button","#0085FC","none","#FFFFFF",16,5,"center",0,false],
 ["Block level button",800,40,"Block level button","#6C767D","none","#FFFFFF",16,5,"center",0,false],
 ["Readonly input",800,40,"Readonly input here...","#E9ECEF","#CED4DA","#505050",14,5,"left",10,false]
];
export const bootstrapControlFamily={
 namespace:'bootstrap',slug:'controls',name:'Interface controls',discipline:'Design',category:'Bootstrap',
 manufacturer:'',prefix:'UI',package:'Interface mockup',minScale:1,fitLongSide:true,
 fieldOptions:{Caption:{multiline:true,maximumLength:200}},
 rows:controls.map(([name,width,height,caption,fill,stroke,ink,size,radius,align,spacing,bold],index)=>{
  const variant=name==='Alert'?caption.match(/^A simple (\w+)/)?.[1]:undefined;
  const label=variant?'Alert ('+variant+')':name;
  const key=label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')+'-'+(index+1);
  const fields=[['Fill color',fill??'none'],['Line color',stroke??'none']];
  const artwork=[['rect',{width,height,rx:radius,fill:'Fill color',stroke:'Line color','pointer-events':'all'}]];
  if(caption){
   fields.push(['Caption',caption],['Text color',ink??'#212529']);
   const left=align==='left',right=align==='right';
   artwork.push(['text',{x:left?spacing:right?width-spacing:width/2,y:height/2,fill:'Text color','font-size':size||14,
    'font-family':'Arial, sans-serif','font-weight':bold?'bold':'normal',
    'text-anchor':left?'start':right?'end':'middle','dominant-baseline':'central'},{field:'Caption',wrap:200}]);
  }
  return [key,label,'Bootstrap '+label,null,null,width,height,[[0,.5],[1,.5]],fields,artwork];
 })
};
