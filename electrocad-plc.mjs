// AdigunElectroCAD 37add1103ff1146a39bd0e8f99eb82c0db34da5c
// src/catalog/siemensSm1223.ts and src/components/functionalSymbols.tsx
const pin=(connector,number,label,x,y,direction,kind='control')=>({
 id:connector.toLowerCase()+'-'+number,label,x,y,direction,kind
});
const channelPins=(connector,start,startX,output=false)=>Array.from({length:4},(_,i)=>
 pin(connector,i+4,(output?'Q':'I')+(start+i),startX+i*22,output?55:-55,output?'output':'input'));
const connectors=[
 ['X10','24 V DC · DI 0–3',[
   pin('X10',1,'L+',-142,-55,'input'),pin('X10',2,'M',-120,-55,'input'),
   pin('X10',3,'1M',-98,-55,'input'),...channelPins('X10',0,-76)
 ]],
 ['X11','Functional earth · DI 4–7',[
   pin('X11',1,'FE',20,-55,'bidirectional','shield'),pin('X11',3,'2M',42,-55,'input'),
   ...channelPins('X11',4,64)
 ]],
 ['X12','DQ 0–3',channelPins('X12',0,-120,true)],
 ['X13','DQ 4–7',channelPins('X13',4,54,true)]
];
const grid=({x,y})=>[Math.sign(x)*Math.round(Math.abs(x)/20)*20,Math.sign(y)*60];
const terminals=connectors.flatMap(([, ,pins])=>pins);
const digitalOutputs=terminals.filter(pin=>pin.direction==='output');
const labels=[['SM 1223 · 8 DI / 8 DQ',0,4]];
const paths=['M-156 -35h312v70h-312z'];
for(const [name,title,pins] of connectors){
 const points=pins.map(grid), edge=points[0][1]<0?-35:35;
 labels.push([name+' · '+title,(points[0][0]+points.at(-1)[0])/2,edge<0?-19:25]);
 for(const [x,y] of points)paths.push('M'+x+' '+edge+'V'+y);
}
export const sm1223={
 id:'electrocad:siemens.sm1223.6es7223-1bh32-0xb0',
 source:'AdigunElectroCAD',revision:'37add1103ff1146a39bd0e8f99eb82c0db34da5c',
 discipline:'PLC',category:'PLC & I/O',family:'Digital I/O',
 manufacturer:'Siemens',model:'S7-1200 SM 1223',short:'SM 1223',prefix:'IO',
 package:'6ES7223-1BH32-0XB0',pins:terminals.map(p=>p.label),terminals,
 modelId:'siemens-sm1223-digital-io',path:paths.join(' '),labels,
 inputModule:{
   classicBackplane:true,
   channels:{inputPins:Object.fromEntries(terminals.filter(pin=>/^I\d$/.test(pin.label)).map(pin=>[pin.label,pin.id]))},
   inputGroups:connectors.slice(0,2).map(([, ,pins])=>({
     common:pins.find(pin=>/^[12]M$/.test(pin.label)).id,
     inputs:pins.filter(pin=>/^I\d$/.test(pin.label)).map(pin=>pin.id)
   })),
   inputSignalVoltage:{minimumVoltageV:15,maximumVoltageV:30}
 },
 outputModule:{
   supplyPositive:'x10-1',supplyNegative:'x10-2',
   supplyVoltage:{minimumVoltageV:20.4,maximumVoltageV:28.8},
   outputPins:Object.fromEntries(digitalOutputs.map(pin=>[pin.label,pin.id]))
 },
 fields:{
   nominalVoltageV:{type:'number',default:24,min:0,label:'Nominal voltage (V DC)'},
   backplaneCpu:{type:'string',default:'',label:'Backplane CPU'},
   ...Object.fromEntries(digitalOutputs.map(pin=>['force'+pin.label,{
     type:'choice',default:'false',label:'Force '+pin.label,choices:{false:'Off',true:'On'}
   }]))
 },
 documentation:'Steady-state DC diagnostics with a compatible powered backplane CPU. Forced outputs act as ideal sourcing switches when the module field supply is in range. Program execution, timing, current limits and leakage are excluded.',
 pinPoints:terminals.map(grid),previewBounds:'-166 -70 332 140',
 specifications:{nominalVoltage:{value:24,unit:'V DC'},digitalInputs:{value:8},digitalOutputs:{value:8}},
 datasheet:'https://cache.industry.siemens.com/dl/files/129/109764129/att_974298/v1/s71200_system_manual_en-US_en-US.pdf'
};
