// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Atlassian avatar availability and banners.
const avatars=[{"name":"Avatar (Available)","width":32,"height":32,"label":"MM","fill":"#6554c0","badge":"#36b37e","symbol":"","color":"#ffffff","size":17,"bold":true,"ellipse":true},{"name":"Avatar (Away)","width":32,"height":32,"label":"MM","fill":"#ffab00","badge":"#7a869a","symbol":"M25 58V42H75V58Z","color":"#ffffff","size":17,"bold":true,"ellipse":true},{"name":"Avatar (Do not disturb)","width":32,"height":32,"label":"MM","fill":"#0065ff","badge":"#ff5630","symbol":"M38 26.7L73.2 62L62 73.2L26.7 38Z","color":"#ffffff","size":17,"bold":true,"ellipse":true}];
const banners=[{"name":"Banner (Warning)","width":625,"height":50,"label":"More information? See the recovery process documentation.","fill":"#ffab00","color":"#172b4c","size":12,"align":"left","banner":true},{"name":"Banner (Error)","width":625,"height":50,"label":"A database error has occurred. Please reload the page.","fill":"#de350a","color":"#ffffff","size":12,"align":"left","banner":true}];
const alertPath="M43.37 3.83A7.6 7.6 0 0 1 56.57 3.83L99.17 75.83A6.5 6.5 0 0 1 92.67 85.13H6.17A7 7 0 0 1 1.17 74.83ZM44.17 24.33L45.97 54.53H54.17L55.67 24.33ZM43.67 66.33A6.5 6.5 0 0 0 56.67 66.33A6.5 6.5 0 0 0 43.67 66.33Z";
const anchors=[[0,.5],[1,.5]];
const key=name=>name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
export const atlassianStatusFamily={
 namespace:'atlassian',slug:'status',name:'Availability and banners',discipline:'Design',category:'Atlassian',
 manufacturer:'Atlassian',prefix:'UI',package:'Interface mockup',minScale:1,fitLongSide:true,
 fieldOptions:{Caption:{maximumLength:160}},
 rows:[
  ...avatars.map(({name,width,height,label,fill,badge,symbol,color,size})=>{
   const artwork=[
    ['circle',{cx:16,cy:16,r:16,fill:'Fill color'}],
    ['text',{x:16,y:16,fill:'Text color','font-size':size,'font-weight':'bold',
     'text-anchor':'middle','dominant-baseline':'central'},{field:'Caption'}],
    ['circle',{cx:27,cy:27,r:5,fill:'Status color',stroke:'#ffffff','stroke-width':2}]
   ];
   if(symbol)artwork.push(['path',{d:symbol,fill:'#ffffff',transform:'translate(22 22) scale(.1)'}]);
   return [key(name),name,'Atlassian '+name,null,null,width,height,anchors,
    [['Caption',label],['Fill color',fill],['Text color',color],['Status color',badge]],artwork];
  }),
  ...banners.map(({name,width,height,label,fill,color,size})=>[
   key(name),name,'Atlassian '+name,null,null,width,height,anchors,
   [['Caption',label],['Fill color',fill],['Text color',color]],
   [['rect',{width,height,fill:'Fill color'}],
    ['path',{d:alertPath,fill:'Text color','fill-rule':'evenodd',transform:'translate(93.75 15) scale(.19962 .23427)'}],
    ['text',{x:124,y:25,fill:'Text color','font-size':size,'dominant-baseline':'central',
     'font-family':'Arial'},{field:'Caption'}]]
  ])
 ]
};
