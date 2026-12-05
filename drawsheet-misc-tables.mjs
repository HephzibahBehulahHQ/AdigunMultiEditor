// Miscellaneous table geometry from DrawSheet workspace/editor.js at 986aa7e.
const templates=[
 ['Vertical List',60,60,1,4,{grid:false,frameless:true,left:true,cells:['Item 1','Item 2','Item 3','Item 4']}],
 ['Table 1',180,120,3,3,{size:16,ports:true}],
 ['Table 2',180,120,3,3,{numbered:true,grid:false,ports:true}],
 ['Table with Title 1',180,150,3,3,{header:30,size:16,ports:true}],
 ['Table with Title 2',180,120,2,3,{header:30,widths:[40,140],size:16,ports:true,rowLines:false,leftColumn:1,cells:['1','Value 1','2','Value 2','3','Value 3']}],
 ['Cross-Functional Flowchart',400,400,4,3,{header:40,phase:40,widths:[40,120,120,120],size:16,ports:true,
  cells:['Actor 1','Phase 1','Phase 2','Phase 3','Actor 2','','','','Actor 3','','','']}],
 ['Table (Assets)',280,160,3,5,{widths:[93,94,93],heights:[33,32,31,33,31],fill:'#a7c942',stroke:'#98bf21',
  rowFills:[null,'#ffffff','#eaf2d3','#ffffff','#eaf2d3'],firstBold:true,
  cells:['Title 1','Title 2','Title 3',...Array.from({length:12},(_,i)=>'Value '+(i+1))]}],
 ['Table (Borderless Cells)',180,140,3,3,{heights:[47,46,47],numbered:true,grid:false,fill:'none',stroke:'#c0c0c0'}],
 ['Table (Grid)',180,140,3,3,{heights:[47,46,47],numbered:true,fill:'none'}],
 ['HTML Table 4',180,180,1,3,{firstBold:true,fill:'none',multiline:true,
  cells:['Title','Section 1.1\nSection 1.2\nSection 1.3','Section 2.1\nSection 2.2\nSection 2.3']}]
];
const offsets=(sizes,start=0)=>sizes.reduce((out,size)=>[...out,out.at(-1)+size],[start]);
export const miscTableFamily={
 namespace:'stencil',slug:'misc-tables',name:'DrawSheet tables',discipline:'Design',category:'Diagram shapes',
 manufacturer:'',prefix:'SH',package:'Diagram stencil',minScale:1,fitLongSide:true,
 fieldOptions:Object.fromEntries(Array.from({length:15},(_,i)=>['Cell '+(i+1),{multiline:true,maximumLength:160}])),
 rows:templates.map(([name,width,height,columns,rows,t])=>{
  const header=t.header??0;
  const widths=t.widths??Array(columns).fill(width/columns),heights=t.heights??Array(rows).fill((height-header)/rows);
  const xs=offsets(widths),ys=offsets(heights,header);
  const fields=[['Fill color',t.fill??(t.frameless?'none':'#18314a')],['Line color',t.stroke??'#dceaff'],
   ['Text color',t.rowFills?'#172412':'#dceaff']];
  const artwork=[['rect',{width,height,fill:t.frameless?'transparent':'Fill color',stroke:t.frameless?'none':'Line color','pointer-events':'all'}]];
  const line=d=>['path',{d,fill:'none',stroke:'Line color'}];
  const label=(field,x,y,size,anchor='middle',bold=false,layout={},transform)=>['text',{
   x,y,fill:'Text color','font-size':size,'font-family':'Arial, sans-serif','font-weight':bold?'700':'400',
   'text-anchor':anchor,'dominant-baseline':'central',...(transform?{transform}:{})
  },{field,...layout}];
  for(const [row,color] of (t.rowFills??[]).entries()){
   if(color)artwork.push(['rect',{y:ys[row],width,height:heights[row],fill:color}]);
  }
  if(header){
   fields.push(['Title',name]);
   artwork.push(line(`M0 ${header}H${width}`),label('Title',width/2,header/2,16,'middle',true));
  }
  if(t.grid!==false){
   for(const x of xs.slice(1,-1))artwork.push(line(`M${x} ${header}V${height}`));
   if(t.rowLines!==false)for(const y of ys.slice(1,-1))artwork.push(line(`M0 ${y}H${width}`));
  }
  if(t.phase)artwork.push(line(`M${xs[1]} ${header+t.phase}H${width}`));
  for(let i=0;i<rows*columns;i++){
   const field='Cell '+(i+1),row=Math.floor(i/columns),col=i%columns;
   const left=t.left||t.leftColumn===col,size=t.size??12;
   const x=xs[col]+(left?6:widths[col]/2),y=ys[row]+(t.phase&&row===0&&col>0?t.phase:heights[row])/2;
   const transform=t.phase&&col===0?`rotate(-90 ${x} ${y})`:undefined;
   fields.push([field,t.cells?.[i]??(t.numbered?'Value '+(i+1):'')]);
   artwork.push(label(field,x,y,size,left?'start':'middle',t.firstBold&&row===0,
    t.multiline?{wrap:25,leading:16,center:true,maxLines:3}:{},transform));
  }
  const anchors=t.ports?heights.flatMap((h,i)=>[[0,(ys[i]+h/2)/height],[1,(ys[i]+h/2)/height]]):[[0,.5],[1,.5]];
  return [name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),name,name,null,null,width,height,anchors,fields,artwork];
 })
};
export const csvTableType=(columns,rows)=>'drawsheet:stencil-csv-table:'+columns+'x'+rows;
const csvDimensions=Array.from({length:64},(_,i)=>[i%8+1,Math.floor(i/8)+1]);
const csvFields=Object.fromEntries(Array.from({length:64},(_,i)=>['Cell '+(i+1),{multiline:true,maximumLength:200}]));
export const csvTableFamily={
 namespace:'stencil',slug:'csv-table',name:'CSV tables',discipline:'Design',category:'Diagram shapes',
 manufacturer:'',prefix:'SH',package:'Diagram table',hidden:true,fieldOptions:csvFields,
 rows:csvDimensions.map(([columns,rows])=>{
  const width=120*columns,height=60*rows;
  const fields=[['Fill color','#18314a'],['Line color','#dceaff'],['Text color','#dceaff']];
  const grid=['M0 0 H'+width+' V'+height+' H0 Z'];
  for(let col=1;col<columns;col++)grid.push('M'+col*120+' 0 V'+height);
  for(let row=1;row<rows;row++)grid.push('M0 '+row*60+' H'+width);
  const artwork=[['path',{d:grid[0],fill:'Fill color','pointer-events':'all'}],
   ['path',{d:grid.join(' '),fill:'none',stroke:'Line color'}]];
  for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
   const field='Cell '+(row*columns+col+1);
   fields.push([field,'']);
   artwork.push(['text',{x:col*120+8,y:row*60+9,fill:'Text color','font-size':12,
    'font-family':'system-ui','dominant-baseline':'hanging'},{field,wrap:16,leading:14,maxLines:3,breakLongWords:true}]);
  }
  return [columns+'x'+rows,'CSV table '+columns+' × '+rows,'CSV table',null,null,width,height,
   [[0,.5],[1,.5]],fields,artwork];
 })
};
export const sqlTableType=rows=>'drawsheet:stencil-sql-table:'+rows+'-columns';
export const sqlTableFamily={
 ...csvTableFamily,slug:'sql-table',name:'SQL tables',
 fieldOptions:{...csvFields,Title:{maximumLength:200}},
 rows:Array.from({length:8},(_,index)=>{
  const columns=index+1,width=280,height=40+60*columns;
  const fields=[['Fill color','#18314a'],['Line color','#dceaff'],['Text color','#dceaff'],['Title','Table']];
  const artwork=[['rect',{width,height,fill:'Fill color',stroke:'Line color','pointer-events':'all'}],
   ['text',{x:10,y:15,fill:'Text color','font-size':14,'font-family':'system-ui','font-weight':700},
    {field:'Title',wrap:30,leading:14,maxLines:2,breakLongWords:true}]];
  for(let i=0;i<columns;i++){
   const y=40+i*60,field='Cell '+(i+1);
   fields.push([field,'']);
   artwork.push(['path',{d:'M0 '+y+' H'+width,fill:'none',stroke:'Line color'}],
    ['text',{x:10,y:y+9,fill:'Text color','font-size':12,'font-family':'system-ui','dominant-baseline':'hanging'},
     {field,wrap:38,leading:14,maxLines:3,breakLongWords:true}]);
  }
  return [columns+'-columns','SQL table','SQL schema table',null,null,width,height,
   [[.5,0],[1,.5],[.5,1],[0,.5]],fields,artwork];
 })
};
