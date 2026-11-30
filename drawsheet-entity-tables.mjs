// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Entity-relationship table templates.
const templates=[
 ["Table 1",{"columns":2,"rows":4,"width":180,"height":150,"titleHeight":30,"columnWidths":[30,150],"cells":["PK","UniqueID","","Row 1","","Row 2","","Row 3"],"keyRowCount":1}],
 ["Table 2",{"columns":2,"rows":4,"width":180,"height":150,"titleHeight":30,"columnWidths":[60,120],"cells":["PK,FK1","Row 1","PK,FK2","Row 2","","Row 3","","Row 4"],"keyRowCount":2}],
 ["Table Row 1",{"columns":2,"rows":1,"width":180,"height":32,"columnWidths":[30,150],"cells":["","Row"]}],
 ["Table Row 2",{"columns":2,"rows":1,"width":180,"height":32,"columnWidths":[30,150],"cells":["FK","UniqueID"]}],
 ["Table Row 3",{"columns":2,"rows":1,"width":180,"height":32,"columnWidths":[30,150],"cells":["PK","UniqueID"],"keyRowCount":1}],
 ["List",{"columns":1,"rows":3,"width":160,"height":110,"titleHeight":26,"title":"List","grid":false,"leftAlign":true,"cells":["Item 1","Item 2","Item 3"],"fillEnabled":false}],
 ["List Item 1",{"columns":1,"rows":1,"width":64,"height":30,"grid":false,"frameless":true,"leftAlign":true,"cells":["Item"]}],
 ["List Item 2",{"columns":2,"rows":1,"width":90,"height":30,"columnWidths":[30,60],"grid":false,"frameless":true,"dashedDivider":true,"leftAlign":true,"cells":["","Item"]}],
 ["Entity with Attributes",{"columns":1,"rows":1,"width":160,"height":120,"titleHeight":50,"title":"Entity","grid":false,"leftAlign":true,"multiline":true,"cells":["+Attribute1\n+Attribute2\n+Attribute3"]}],
 ["Hierarchy",{"columns":2,"rows":1,"width":100,"height":100,"grid":false,"hierarchy":true,"cells":["main","sub"]}]
];
const cellOptions=Object.fromEntries(Array.from({length:8},(_,i)=>['Cell '+(i+1),{multiline:true,maximumLength:160}]));
export const entityTableFamily={
 namespace:'er',slug:'tables',name:'Entity tables and lists',discipline:'Design',category:'Entity relationships',
 manufacturer:'',prefix:'ER',package:'Entity-relationship diagram',minScale:1,fitLongSide:true,fieldOptions:cellOptions,
 rows:templates.map(([name,t])=>{
  const {width,height,columns,rows,cells,titleHeight=0,columnWidths,grid=true,keyRowCount}=t;
  const rowHeight=(height-titleHeight)/rows;
  const boundary=columnWidths?.[0]??width/columns;
  const fields=[['Fill color',t.fillEnabled===false||t.frameless?'none':'#ffffff'],['Line color','#34465c'],['Text color','#243244']];
  const artwork=[];
  const line=(d,dash='none')=>['path',{d,fill:'none',stroke:'Line color','stroke-dasharray':dash}];
  const text=(field,x,y,anchor,bold=false)=>['text',{x,y,fill:'Text color','font-size':12,
   'font-weight':bold?'bold':'normal','text-anchor':anchor,'dominant-baseline':'central'},{field,wrap:24}];
  if(!t.frameless)artwork.push(['rect',{width:t.hierarchy?width/2:width,height,fill:'Fill color',stroke:'Line color'}]);
  else artwork.push(['rect',{width,height,fill:'transparent'}]);
  if(t.hierarchy)artwork.push(['rect',{x:width/2,y:height*.05,width:width*.45,height:height*.9,rx:5,ry:6.25,fill:'Fill color',stroke:'Line color'}]);
  if(titleHeight){
   fields.push(['Title',t.title??name]);artwork.push(line('M0 '+titleHeight+'H'+width),text('Title',width/2,titleHeight/2,'middle',true));
  }
  if(columns>1&&(grid||t.dashedDivider))artwork.push(line('M'+boundary+' '+titleHeight+'V'+height,t.dashedDivider?'5 4':'none'));
  if(grid)for(let row=1;row<rows;row++)if(keyRowCount===undefined||row===keyRowCount)artwork.push(line('M0 '+(titleHeight+row*rowHeight)+'H'+width));
  cells.forEach((value,index)=>{
   const field='Cell '+(index+1),row=Math.floor(index/columns),col=index%columns;
   const left=col?boundary:0,right=col||columns===1?width:boundary;
   fields.push([field,value]);
   const y=titleHeight+(row+.5)*rowHeight-(t.multiline?16:0);
   artwork.push(text(field,t.leftAlign?left+8:(left+right)/2,y,t.leftAlign?'start':'middle',col===0&&row<(keyRowCount??0)));
  });
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  return [key,name,'ER diagram '+name,null,null,width,height,[[0,.5],[1,.5]],fields,artwork];
 })
};
