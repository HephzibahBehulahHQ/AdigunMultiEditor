import {parts,sourceParts,snapped} from './circuit.mjs?v=3cbe891fe467abf3';

const standardParts={
 'power.dc-source':['V',['+','-']],
 'passive.resistor':['R',['1','2']],
 'passive.capacitor':['C',['1','2']],
 'passive.inductor':['L',['1','2']],
 'sensor.ti-lm35dz':['simulator:ti.lm35dz-nopb',['VCC','OUT','GND']],
 'sensor.microchip-mcp9700a-to':['simulator:microchip.mcp9700a-e-to',['VCC','OUT','GND']],
 'relay.omron-g5v1-dc12-coil':['simulator:relay.omron-g5v1-dc12-coil-only',['COIL1','COIL2']],
 'ground.signal':['G',['0']]
};
const nativeTypeAliases={
 'display.sc56-11ewa':'simulator:kingbright.sc56-11ewa',
 'sensor.vishay-tsop38438':'simulator:vishay.tsop38438',
 'active.24lc02b-ip':'simulator:microchip.24lc02b-i-p'
};
// Logical pin names in AdigunSimulator core.mjs mapped to physical package pins.
const logicalPins={
 'active.atmega328p-blink':{D13:'19',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'input.uart-frame-source':{TX:'1',GND:'2'},
 'active.atmega328p-uart-rx':{RX:'2',VALID:'14',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.atmega328p-uart-tx':{TX:'3',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.atmega328p-ir-decoder':{INT0:'4',TX:'3',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.atmega328p-spi-display':{SCK:'19',MOSI:'17',CS:'16',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20',
   BIT0:'2',BIT1:'3',BIT2:'4',BIT3:'5',BIT4:'6',BIT5:'11',BIT6:'12',BIT7:'13'},
 'active.atmega328p-button-toggle':{D2:'4',D13:'19',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.atmega328p-temperature-monitor':{A0:'23',D8:'14',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20',AREF:'21'},
 'active.atmega328p-ultrasonic-ranger':{D9:'15',D8:'14',SDA:'27',SCL:'28',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.atmega328p-servo-control':{A0:'23',D9:'15',AREF:'21',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.atmega328p-stepper-control':{D2:'4',D3:'5',D4:'6',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.raspberry-pi-pico-voltmeter':{ADC0:'31',AGND:'33',VCC:'36',GND:'38',SDA:'6',SCL:'7'},
 'active.seeed-xiao-esp32c3-telemetry':{ADC:'2',TX:'7',VCC:'12',GND:'13'},
 'active.tps3710-ideal':{GND1:'1',VDD:'2',GND2:'3',SENSE:'4',GND3:'5',OUT:'6'},
 'diode.schottky':{A:'1',K:'2'},
 'active.ti-lm2577-adjustable':{COMP:'1',FB:'2',GND:'3',SW:'4',VIN:'5'},
 'connector.boost-output-2':{VOUT:'1',GND:'2'},
 'active.pic16f886-adc-bargraph':{MCLR:'1',AN0:'2',VSS:'8',VSS2:'19',VDD:'20',
   BAR0:'21',BAR1:'22',BAR2:'23',BAR3:'24',BAR4:'25',BAR5:'26',BAR6:'11',BAR7:'12',BAR8:'13',BAR9:'14'},
 'output.kingbright-dc10ewa':Object.fromEntries(Array.from({length:10},(_,i)=>[['A'+i,String(i+1)],['K'+i,String(20-i)]]).flat()),
 'passive.bourns-4606x-bussed':{C:'1',R0:'2',R1:'3',R2:'4',R3:'5',R4:'6'},
 'input.b3f-1000-sample-sequence':{VCC:'1',OUT:'3'},
 'active.atmega328p-alu4':{A0:'2',A1:'3',A2:'4',A3:'5',B0:'6',B1:'11',B2:'12',B3:'13',SUB:'14',
   SUM0:'23',SUM1:'24',SUM2:'25',SUM3:'26',CARRY:'27',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20'},
 'active.atmega328p-pwm-dimmer':{A0:'23',D9:'15',MCU_RESET_N:'1',GND:'8',AGND:'22',VCC:'7',AVCC:'20',AREF:'21'},
 'input.bourns-3296w-adc':{GND:'1',OUT:'2',VCC:'3'},
 'active.2n7000-d74z':{S:'1',G:'2',D:'3'},
 'active.cd4027be-toggle':{'2CLR':'4','2PRE':'7',GND:'8',PRE:'9',J:'10',K:'11',CLR:'12',CLK:'13',Q:'15',VCC:'16'},
 'active.cd4026be-decade':{CLK:'1',INHIBIT:'2',ENABLE:'3',SEG_F:'6',SEG_G:'7',GND:'8',SEG_D:'9',SEG_A:'10',SEG_E:'11',SEG_B:'12',SEG_C:'13',RESET:'15',VCC:'16'},
 'display.sc56-11ewa':{E:'1',D:'2',K1:'3',C:'4',DP:'5',B:'6',A:'7',K2:'8',F:'9',G:'10'},
 'active.sn74hc161n-counter':{RESET_N:'1',Q3:'11',Q2:'12',Q1:'13',Q0:'14'},
 'active.sn74hc153n-mux':{'1G':'1',S1:'2',I3:'3',I2:'4',I1:'5',I0:'6',Y:'7',S0:'14','2G':'15'},
 'active.cd4555be-decoder':{'1E':'1',A0:'2',A1:'3',Y0:'4',Y1:'5',Y2:'6',Y3:'7','2E':'15'},
 'active.cd4532be-encoder':{CODE1:'6',CODE0:'9',VALID:'14'},
 'sensor.vishay-tsop38438':{OUT:'1',GND:'2',VCC:'3'},
 'active.24lc02b-ip':{GND:'4',SDA:'5',SCL:'6',WP:'7',VCC:'8'}
};
const pairKey=(a,b)=>JSON.stringify([a,b].sort());
function parseEngineeringResistance(value){
 const parsed=String(value).trim().match(/^([\d.]+)\s*([kKM]?)\s*(?:Ω|ohms?)\s+per branch$/i);
 if(!parsed)return '';
 const number=Number(parsed[1]);
 return Number.isFinite(number)?number*({k:1000,K:1000,M:1000000}[parsed[2]]??1):'';
}

function readWires(project,terminals,componentIds){
 const readPoint=point=>{
   if(!Array.isArray(point)||!Number.isFinite(point[0])||!Number.isFinite(point[1]))
     throw Error('Invalid AdigunSimulator wire coordinate');
   return snapped({x:point[0],y:point[1]});
 };
 const readAnchor=key=>{
   if(!terminals.has(key))throw Error('Unknown AdigunSimulator terminal '+key);
   return terminals.get(key);
 };
 let nextWire=0;
 const wireId=()=>{
   let id;
   do{id='simulator-wire-'+(++nextWire)}while(componentIds.has(id));
   return id;
 };
 const routes=new Map(),junctionsByWire=new Map(),bridges=new Set(),wires=[],seen=new Set();
 for(const junction of project.schematicJunctions??[]){
   const anchor={...readPoint(junction.point),j:'source-junction:'+junction.id};
   for(const id of junction.wires){
     if(!junctionsByWire.has(id))junctionsByWire.set(id,[]);
     junctionsByWire.get(id).push({point:junction.point,anchor});
   }
   for(const [a,b] of junction.bridges??[])bridges.add(pairKey(a,b));
 }
 const color=value=>typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)?value:undefined;
 const paletteColor=color(project.palette?.colors?.wire);
 function wireAppearance(appearance){
   const stroke=color(appearance?.color)??paletteColor;
   const {sizeMm2,gaugeAwg}=appearance??{};
   const area=Number.isFinite(sizeMm2)&&sizeMm2>=.001&&sizeMm2<=300?sizeMm2:undefined;
   const gauge=area!==undefined&&Number.isInteger(gaugeAwg)&&gaugeAwg>=0&&gaugeAwg<=40?gaugeAwg:undefined;
   const style={...(stroke?{color:stroke}:{}),...(area===undefined?{}:{width:Math.min(5,1.5+Math.log10(1+area)*1.5)})};
   return {
     ...(Object.keys(style).length?{style}:{}),
     ...(area===undefined?{}:{sourceConductor:{sizeMm2:area,...(gauge===undefined?{}:{gaugeAwg:gauge})}})
   };
 }
 function addRoute(route){
   const junctions=junctionsByWire.get(route.id)??[];
   const matched=new Set();
   const routed=point=>{
     const location=readPoint(point);
     const matches=junctions.filter(item=>Math.hypot(point[0]-item.point[0],point[1]-item.point[1])<1e-7);
     if(matches.length>1)throw Error('Multiple AdigunSimulator junctions on one route point');
     if(!matches.length)return location;
     matched.add(matches[0]);
     return matches[0].anchor;
   };
   const a=readAnchor(route.from),via=(route.waypoints??[]).map(routed);
   const b=route.to===null?routed(route.end):readAnchor(route.to);
   if(matched.size!==junctions.length)throw Error('AdigunSimulator junction is missing its route waypoint');
   wires.push({id:wireId(),a,b,via,...wireAppearance(route.appearance)});
 }
 for(const route of project.schematicWires??[]){
   if(route.to===null){addRoute(route);continue}
   const key=pairKey(route.from,route.to);
   if(routes.has(key))throw Error('Duplicate AdigunSimulator wire route');
   routes.set(key,route);
 }
 for(const net of project.nets){
   if(!Array.isArray(net?.endpoints))throw Error('Invalid AdigunSimulator net');
   for(const key of net.endpoints){
     const {part,pin}=readAnchor(key),physical=part+':'+pin;
     if(seen.has(physical))throw Error('AdigunSimulator terminal appears more than once: '+key);
     seen.add(physical);
   }
   const edges=net.connections??net.endpoints.slice(1).map(endpoint=>[net.endpoints[0],endpoint]);
   const endpoints=new Set(net.endpoints);
   for(const [from,to] of edges){
     if(!endpoints.has(from)||!endpoints.has(to))throw Error('AdigunSimulator connection is outside its net');
     const key=pairKey(from,to),route=routes.get(key);
     if(bridges.has(key))continue; // Already connected by the explicit routed junction.
     if(route){addRoute(route);routes.delete(key)}
     else wires.push({id:wireId(),a:readAnchor(from),b:readAnchor(to),...wireAppearance()});
   }
 }
 if(routes.size)throw Error('AdigunSimulator route has no matching net connection');
 return wires;
}

export function readSimulatorSchematic(project){
 if(project.schemaVersion!==1)throw Error('Unsupported AdigunSimulator project version');
 if(!Array.isArray(project.components)||!Array.isArray(project.nets))
   throw Error('Invalid AdigunSimulator schematic');

 const terminals=new Map(),componentIds=new Set();
 const lm2577=project.components.some(part=>part?.libraryId==='active.ti-lm2577-adjustable');
 const lightSensors=project.components.filter(part=>part?.libraryId==='passive.ldr');
 const sourceLight=lightSensors.length===1?String(lightSensors[0].value??'').match(/(?:^|;)\s*light\s+(\d+(?:\.\d+)?)\s*%/i)?.[1]:undefined;
 const definitions=project.components.map(component=>{
   const libraryId=component?.libraryId;
   const xglModel=sourceParts[libraryId]?.modelId;
   const nativeXgl=xglModel==='simulator-xgl-impedance'||xglModel==='simulator-xgl-winding';
   const nativeType=nativeXgl?libraryId:lm2577&&libraryId==='diode.schottky'&&/\b1N5822G?\b/i.test(component.value)?'simulator:onsemi.1n5822-boost':
     Object.hasOwn(nativeTypeAliases,libraryId)?nativeTypeAliases[libraryId]:'simulator:'+libraryId;
   const packageRelay=component?.libraryId==='relay.omron-g5v1-dc12-coil'&&project.nets.some(net=>
     net.endpoints?.some(endpoint=>sourceParts[nativeType].pins.some(pin=>endpoint===component.instanceId+':'+pin)));
   const sourceJk=component?.libraryId==='active.cd4027be-toggle'&&project.nets.some(net=>
     net.endpoints?.includes(component.instanceId+':CLK'));
   const jkType='simulator:active.cd4027be-toggle-clocked';
   const [type,pinNames]=sourceJk?[jkType,sourceParts[jkType].pins]:!packageRelay&&Object.hasOwn(standardParts,component?.libraryId)?standardParts[component.libraryId]:
     [nativeType,nativeXgl?sourceParts[nativeType].terminals.map(terminal=>terminal.id):sourceParts[nativeType]?.pins];
   return {component,type,pinNames};
 });
 const missing=new Map();
 for(const {component,type,pinNames} of definitions){
   if(pinNames&&parts[type])continue;
   const libraryId=component?.libraryId||'missing library ID';
   if(!missing.has(libraryId))missing.set(libraryId,[]);
   if(component?.reference)missing.get(libraryId).push(component.reference);
 }
 if(missing.size){
   const summary=Array.from(missing,([id,refs])=>refs.length?id+' ('+refs.join(', ')+')':id);
   throw Error('Unsupported AdigunSimulator components: '+summary.join('; '));
 }
 const components=definitions.map(({component,type,pinNames})=>{
   const [x,y]=component.position?.schematic??[];
   if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Missing schematic position for '+component.reference);
   const id=component.instanceId;
   if(typeof id!=='string'||!id||componentIds.has(id))throw Error('Invalid or duplicate AdigunSimulator component ID');
   componentIds.add(id);
   for(const [pin,name] of pinNames.entries())terminals.set(id+':'+name,{part:id,pin});
   const aliases=Object.hasOwn(logicalPins,component.libraryId)?logicalPins[component.libraryId]:undefined;
   if(aliases)for(const {id:physical,label} of sourceParts[type].terminals){
     const pin=pinNames.indexOf(physical);
     if(pin>=0&&sourceParts[type].terminals.filter(terminal=>terminal.label===label).length===1&&!terminals.has(id+':'+label))
       terminals.set(id+':'+label,{part:id,pin});
   }
   for(const [label,physical] of Object.entries(aliases??{})){
     const pin=pinNames.indexOf(physical);
     if(pin>=0)terminals.set(id+':'+label,{part:id,pin});
   }
   let value=type==='G'?'':component.value??parts[type][1];
   if(type==='simulator:power.solar-cell'&&sourceLight!==undefined&&!/(?:^|;)\s*light\s/i.test(value))
     value+='; Light '+sourceLight+'%';
   const temperature=sourceParts[type]?.modelId==='simulator-analog-temperature'?
     String(value).match(/\bTemperature\s+([-+]?(?:\d+(?:\.\d+)?|\.\d+))\s*°?C\b/i):null;
   const uartByte=type==='simulator:active.atmega328p-uart-tx'?
     String(value).match(/(?:^|;)\s*Byte\s+(0x[0-9a-f]+|\d+)(?=\s*(?:;|$))/i)?.[1]:undefined;
   const properties=temperature?{temperatureC:Number(temperature[1])}:
     type==='simulator:active.atmega328p-ir-decoder'?
       {tolerancePercent:Number(String(value).match(/\bTolerance\s+(\d+(?:\.\d+)?)\s*%/i)?.[1]??20)}:
     type==='simulator:onsemi.1n5822-boost'?{forwardDrop:String(value).match(/\bVf\s+(\d+(?:\.\d+)?)\s*V/i)?.[1]??''}:
     type==='simulator:passive.bourns-4606x-bussed'&&/\sper branch/i.test(value)?
       {resistanceOhm:parseEngineeringResistance(value)}:
     type==='simulator:active.seeed-xiao-esp32c3-telemetry'?{
       device:String(value).match(/(?:^|;)\s*Device\s+([^;]+)/i)?.[1].trim()??'',
       sequence:String(value).match(/(?:^|;)\s*Sequence\s+(\d+)(?=\s*(?:;|$))/i)?.[1]??''
     }:
     type==='simulator:active.atmega328p-stepper-control'?{
       steps:String(value).match(/(?:^|;)\s*Steps\s+(\d+)(?=\s*(?:;|$))/i)?.[1]??'',
       stepRateHz:String(value).match(/(?:^|;)\s*StepRate\s+(\d+(?:\.\d+)?)(?=\s*(?:;|$))/i)?.[1]??'',
       direction:String(value).match(/(?:^|;)\s*Direction\s+(CW|CCW)(?=\s*(?:;|$))/i)?.[1].toUpperCase()??''
     }:
     type==='simulator:active.pololu-1182-a4988'?{currentLimitA:String(value).match(/(?:^|;)\s*CurrentLimit\s+(\d+(?:\.\d+)?)\s*A/i)?.[1]??''}:
     type==='simulator:output.pololu-1204-motor-port'?{
       stepsPerRevolution:String(value).match(/(?:^|;)\s*StepsPerRevolution\s+(\d+)/i)?.[1]??'',
       stepAngleDegrees:String(value).match(/(?:^|;)\s*StepAngle\s+(\d+(?:\.\d+)?)/i)?.[1]??''
     }:
     type==='simulator:output.fs90c-servo-port'?Object.fromEntries(
       Object.entries({MinPulse:'minPulseUs',MaxPulse:'maxPulseUs',MinAngle:'minAngle',MaxAngle:'maxAngle',Frequency:'frequencyHz'})
         .map(([label,key])=>[key,String(value).match(new RegExp('(?:^|;)\\s*'+label+'\\s+(-?\\d+(?:\\.\\d+)?)','i'))?.[1]??''])):
     type==='simulator:sensor.us100-echo-port'?Object.fromEntries(
       Object.entries({Echo:'echoUs',Minimum:'minimumMm',Maximum:'maximumMm'}).map(([label,key])=>
         [key,String(value).match(new RegExp('(?:^|;)\\s*'+label+'\\s+([\\d.]+)','i'))?.[1]??''])):
     ['simulator:output.ssd1306-oled-port','simulator:output.pico-ssd1306-oled-port'].includes(type)?
       {address:String(value).match(/(?:^|;)\s*I2C\s+(0x[0-9a-f]+)\s*(?=;|$)/i)?.[1]??''}:
     type==='simulator:output.parallax-serial-lcd-port'?{baud:String(value).match(/(?:^|;)\s*(\d+)\s+baud\s*(?=;|$)/i)?.[1]??''}:
     type==='simulator:active.atmega328p-button-toggle'?{stableSamples:String(value).match(/(?:^|;)\s*Stable\s+(\d+)(?=\s*(?:;|$))/i)?.[1]??''}:
     type==='simulator:input.b3f-1000-sample-sequence'?{
       samples:String(value).match(/(?:^|;)\s*Samples\s+([^;]+)/i)?.[1].trim()??'',
       sampleRateHz:String(value).match(/(?:^|;)\s*Rate\s+(\d+(?:\.\d+)?)\s*Hz(?=\s*(?:;|$))/i)?.[1]??''
     }:
     type==='simulator:input.uart-frame-source'?{
       frameBits:String(value).match(/(?:^|;)\s*Bits\s+([^;]+)/i)?.[1].trim()??'',
       baud:String(value).match(/(?:^|;)\s*Baud\s+(\d+)(?=\s*(?:;|$))/i)?.[1]??''
     }:
     type==='simulator:active.atmega328p-uart-tx'?{
       byte:uartByte===undefined?'':Number(uartByte),
       baud:String(value).match(/(?:^|;)\s*Baud\s+(\d+(?:\.\d+)?)(?=\s*(?:;|$))/i)?.[1]??''
     }:
     type==='simulator:active.atmega328p-pwm-dimmer'?{frequencyHz:String(value).match(/(?:^|;)\s*Frequency\s+([^;]+)/i)?.[1].trim()??''}:
     type==='simulator:input.bourns-3296w-adc'&&/\bPosition\b/i.test(value)?
       {positionPercent:String(value).match(/(?:^|;)\s*Position\s+([\d.]+)\s*%(?=\s*(?:;|$))/i)?.[1]??''}:
     type==='simulator:active.2n7000-d74z'&&/\bVth\b/i.test(value)?
       {thresholdVoltage:String(value).match(/(?:^|;)\s*Vth\s+([\d.]+)\s*V(?=\s*(?:;|$))/i)?.[1]??''}:
     type==='simulator:active.atmega328p-blink'?Object.fromEntries(
       Object.entries({High:'highMs',Low:'lowMs',Runtime:'runtimeMs'}).map(([label,key])=>{
         const field=String(value).match(new RegExp('(?:^|;)\\s*'+label+' (\\d+(?:\\.\\d+)?)\\s*ms\\s*(?=;|$)','i'));
         return [key,field?Number(field[1]):''];
       })):
     type==='simulator:active.stm32-timer-ideal'?Object.fromEntries(
       Object.entries({ClockHz:'timerClockHz',Prescaler:'prescaler',AutoReload:'autoReload',Compare:'compare'})
         .map(([label,key])=>[key,String(value).split(';').map(field=>field.trim()).find(field=>field.startsWith(label+' '))?.slice(label.length).trim()??''])):
     type==='simulator:active.atmega328p-debounce'?{sampleCount:Number(String(value).match(/stable samples\s+(\d+)/i)?.[1]??3)}:
     type==='simulator:active.cd4026be-decade'&&project.nets.some(net=>net.endpoints?.includes(id+':ENABLE'))?{clocked:'true'}:
     type==='simulator:active.sn74hc161n-counter'&&project.nets.some(net=>net.endpoints?.includes(id+':RESET_N'))?{clocked:'true'}:
     type==='simulator:active.comparator-dual-ideal'&&/\bVin\s*[<>]/i.test(value)?{equality:'low'}:
     type==='simulator:input.pushbutton'?
     {pressed:String(/^(closed|on|pressed|normally-closed)$/i.test(String(value).trim()))}:
     type==='simulator:input.spdt-switch'?
       {switchingStep:/\(B\)|^(?:Position\s+)?B$|discharge/i.test(String(value).trim())?'2':'1'}:undefined;
   const geometry=component.geometry?.schematic;
   return {id,type,x,y,r:geometry?.rotation,fx:geometry?.mirrorX?-1:1,fy:geometry?.mirrorY?-1:1,
     designator:component.reference,value,...(properties?{properties}:{})};
 });

 const wires=readWires(project,terminals,componentIds);
 return {title:project.metadata.name,pages:[{name:'Schematic',parts:components,wires}]};
}
