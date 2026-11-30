// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Data flow diagram symbols.
const definitions=[
 ["Start / End",80,30,"Rounded Rectangle",null],
 ["Activity / Process / Entity / External Interactor",100,50,"Rectangle",null],
 ["Decision / Entity Relationship",60,50,"Diamond",null],
 ["Reference",30,30,"Ellipse",null],
 ["Product / Result",100,50,"Parallelogram",null],
 ["Order / Command",100,50,"Manual Input",null],
 ["Information / Data Carrier / SOP",100,70,"Document",null],
 ["Information/Data Carrier/SOP / Stop State",60,60,null,"M3 3H157L80 61Z"],
 ["Final Report / Archive",60,60,null,"M3 3H157L80 61Z M19 14H141"],
 ["Check",100,50,"Hexagon",null],
 ["Check 2",100,50,null,"M22 2H138L158 32L138 62H22L2 32Z M138 2L117 32L138 62"],
 ["Data Process",30,30,"Ellipse",null],
 ["Data Process / State",60,60,"Ellipse",null],
 ["Multiple Process / Start State / Multi State",60,60,"Double Ellipse",null],
 ["Stop State",60,60,"Ellipse",null],
 ["Data Store (Open Sides)",100,30,null,"M1 3H159 M1 61H159"],
 ["Data Store (Open Right)",100,30,null,"M159 3H1V61H159"],
 ["Data Store with ID",100,30,null,"M159 3H1V61H159 M31 3V61"],
 ["Entity",100,50,"Swimlane/Container",null],
 ["Object",120,120,"Cloud",null],
 ["Oval Process",100,50,"Ellipse",null],
 ["Data Store (Cylinder)",60,80,"Cylinder/Database",null],
 ["External Entity",100,100,null,"M2 2H130L158 16V62H28L2 48Z M2 2L28 16H158 M28 16V62"],
 ["Loop",80,30,null,"M6 8Q6 1 14 1H146Q154 1 154 8V56Q154 63 146 63H14Q6 63 6 56Z M149 12L11 51"],
 ["Directional Connector",50,50,"Directional Connector",null]
];
const paths={
 Diamond:'M80 0L160 32L80 64L0 32Z',
 Document:'M0 0H160V54.4Q120 37.12 80 54.4Q40 71.68 0 54.4V9.6Z',
 'Manual Input':'M5 17L155 4V60H5Z',
 Cloud:'M40 16C8 16 0 32 25.6 35.2C0 42.24 28.8 57.6 49.6 51.2C64 64 112 64 128 51.2C160 51.2 160 38.4 140 32C160 19.2 128 6.4 100 12.8C80 3.2 48 3.2 40 16Z',
 'Cylinder/Database':'M0 13C0 -4 160 -4 160 13V53C160 70 0 70 0 53ZM0 13C0 30 160 30 160 13',
 'Swimlane/Container':'M4 4H156V60H4Z M4 21H156',
 Hexagon:'M32 0H128L160 32L128 64H32L0 32Z',
 Parallelogram:'M0 64L32 0H160L128 64Z',
 'Directional Connector':'M8 32H155M139 22L155 32L139 42'
};
export const dataFlowFamily={
 namespace:'dfd',slug:'symbols',name:'Data flow symbols',discipline:'Design',category:'Data flow',
 manufacturer:'',prefix:'DF',package:'Data flow diagram',minScale:1,fitLongSide:true,
 rows:definitions.map(([name,width,height,base,custom])=>{
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  const idField=name==='External Entity'||name==='Data Store with ID';
  const open=name.startsWith('Data Store')&&base!=='Cylinder/Database'||base==='Directional Connector';
  const fields=[['Line color','#34465c']];
  if(!open)fields.push(['Fill color','#ffffff']);
  const transform='scale('+width/160+' '+height/64+')';
  const style={transform,fill:open?'none':'Fill color',stroke:'Line color',
   'stroke-width':name==='Stop State'?5:1.5,'vector-effect':'non-scaling-stroke'};
  const d=custom??paths[base];
  let artwork;
  if(d)artwork=[['path',{d,...style}]];
  else if(base==='Ellipse'||base==='Double Ellipse'){
   artwork=[['ellipse',{cx:80,cy:32,rx:80,ry:32,...style}]];
   if(base==='Double Ellipse')artwork.push(['ellipse',{cx:80,cy:32,rx:72,ry:25,...style,fill:'none'}]);
  }else artwork=[['rect',{width:160,height:64,rx:base==='Rounded Rectangle'?14:0,...style}]];
  if(idField){
   fields.push(['Identifier',name==='External Entity'?'Id':'']);
   artwork.push(['text',{x:name==='External Entity'?36:15,y:name==='External Entity'?28:37,
    'text-anchor':'middle',fill:'Line color','font-size':12,transform},{field:'Identifier'}]);
  }
  return [key,name,'DFD '+name,null,null,width,height,[[0,.5],[1,.5]],fields,artwork];
 })
};
