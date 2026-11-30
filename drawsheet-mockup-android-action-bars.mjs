// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android contextual and split action bars.
const layouts=[
 ['Contextual Action Bar',true,false],
 ['Contextual Split Action Bar',true,true],
 ['Split Action Bar',false,true]
];
const rows=[];
for(const [label,contextual,split] of layouts)for(const landscape of [false,true])for(const bright of [false,true]){
 const name=label+(landscape?' Landscape':'')+(bright?' (Bright)':'');
 const width=landscape?320:185,height=split?70:30;
 const base=landscape?280:174,scale=width/base;
 const transform='scale('+scale+' 1)';
 const fill=bright?'#e6e6e6':contextual?'#002e3e':'#1a1a1a';
 const ink=split&&(!contextual||landscape&&bright)?'#999999':'#ffffff';
 const fields=[['Fill color',fill],['Icon color',ink],['Text color',bright?'#000000':'#ffffff']];
 const artwork=[['rect',{width,height,fill:'transparent'}]];
 for(const y of split?[0,40]:[0])artwork.push(['rect',{y,width,height:30,fill:'Fill color'}]);
 const line={fill:'none',stroke:'Icon color','stroke-width':1,transform};
 const confirm='M6 13L12 20L24 6M35 6V24';
 artwork.push(['path',{d:contextual?confirm:'M10 8L5 15L10 22',...line,
  'stroke-dasharray':!split&&!landscape?'1 1':'none'}]);
 if(split){
  for(const y of [46,52.5,59])artwork.push(['rect',{x:landscape?260:155,y,width:5,height:5,transform,fill:'Icon color'}]);
 }else{
  const group=transform+' translate('+(landscape?105:0)+' 0)';
  const iconLine={...line,transform:group};
  artwork.push(['rect',{x:100,y:6,width:18,height:18,...iconLine,'stroke-dasharray':'1 1'}]);
  for(const x of [102,110])for(const y of [8,16])artwork.push(['rect',{x,y,width:6,height:6,transform:group,fill:'Icon color'}]);
  artwork.push(['path',{d:'M129 18L141 13A1.5 1.5 0 1 0 139 14M129 13L141 17A1.5 1.5 0 1 1 139 16M136 18V24H125V6H136V12',...iconLine}],
   ['rect',{x:155,y:9,width:10,height:15,...iconLine}],
   ['path',{d:'M157 13.5H163M157 11H160M157 16.5H160M157 19H161M155 21H153V6H163V9',...iconLine}]);
 }
 const captions=split?[contextual?'Contextual':'Split','Action']:['Action'];
 captions.forEach((caption,index)=>{
  const field='Caption '+(index+1);
  fields.push([field,caption]);
  artwork.push(['text',{x:(contextual?34:18),y:19+40*index,fill:'Text color','font-family':'Arial',
   'font-size':12,'font-weight':'bold'},{field}]);
 });
 rows.push([name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),name,
  'Android '+name,null,null,width,height,[[0,.5],[1,.5]],fields,artwork]);
}
export const androidActionBarFamily={
 slug:'android-action-bars',name:'Android action bars',minScale:1,fitLongSide:true,rows
};
