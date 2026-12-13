import {nets,sourceParts,relayEnergized,windingConnection,conductiveGroups,contactsClosed,switchedContactState,fusePoleClosed,resolveBackplaneCpu} from './circuit.mjs?v=3cbe891fe467abf3';
import {scanPlcProgram} from './electrocad-plc-program.mjs?v=1';
import {inductionMotorOperatingPoint,advanceInductionMotorSpeedRpm} from './electrocad-induction-motor.mjs?v=1';
import {traceOverloadCurrents,coldThermalOverload,advanceThermalOverload} from './electrocad-thermal.mjs?v=1';
import {nominalPt100ResistanceOhm,typeKThermocoupleMillivolt} from './electrocad-measurements.mjs?v=2';

const multipliers={p:1e-12,n:1e-9,u:1e-6,'µ':1e-6,'μ':1e-6,m:1e-3,k:1e3,K:1e3,M:1e6,G:1e9};
export const isDcSource=part=>part.type==='V'||['sps-dc-supply','powerlab-dc-source','simulator-fixed-dc-source'].includes(sourceParts[part.type]?.modelId);
const isInductor=part=>part.type==='L'||sourceParts[part.type]?.modelId==='simulator-coilcraft-ideal-inductor';
const isXglInductor=part=>['simulator-xgl-impedance','simulator-xgl-winding'].includes(sourceParts[part.type]?.modelId);
function xglResistance(part){
 const definition=sourceParts[part.type];
 return definition.dcResistanceOhm??definition.acModel.dcResistanceOhm??definition.acModel.r2;
}
function inversePhasor(real,imaginary){
 const squared=real*real+imaginary*imaginary;
 return [real/squared,-imaginary/squared];
}
function xglImpedance(model,frequency){
 const omega=2*Math.PI*frequency,root=Math.sqrt(frequency);
 const inductance=1e-6*(model.k3-model.k4*Math.log(model.k5*frequency));
 const [wr,wi]=inversePhasor(model.k1*root,omega*inductance);
 const [cr,ci]=inversePhasor(model.r1,-1/(omega*model.cPf*1e-12));
 const [pr,pi]=inversePhasor(wr+cr+1/(model.k2*root),wi+ci);
 return [model.r2+pr,pi];
}
const isResistor=part=>part.type==='R'||sourceParts[part.type]?.modelId==='simulator-vishay-resistor';
const isFixedDiode=part=>['simulator-led-dc','simulator-schottky-dc'].includes(sourceParts[part.type]?.modelId);
const isDc12Coil=part=>sourceParts[part.type]?.modelId==='simulator-dc12-coil';
const isFestoDcWinding=part=>sourceParts[part.type]?.modelId==='festo-4527-dc-winding';
const isTransientInductor=part=>isInductor(part)||isXglInductor(part)||isDc12Coil(part);
function dc12CoilSettings(part){
 const [rated,ohms,inductance]=String(part.value).split(';');
 const nominal=valueOf({...part,value:rated}),resistance=valueOf({...part,value:ohms});
 const henries=valueOf({...part,value:inductance?.trim().replace(/^L\s+/i,'')??'1.63 H'});
 if(nominal<=0||resistance<=0||henries<=0)throw Error('Use positive coil voltage, resistance, and inductance for '+part.designator);
 return {nominal,resistance,henries};
}
const isSourceNpn=part=>sourceParts[part.type]?.modelId==='simulator-source-npn';
const isIdealPmos=part=>sourceParts[part.type]?.modelId==='simulator-ideal-pmos';
const isIdealMosfet=part=>isIdealPmos(part)||sourceParts[part.type]?.modelId==='simulator-ideal-nmos';
const isPwmSource=part=>sourceParts[part.type]?.modelId==='simulator-pwm-source';
const isLinearAcSource=part=>sourceParts[part.type]?.modelId==='simulator-linear-ac-source';
const isClampDiode=part=>sourceParts[part.type]?.modelId==='simulator-clamp-diode';
const isLightResistor=part=>sourceParts[part.type]?.modelId==='simulator-light-resistor';
const isLinearSolar=part=>sourceParts[part.type]?.modelId==='simulator-linear-solar';
const isColdPtc=part=>sourceParts[part.type]?.modelId==='simulator-cold-ptc';
const isRheostat=part=>sourceParts[part.type]?.modelId==='simulator-rheostat';
const isNtc=part=>sourceParts[part.type]?.modelId==='simulator-ntc-beta';
const isVoltmeter=part=>sourceParts[part.type]?.modelId==='simulator-dc-voltmeter';
const isAmmeter=part=>sourceParts[part.type]?.modelId==='eplan-ideal-ammeter';
const canMeasureSeriesCurrent=(a,b)=>a!==b&&a.startsWith('wire:')&&b.startsWith('wire:');
const isBussedResistorNetwork=part=>sourceParts[part.type]?.modelId==='simulator-bourns-bussed-resistors';
const isTrimmer=part=>sourceParts[part.type]?.modelId==='simulator-bourns-trimmer';
const isPolarizedCapacitor=part=>sourceParts[part.type]?.modelId==='simulator-polarized-capacitor';
const isCapacitor=part=>part.type==='C'||isPolarizedCapacitor(part)||sourceParts[part.type]?.modelId==='simulator-kemet-capacitor';
function valueOf(part){
 const match=String(part.value??sourceParts[part.type]?.dcNominalVoltage).trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*([pnuµμmkKMG]?)\s*(?:Ω|ohms?|V|F|H)?$/i);
 if(!match||(match[2]&&!Object.hasOwn(multipliers,match[2])))throw Error('Invalid value for '+part.designator);
 const value=Number(match[1])*(multipliers[match[2]]??1);
 if(!Number.isFinite(value)||(isResistor(part)&&value<=0))throw Error('Invalid value for '+part.designator);
 return value;
}

function polarizedCapacitorRating(part){
 const [, ...details]=String(part.value??'').split(';');
 const sourceRating=details.map(detail=>detail.match(/^\s*(?:Vmax\s+)?(\d+(?:\.\d+)?)\s*V(?:\s|$)/i)).find(Boolean);
 const override=part.properties?.ratedVoltageV;
 if(override===undefined||override==='')return sourceRating?Number(sourceRating[1]):undefined;
 const rating=Number(override);
 if(!Number.isFinite(rating)||rating<=0)throw Error('Enter a positive voltage rating for '+part.designator);
 return rating;
}
function namedValues(part){
 return new Map(String(part.value??'').split(';').map(field=>{
   const words=field.trim().split(/\s+/),name=words.shift().toLowerCase();
   return [name,words.join(' ')];
 }));
}
function coldPtcSettings(part){
 const settings=namedValues(part);
 const resistance=valueOf({...part,value:settings.get('rcold')});
 const hold=valueOf({...part,value:settings.get('ihold')?.replace(/\s*A$/i,'')});
 if(resistance<0||hold<=0)throw Error('Enter non-negative Rcold and positive Ihold for '+part.designator);
 return {resistance,hold};
}
function lightFraction(values,part){
 const value=values.get('light')??'100%';
 const percent=Number(value.replace(/\s*%$/,''));
 if(!value.endsWith('%')||!Number.isFinite(percent)||percent<0||percent>100)
   throw Error('Enter light from 0% to 100% for '+part.designator);
 return percent/100;
}
function lightDeviceSettings(part){
 const values=namedValues(part),light=lightFraction(values,part);
 if(isLinearSolar(part)){
   const voc=valueOf({...part,value:values.get('voc')});
   const isc=valueOf({...part,value:values.get('isc')?.replace(/\s*A$/i,'')});
   if(voc<=0||isc<=0)throw Error('Enter positive Voc and Isc for '+part.designator);
   return {resistance:voc/isc,photocurrent:isc*light};
 }
 const bright=valueOf({...part,value:values.get('rbright')}),dark=valueOf({...part,value:values.get('rdark')});
 if(bright<=0||dark<bright)throw Error('Enter ordered, positive Rbright and Rdark for '+part.designator);
 return {resistance:Math.exp(light*Math.log(bright)+(1-light)*Math.log(dark))};
}
function variableResistance(part){
 const settings=namedValues(part);
 if(isRheostat(part)){
   const maximum=valueOf({...part,value:settings.get('rmax')});
   const position=settings.get('position')?.match(/^((?:\d+(?:\.\d*)?|\.\d+))\s*%$/);
   const percent=Number(position?.[1]);
   if(maximum<=0||!Number.isFinite(percent)||percent<0||percent>100)
     throw Error('Enter positive Rmax and a position from 0% to 100% for '+part.designator);
   return maximum*percent/100;
 }
 const r25=valueOf({...part,value:settings.get('r25')});
 const beta=Number(settings.get('b')?.match(/^([\d.]+)\s*K$/i)?.[1]);
 const temperature=Number(settings.get('temp')?.match(/^([+-]?[\d.]+)\s*°?C$/i)?.[1]);
 if(r25<=0||!Number.isFinite(beta)||beta<=0||!Number.isFinite(temperature)||temperature<=-273.15)
   throw Error('Enter positive R25 and Beta and a temperature above absolute zero for '+part.designator);
 const resistance=r25*Math.exp(beta*(1/(temperature+273.15)-1/298.15));
 if(!Number.isFinite(resistance)||resistance<=0)throw Error('NTC resistance exceeds the numerical range for '+part.designator);
 return resistance;
}
function clampSettings(part){
 const settings=namedValues(part),tvs=part.type==='simulator:protection.tvs-ideal';
 const threshold=valueOf({...part,value:settings.get(tvs?'vclamp':'vz')});
 const power=valueOf({...part,value:settings.get('pmax')?.replace(/\s*W$/i,'')});
 const energy=tvs?valueOf({...part,value:settings.get('emax')?.replace(/\s*J$/i,'')}):undefined;
 if(threshold<=0||power<=0||(tvs&&energy<=0))throw Error('Enter positive clamp voltage and ratings for '+part.designator);
 return {threshold,power,energy};
}

function solve(matrix){
 const n=matrix.length;
 for(let col=0;col<n;col++){
   let pivot=col;
   for(let row=col+1;row<n;row++)if(Math.abs(matrix[row][col])>Math.abs(matrix[pivot][col]))pivot=row;
   if(Math.abs(matrix[pivot][col])<1e-15)throw Error('The circuit has a floating net or conflicting sources');
   [matrix[col],matrix[pivot]]=[matrix[pivot],matrix[col]];
   for(let row=col+1;row<n;row++){
     const factor=matrix[row][col]/matrix[col][col];
     for(let i=col;i<=n;i++)matrix[row][i]-=factor*matrix[col][i];
   }
 }
 const values=Array(n).fill(0);
 for(let row=n-1;row>=0;row--){
   let sum=matrix[row][n];
   for(let col=row+1;col<n;col++)sum-=matrix[row][col]*values[col];
   values[row]=sum/matrix[row][row];
 }
 return values;
}

const isPlc=p=>['siemens-sm1223-digital-io','simatic-s7-1200-dc-cpu','sps-siemens-g2-cpu','sps-siemens-g2-digital-input','sps-siemens-g2-digital-io','sps-siemens-g2-analog-voltage-io','sps-siemens-g2-temperature-input','simatic-s7-1200-sm1221-input','simatic-s7-1200-sm1222-output','sps-digital-control','eplan-digital-io','sps-analog-input-module','sps-analog-output-module'].includes(sourceParts[p.type]?.modelId);
const isHmi=p=>sourceParts[p.type]?.modelId==='sps-hmi-power';
const isScalarSignal=p=>['sps-pressure-scalar','sps-scalar-source','sps-scalar-indicator'].includes(sourceParts[p.type]?.modelId);
const isValve=p=>Boolean(sourceParts[p.type]?.valveTopology);
const isRelay=p=>{
 const source=sourceParts[p.type];
 return Boolean(source?.digitalOutputs?.length||source?.changeover||(source?.switchedContacts&&!source.contactStateProperty&&source.modelId!=='catalog-safety-relay'));
};
const isSafetyRelay=p=>sourceParts[p.type]?.modelId==='catalog-safety-relay';
export function scanSafetyReset(state,channelA,channelB,reset){
 if(!channelA||!channelB)return {armed:false,resetReady:false,previousReset:reset};
 const accepted=state.resetReady&&reset&&!state.previousReset;
 return {armed:state.armed||accepted,resetReady:!reset,previousReset:reset};
}
const isDolMotor=p=>sourceParts[p.type]?.modelId==='induction-motor-educational-v1';
const isMotor=p=>isDolMotor(p)||['six-terminal-windings','catalog-induction-motor','sps-weg-motor','sps-direct-motor','sew-documented-induction-motor'].includes(sourceParts[p.type]?.modelId);
const isCatalogAC=p=>sourceParts[p.type]?.modelId==='catalog-ac-supply';
const isThreePhase=p=>sourceParts[p.type]?.modelId==='three-phase-source-v1'||isCatalogAC(p);
const phaseSupplyEnabled=p=>isThreePhase(p)&&(!isCatalogAC(p)||String(p.properties?.outputEnabled??true)==='true');
const phaseVoltageKey=p=>isCatalogAC(p)?'nominalVoltageV':'voltageV';
const isDrive=p=>['catalog-variable-frequency-drive','powerlab-altivar-drive'].includes(sourceParts[p.type]?.modelId);
const driveFrequency=(command,maximum)=>Number.isFinite(command)&&Number.isFinite(maximum)&&maximum>=0
 ?Math.max(0,Math.min(command,maximum)):undefined;
const isControlAC=p=>sourceParts[p.type]?.modelId==='control-supply-v1';
const isControlDC=p=>['catalog-dc-control-supply','sps-sitop-converter','eplan-wired-supply','powerlab-abl6-transformer','powerlab-apc-ups','powerlab-vedirect-inverter','powerlab-as480','simulator-st-l78','simulator-st-lm317'].includes(sourceParts[p.type]?.modelId);
const isEvlink=p=>sourceParts[p.type]?.modelId==='powerlab-evlink';
const isPowerLabMeter=p=>sourceParts[p.type]?.modelId==='powerlab-energy-meter';
const isPowerLabDownlight=p=>sourceParts[p.type]?.modelId==='powerlab-downlight';
const isPowerLabHeater=p=>sourceParts[p.type]?.modelId==='powerlab-ac-heater';
const isSimulatorBipolar=p=>sourceParts[p.type]?.modelId==='simulator-nexperia-bipolar';
const isSimulatorMosfet=p=>['simulator-nexperia-mosfet','simulator-onsemi-pwm-mosfet'].includes(sourceParts[p.type]?.modelId);
const isSimulatorStm32=p=>['simulator-stm32g031','simulator-stm32-nucleo-pwm'].includes(sourceParts[p.type]?.modelId);
const isSimulatorAvr=p=>sourceParts[p.type]?.modelId==='simulator-atmega328p';
const isSimulatorPico=p=>sourceParts[p.type]?.modelId==='simulator-pico-voltmeter';
const isSimulatorXiao=p=>sourceParts[p.type]?.modelId==='simulator-xiao-temperature-telemetry';
const isSimulatorPic=p=>sourceParts[p.type]?.modelId==='simulator-pic-adc-bargraph';
const isSimulatorTps3710=p=>sourceParts[p.type]?.modelId==='simulator-tps3710-monitor';
const isSimulatorIr=p=>sourceParts[p.type]?.modelId==='simulator-vishay-ir';
const isSimulator555=p=>['simulator-lm555','simulator-ne556'].includes(sourceParts[p.type]?.modelId);
const isSimulatorOpamp=p=>sourceParts[p.type]?.modelId==='simulator-dual-opamp';
const isSimulatorAnalogTemperature=p=>sourceParts[p.type]?.modelId==='simulator-analog-temperature';
const isClockedCounter=p=>['simulator:active.sn74hc161n-counter','simulator:active.cd4026be-decade'].includes(p.type)&&String(p.properties?.clocked)==='true';
const isDecadeCounter=p=>p.type==='simulator:active.cd4026be-decade'&&isClockedCounter(p);
const isSimulatorTiHc=p=>sourceParts[p.type]?.modelId==='simulator-ti-hc'&&!isClockedCounter(p);
const isSimulatorTriac=p=>sourceParts[p.type]?.modelId==='simulator-st-triac';
const isSimulatorNexperiaDiode=p=>sourceParts[p.type]?.modelId==='simulator-nexperia-diode';
const isSimulatorSmbj=p=>sourceParts[p.type]?.modelId==='simulator-smbj';
const isSimulatorEeprom=p=>sourceParts[p.type]?.modelId==='simulator-i2c-eeprom';
const isSimulatorTc74=p=>sourceParts[p.type]?.modelId==='simulator-tc74';
const isSimulatorBoost=p=>sourceParts[p.type]?.modelId==='simulator-lm2577-boost';
const isBoostSchottky=p=>sourceParts[p.type]?.modelId==='simulator-boost-schottky';
const isSimulator1n4007=p=>sourceParts[p.type]?.modelId==='simulator-1n4007';
const isSimulatorRs485=p=>sourceParts[p.type]?.modelId==='simulator-hvd-rs485';
const isKingbrightDisplay=p=>sourceParts[p.type]?.modelId==='simulator-kingbright-display';
const isSpsDcLoad=p=>sourceParts[p.type]?.modelId==='sps-ideal-dc-load';
const isIndicator=p=>sourceParts[p.type]?.modelId==='indicator-lamp-v1';
const isSolenoid=p=>sourceParts[p.type]?.modelId==='catalog-solenoid-actuator';
const isOverload=part=>sourceParts[part.type]?.contactStateProperty==='tripped';
export function createThermalRun(doc){
 const devices=doc.parts.filter(part=>isOverload(part)&&String(part.properties?.thermalEnabled)==='true').map(part=>{
   const fields=sourceParts[part.type].fields;
   const keys=['settingA','overloadFactor','heatingTimeSeconds','coolingTimeSeconds','resetLevel'];
   const parameters=Object.fromEntries(keys.map(key=>[key,Number(part.properties?.[key]??fields[key].default)]));
   if(parameters.settingA<11||parameters.settingA>16)throw Error(part.designator+': overload setting must be between 11 and 16 A');
   return {id:part.id,designator:part.designator,parameters,state:advanceThermalOverload(coldThermalOverload(),0,0,false,parameters)};
 });
 return devices;
}
export function advanceThermalRun(devices,currents,seconds){
 let changed=false;
 for(const device of devices){
   const current=currents.get(device.id);
   device.error=current?.error;
   if(device.error)continue;
   device.currentA=current?.currentA??0;
   const previous=device.state;
   device.state=advanceThermalOverload(previous,device.currentA,seconds,false,device.parameters);
   changed||=previous.tripped!==device.state.tripped;
 }
 return changed;
}
const terminalKey=(part,pin)=>`${part}:${pin}`;
export function evaluateOverloadCurrents(doc,motors,relayStates){
 const overloads=doc.parts.filter(isOverload).map(({id})=>({
   id,poles:[0,1,2].map(index=>({input:terminalKey(id,index),output:terminalKey(id,index+3)}))
 }));
 if(!overloads.length)return new Map();
 const graph=new Map();
 const add=(a,b)=>{
   if(!graph.has(a))graph.set(a,[]);
   graph.get(a).push(b);
 };
 const link=(a,b)=>{add(a,b);add(b,a)};
 for(const wire of doc.wires){
   const node='wire:'+wire.id;
   for(const end of [wire.a,...(wire.via??[]),wire.b]){
     if(end.part)link(node,terminalKey(end.part,end.pin));
     else if(end.j)link(node,'junction:'+end.j);
   }
 }
 for(const part of doc.parts){
   if(isOverload(part))continue;
   for(const [first,...rest] of conductiveGroups(part,relayStates)){
     for(const pin of rest)link(terminalKey(part.id,first),terminalKey(part.id,pin));
   }
 }
 for(const {poles} of overloads)for(const {input,output} of poles)add(input,output);
 const loads=motors.filter(result=>result.feeds).map(result=>({
   reference:result.designator,currentA:result.currentA,feeds:result.feeds
 }));
 return traceOverloadCurrents(graph,overloads,loads);
}
export function evaluateMotors(doc,relayStates,previous=[]){
 const motors=doc.parts.filter(isMotor);
 if(!motors.length)return [];
 const roots=nets(doc,relayStates),terminals=new Map();
 for(const wire of doc.wires)for(const end of [wire.a,wire.b]){
   if(end.part)terminals.set(end.part+':'+end.pin,roots.get(wire.id));
 }
 const phasePins=part=>[0,1,2].map(pin=>terminals.get(part.id+':'+pin));
 const supplies=doc.parts.filter(phaseSupplyEnabled).map(part=>({part,phases:phasePins(part),firstPin:0}));
 const read=(part,key)=>{
   const value=part.properties?.[key]??sourceParts[part.type].fields[key].default;
   return value===''?NaN:Number(value);
 };
 const mains=supplies.slice();
 const singlePhaseSupplies=doc.parts.filter(isControlAC).map(part=>({part,phases:phasePins(part).slice(0,2)}));
 for(const part of doc.parts.filter(isDrive)){
   if(String(part.properties?.enabled)!=='true')continue;
   const profile=sourceParts[part.type].driveInput,count=profile?.count??3;
   const inputs=phasePins(part).slice(0,count);
   if(inputs.includes(undefined)||new Set(inputs).size!==count)continue;
   const inputSupplies=count===2?singlePhaseSupplies:mains;
   const attached=inputSupplies.filter(source=>source.phases.some(net=>net!==undefined&&inputs.includes(net)));
   if(attached.length!==1||!inputs.every(net=>attached[0].phases.includes(net)))continue;
   const source=attached[0], frequency=driveFrequency(read(part,'commandHz'),read(part,'maximumFrequencyHz'));
   if(!(frequency>0)||!(read(source.part,'frequencyHz')>0))continue;
   const voltage=read(source.part,count===2?'voltageV':phaseVoltageKey(source.part));
   if(profile&&!(voltage>=profile.min&&voltage<=profile.max))continue;
   const upstream=count===3?inputs.map(net=>terminalKey(source.part.id,source.phases.indexOf(net))):undefined;
   supplies.push({part,phases:[count,count+1,count+2].map(pin=>terminals.get(part.id+':'+pin)),firstPin:count,voltage,frequency,upstream});
 }
 return motors.map(part=>{
   const {id,designator}=part;
   const direct=sourceParts[part.type];
   if(direct.modelId==='sps-direct-motor'){
     const three=direct.phaseCount===3;
     const required=phasePins(part).slice(0,direct.phaseCount);
     const candidates=(three?supplies:singlePhaseSupplies).filter(source=>
       source.phases.some(net=>net!==undefined&&required.includes(net)));
     const source=candidates.length===1?candidates[0]:null;
     const complete=source&&!required.includes(undefined)&&new Set(required).size===direct.phaseCount&&
       required.every(net=>source.phases.includes(net));
     const voltage=complete?(source.voltage??read(source.part,three?phaseVoltageKey(source.part):'voltageV')):0;
     const frequency=complete?(source.frequency??read(source.part,'frequencyHz')):0;
     const active=Number.isFinite(voltage)&&voltage>0&&Number.isFinite(frequency)&&frequency>0;
     return {id,designator,active,state:active?'Energized':'AC supply incomplete or invalid'};
   }
   const dol=isDolMotor(part);
   const fixedDelta=dol||sourceParts[part.type].modelId==='catalog-induction-motor';
   const nominalVariant=sourceParts[part.type].nominalMotorVariant;
   if(nominalVariant&&!relayEnergized(part.properties))return {id,designator,state:'Standby'};
   const connection=fixedDelta?'delta':windingConnection(doc,part.id,relayStates);
   if(connection!=='star'&&connection!=='delta')return {id,designator,state:'Windings: '+connection};
   const phases=phasePins(part),phaseSet=new Set(phases);
   const attached=supplies.filter(s=>s.phases.some(net=>net!==undefined&&phaseSet.has(net)));
   const candidate=attached.length===1?attached[0]:null;
   const supply=candidate&&!phaseSet.has(undefined)&&candidate.phases.every(net=>phaseSet.has(net))&&new Set(candidate.phases).size===3?candidate:null;
   if(dol){
     const ratedCurrent=read(part,'ratedCurrentA'),ratedSpeed=read(part,'nominalSpeedRpm'),ratedFrequency=read(part,'frequencyHz');
     if(![ratedCurrent,ratedSpeed,ratedFrequency].every(value=>Number.isFinite(value)&&value>0)){
       throw Error(designator+': enter positive nominal motor ratings');
     }
     const order=supply?phases.map(net=>supply.phases.indexOf(net)):[];
     const frequency=supply?(supply.frequency??read(supply.part,'frequencyHz')):0;
     const supplied=Number.isFinite(frequency)&&frequency>0;
     const reversed=Number(order[0]>order[1])+Number(order[0]>order[2])+Number(order[1]>order[2]);
     const target=supplied?ratedSpeed*frequency/ratedFrequency*(reversed%2?-1:1):0;
     const result={id,designator,dol:true,speedRpm:previous.find(item=>item.id===id)?.speedRpm??0};
     if(supplied)result.feeds=order.map((pin,index)=>({
       source:supply.upstream?.[pin]??terminalKey(supply.part.id,pin+supply.firstPin),terminal:terminalKey(id,index)
     }));
     const update=()=>{
       const speed=Math.abs(result.speedRpm);
       result.currentA=supplied?ratedCurrent*Math.max(1,6-4.8*speed/Math.abs(target)):0;
       const state=supplied?(Math.abs(result.speedRpm-target)<=Math.abs(target)*0.1?'Running':'Starting'):speed?'Coasting':'Stopped';
       result.state=`${state} · ${result.speedRpm.toFixed(0)} rpm · ${result.currentA.toFixed(1)} A`;
     };
     result.advance=steps=>{
       const difference=target-result.speedRpm;
       const limit=(supplied?600:450)*0.01*steps;
       result.speedRpm+=Math.sign(difference)*Math.min(Math.abs(difference),limit);
       update();
     };
     update();
     return result;
   }
   if(!supply){
     return {id,designator,state:connection+' · balanced three-phase supply incomplete'};
   }
   const voltage=supply.voltage??read(supply.part,phaseVoltageKey(supply.part)),frequencyHz=supply.frequency??read(supply.part,'frequencyHz');
   const feeds=phases.map((net,index)=>({
     source:supply.upstream?.[supply.phases.indexOf(net)]??terminalKey(supply.part.id,supply.phases.indexOf(net)+supply.firstPin),
     terminal:terminalKey(id,index)
   }));
   if(!Number.isFinite(voltage)||voltage<=0||!Number.isFinite(frequencyHz)||frequencyHz<=0){
     throw Error(supply.part.designator+': enter positive line voltage and frequency');
   }
   if(direct.modelId==='sps-weg-motor'||direct.modelId==='sew-documented-induction-motor'){
     const [u,v,w]=phases.map(net=>supply.phases.indexOf(net));
     const reversed=(Number(u>v)+Number(u>w)+Number(v>w))%2===1;
     const direction=reversed?'Reverse':'Forward';
     const result={id,designator,active:true,direction,state:`${connection} · Energized · ${direction} phase sequence`};
     if(direct.modelId==='sps-weg-motor')return result;

     const specs=direct.specifications;
     const [,delta,star]=specs.ratedVoltage.value.match(/^(\d+) V Δ \/ (\d+) V Y$/);
     const ratedVoltage=Number(connection==='star'?star:delta);
     const ratedFrequency=specs.ratedFrequency.value;
     if(Math.abs(voltage-ratedVoltage)>ratedVoltage*1e-6||Math.abs(frequencyHz-ratedFrequency)>ratedFrequency*1e-6){
       result.state+=` · Outside the ${ratedVoltage} V / ${ratedFrequency} Hz nameplate point for ${connection}`;
       return result;
     }
     if(ratedVoltage!==400){
       result.state+=' · Nameplate voltage and frequency matched';
       return result;
     }
     const currentA=specs.ratedLineCurrentAt400V50Hz.value;
     const speedRpm=specs.ratedSpeed.value*(reversed?-1:1);
     return {...result,feeds,currentA,speedRpm,state:`${result.state} · ${speedRpm} rpm · ${currentA} A nominal`};
   }
   if(fixedDelta){
     const nominalVoltage=read(part,'nominalVoltageV'),nominalFrequency=read(part,'frequencyHz');
     const currentA=read(part,'ratedCurrentA'),speed=read(part,'nominalSpeedRpm'),power=read(part,'ratedPowerKw');
     if(![nominalVoltage,nominalFrequency,currentA,speed,power].every(value=>Number.isFinite(value)&&value>0)){
       throw Error(designator+': enter positive nominal motor ratings');
     }
     if(nominalVariant){
       const order=feeds.map(feed=>Number(feed.source.split(':').at(-1)));
       const reversed=Number(order[0]>order[1])+Number(order[0]>order[2])+Number(order[1]>order[2]);
       const speedRpm=speed*frequencyHz/nominalFrequency*(reversed%2?-1:1);
       return {id,designator,feeds,currentA,speedRpm,state:`${speedRpm.toFixed(0)} rpm · ${power} kW · ${currentA} A nominal`};
     }
     if(Math.abs(voltage-nominalVoltage)>nominalVoltage*1e-6||Math.abs(frequencyHz-nominalFrequency)>nominalFrequency*1e-6){
       return {id,designator,state:'Supply differs from the nominal delta operating point'};
     }
     return {id,designator,feeds,currentA,state:`${speed} rpm · ${power} kW · ${currentA} A nominal`};
   }
   let current;
   const equivalent=String(part.properties?.equivalentCircuitEnabled)==='true';
   const transient=String(part.properties?.mechanicalTransientEnabled)==='true';
   if(transient&&!equivalent)throw Error(designator+': enable the equivalent circuit for rotor transients');
   if(equivalent){
     const keys=['statorResistanceOhm','statorReactanceOhm','rotorResistanceOhm','rotorReactanceOhm','magnetizingReactanceOhm','polePairs'];
     const parameters={...Object.fromEntries(keys.map(key=>[key,read(part,key)])),frequencyHz};
     if(transient){
       const inertia=read(part,'rotorInertiaKgM2'),load=read(part,'loadTorqueNm');
       const synchronousSpeedRpm=60*frequencyHz/parameters.polePairs;
       let speedRpm=read(part,'initialRotorSpeedRpm');
       if(!Number.isFinite(inertia)||inertia<=0||!Number.isFinite(load)||load<0||
         !Number.isFinite(speedRpm)||speedRpm<0||speedRpm>synchronousSpeedRpm){
         throw Error(designator+': enter positive inertia, nonnegative load torque, and a valid initial speed');
       }
       const operatingPoint=()=>inductionMotorOperatingPoint(parameters,voltage,1-speedRpm/synchronousSpeedRpm,connection);
       const result={id,designator,speedRpm,feeds,state:''};
       const update=()=>{
         result.speedRpm=speedRpm;
         result.currentA=operatingPoint().lineCurrentA;
         result.state=`${connection} · ${result.currentA.toPrecision(4)} A line RMS · ${speedRpm.toFixed(0)} rpm`;
       };
       result.advance=steps=>{
         for(let step=0;step<steps;step++){
           const {electromagneticTorqueNm}=operatingPoint();
           speedRpm=advanceInductionMotorSpeedRpm(speedRpm,electromagneticTorqueNm,load,inertia,synchronousSpeedRpm,0.01);
         }
         update();
       };
       update();
       return result;
     }
     current=inductionMotorOperatingPoint(parameters,voltage,read(part,'slip'),connection).lineCurrentA;
   }else{
     const resistance=read(part,'resistanceOhm'),reactance=read(part,'reactanceOhm');
     const impedance=Math.hypot(resistance,reactance);
     if(!Number.isFinite(impedance)||impedance<=0||resistance<0)throw Error(designator+': enter a valid winding impedance');
     current=voltage/impedance*(connection==='star'?1/Math.sqrt(3):Math.sqrt(3));
   }
   return {id,designator,feeds,currentA:current,state:`${connection} · ${current.toPrecision(4)} A line RMS`};
 });
}
const hydraulicModels={
 'hydraulic-pump':read=>`${(read('displacementCcPerRev')*read('rpm')*0.9/1000).toPrecision(4)} L/min`,
 'hydraulic-cylinder':read=>`${(read('pressureBar')*100000*Math.PI*(read('boreDiameterMm')/2000)**2).toPrecision(5)} N`,
 'hydraulic-relief-valve':read=>read('pressureBar')>=read('settingBar')?'Open':'Closed'
};
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const renewableModels={
 'renewable-charge-controller':read=>`${Math.min(Math.max(0,read('maximumCurrentA')),Math.max(0,read('solarInputW'))/Math.max(1,read('batteryVoltageV'))).toFixed(2)} A`,
 'renewable-solar-panel':read=>`${(Math.max(0,read('irradianceWPerM2'))*Math.max(0,read('areaM2'))*clamp(read('efficiency'),0,1)).toFixed(1)} W DC`,
 'renewable-battery-bank':read=>`${clamp(read('previousPercent')+read('currentA')*Math.max(0,read('elapsedHours'))/Math.max(0.001,read('capacityAh'))*100,0,100).toFixed(1)}% state of charge`,
 'renewable-inverter':read=>`${Math.min(Math.max(0,read('ratedPowerW')),Math.max(0,read('dcPowerW'))*clamp(read('efficiency'),0,1)).toFixed(1)} W AC`
};
const poweredSensorModels={
 'sensor-encoder':read=>`${Math.round(read('revolutions')*Math.max(1,read('pulsesPerRevolution')))} pulses`,
 'sensor-flow':read=>`${(Math.max(0,read('flowLpm'))*Math.max(0,read('pulsesPerLitre'))/60).toFixed(2)} Hz`,
 'sensor-level-4-20':(read,properties)=>String(properties?.simulateOpenLoop)==='true'
   ?'Signal fault · 4–20 mA loop open'
   :`${(4+clamp(read('levelPercent'),0,100)*0.16).toFixed(2)} mA`,
 'sensor-vibration':read=>`${Math.abs(read('acceleration')).toFixed(3)} m/s²`
};
const cablePowerResult=read=>{
 const current=Math.max(0,read('currentA'));
 const resistance=Math.max(0,read('lengthM'))/1000*Math.max(0,read('resistanceOhmPerKm'));
 return `${(Math.sqrt(3)*current*resistance).toFixed(2)} V / ${(3*current**2*resistance).toFixed(1)} W`;
};
const heaterOutput=read=>`${(read('temperatureC')<read('setpointC')?Math.max(0,read('ratedPowerW')):0).toFixed(0)} W`;
const fanCooling=read=>`${(Math.max(0,read('airflowM3PerHour'))/3*Math.max(0,read('temperatureRiseC'))).toFixed(1)} W`;
const configuredEquipmentModels={
 'catalog-ac-supply':(read,properties)=>String(properties?.outputEnabled??true)==='true'
   ?`${read('nominalVoltageV')} V / ${read('frequencyHz')} Hz`:'Output disabled',
 'panel-din-rail':read=>`${clamp(Math.max(0,read('occupiedMm'))/Math.max(1,read('railLengthMm'))*100,0,100).toFixed(1)}%`,
 'panel-distribution-board':read=>`${clamp(Math.max(0,read('energizedWays'))/Math.max(1,read('totalWays'))*100,0,100).toFixed(1)}%`,
 'cable-tray':read=>`${clamp(Math.max(0,read('usedAreaMm2'))/Math.max(1,read('availableAreaMm2'))*100,0,100).toFixed(1)}%`,
 'cable-multicore':cablePowerResult,
 'cable-armored':cablePowerResult,
 'cable-shielded':(read,properties)=>String(properties?.shieldBonded??true)==='true'?'0.10':'1.00',
 'pneumatic-compressor':(read,properties)=>`${(String(properties?.running)==='true'?Math.max(0,read('ratedLpm'))*clamp(read('loadFactor'),0,1):0).toFixed(1)} L/min`,
 'pneumatic-frl':read=>`${Math.max(0,Math.min(read('supplyBar'),read('regulatorBar'))-Math.max(0,read('dropBar'))).toFixed(2)} bar`,
 'hvac-heater':heaterOutput,
 'panel-heater':heaterOutput,
 'hvac-cooling-fan':fanCooling,
 'panel-cooling-fan':fanCooling,
 'hvac-chiller':(read,properties)=>`${(String(properties?.compressorRunning??true)==='true'?Math.max(0,read('ratedCoolingW')):0).toFixed(0)} W`
};
const sensorModels=new Set(['sensor-encoder-frequency','sensor-load-cell','sensor-pt100','sensor-thermocouple','sensor-current-transformer','catalog-proximity-sensor','catalog-control-transformer','panel-busbar',...Object.keys(hydraulicModels),...Object.keys(renewableModels),...Object.keys(poweredSensorModels)]);
sensorModels.add('signal-adc');
sensorModels.add('signal-dac');
for(const model of Object.keys(configuredEquipmentModels))sensorModels.add(model);
for(const model of ['panel-door-interlock','panel-stack-light','safety-dual-relay'])sensorModels.add(model);
const monitorModels={
 'safety-light-curtain':(read,properties)=>String(properties?.interrupted)!=='true',
 'safety-pull-cord':(read,properties)=>String(properties?.pulled)!=='true',
 'safety-zero-speed':read=>Math.abs(read('rpm'))<=Math.max(0,read('thresholdRpm')),
 'safety-earth-leakage':read=>Math.max(0,read('residualMilliamp'))<Math.max(0,read('settingMilliamp'))
};
for(const model of Object.keys(monitorModels))sensorModels.add(model);
sensorModels.add('safety-phase-failure');
sensorModels.add('catalog-on-delay-timer');
sensorModels.add('catalog-selector-switch');
sensorModels.add('catalog-feed-through-terminal');
sensorModels.add('catalog-circuit-breaker');
sensorModels.add('catalog-variable-frequency-drive');
sensorModels.add('simulator-xgl-impedance');
sensorModels.add('simulator-coilcraft-ideal-inductor');
sensorModels.add('catalog-fuse-switch');
for(const model of ['hvac-thermostat','hvac-humidistat','hvac-damper'])sensorModels.add(model);
const transmitterRanges={
 'signal-resistance-transmitter':['resistanceOhm','lowerOhm','upperOhm','sensor-pt100'],
 'signal-current-transmitter':['inputAmps','lowerAmps','upperAmps','sensor-current-transformer']
};
for(const model of Object.keys(transmitterRanges))sensorModels.add(model);
const comparisons={
 'logic-comparator-greater-than':(left,right)=>left>right,
 'logic-comparator-less-than':(left,right)=>left<right,
 'logic-comparator-equal-to':(left,right)=>Math.abs(left-right)<=0.000001
};
const gates={
 'logic-gate-and':(a,b)=>a&&b,
 'logic-gate-or':(a,b)=>a||b,
 'logic-gate-not':a=>!a,
 'logic-gate-nand':(a,b)=>!(a&&b),
 'logic-gate-nor':(a,b)=>!(a||b),
 'logic-gate-xor':(a,b)=>a!==b
};
const statefulLogic={
 'logic-set-coil':(previous,input)=>previous||input,
 'logic-reset-coil':(previous,input)=>previous&&!input,
 'logic-edge-positive':(previous,input)=>!previous&&input,
 'logic-edge-negative':(previous,input)=>previous&&!input
};
const isBooleanControl=part=>{
 const model=sourceParts[part.type]?.modelId;
 return Object.hasOwn(gates,model)||Object.hasOwn(statefulLogic,model)||['logic-output-coil','logic-no','logic-nc'].includes(model);
};
const mathOperations={
 'logic-math-add':(a,b)=>a+b,
 'logic-math-subtract':(a,b)=>a-b,
 'logic-math-multiply':(a,b)=>a*b,
 'logic-math-divide':(a,b)=>a/b
};
const isPneumaticControl=part=>/^pneumatic-(?:valve|cylinder)-/.test(sourceParts[part.type]?.modelId??'');
const isPanelMeter=part=>sourceParts[part.type]?.modelId==='catalog-panel-meter';
const isModeledIO=part=>sourceParts[part.type]?.modelId==='catalog-plc-digital-io';
const isSensor=p=>sensorModels.has(sourceParts[p.type]?.modelId)||isModeledIO(p)||isPanelMeter(p)||isPneumaticControl(p)||Object.hasOwn(comparisons,sourceParts[p.type]?.modelId)||
 Object.hasOwn(mathOperations,sourceParts[p.type]?.modelId)||isBooleanControl(p);
const dacMilliamp=raw=>4+clamp(raw/27648,0,1)*16;
export function evaluateSensors(doc,relayStates,damperRun,safetyRun,plcRun){
 const terminalNets=new Map();
 if(doc.parts.some(part=>{
   const model=sourceParts[part.type]?.modelId;
   return model==='signal-adc'||isModeledIO(part)||model==='catalog-panel-meter'||model==='catalog-variable-frequency-drive'||model==='hvac-damper'||model==='safety-phase-failure'||model==='safety-dual-relay'||isBooleanControl(part)||isPneumaticControl(part)||Object.hasOwn(transmitterRanges,model)||
     Object.hasOwn(comparisons,model)||Object.hasOwn(mathOperations,model);
 })){
   const wireNets=nets(doc,relayStates);
   for(const wire of doc.wires)for(const end of [wire.a,wire.b]){
     if(end.part)terminalNets.set(end.part+':'+end.pin,wireNets.get(wire.id));
   }
 }
 const readNumber=(part,key,fallback)=>{
   const value=part.properties?.[key]??sourceParts[part.type].fields[key]?.default??fallback;
   return value===''?NaN:Number(value);
 };
 const phaseInputs=part=>[0,1,2].map(pin=>terminalNets.get(part.id+':'+pin));
 const hasThreePhase=phases=>phases.every(net=>net!==undefined)&&new Set(phases).size===3&&
   doc.parts.filter(phaseSupplyEnabled).some(supply=>phases.every(net=>phaseInputs(supply).includes(net)));
 const climateContact=part=>{
   const thermostat=sourceParts[part.type].modelId==='hvac-thermostat';
   const measured=readNumber(part,thermostat?'temperatureC':'humidityPercent');
   const setpoint=readNumber(part,thermostat?'setpointC':'setpointPercent');
   const hysteresis=readNumber(part,thermostat?'hysteresisC':'hysteresisPercent');
   if(![measured,setpoint,hysteresis].every(Number.isFinite))throw Error(part.designator+': Enter finite climate contact settings');
   const difference=thermostat?setpoint-measured:measured-setpoint;
   const half=Math.max(0,hysteresis)/2;
   return String(part.properties?.enabled??true)==='true'&&
     (difference>=half||(difference>-half&&String(part.properties?.previous)==='true'));
 };
 const transmit=part=>{
   const [key,lowKey,highKey,inputModel]=transmitterRanges[sourceParts[part.type].modelId];
   const low=readNumber(part,lowKey),high=readNumber(part,highKey);
   if(!Number.isFinite(low)||!Number.isFinite(high)||low<0||high<=low)return {fault:'Invalid · transmitter calibration'};
   const net=terminalNets.get(part.id+':0');
   const inputs=net===undefined?[]:doc.parts.filter(candidate=>{
     const definition=sourceParts[candidate.type];
     if(definition?.modelId!==inputModel)return false;
     const pin=definition.terminals.findIndex(terminal=>terminal.id==='signal');
     return terminalNets.get(candidate.id+':'+pin)===net;
   });
   if(inputs.length>1)return {fault:'Invalid · multiple transmitter inputs'};
   let input=readNumber(part,key);
   if(inputs.length){
     const [sensor]=inputs;
     if(inputModel==='sensor-pt100'){
       try{input=nominalPt100ResistanceOhm(readNumber(sensor,'temperatureC'))}
       catch{return {fault:'Invalid · Pt100 input'}}
     }else{
       const primary=readNumber(sensor,'primaryA'),rating=readNumber(sensor,'ratedPrimaryA');
       if(!Number.isFinite(primary)||primary<0||!Number.isFinite(rating)||rating<=0)return {fault:'Invalid · current transformer input'};
       input=primary/rating*5;
     }
   }else if(String(part.properties?.requireWiredInput)==='true')return {fault:'Invalid · wired transmitter input required'};
   if(!Number.isFinite(input)||input<low||input>high)return {fault:'Invalid · input outside transmitter span'};
   return {current:4+16*(input-low)/(high-low)};
 };
 const readings=doc.parts.filter(part=>{
   const source=sourceParts[part.type];
   return source?.gridTie||(sensorModels.has(source?.modelId)&&!(safetyRun&&source.modelId==='safety-dual-relay'));
 }).map(part=>{
   const source=sourceParts[part.type];
   const read=(key,fallback)=>readNumber(part,key,fallback);
   const fail=message=>{throw Error(part.designator+': '+message)};
   if(source.modelId==='simulator-coilcraft-ideal-inductor'){
     const frequency=read('analysisFrequencyHz'),inductance=read('inductanceMicrohenries');
     if(!Number.isFinite(frequency)||frequency<1||frequency>1e8||!Number.isFinite(inductance)||inductance<1e-6||inductance>1e6)
       return {id:part.id,designator:part.designator,state:'Invalid ideal inductor settings'};
     const impedanceOhm=2*Math.PI*frequency*inductance*1e-6;
     return {id:part.id,designator:part.designator,active:true,impedanceOhm,phaseDeg:90,
       state:'Ideal Xₗ '+impedanceOhm.toPrecision(4)+' Ω · +90°'};
   }
   if(source.modelId==='simulator-xgl-impedance'){
     const model=source.acModel,frequency=read('analysisFrequencyHz');
     if(!Number.isFinite(frequency)||frequency<100000||frequency>model.maxMHz*1e6)
       return {id:part.id,designator:part.designator,state:'Frequency outside the catalog model range'};
     const [real,imaginary]=xglImpedance(model,frequency);
     const magnitude=Math.hypot(real,imaginary),phase=Math.atan2(imaginary,real)*180/Math.PI;
     return {id:part.id,designator:part.designator,active:true,impedanceOhm:magnitude,phaseDeg:phase,
       state:'|Z| '+magnitude.toPrecision(4)+' Ω · '+phase.toFixed(1)+'°'};
   }
   if(source.modelId==='catalog-circuit-breaker'){
     const active=contactsClosed(source,part.properties);
     return {id:part.id,designator:part.designator,active,state:active?'Closed':'Open'};
   }
   if(source.modelId==='catalog-fuse-switch'){
     const load=read('loadCurrentA'),rating=read('ratedCurrentA');
     const open=[1,2,3].filter(pole=>!fusePoleClosed(part.properties,pole)).map(pole=>'L'+pole);
     const state=!Number.isFinite(load)||load<0||!Number.isFinite(rating)||rating<=0?'Invalid · fuse rating or load':
       String(part.properties?.fuseHealthy??true)!=='true'||load>rating?'Tripped / overrating':
       open.length?'Open · '+open.join(', '):(load/rating*100).toFixed(1)+'% load';
     return {id:part.id,designator:part.designator,state};
   }
   if(source.modelId==='catalog-variable-frequency-drive'){
     const enabled=String(part.properties?.enabled)==='true';
     const inputs=phaseInputs(part),ready=inputs.every(net=>net===undefined)||hasThreePhase(inputs);
     const command=read('commandHz'),maximum=read('maximumFrequencyHz');
     const frequency=driveFrequency(command,maximum),valid=frequency!==undefined;
     const value=enabled&&ready?frequency:undefined;
     const state=!enabled?'Disabled':!ready?'Input supply incomplete':!valid?'Invalid · drive frequency':value.toFixed(1)+' Hz';
     return {id:part.id,designator:part.designator,state,measurement:{kind:'Frequency',value,pins:[3,4,5]}};
   }
   if(source.modelId==='catalog-feed-through-terminal'){
     const active=contactsClosed(source,part.properties);
     return {id:part.id,designator:part.designator,active,state:active?'Connected':'Open'};
   }
   if(source.modelId==='catalog-selector-switch'){
     const active=contactsClosed(source,part.properties);
     return {id:part.id,designator:part.designator,active,state:active?'Closed':'Open'};
   }
   if(source.gridTie){
     const active=contactsClosed(source,part.properties);
     const state=source.knife?(active?'Both poles closed':'Both poles open'):(active?'Closed':'Open');
     return {id:part.id,designator:part.designator,active,state};
   }
   if(source.modelId==='catalog-on-delay-timer'){
     const active=switchedContactState(source,part.properties);
     const valid=['elapsedSeconds','delaySeconds'].every(key=>Number.isFinite(read(key))&&read(key)>=0);
     return {id:part.id,designator:part.designator,active,state:!valid?'Invalid · timer settings':
       active?'Timed · 15↔18':'Released · 15↔16'};
   }
   if(source.modelId==='safety-dual-relay'){
     const active=relayStates?.get(part.id)===true;
     return {id:part.id,designator:part.designator,active,state:active?'Enabled':'Inhibited'};
   }
   if(source.modelId==='safety-phase-failure'){
     const supplied=hasThreePhase(phaseInputs(part));
     const active=String(part.properties?.requireWiredPhases)==='true'?supplied:
       ['l1','l2','l3'].every(key=>String(part.properties?.[key]??true)==='true');
     return {id:part.id,designator:part.designator,active,state:active?'Healthy':'Phase failure'};
   }
   if(Object.hasOwn(monitorModels,source.modelId)){
     const valid=Object.entries(source.fields).every(([key,field])=>field.type!=='number'||Number.isFinite(read(key)));
     const active=valid&&monitorModels[source.modelId](read,part.properties);
     const states={
       'safety-light-curtain':['Blocked','Clear'],
       'safety-pull-cord':['Tripped','Healthy'],
       'safety-zero-speed':['Moving','Zero speed'],
       'safety-earth-leakage':['Tripped','Healthy']
     };
     return {id:part.id,designator:part.designator,valid,active,state:valid?states[source.modelId][Number(active)]:'Invalid · monitor input'};
   }
   if(source.modelId==='panel-door-interlock'){
     const active=String(part.properties?.doorClosed??true)==='true'&&String(part.properties?.keyReleased??false)!=='true';
     return {id:part.id,designator:part.designator,active,state:active?'Closed':'Open'};
   }
   if(source.modelId==='panel-stack-light'){
     const channels=['red','yellow','green'].filter(key=>String(part.properties?.[key]??source.fields[key].default)==='true');
     return {id:part.id,designator:part.designator,state:channels.map(key=>key[0].toUpperCase()).join('')||'OFF'};
   }
   if(source.modelId==='hvac-thermostat'||source.modelId==='hvac-humidistat'){
     const active=climateContact(part);
     return {id:part.id,designator:part.designator,active,state:active?'Contact closed':'Contact open'};
   }
   if(source.modelId==='hvac-damper'){
     const result=(state,extra)=>({id:part.id,designator:part.designator,state,...extra});
     const inputNet=terminalNets.get(part.id+':0');
     const drivers=inputNet===undefined?[]:doc.parts.filter(candidate=>{
       const model=sourceParts[candidate.type]?.modelId;
       return (model==='hvac-thermostat'||model==='hvac-humidistat')&&terminalNets.get(candidate.id+':1')===inputNet;
     });
     if(drivers.length>1)return result('Invalid · multiple damper command outputs');
     if(!drivers.length&&String(part.properties?.requireWiredCommand)==='true')return result('Invalid · wired damper command required');
     const runtime=drivers.length?damperRun:undefined;
     const position=runtime?.positions.get(part.id)??read('positionPercent');
     const command=drivers.length?(climateContact(drivers[0])?100:0):read('commandPercent');
     const elapsed=runtime?.elapsedSeconds??read('elapsedSeconds'),travel=read('travelSeconds');
     if(![position,command,elapsed,travel].every(Number.isFinite)||position<0||position>100||travel<=0){
       return result('Invalid · damper position or travel settings');
     }
     const target=clamp(command,0,100),delta=target-position;
     const movement=Math.min(Math.abs(delta),Math.max(0,elapsed)/Math.max(0.001,travel)*100);
     const next=movement===Math.abs(delta)?target:position+Math.sign(delta)*movement;
     runtime?.positions.set(part.id,next);
     return result(next.toFixed(1)+'%',{positionPercent:next,moving:Boolean(runtime)&&next!==target});
   }
   if(Object.hasOwn(transmitterRanges,source.modelId)){
     const {fault,current}=transmit(part);
     return {id:part.id,designator:part.designator,state:fault??current.toFixed(2)+' mA',
       measurement:{kind:'Current',value:current===undefined?undefined:current/1000,pin:1}};
   }
   if(source.modelId==='signal-adc'||source.modelId==='signal-dac'){
     const result=state=>({id:part.id,designator:part.designator,state});
     if(source.modelId==='signal-dac'){
       const raw=read('raw');
       const current=Number.isFinite(raw)?dacMilliamp(raw):undefined;
       return {...result(current===undefined?'Invalid PLC raw value':current.toFixed(2)+' mA'),
         measurement:{kind:'Current',value:current===undefined?undefined:current/1000,pin:1}};
     }
     const inputNet=terminalNets.get(part.id+':0');
     const suppliers=inputNet===undefined?[]:doc.parts.filter(p=>{
       const model=sourceParts[p.type]?.modelId;
       return terminalNets.get(p.id+':1')===inputNet&&
         (model==='signal-dac'||model==='sensor-level-4-20'||Object.hasOwn(transmitterRanges,model));
     });
     if(suppliers.length>1)return result('Invalid · multiple current outputs');
     const [supplier]=suppliers;
     let current=read('milliamp');
     if(supplier&&Object.hasOwn(transmitterRanges,sourceParts[supplier.type].modelId)){
       const reading=transmit(supplier);
       if(reading.fault)return result(reading.fault);
       current=reading.current;
     }else if(supplier){
       const definition=sourceParts[supplier.type];
       if(String(supplier.properties?.simulateOpenLoop)==='true')return result('Invalid · 4–20 mA loop open');
       const key=definition.modelId==='signal-dac'?'raw':'levelPercent';
       const input=supplier.properties?.[key]??definition.fields[key].default;
       if(input===''||!Number.isFinite(Number(input)))return result('Invalid · current output');
       current=key==='raw'?dacMilliamp(Number(input)):4+clamp(Number(input),0,100)*0.16;
     }else if(String(part.properties?.requireWiredInput)==='true')return result('Invalid · wired current input required');
     if(!Number.isFinite(current)||(String(part.properties?.faultOnOutOfRange)==='true'&&(current<4||current>20))){
       return result('Invalid · current outside 4–20 mA range');
     }
     const raw=Math.round(clamp((current-4)/16,0,1)*27648);
     return {...result(raw+' raw'),measurement:{kind:'PLC raw',value:raw,pin:1}};
   }
   const configuredModel=poweredSensorModels[source.modelId]??configuredEquipmentModels[source.modelId];
   if(configuredModel){
     if(Object.entries(source.fields).some(([key,field])=>field.type==='number'&&!Number.isFinite(read(key))))fail('Enter finite model inputs');
     return {id:part.id,designator:part.designator,state:configuredModel(read,part.properties,source)};
   }
   if(Object.hasOwn(renewableModels,source.modelId)){
     if(Object.keys(source.fields).some(key=>!Number.isFinite(read(key))))fail('Enter finite renewable model inputs');
     return {id:part.id,designator:part.designator,state:renewableModels[source.modelId](read)};
   }
   if(source.modelId==='panel-busbar'){
     const current=read('currentA'),rating=read('ratedCurrentA');
     if(!Number.isFinite(current)||current<0||!Number.isFinite(rating)||rating<=0)fail('Enter a nonnegative current and a positive busbar rating');
     return {id:part.id,designator:part.designator,state:`${(current/Math.max(1,rating)*100).toFixed(1)}% utilization`};
   }
   if(Object.hasOwn(hydraulicModels,source.modelId)){
     const nonnegative=key=>{
       const value=read(key);
       if(!Number.isFinite(value)||value<0)fail('Hydraulic inputs must be finite and nonnegative');
       return value;
     };
     return {id:part.id,designator:part.designator,state:hydraulicModels[source.modelId](nonnegative)};
   }
   if(source.modelId==='catalog-control-transformer'){
     const primary=read('primaryVoltageV'),secondary=read('secondaryVoltageV'),load=read('loadPercent');
     if(!Number.isFinite(primary)||primary<=0||!Number.isFinite(secondary)||secondary<=0||
       !Number.isFinite(load)||load<0||load>100)fail('Enter positive winding voltages and load from 0 to 100%');
     const value=secondary*(1-load/2000);
     return {id:part.id,designator:part.designator,state:`${value.toFixed(1)} V AC from ${primary} V AC (ideal)`,
       measurement:{kind:'Voltage',value,pin:source.terminals.findIndex(t=>t.id==='s1')}};
   }
   if(source.modelId==='catalog-proximity-sensor'){
     const detected=String(part.properties?.detected??source.fields.detected.default)==='true';
     const output=part.properties?.outputType??source.fields.outputType.default;
     return {id:part.id,designator:part.designator,active:detected,state:output+(detected?' ON':' OFF')};
   }
   if(source.modelId==='sensor-pt100'||source.modelId==='sensor-thermocouple'){
     const temperature=read('temperatureC');
     const rtd=source.modelId==='sensor-pt100';
     try{
       const value=rtd?nominalPt100ResistanceOhm(temperature):typeKThermocoupleMillivolt(temperature,read('referenceJunctionC'));
       return {id:part.id,designator:part.designator,state:value.toPrecision(5)+(rtd?' Ω':' mV'),
         measurement:rtd?undefined:{kind:'Voltage',value:value/1000,pin:source.terminals.findIndex(t=>t.id==='signal')}};
     }catch(error){fail(error.message)}
   }
   if(source.modelId==='sensor-current-transformer'){
     const primary=read('primaryA'),rating=read('ratedPrimaryA');
     if(!Number.isFinite(primary)||primary<0||!Number.isFinite(rating)||rating<=0)fail('CT current must be nonnegative and the primary rating positive');
     const value=primary/rating*5;
     const pin=source.terminals.findIndex(terminal=>terminal.id==='signal');
     return {id:part.id,designator:part.designator,state:(pin===-1?'S1 ':source.terminals[pin].label+' · ')+value.toPrecision(5)+' A',
       measurement:{kind:'Current',value,pin:pin===-1?0:pin}};
   }
   if(source.modelId==='sensor-encoder-frequency'){
     const rpm=Math.abs(read('shaftSpeedRpm')),resolution=read('pulsesPerRevolution'),limit=read('maxResponseHz');
     if(!Number.isFinite(rpm)||rpm>6000||!Number.isInteger(resolution)||resolution<1)fail('Encoder shaft speed or resolution is outside the model range');
     const index=rpm/60,phase=index*resolution;
     if(!Number.isFinite(limit)||limit<=0||phase>limit)fail('Encoder channel frequency exceeds its response limit');
     return {id:part.id,designator:part.designator,state:`A/B ${phase.toPrecision(4)} Hz · Z ${index.toPrecision(4)} Hz`,
       measurement:{kind:'Frequency',value:phase,pin:source.terminals.findIndex(t=>t.id==='phase-a')}};
   }
   const capacity=read('capacityN'),force=read('forceN');
   // The functional load cell uses the source model's implicit 2 mV/V and 5 V defaults.
   const sensitivity=read('sensitivityMvPerV',2),excitation=read('excitationV',5);
   if(!Number.isFinite(capacity)||capacity<=0||!Number.isFinite(force)||force<0||force>capacity)fail('Load-cell force or capacity is outside the model range');
   if(!Number.isFinite(sensitivity)||sensitivity<=0||!Number.isFinite(excitation)||excitation<0.5||excitation>12)fail('Check load-cell sensitivity and excitation (0.5–12 V)');
   const value=force/capacity*sensitivity*excitation;
   return {id:part.id,designator:part.designator,state:`SIG+ ${value.toPrecision(4)} mV`,
     measurement:{kind:'Voltage',value:value/1000,pin:source.terminals.findIndex(t=>t.id==='signal')}};
 });
 const numericOutputs=new Map();
 const measurementOutputs=new Map();
 const partsById=new Map(doc.parts.map(part=>[part.id,part]));
 const registerOutput=(outputs,part,pin,read)=>{
   const net=terminalNets.get(part.id+':'+pin);
   if(net===undefined)return;
   const drivers=outputs.get(net)??[];
   drivers.push(read);
   outputs.set(net,drivers);
 };
 for(const reading of readings){
   const part=partsById.get(reading.id);
   if(sourceParts[part.type]?.modelId==='hvac-damper')registerOutput(numericOutputs,part,1,()=>reading.positionPercent);
   if(reading.measurement){
     const pins=reading.measurement.pins??[reading.measurement.pin];
     for(const pin of pins)registerOutput(measurementOutputs,part,pin,()=>reading.measurement);
   }
 }
 const numericInputs=part=>['left','right'].map((key,pin)=>{
   const drivers=numericOutputs.get(terminalNets.get(part.id+':'+pin))??[];
   return drivers.length===1?drivers[0]():drivers.length?undefined:readNumber(part,key);
 });
 const mathParts=doc.parts.filter(part=>Object.hasOwn(mathOperations,sourceParts[part.type]?.modelId));
 const mathResults=new Map(), evaluatingMath=new Set();
 const evaluateMath=part=>{
   if(mathResults.has(part.id))return mathResults.get(part.id);
   if(evaluatingMath.has(part.id))return {};
   evaluatingMath.add(part.id);
   const model=sourceParts[part.type].modelId;
   const [left,right]=numericInputs(part);
   const value=Number.isFinite(left)&&Number.isFinite(right)?mathOperations[model](left,right):NaN;
   const valid=Number.isFinite(value);
   const state=valid?String(value):model==='logic-math-divide'&&right===0
     ?'Invalid · division by zero':'Invalid · math input or result';
   const result={id:part.id,designator:part.designator,value:valid?value:undefined,state};
   mathResults.set(part.id,result);
   evaluatingMath.delete(part.id);
   return result;
 };
 for(const part of mathParts)registerOutput(numericOutputs,part,2,()=>evaluateMath(part).value);
 for(const part of mathParts)readings.push(evaluateMath(part));
 for(const part of doc.parts.filter(isPanelMeter)){
   const source=sourceParts[part.type],kind=part.properties?.measurementKind??source.fields.measurementKind.default;
   const net=terminalNets.get(part.id+':1');
   const typed=measurementOutputs.get(net)??[],scalar=numericOutputs.get(net)??[];
   const drivers=[...typed,...scalar.map(read=>()=>({kind:'Scalar',value:read()}))];
   const signal=drivers.length===1?drivers[0]():undefined;
   const value=signal&&(signal.kind===kind||signal.kind==='Scalar')?signal.value:
     drivers.length||String(part.properties?.requireWiredInput)==='true'?undefined:readNumber(part,'measuredValue');
   const maximum=readNumber(part,'scaleMaximum');
   const valid=Number.isFinite(value)&&Number.isFinite(maximum)&&maximum>0;
   readings.push({id:part.id,designator:part.designator,meterValue:value,valid,
     state:valid?`${Number(value.toPrecision(10))} / ${maximum} ${({Voltage:'V',Current:'A',Power:'W',Frequency:'Hz'})[kind]??''}`:'Invalid · meter input or scale'});
 }
 for(const part of doc.parts){
   const compare=comparisons[sourceParts[part.type]?.modelId];
   if(!compare)continue;
   const inputs=numericInputs(part);
   const valid=inputs.every(Number.isFinite);
   const active=valid&&compare(...inputs);
   readings.push({id:part.id,designator:part.designator,active,valid,state:!valid?'Invalid · comparator input':active?'True':'False'});
 }
 const booleanOutputs=new Map();
 const ioModules=doc.parts.filter(isModeledIO);
 const ioOutput=(part,pin)=>String(part.properties?.[pin===2?'output':'output1'])==='true';
 const plcResults=new Map(),scanning=new Set();
 const readIO=part=>{
   const digital=['inputA','inputB'].map((key,pin)=>{
     const drivers=booleanOutputs.get(terminalNets.get(part.id+':'+pin))??[];
     if(!drivers.length)return String(part.properties?.[key])==='true';
     const reading=drivers.length===1?drivers[0]():undefined;
     return !reading||reading.valid===false?undefined:reading.active;
   });
   const analog=[5,6].map((pin,index)=>{
     const net=terminalNets.get(part.id+':'+pin);
     if(net===undefined){
       if(String(part.properties?.['requireWiredAi'+index])==='true')return undefined;
       const value=Number(part.properties?.['analogInput'+index]??0);
       return Number.isFinite(value)?value:undefined;
     }
     const drivers=measurementOutputs.get(net)??[];
     const signal=drivers.length===1?drivers[0]():undefined;
     return signal?.kind==='PLC raw'&&Number.isFinite(signal.value)?signal.value:undefined;
   });
   return {digital,analog};
 };
 const evaluateIO=part=>{
   if(plcResults.has(part.id))return plcResults.get(part.id);
   const program=String(part.properties?.program??'').trim();
   if(!program)return {ok:true,output:ioOutput(part,2),output1:ioOutput(part,3)};
   const previous=plcRun?.scans.get(part.id);
   if(previous&&plcRun.elapsedSeconds===undefined)return previous;
   if(scanning.has(part.id))return {ok:false,error:'Feedback loop in PLC inputs'};
   scanning.add(part.id);
   const io=readIO(part);
   const [a,b]=io.digital,[ai0,ai1]=io.analog;
   const inputError=a===undefined||b===undefined?'Invalid digital input':
     ai0===undefined?'Missing or invalid AI0 signal':ai1===undefined?'Missing or invalid AI1 signal':null;
   const result=inputError?{...previous,ok:false,output:false,output1:false,error:inputError}:
     scanPlcProgram(program,a,b,previous?.output??false,ai0,previous?.registers,
       previous?.ok?previous.digital:[],previous?.timers,plcRun?plcRun.elapsedSeconds??0:0.1,
       previous?.memory,previous?.output1??false,ai1);
   const scan={...result,...io};
   scanning.delete(part.id);
   plcResults.set(part.id,scan);
   plcRun?.scans.set(part.id,scan);
   return scan;
 };
 for(const part of ioModules)for(const pin of [2,3]){
   registerOutput(booleanOutputs,part,pin,()=>{
     const scan=evaluateIO(part);
     return {valid:scan.ok,active:scan.ok&&Boolean(pin===2?scan.output:scan.output1)};
   });
 }
 for(const reading of readings){
   const part=partsById.get(reading.id);
   const model=sourceParts[part.type]?.modelId;
   const booleanMonitor=Object.hasOwn(monitorModels,model)||['hvac-thermostat','hvac-humidistat','panel-door-interlock'].includes(model);
   const pin=Object.hasOwn(comparisons,model)||model==='safety-dual-relay'?2:booleanMonitor?1:
     model==='catalog-proximity-sensor'||model==='catalog-circuit-breaker'?
       sourceParts[part.type].terminals.findIndex(t=>t.id===(model==='catalog-circuit-breaker'?'aux-closed':'signal')):undefined;
   if(pin!==undefined&&pin>=0)registerOutput(booleanOutputs,part,pin,()=>reading);
 }
 const dualRelay=part=>Boolean(safetyRun)&&sourceParts[part.type]?.modelId==='safety-dual-relay';
 const controls=doc.parts.filter(part=>isBooleanControl(part)||dualRelay(part)), resolved=new Map(), resolving=new Set();
 const evaluateBoolean=part=>{
   if(resolved.has(part.id))return resolved.get(part.id);
   if(resolving.has(part.id))return {valid:false};
   resolving.add(part.id);
   const model=sourceParts[part.type].modelId;
   const gate=gates[model];
   if(dualRelay(part)){
     const inputs=[['channelAClosed',0],['channelBClosed',1],['reset',4]].map(([key,pin])=>{
       const drivers=booleanOutputs.get(terminalNets.get(part.id+':'+pin))??[];
       return drivers.length>1?{valid:false}:drivers.length?drivers[0]():{active:safetyRun.input(part,key)};
     });
     const valid=inputs.every(input=>input.valid!==false);
     const memory=safetyRun.memory.get(part.id)??{armed:false,resetReady:false,previousReset:false};
     const next=scanSafetyReset(memory,valid&&inputs[0].active,valid&&inputs[1].active,valid&&inputs[2].active);
     safetyRun.memory.set(part.id,next);
     relayStates?.set(part.id,next.armed);
     const reading={id:part.id,designator:part.designator,active:next.armed,valid,
       state:!valid?'Invalid · relay input':next.armed?'Enabled':'Inhibited'};
     resolved.set(part.id,reading);
     resolving.delete(part.id);
     return reading;
   }
   const keys=gate?(model==='logic-gate-not'?['inputA']:['inputA','inputB']):['input'];
   const inputs=keys.map((key,pin)=>{
     const drivers=booleanOutputs.get(terminalNets.get(part.id+':'+pin))??[];
     if(drivers.length>1)return {valid:false};
     return drivers.length?drivers[0]():{active:String(part.properties?.[key])==='true'};
   });
   const valid=inputs.every(input=>input.valid!==false);
   const operation=statefulLogic[model];
   const previous=String(part.properties?.previous??sourceParts[part.type].fields.previous?.default)==='true';
   const active=valid&&(gate?gate(...inputs.map(input=>input.active)):
     operation?operation(previous,inputs[0].active):(model==='logic-nc')!==inputs[0].active);
   const state=!valid?'Invalid · Boolean input':gate||operation?(active?'True':'False'):
     model==='logic-output-coil'?(active?'On':'Off'):(active?'Contact closed':'Contact open');
   const reading={id:part.id,designator:part.designator,active,valid,state};
   resolved.set(part.id,reading);
   resolving.delete(part.id);
   return reading;
 };
 for(const part of controls)registerOutput(booleanOutputs,part,dualRelay(part)||Object.hasOwn(gates,sourceParts[part.type].modelId)?2:1,()=>evaluateBoolean(part));
 for(const part of controls)readings.push(evaluateBoolean(part));
 for(const part of ioModules){
   const scan=evaluateIO(part);
   const io=scan.digital?scan:readIO(part);
   const digital=io.digital.map(value=>value===undefined?'Invalid':value?'On':'Off');
   const analog=io.analog.map(value=>value===undefined?'Invalid':value===null?'—':value);
   const registers=[...new Set(String(part.properties?.program??'').toUpperCase().match(/\bD[0-7]\b/g)??[])];
   const registerState=scan.registers?registers.map(key=>` · ${key} ${Number(scan.registers[Number(key[1])].toPrecision(8))}`).join(''):'';
   readings.push({id:part.id,designator:part.designator,
     state:scan.ok?`I0 ${digital[0]} · I1 ${digital[1]} · Q0 ${scan.output?'On':'Off'} · Q1 ${scan.output1?'On':'Off'} · AI0 ${analog[0]} · AI1 ${analog[1]}${registerState}`:`Invalid · ${scan.error}`});
 }
 const pneumatic=doc.parts.filter(isPneumaticControl),motionOutputs=new Map();
 const driversAt=(outputs,part,pin)=>outputs.get(terminalNets.get(part.id+':'+pin))??[];
 const readCommand=(part,pin,key)=>{
   const drivers=driversAt(booleanOutputs,part,pin);
   if(drivers.length>1)return {valid:false};
   return drivers.length?drivers[0]():{active:String(part.properties?.[key])==='true'};
 };
 for(const part of pneumatic){
   const model=sourceParts[part.type].modelId;
   if(!model.startsWith('pneumatic-valve-'))continue;
   const dual=model==='pneumatic-valve-5-2';
   const extend=readCommand(part,0,dual?'extendCoil':'energized');
   const retract=dual?readCommand(part,1,'retractCoil'):{active:false};
   const initial=dual?part.properties?.initialPosition??'retract':'retract';
   const valid=extend.valid!==false&&retract.valid!==false&&!(extend.active&&retract.active)&&['extend','retract'].includes(initial);
   const direction=valid?(extend.active?'extend':retract.active?'retract':initial):undefined;
   readings.push({id:part.id,designator:part.designator,state:direction??'Invalid · valve command'});
   registerOutput(motionOutputs,part,dual?2:1,()=>direction);
 }
 for(const part of pneumatic){
   const model=sourceParts[part.type].modelId;
   if(!model.startsWith('pneumatic-cylinder-'))continue;
   const dual=model==='pneumatic-cylinder-double';
   const motion=driversAt(motionOutputs,part,dual?2:1);
   const direct=driversAt(booleanOutputs,part,0).length>0||(dual&&driversAt(booleanOutputs,part,1).length>0);
   const position=readNumber(part,'positionPercent'),elapsed=readNumber(part,'elapsedSeconds'),travel=readNumber(part,'travelSeconds');
   let direction=part.properties?.direction??(dual?'hold':'retract');
   if(motion.length===1&&!direct)direction=motion[0]();
   if(direct&&!motion.length){
     const extend=readCommand(part,0,'extendCommand'),retract=dual?readCommand(part,1,'retractCommand'):{active:false};
     direction=extend.valid===false||retract.valid===false||(extend.active&&retract.active)?undefined:
       extend.active?'extend':retract.active||!dual?'retract':'hold';
   }
   const valid=motion.length<=1&&!(motion.length&&direct)&&['extend','retract','hold'].includes(direction)&&
     [position,elapsed,travel].every(Number.isFinite)&&position>=0&&position<=100&&elapsed>=0&&travel>=0.001;
   const sign=direction==='extend'?1:direction==='retract'?-1:0;
   const next=sign?clamp(position+sign*(elapsed/travel)*100,0,100):position;
   readings.push({id:part.id,designator:part.designator,state:valid?next.toFixed(1)+'%':'Invalid · cylinder command or travel'});
 }
 return readings;
}
function wiredTerminals(doc,relayStates){
 const wireNets=nets(doc,relayStates),terminals=new Map();
 const key=(part,pin)=>part+':'+pin;
 for(const wire of doc.wires)for(const end of [wire.a,wire.b]){
   if(end.part)terminals.set(key(end.part,end.pin),'wire:'+wireNets.get(wire.id));
 }
 return (part,pin)=>terminals.get(key(part.id,pin))||'terminal:'+key(part.id,pin);
}

const isIdealOpamp=part=>sourceParts[part.type]?.modelId==='simulator-ideal-opamp';
const isSchmitt=part=>sourceParts[part.type]?.modelId==='simulator-ideal-schmitt';
const isJkFlipFlop=part=>sourceParts[part.type]?.modelId==='simulator-cd4027-clocked';
const isTrafficDemo=part=>sourceParts[part.type]?.modelId==='simulator-traffic-demo';
const isDebounce=part=>sourceParts[part.type]?.modelId==='simulator-clocked-debounce';
const isRingPair=part=>sourceParts[part.type]?.modelId==='simulator-hc74-ring';
const isDFlipFlop=part=>sourceParts[part.type]?.modelId==='simulator-hc74-register';
const isSrLatch=part=>sourceParts[part.type]?.modelId==='simulator-hc02-latch';
const isDcLogicGate=part=>Boolean(sourceParts[part.type]?.dcGate);
const isComparator=part=>isSchmitt(part)||sourceParts[part.type]?.modelId==='simulator-ideal-comparator';
const isBridge=part=>sourceParts[part.type]?.modelId==='simulator-diode-bridge';

function acSourceSettings(part){
 const [voltage,embeddedFrequency]=String(part.value).split(',');
 const rms=/\bRMS\b/i.test(voltage);
 const amplitude=valueOf({...part,value:voltage.replace(/\bRMS\b/i,'').trim()});
 const frequency=Number(part.properties?.frequencyHz??(embeddedFrequency?
   embeddedFrequency.trim().replace(/\s*Hz$/i,''):sourceParts[part.type].fields.frequencyHz.default));
 return {amplitude,rms,frequency};
}
function acAmplitude({amplitude,rms},rmsBasis){
 return rmsBasis&&!rms?amplitude*Math.SQRT1_2:amplitude;
}

function solveBridgeWaveform(doc,relayStates,sources){
 const ac=sources.map(part=>({id:part.id,...acSourceSettings(part)}));
 const frequency=ac[0].frequency;
 if(!Number.isFinite(frequency)||frequency<=0||ac.some(source=>source.frequency!==frequency))
   throw Error('Use the same positive frequency for AC sources on this circuit.');
 const samplesPerCycle=160,step=1/(samplesPerCycle*frequency);
 const capacitors=new Map(doc.parts.filter(isCapacitor).map(p=>[p.id,{farads:reactiveValue(p,false),voltage:0}]));
 const inductors=new Map(doc.parts.filter(isInductor).map(p=>[p.id,{henries:reactiveValue(p,true),currentA:0}]));
 const stats=new Map();
 for(let sample=1;sample<=samplesPerCycle*6;sample++){
   const sine=Math.sin(2*Math.PI*sample/samplesPerCycle);
   const overrides=new Map(ac.map(({id,amplitude,rms})=>[id,amplitude*(rms?Math.SQRT2:1)*sine]));
   for(const reading of solveDC(doc,relayStates,{capacitors,inductors,step},overrides)){
     if(capacitors.has(reading.id))capacitors.get(reading.id).voltage=reading.voltage;
     if(inductors.has(reading.id))inductors.get(reading.id).currentA=reading.currentA;
     if(sample<=samplesPerCycle*5||!Number.isFinite(reading.voltage))continue;
     const entry=stats.get(reading.id)??{reading,min:Infinity,max:-Infinity,sum:0};
     entry.min=Math.min(entry.min,reading.voltage);
     entry.max=Math.max(entry.max,reading.voltage);
     entry.sum+=reading.voltage;
     stats.set(reading.id,entry);
   }
 }
 const format=value=>Number(value.toPrecision(4));
 return [...stats.values()].map(({reading,min,max,sum})=>{
   const peak=Math.max(Math.abs(min),Math.abs(max)),average=sum/samplesPerCycle,ripple=max-min;
   return {id:reading.id,designator:reading.designator,voltage:average,peak,average,ripple,
     state:`${format(peak)} V peak · ${format(average)} V avg · ${format(ripple)} V ripple`};
 });
}

function idealOpampBranch(doc,p,terminal,grounds,allowCapacitor){
 const dcSources=doc.parts.filter(isDcSource);
 const railVoltage=net=>{
   const matches=dcSources.flatMap(part=>{
     const positive=terminal(part,0),negative=terminal(part,1);
     if(positive===net&&grounds.has(negative))return [valueOf(part)];
     if(negative===net&&grounds.has(positive))return [-valueOf(part)];
     return [];
   });
   return matches.length===1?matches[0]:NaN;
 };
 const positiveRail=railVoltage(terminal(p,0)),negativeRail=railVoltage(terminal(p,1));
 if(!(positiveRail>0&&negativeRail<0))
   throw Error('Wire positive and negative DC supplies to '+p.designator);
 const plus=terminal(p,2),minus=terminal(p,3),out=terminal(p,4);
 const feedback=doc.parts.some(part=>{
   if(!(isResistor(part)||isInductor(part)||(allowCapacitor&&isCapacitor(part))))return false;
   const first=terminal(part,0),second=terminal(part,1);
   return (first===out&&second===minus)||(second===out&&first===minus);
 });
 if(grounds.has(out)||plus===out||plus===minus||(!feedback&&out!==minus))
   throw Error('Wire negative feedback from the output to the inverting input of '+p.designator);
 return {p,a:out,b:[...grounds][0],voltage:0,inputs:[plus,minus],positiveRail,negativeRail};
}

function transformerAcBranches(part,definition,terminal){
 const {primary,secondaries}=definition.acTransformer;
 const connected=primary.filter(tap=>terminal(part,tap.pin).startsWith('wire:'));
 const [returnTap,liveTap]=connected.sort((a,b)=>a.voltage-b.voltage);
 if(connected.length!==2||returnTap.voltage>15||liveTap.voltage<230){
   const returns=primary.some(tap=>tap.voltage===-15)?'0, −15, or +15':'0';
   throw Error('Wire '+part.designator+' between '+returns+' and either 230 or 400. Leave the other primary taps open.');
 }
 const primaryReturn=terminal(part,returnTap.pin),primaryLive=terminal(part,liveTap.pin);
 if(primaryLive===primaryReturn)throw Error('The primary of '+part.designator+' is shorted.');
 const windings=secondaries.flatMap(({pins,secondaryVolts},winding)=>pins.slice(1).map((pin,index)=>({
   p:part,a:terminal(part,pin),b:terminal(part,pins[index]),voltage:0,ratio:secondaryVolts/(liveTap.voltage-returnTap.voltage),
   inputs:[primaryLive,primaryReturn],branch:'S'+(winding+1)+(pins.length>2?' section '+(index+1):'')
 })));
 const branches=[];
 for(const winding of windings){
   const parallel=branches.find(branch=>branch.a===winding.a&&branch.b===winding.b&&branch.ratio===winding.ratio);
   if(parallel)parallel.branch+=' + '+winding.branch;
   else branches.push(winding);
 }
 return branches;
}
function referenceIsolatedSecondaries(branches,grounds){
 const neighbors=new Map();
 const connect=(a,b)=>{
   if(!neighbors.has(a))neighbors.set(a,[]);
   if(!neighbors.has(b))neighbors.set(b,[]);
   neighbors.get(a).push(b);neighbors.get(b).push(a);
 };
 for(const {a,b,collector} of branches){
   connect(a,b);
   if(collector!==undefined)connect(collector,b);
 }
 const visited=new Set(),isolatedReferences=new Map();
 for(const {b,ratio} of branches){
   if(ratio===undefined||visited.has(b))continue;
   const stack=[b],island=[];
   let referenced=false;
   visited.add(b);
   while(stack.length){
     const node=stack.pop();
     island.push(node);
     if(grounds.has(node))referenced=true;
     for(const neighbor of neighbors.get(node)){
       if(!visited.has(neighbor)){visited.add(neighbor);stack.push(neighbor)}
     }
   }
   if(!referenced){
     grounds.add(b);
     for(const node of island)isolatedReferences.set(node,b);
   }
 }
 return isolatedReferences;
}
function solveLinearAc(doc,relayStates,sources,sweepFrequency){
 const settings=new Map(sources.map(part=>[part.id,acSourceSettings(part)]));
 const rmsBasis=[...settings.values()].some(source=>source.rms);
 const frequencies=[...settings.values()].map(source=>source.frequency);
 const frequency=sweepFrequency??frequencies[0];
 if(!Number.isFinite(frequency)||frequency<=0||(sweepFrequency===undefined&&frequencies.some(value=>value!==frequency)))
   throw Error('Use the same positive frequency for AC sources on this circuit.');
 const omega=2*Math.PI*frequency,terminal=wiredTerminals(doc,relayStates);
 const grounds=new Set(doc.parts.filter(p=>p.type==='G').map(p=>terminal(p,0)));
 if(!grounds.size)throw Error('Place a ground to run AC analysis.');
 const branches=[],meters=[];
 const bias=doc.parts.some(isSourceNpn)?
   new Map(solveDC(doc,relayStates,undefined,new Map(sources.map(part=>[part.id,0]))).map(reading=>[reading.id,reading])):
   undefined;
 for(const p of doc.parts){
   const definition=sourceParts[p.type];
   if(p.type==='G'||definition?.logical||definition?.panelSymbol||isFeedthrough(p)||definition?.starDeltaTimer||definition?.proximitySwitch||definition?.reversingStarter)continue;
   if(definition?.surgeDevice){
     const [from,to]=definition.surgeDevice.ratedPair??[];
     if(from!==undefined)meters.push({p,a:terminal(p,from),b:terminal(p,to)});
     continue;
   }
   if(definition?.acTransformer){
     branches.push(...transformerAcBranches(p,definition,terminal));
     continue;
   }
   if(definition?.modelId==='eti-delta-capacitor'){
     for(const {pins:[from,to],farads,label} of definition.acCapacitorBranches){
       branches.push({p,a:terminal(p,from),b:terminal(p,to),real:0,imaginary:omega*farads,branch:label});
     }
     continue;
   }
   const a=terminal(p,0),b=terminal(p,1);
   if(isVoltmeter(p)||definition?.indicatorSupply){meters.push({p,a,b});continue}
   if(isAmmeter(p)){
     if(canMeasureSeriesCurrent(a,b))branches.push({p,a,b,voltage:0});
     else meters.push({p,a,b});
     continue;
   }
   if(isSourceNpn(p)){
     const point=bias.get(p.id);
     const settings=namedValues(p),beta=Number(settings.get('β')??settings.get('beta'));
     const saturation=valueOf({...p,value:settings.get('vcesat')});
     if(!point.active||point.saturated||point.currentA<=0||point.voltage<=saturation)
       throw Error('Bias '+p.designator+' in forward-active operation for small-signal AC analysis.');
     const gm=point.currentA/0.02585;
     branches.push({p,a,b:terminal(p,2),collector:b,real:gm/beta,imaginary:0,gm,point,saturation});
     continue;
   }
   if(isIdealOpamp(p)){
     branches.push(idealOpampBranch(doc,p,terminal,grounds,true));
     continue;
   }
   if(isLinearAcSource(p)||isDcSource(p)){
     branches.push({p,a,b,voltage:isLinearAcSource(p)?acAmplitude(settings.get(p.id),rmsBasis):0});continue;
   }
   if(isXglInductor(p)){
     const model=definition.acModel;
     if(!model)throw Error(p.designator+' supports DC and RLC transient analysis. No frequency-dependent AC model is available.');
     if(frequency<100000||frequency>model.maxMHz*1e6)
       throw Error(p.designator+' supports AC circuit analysis from 100 kHz to '+model.maxMHz+' MHz.');
     const [real,imaginary]=inversePhasor(...xglImpedance(model,frequency));
     branches.push({p,a,b,real,imaginary});
     continue;
   }
   if(isCapacitor(p)||isInductor(p)){
     const value=reactiveValue(p,isInductor(p));
     branches.push({p,a,b,real:0,imaginary:isInductor(p)?-1/(omega*value):omega*value});continue;
   }
   const resistance=isResistor(p)?valueOf(p):isColdPtc(p)?coldPtcSettings(p).resistance:
     isLightResistor(p)?lightDeviceSettings(p).resistance:isNtc(p)||isRheostat(p)?variableResistance(p):undefined;
   if(resistance===undefined)throw Error('Linear AC mode does not support '+p.designator);
   branches.push(resistance===0?{p,a,b,voltage:0}:{p,a,b,real:1/resistance,imaginary:0});
 }
 const isolatedReferences=branches.some(branch=>branch.ratio!==undefined)?referenceIsolatedSecondaries(branches,grounds):undefined;
 const nodeIds=[...new Set(branches.flatMap(({a,b,inputs,collector})=>[a,b,...(inputs??[]),...(collector===undefined?[]:[collector])]))].filter(id=>!grounds.has(id));
 const indices=new Map(nodeIds.map((id,index)=>[id,index]));
 const voltageBranches=branches.filter(branch=>branch.voltage!==undefined);
 const size=nodeIds.length+voltageBranches.length;
 const matrix=Array.from({length:2*size},()=>new Float64Array(2*size+1));
 const stamp=(row,col,re,im)=>{
   if(row===undefined||col===undefined)return;
   matrix[row][col]+=re;matrix[row][col+size]-=im;
   matrix[row+size][col]+=im;matrix[row+size][col+size]+=re;
 };
 for(const {a,b,real,imaginary,gm,collector} of branches){
   if(real===undefined)continue;
   const x=indices.get(a),y=indices.get(b);
   stamp(x,x,real,imaginary);stamp(y,y,real,imaginary);
   stamp(x,y,-real,-imaginary);stamp(y,x,-real,-imaginary);
   if(gm!==undefined){
     const c=indices.get(collector);
     stamp(c,x,gm,0);stamp(c,y,-gm,0);stamp(y,x,-gm,0);stamp(y,y,gm,0);
   }
 }
 for(const [index,{a,b,voltage,inputs,ratio}] of voltageBranches.entries()){
   const x=indices.get(a),y=indices.get(b),branch=nodeIds.length+index;
   stamp(x,branch,1,0);stamp(y,branch,-1,0);
   if(ratio===undefined){
     const [sensePositive,senseNegative]=inputs??[a,b];
     stamp(branch,indices.get(sensePositive),1,0);stamp(branch,indices.get(senseNegative),-1,0);
   }else{
     const [primaryLive,primaryReturn]=inputs.map(node=>indices.get(node));
     stamp(branch,x,1,0);stamp(branch,y,-1,0);
     stamp(branch,primaryLive,-ratio,0);stamp(branch,primaryReturn,ratio,0);
     stamp(primaryLive,branch,-ratio,0);stamp(primaryReturn,branch,ratio,0);
   }
   matrix[branch][2*size]=voltage;
 }
 const solution=solve(matrix),drop=(a,b)=>a===b?[0,0]:[0,size].map(offset=>{
   const potential=id=>grounds.has(id)?0:solution[indices.get(id)+offset];
   return potential(a)-potential(b);
 });
 const format=value=>Number(value.toPrecision(4));
 const peakFactor=rmsBasis?Math.SQRT2:1;
 const ammeterBranches=new Map(voltageBranches.flatMap(({p},index)=>isAmmeter(p)?[[p.id,nodeIds.length+index]]:[]));
 return [...branches,...meters].map(({p,a,b,positiveRail,negativeRail,collector,gm,point,saturation,branch,imaginary})=>{
   if(isAmmeter(p)){
     const index=ammeterBranches.get(p.id);
     const result={id:p.id,designator:p.designator,frequency,measurement:'current'};
     if(index===undefined)return {...result,state:'Connect the ammeter in series'};
     const re=solution[index],im=solution[index+size],currentA=Math.hypot(re,im);
     const phase=currentA>1e-12?Math.atan2(im,re)*180/Math.PI:0;
     return {...result,voltage:0,currentA,phase,state:`${format(currentA)} A ${rmsBasis?'RMS':'peak'} · ${format(phase)}° · ${frequency} Hz`};
   }
   const indicator=sourceParts[p.type]?.indicatorSupply;
   const surgeDevice=sourceParts[p.type]?.surgeDevice;
   if((isVoltmeter(p)||indicator||surgeDevice)&&isolatedReferences?.get(a)!==isolatedReferences?.get(b)){
     return {id:p.id,designator:p.designator,frequency,state:'Meter terminals have no common AC reference'};
   }
   const [re,im]=drop(collector??a,b),voltage=Math.hypot(re,im);
   const phase=voltage>1e-12?Math.atan2(im,re)*180/Math.PI:0;
   if(surgeDevice){
     const limit=surgeDevice.continuousAcVoltage;
     const result={id:p.id,designator:p.designator,frequency,voltage,phase,continuousRatingV:limit};
     if(!Number.isFinite(voltage))return {...result,state:'Connect both surge terminals to solved AC nodes'};
     const rmsVoltage=voltage*(rmsBasis?1:Math.SQRT1_2);
     const aboveContinuousRating=rmsVoltage>limit+1e-9;
     return {...result,rmsVoltage,aboveContinuousRating,
       state:format(rmsVoltage)+' V RMS · '+(aboveContinuousRating?'Above':'Within')+' '+limit+' V continuous rating'};
   }
   if(indicator){
     const rms=voltage*(peakFactor===1?Math.SQRT1_2:1);
     const active=indicator.frequencies.includes(frequency)&&rms>=indicator.ac.minimumVoltageV-1e-9&&rms<=indicator.ac.maximumVoltageV+1e-9;
     return {id:p.id,designator:p.designator,frequency,voltage,phase,active,state:active?'Lit':'Off · check AC voltage and frequency'};
   }
   const state=Number.isFinite(voltage)?format(voltage)+' V AC · '+format(phase)+'° · '+frequency+' Hz':
     'Connect both meter terminals to solved nodes';
   const overdrive=point&&(voltage*peakFactor>=point.voltage-saturation||
     Math.hypot(...drop(a,b))*gm*peakFactor>=point.currentA);
   const warning=overdrive?' · Exceeds forward-active swing':
     voltage*peakFactor>Math.min(positiveRail,-negativeRail)?' · Exceeds supply swing':'';
   const biasState=point?' · DC VCE '+format(point.voltage)+' V · IC '+format(point.currentA*1000)+' mA':'';
   const branchReading=branch?{branch,...(imaginary===undefined?{}:{currentA:voltage*imaginary})}:{};
   const branchState=branchReading.currentA===undefined?'':' · '+format(branchReading.currentA)+' A';
   return {id:p.id,designator:branch?p.designator+' '+branch:p.designator,voltage,phase,frequency,state:state+branchState+biasState+warning,...branchReading};
 });
}

export function solveAcSweep(doc,{start,stop,count=25,referenceId}){
 if(!Number.isFinite(start)||!Number.isFinite(stop)||start<=0||stop<=start)
   throw Error('Enter positive start and stop frequencies, with stop above start.');
 if(!Number.isInteger(count)||count<2||count>100)throw Error('Choose 2 to 100 samples.');
 const sources=doc.parts.filter(isLinearAcSource);
 const reference=referenceId===undefined?sources[0]:sources.find(p=>p.id===referenceId);
 if(!reference)throw Error('Select an AC voltage source for the sweep.');
 const rmsBasis=sources.some(part=>acSourceSettings(part).rms);
 const signedAmplitude=acAmplitude(acSourceSettings(reference),rmsBasis);
 const amplitude=Math.abs(signedAmplitude);
 if(!amplitude)throw Error('Use a non-zero reference source amplitude.');
 const results=new Map();
 const lower=Math.log(start),upper=Math.log(stop);
 for(let index=0;index<count;index++){
   const frequency=index===0?start:index===count-1?stop:Math.exp(lower+(upper-lower)*index/(count-1));
   for(const reading of solveLinearAc(doc,undefined,sources,frequency)){
     const key=JSON.stringify([reading.id,reading.branch]);
     const current=reading.measurement==='current';
     if(!results.has(key))results.set(key,{id:reading.id,designator:reading.designator,...(current?{measurement:'current'}:{}),samples:[]});
     const magnitude=current?reading.currentA:reading.voltage;
     const phase=signedAmplitude<0&&magnitude>1e-12?(reading.phase+360)%360-180:reading.phase;
     results.get(key).samples.push(current?{frequency,currentA:magnitude,phase}:{frequency,voltage:magnitude,phase,gainDb:20*Math.log10(magnitude/amplitude)});
   }
 }
 return [...results.values()];
}

const manualContactFamilies=new Set([
 'Miniature circuit breakers','Molded-case circuit breakers','Residual-current circuit breakers','Residual-current switches',
 'Rotary cam switches','SIRIUS ACT contact modules'
]);
const manualCoilContactFamilies=new Set(['Industrial motor contactors','Modular contactors','Modular step relays']);
const isSurgeAlarm=part=>sourceParts[part.type]?.modelId==='manual-surge-alarm';
const isSurgeDevice=part=>Boolean(sourceParts[part.type]?.surgeDevice)||isSurgeAlarm(part);
function isManualCoilContact(part){
 const definition=sourceParts[part.type];
 return definition?.modelId==='manual-relay-contacts'||Boolean(definition?.switchingSequence?.length&&manualCoilContactFamilies.has(definition.family));
}
function isManualContact(part){
 const definition=sourceParts[part.type];
 return definition?.modelId==='ideal-fuse-link'||definition?.modelId==='ideal-fuse-holder'||
   Boolean(definition?.switchingSequence?.length&&manualContactFamilies.has(definition.family));
}
const isFeedthrough=p=>sourceParts[p.type]?.modelId==='ideal-terminal-block'||isManualContact(p)||isManualCoilContact(p);
const isDrafting=p=>Boolean(sourceParts[p.type]?.logical||sourceParts[p.type]?.panelSymbol);
const isStarDeltaTimer=p=>Boolean(sourceParts[p.type]?.starDeltaTimer);
const isWiredProximity=p=>Boolean(sourceParts[p.type]?.proximitySwitch);
const isReversingStarter=p=>Boolean(sourceParts[p.type]?.reversingStarter);
const outsideDC=p=>isReversingStarter(p)||isWiredProximity(p)||isStarDeltaTimer(p)||isSurgeDevice(p)||p.type==='simulator:input.pushbutton'||isFeedthrough(p)||isPlc(p)||isHmi(p)||isScalarSignal(p)||(isSensor(p)&&!isInductor(p))||isValve(p)||isRelay(p)||isDrafting(p)||isMotor(p)||isDrive(p)||isThreePhase(p)||isControlAC(p)||isControlDC(p)||isIndicator(p)||isSpsDcLoad(p)||isSimulatorRs485(p)||isSimulatorEeprom(p)||isSimulatorTc74(p)||isSimulatorBoost(p)||isBoostSchottky(p)||isSimulator1n4007(p)||isSimulatorSmbj(p)||isSimulatorNexperiaDiode(p)||isSimulatorTriac(p)||isSimulatorTiHc(p)||isSimulatorAnalogTemperature(p)||isSimulatorOpamp(p)||isSimulator555(p)||isSimulatorIr(p)||isSimulatorAvr(p)||isSimulatorPico(p)||isSimulatorXiao(p)||isSimulatorPic(p)||isSimulatorTps3710(p)||isSimulatorStm32(p)||isSimulatorMosfet(p)||isSimulatorBipolar(p)||isPowerLabHeater(p)||isPowerLabDownlight(p)||isPowerLabMeter(p)||isEvlink(p)||isSafetyRelay(p)||isSolenoid(p);
const unsupportedInDC=p=>!isXglInductor(p)&&!isFestoDcWinding(p)&&
   (p.type!=='G'&&!isInductor(p)&&!isResistor(p)&&!isFixedDiode(p)&&!isIdealOpamp(p)&&!isComparator(p)&&!isDcLogicGate(p)&&!isSrLatch(p)&&!isDFlipFlop(p)&&!isRingPair(p)&&!isDebounce(p)&&!isTrafficDemo(p)&&!isJkFlipFlop(p)&&!isClockedCounter(p)&&!isKingbrightDisplay(p)&&!isBridge(p)&&!isLinearAcSource(p)&&!isClampDiode(p)&&!isIdealMosfet(p)&&!isSourceNpn(p)&&!isDc12Coil(p)&&!isLinearSolar(p)&&!isLightResistor(p)&&!isPwmSource(p)&&
    !isColdPtc(p)&&!isRheostat(p)&&!isNtc(p)&&!isVoltmeter(p)&&!isAmmeter(p)&&!isBussedResistorNetwork(p)&&!isTrimmer(p)&&!isCapacitor(p)&&!isDcSource(p)&&!outsideDC(p));
export function dcSimulationSupport(part){
 if(isSurgeAlarm(part))return 'manual-surge-alarm';
 if(isSurgeDevice(part))return 'steady-state-surge-device';
 if(unsupportedInDC(part))return 'unavailable';
 if(isDrafting(part))return 'drawing';
 if(isManualContact(part))return 'manual-contact';
 if(isManualCoilContact(part))return 'manual-coil-contact';
 return 'supported';
}
function analogVoltageReading(measured,minimum,maximum,fullScale){
 if(!Number.isFinite(measured))return {voltage:null,raw:null};
 const voltage=Number(measured.toPrecision(12));
 const raw=voltage>=minimum&&voltage<=maximum?Math.sign(voltage)*Math.round(Math.abs(voltage)*fullScale/maximum):null;
 return {voltage,raw};
}
function temperatureFromReading(value,temperatureToValue,minimum,maximum){
 if(!Number.isFinite(value)||value<temperatureToValue(minimum)-1e-10||value>temperatureToValue(maximum)+1e-10)return null;
 for(let iteration=0;iteration<30;iteration++){
   const middle=(minimum+maximum)/2;
   if(temperatureToValue(middle)<value)minimum=middle;
   else maximum=middle;
 }
 return Math.round((minimum+maximum)*5)/10;
}
function onboardAnalogReadings(definition,powered,readVoltage){
 const {pins,common,minimumVoltageV,maximumVoltageV,fullScaleCount}=definition.onboardAnalogInputs;
 const analogInputs=Object.fromEntries(Object.entries(pins).map(([name,pin])=>[
   name,analogVoltageReading(powered?readVoltage(pin,common):undefined,minimumVoltageV,maximumVoltageV,fullScaleCount)
 ]));
 return {analogInputs,state:formatOnboardAnalogInputs(analogInputs)};
}
const g2InputShuntOhms=280;
const g2CurrentRanges=new Map([['0-20mA',0],['4-20mA',4]]);
const g2CurrentRange=(part,field)=>g2CurrentRanges.get(part.properties?.[field]);
function analogCurrentReading(measured,minimum){
 const currentMa=Number.isFinite(measured)?Number(measured.toPrecision(12)):null;
 const raw=currentMa!==null&&currentMa>=minimum&&currentMa<=20?Math.round((currentMa-minimum)*27648/(20-minimum)):null;
 return {currentMa,raw};
}
function g2AnalogReadings(part,profile,powered,readVoltage,readCurrent){
 const analogInputs=Object.fromEntries(Object.entries(profile.channels).map(([name,{positive,negative,rangeField}])=>{
   const minimum=g2CurrentRange(part,rangeField);
   if(minimum!==undefined){
     return [name,analogCurrentReading(powered?readCurrent(positive,negative):undefined,minimum)];
   }
   const selected=Number(part.properties?.[rangeField]);
   const range=[2.5,5,10].includes(selected)?selected:10;
   return [name,analogVoltageReading(powered?readVoltage(positive,negative):undefined,-range,range,27648)];
 }));
 return {analogInputs,state:formatOnboardAnalogInputs(analogInputs)};
}
export function formatOnboardAnalogInputs(analogInputs){
 return Object.entries(analogInputs).map(([channel,{voltage,currentMa,raw}])=>{
   const value=currentMa??voltage,unit=currentMa===undefined?'V':'mA';
   return channel+' '+(Number.isFinite(value)?Number(value.toPrecision(4))+' '+unit+' · '+(raw??'out of range'):'—');
 }).join(' · ');
}
export function solveDC(doc,relayStates,transient,sourceOverrides){
 const ac=doc.parts.filter(isLinearAcSource);
 if(ac.length&&!sourceOverrides){
   if(transient)throw Error('Use Run for single-frequency AC analysis.');
   return doc.parts.some(isBridge)?solveBridgeWaveform(doc,relayStates,ac):solveLinearAc(doc,relayStates,ac);
 }
 const pwm=doc.parts.filter(isPwmSource);
 const pulse=doc.parts.filter(part=>isDcSource(part)&&/\bidle\b|\bpulse\b/i.test(String(part.value)));
 if(pulse.length&&!sourceOverrides){
   if(pwm.length||pulse.length!==1||transient)throw Error('Use one rectangular pulse source for the resistive surge estimate.');
   return solveSurgePulse(doc,relayStates,pulse[0]);
 }
 if(pwm.length&&!sourceOverrides){
   if(transient)throw Error('PWM sources use period-average analysis in Run.');
   return solvePwmAverage(doc,relayStates,pwm);
 }
 const unsupported=doc.parts.find(unsupportedInDC);
 const unsupportedTransient=transient&&doc.parts.find(p=>isFestoDcWinding(p)||(isTransientInductor(p)
   ?!transient.inductors.has(p.id)&&!isDc12Coil(p)
   :outsideDC(p)&&!isFeedthrough(p)&&!isDrafting(p)));
 if(unsupportedTransient)throw Error('Transient mode does not support '+unsupportedTransient.designator);
 const unsupportedPulse=sourceOverrides&&doc.parts.find(p=>outsideDC(p)&&!isFeedthrough(p)&&!isDrafting(p)&&!isXglInductor(p));
 if(unsupportedPulse)throw Error('Switching estimate does not support '+unsupportedPulse.designator);
 if(unsupported)throw Error('DC mode does not support '+unsupported.designator);
 const terminal=wiredTerminals(doc,relayStates);
 const grounds=new Set(doc.parts.filter(p=>p.type==='G').map(p=>terminal(p,0)));
 if(!grounds.size)throw Error('Place a ground to run DC analysis');
 const elements=doc.parts.filter(p=>p.type!=='G'&&!isVoltmeter(p)&&(!outsideDC(p)||isXglInductor(p))).flatMap(p=>{
   const a=terminal(p,0);
   if(isAmmeter(p)){
     const b=terminal(p,1);
     return canMeasureSeriesCurrent(a,b)?[{p,a,b,resistance:0}]:[];
   }
   if(isXglInductor(p)){
     return [{p,a,b:terminal(p,1),resistance:transient?undefined:xglResistance(p)}];
   }
   if(isIdealOpamp(p))return [idealOpampBranch(doc,p,terminal,grounds,Boolean(transient))];
   if(isKingbrightDisplay(p)){
     const definition=sourceParts[p.type],commons=['3','8'].map(pin=>terminal(p,definition.pins.indexOf(pin)));
     const common=commons.find(net=>net.startsWith('wire:'));
     if(!common)throw Error('Connect a display common terminal on '+p.designator);
     const threshold=/^\s*Vf\b/i.test(p.value)?valueOf({...p,value:p.value.replace(/^\s*Vf\s*/i,'')}):definition.forwardVoltage;
     return definition.terminals.flatMap(({id,label},index)=>{
       const signal=terminal(p,index);
       if(id==='3'||id==='8'||!signal.startsWith('wire:'))return [];
       const [a,b]=definition.commonAnode?[common,signal]:[signal,common];
       return [{p,a,b,leg:Symbol(),segment:label,junction:{threshold}}];
     });
   }
   if(isDecadeCounter(p)){
     const [clock,inhibit,enable,displayEnable,carry,f,g,low,d,aSegment,e,b,c,ungated,reset,high]=
       Array.from({length:16},(_,pin)=>terminal(p,pin));
     if(high===low||[clock,inhibit,enable,low,reset,high].some(net=>!net.startsWith('wire:')))
       throw Error('Wire the clock, inhibit, reset and display enable of '+p.designator);
     const previous=relayStates?.get(p.id),stored=previous?.count??Number(p.properties?.count??0);
     if(!Number.isInteger(stored)||stored<0||stored>9)throw Error('Use an initial count of 0–9 for '+p.designator);
     const counter={decade:true,clock,inhibit,enable,reset,stored,previousClock:previous?.clock};
     const outputs=[aSegment,b,c,d,e,f,g,carry,displayEnable,ungated];
     if(outputs.some(net=>net===high||net===low)||new Set(outputs).size!==outputs.length)
       throw Error('Connect distinct counter outputs on '+p.designator);
     return outputs.map((out,bit)=>({p,a:out,b:low,comparator:{high,low,counter,bit,active:false}}));
   }
   if(isClockedCounter(p)){
     const [clear,clock,bitA,bitB,bitC,bitD,enp,low,load,ent,qd,qc,qb,qa,carry,high]=
       Array.from({length:16},(_,pin)=>terminal(p,pin));
     const inputs=[clear,clock,bitA,bitB,bitC,bitD,enp,load,ent,low,high];
     if(high===low||inputs.some(net=>!net.startsWith('wire:')))
       throw Error('Wire the clock, clear, supply, load, enable and data inputs of '+p.designator);
     const previous=relayStates?.get(p.id);
     const stored=previous?.count??Number(p.properties?.count??0);
     if(!Number.isInteger(stored)||stored<0||stored>15)throw Error('Use an initial count of 0–15 for '+p.designator);
     const counter={clear,clock,bits:[bitA,bitB,bitC,bitD],enp,load,ent,stored,previousClock:previous?.clock};
     const outputs=[qa,qb,qc,qd,carry];
     if(outputs.some(net=>net===high||net===low)||new Set(outputs).size!==outputs.length)
       throw Error('Connect distinct counter outputs on '+p.designator);
     return outputs.map((out,bit)=>({p,a:out,b:low,comparator:{high,low,counter,bit,active:false}}));
   }
   if(isTrafficDemo(p)){
     const [clock,reset,mcuReset,high,avcc,low,agnd,...outputs]=Array.from({length:13},(_,pin)=>terminal(p,pin));
     if(high!==avcc||low!==agnd||new Set([high,low,...outputs]).size!==8||
       [clock,reset,mcuReset,high,low].some(net=>!net.startsWith('wire:')))
       throw Error('Wire supply, clock, resets and separate signal outputs of '+p.designator);
     const traffic={clock,reset,mcuReset,previous:relayStates?.get(p.id)};
     return outputs.map((out,bit)=>({p,a:out,b:low,comparator:{high,low,active:false,traffic,bit}}));
   }
   if(isDebounce(p)){
     const [input,clock,reset,mcuReset,high,avcc,low,agnd,q]=Array.from({length:9},(_,pin)=>terminal(p,pin));
     if(high!==avcc||low!==agnd||new Set([high,low,q]).size!==3||
       [input,clock,reset,mcuReset,high,low,q].some(net=>!net.startsWith('wire:')))
       throw Error('Wire both supply rails, clock, input, and resets of '+p.designator);
     const required=Number(p.properties?.sampleCount??String(p.value).match(/stable samples\s+(\d+)/i)?.[1]??3);
     if(!Number.isInteger(required)||required<2||required>20)
       throw Error('Use 2–20 stable samples for '+p.designator);
     const previous=relayStates?.get(p.id);
     return [{p,a:q,b:low,comparator:{high,low,active:previous?.q??false,
       debounce:{input,clock,reset,mcuReset,required,previous}}}];
   }
   if(isRingPair(p)){
     const [d1,d2,clk1,clk2,pre1,clr1,pre2,clr2,q1,q2,high,low]=Array.from({length:12},(_,pin)=>terminal(p,pin));
     if(new Set([high,low,q1,q2]).size!==4||
       [d1,d2,clk1,clk2,pre1,clr1,pre2,clr2,high,low].some(net=>!net.startsWith('wire:')))
       throw Error('Wire supply, data, clock and asynchronous inputs on '+p.designator);
     const previous=relayStates?.get(p.id);
     return [[q1,d1,clk1,pre1,clr1],[q2,d2,clk2,pre2,clr2]].map(([out,data,clock,preset,clear],channel)=>{
       const stored=previous?.[channel]?.q??false;
       return {p,a:out,b:low,comparator:{high,low,active:stored,
         register:{clear,data,clock,preset,stored,previousClock:previous?.[channel]?.clock,channel}}};
     });
   }
   if(isDFlipFlop(p)||isJkFlipFlop(p)){
     const jk=isJkFlipFlop(p);
     const [clear,data,clock,preset,q,low,high,k]=(jk?[9,7,10,6,11,5,12,8]:[0,1,2,3,4,5,10]).map(pin=>terminal(p,pin));
     const unusedLow=jk?[0,1,2,3,4]:[7,8],unusedHigh=jk?[]:[6,9];
     const inputs=jk?[clear,data,clock,preset,k]:[clear,data,clock,preset];
     if(new Set([q,low,high]).size!==3||[...inputs,q,low,high].some(net=>!net.startsWith('wire:'))||
       unusedHigh.some(pin=>terminal(p,pin)!==high)||unusedLow.some(pin=>terminal(p,pin)!==low))
       throw Error('Wire supply, data, clock and asynchronous inputs, and tie unused inputs on '+p.designator);
     const previous=relayStates?.get(p.id);
     const stored=previous?.q??p.properties?.initialOutput==='high';
     return [{p,a:q,b:low,comparator:{high,low,active:stored,
       register:{clear,data,clock,preset,stored,previousClock:previous?.clock,jk,k}}}];
   }
   if(isSrLatch(p)){
     const [qBar,set,feedbackQ,q,reset,feedbackQBar,low,high]=[0,1,2,3,4,5,6,11].map(pin=>terminal(p,pin));
     if(q!==feedbackQ||qBar!==feedbackQBar||new Set([q,qBar,low,high]).size!==4||
       [set,reset,low,high].some(net=>!net.startsWith('wire:'))||
       [7,8,9,10].some(pin=>terminal(p,pin)!==low))
       throw Error('Wire the NOR feedback and tie unused inputs low on '+p.designator);
     const stored=relayStates?.get(p.id)??p.properties?.initialOutput==='high';
     const latch={stored,next:stored,invalid:false,q,qBar};
     return [q,qBar].map((out,index)=>({p,a:out,b:low,
       comparator:{high,low,plus:set,minus:reset,latch,inverted:index===1,active:index===0?stored:!stored}}));
   }
   if(isComparator(p)||isDcLogicGate(p)){
     const logic=sourceParts[p.type].dcGate;
     const [high,low,plus,minus,out]=(logic?[10,5,0,1,2]:[0,1,2,3,4]).map(pin=>terminal(p,pin));
     if(logic&&[3,4,6,7,8,9].some(pin=>terminal(p,pin)!==low))
       throw Error('Tie unused inputs to the supply return of '+p.designator);
     if(high===low||out===high||out===low||[high,low,plus,minus,out].some(net=>!net.startsWith('wire:')))
       throw Error('Wire supply, inputs and output of '+p.designator);
     const active=isSchmitt(p)&&(relayStates?.get(p.id)??p.properties?.initialOutput==='high');
     return [{p,a:out,b:low,comparator:{high,low,plus,minus,active,logic}}];
   }
   if(isBridge(p))return [[0,2],[1,2],[3,0],[3,1]].map(([from,to])=>
     ({p,a:terminal(p,from),b:terminal(p,to),leg:Symbol()}));
   if(isDc12Coil(p)){
     const coil=dc12CoilSettings(p);
     return [{p,a,b:terminal(p,1),coil,resistance:transient?.inductors.has(p.id)?undefined:coil.resistance}];
   }
   if(isFestoDcWinding(p))return [{p,a,b:terminal(p,1),resistance:sourceParts[p.type].windingResistanceOhm}];
   if(isSourceNpn(p)){
     const collector=terminal(p,1),emitter=terminal(p,2);
     const settings=namedValues(p),beta=Number(settings.get('β')??settings.get('beta'));
     const vbe=valueOf({...p,value:settings.get('vbe')}),vceSat=valueOf({...p,value:settings.get('vcesat')});
     if(!Number.isFinite(beta)||beta<=0||vceSat<0||vbe<=vceSat)
       throw Error('Enter positive beta and VBE above VCEsat for '+p.designator);
     return [{p,a,b:emitter,leg:Symbol(),junction:{threshold:vbe,beta,collector}},
       {p,a,b:collector,leg:Symbol(),junction:{threshold:vbe-vceSat}}];
   }
   if(isIdealMosfet(p))return [{p,a:terminal(p,1),b:terminal(p,2),gate:a}];
   if(isLinearSolar(p)||isLightResistor(p))return [{p,a,b:terminal(p,1),...lightDeviceSettings(p)}];
   if(isColdPtc(p))return [{p,a,b:terminal(p,1),...coldPtcSettings(p)}];
   if(isRheostat(p)||isNtc(p))return [{p,a,b:terminal(p,1),resistance:variableResistance(p)}];
   if(isTrimmer(p)){
     const field=sourceParts[p.type].fields.positionPercent;
     const position=Number(p.properties?.positionPercent??field.default);
     if(!Number.isFinite(position)||position<field.min||position>field.max)throw Error('Invalid wiper position for '+p.designator);
     const lower=clamp(100*position,1,9999),wiper=terminal(p,1);
     return [{p,a:wiper,b:a,resistance:lower,label:'CCW'},
       {p,a:terminal(p,2),b:wiper,resistance:10000-lower,label:'CW'}];
   }
   if(!isBussedResistorNetwork(p))return [{p,a,b:terminal(p,1)}];
   const definition=sourceParts[p.type],field=definition.fields.resistanceOhm;
   const resistance=Number(p.properties?.resistanceOhm??field.default);
   if(!Number.isFinite(resistance)||resistance<field.min||resistance>field.max)throw Error('Invalid branch resistance for '+p.designator);
   return definition.terminals.slice(1).map(({label},index)=>({p,a,b:terminal(p,index+1),resistance,label}));
 });
 const detectors=doc.parts.filter(isSimulatorTps3710);
 if(detectors.length){
   const sinking=new Set(evaluateControl(doc,relayStates).filter(reading=>reading.active&&reading.lowBattery).map(reading=>reading.id));
   for(const p of detectors)if(sinking.has(p.id)){
     // Close the modeled open-drain switch only after checking the original wiring.
     elements.push({p,a:terminal(p,5),b:terminal(p,0),resistance:0});
   }
 }
 const g2AnalogDevices=doc.parts.filter(part=>sourceParts[part.type]?.analogModule);
 const g2AnalogResults=new Map(evaluateWiredControl(doc,g2AnalogDevices,relayStates).map(result=>[result.id,result]));
 const modeledNodes=new Set([...grounds,...elements.flatMap(({a,b,inputs})=>[a,b,...(inputs??[])])]);
 const currentCommands=[];
 for(const p of g2AnalogDevices){
   const definition=sourceParts[p.type];
   for(const [channel,{positive,negative}] of Object.entries(definition.analogModule.outputs)){
     const {voltage:commandVoltage,currentMa}=g2AnalogResults.get(p.id).analogOutputs[channel];
     const a=terminal(p,definition.terminals.findIndex(pin=>pin.id===positive));
     const b=terminal(p,definition.terminals.findIndex(pin=>pin.id===negative));
     if(Number.isFinite(currentMa))currentCommands.push({a,b,amps:currentMa/1000});
     if(Number.isFinite(commandVoltage)&&(modeledNodes.has(a)||modeledNodes.has(b))){
       elements.push({p,a,b,commandVoltage});
       modeledNodes.add(a);modeledNodes.add(b);
     }
   }
 }
 for(const p of g2AnalogDevices){
   if(!g2AnalogResults.get(p.id)?.active)continue;
   const definition=sourceParts[p.type];
   for(const {positive,negative,rangeField} of Object.values(definition.analogModule.channels)){
     if(g2CurrentRange(p,rangeField)===undefined)continue;
     const a=terminal(p,definition.terminals.findIndex(pin=>pin.id===positive));
     const b=terminal(p,definition.terminals.findIndex(pin=>pin.id===negative));
     if(a!==b&&a.startsWith('wire:')&&b.startsWith('wire:')&&(modeledNodes.has(a)||modeledNodes.has(b))){
       elements.push({p,a,b,resistance:g2InputShuntOhms,currentInputShunt:true});
       modeledNodes.add(a);modeledNodes.add(b);
     }
   }
 }
 if(!elements.length)throw Error('Place circuit components to run DC analysis');
 const dcPaths=elements.filter(({p})=>!isCapacitor(p)||transient?.capacitors.has(p.id));
 const nodeIds=[...new Set(dcPaths.flatMap(({a,b,inputs})=>[a,b,...(inputs??[])]))].filter(id=>!grounds.has(id));
 const indices=new Map(nodeIds.map((id,index)=>[id,index]));
 const sources=elements.filter(({p,resistance,inputs,comparator,commandVoltage})=>commandVoltage!==undefined||inputs||comparator||transient?.inductors.has(p.id)||isDcSource(p)||isLinearAcSource(p)||isPwmSource(p)||isInductor(p)||resistance===0);
 const size=nodeIds.length+sources.length;
 const matrix=Array.from({length:size},()=>new Float64Array(size+1));
 const add=(row,col,value)=>{if(row!==undefined&&col!==undefined)matrix[row][col]+=value};
 for(const {p,a,b,resistance,photocurrent} of elements){
   const capacitor=transient?.capacitors.get(p.id);
   if(resistance===0||(resistance===undefined&&!isResistor(p)&&!capacitor))continue;
   const x=indices.get(a),y=indices.get(b);
   const g=capacitor?capacitor.farads/transient.step:1/(resistance??valueOf(p));
   add(x,x,g);add(y,y,g);add(x,y,-g);add(y,x,-g);
   if(capacitor){add(x,size,g*capacitor.voltage);add(y,size,-g*capacitor.voltage)}
   if(photocurrent){add(x,size,photocurrent);add(y,size,-photocurrent)}
 }
 for(const {a,b,amps} of currentCommands){
   if(!modeledNodes.has(a)||!modeledNodes.has(b))continue;
   add(indices.get(a),size,amps);add(indices.get(b),size,-amps);
 }
 const currentBranches=new Map();
 const comparators=[];
 // Directly connected stages sample their peers' stored output before any stage advances.
 const ringDrivers=new Map(elements.filter(({comparator})=>comparator?.register?.channel!==undefined)
   .map(({a,comparator})=>[a,comparator.register.stored]));
 sources.forEach(({p,a,b,resistance,inputs,comparator,coil,commandVoltage},i)=>{
   const x=indices.get(a),y=indices.get(b),branch=nodeIds.length+i;
   if(comparator){
     comparator.branch=branch;
     comparators.push({a,p,comparator});
     return;
   }
   add(x,branch,1);add(y,branch,-1);
   const [sensePositive,senseNegative]=inputs??[a,b];
   add(branch,indices.get(sensePositive),1);add(branch,indices.get(senseNegative),-1);
   if(inputs)currentBranches.set(p.id,branch);
   const inductor=transient?.inductors.get(p.id);
   if(inductor){
     const resistance=inductor.henries/transient.step;
     add(branch,branch,-resistance-(coil?.resistance??inductor.seriesResistance??0));add(branch,size,-resistance*inductor.currentA);
     currentBranches.set(p.id,branch);
   }else{
     if(resistance===0||isInductor(p))currentBranches.set(p.id,branch);
     const override=sourceOverrides?.get(p.id)??transient?.sourceVoltages?.get(p.id);
     add(branch,size,commandVoltage??override??(isDcSource(p)?valueOf(p):0));
   }
 });
 const switches=elements.filter(({p,leg})=>leg||isFixedDiode(p)||isClampDiode(p)||isIdealMosfet(p)).map(({p,a,b,gate,leg,junction})=>{
   const mosfet=isIdealMosfet(p),polarity=isIdealPmos(p)?-1:1;
   const clamp=isClampDiode(p)?clampSettings(p):undefined;
   const values=mosfet?namedValues(p):undefined;
   const threshold=junction?.threshold??clamp?.threshold??valueOf({...p,value:values?.get('vth')??String(p.value??'').replace(/^\s*Vf\s+/i,'')});
   const resistance=values?.has('rdson')?valueOf({...p,value:values.get('rdson')}):.001;
   const gateLimit=values?.has('|vgs|max')?valueOf({...p,value:values.get('|vgs|max')}):Infinity;
   if(threshold<0||(!mosfet&&threshold===0)||resistance<=0||gateLimit<=0)
     throw Error('Invalid switching parameters for '+p.designator);
   return {id:leg??p.id,x:indices.get(a),y:indices.get(b),gate,source:b,mosfet,polarity,gateLimit,
     threshold,clamp,junction,conductance:1/resistance,drop:mosfet?0:threshold,mode:0};
 });
 const reverseConductance=1e-10;
 let result;
 const voltage=id=>grounds.has(id)?0:result[indices.get(id)];
 if(!switches.length&&!comparators.length)result=solve(matrix);
 else for(let iteration=0;iteration<=32;iteration++){
   const system=matrix.map(row=>row.slice());
   const stamp=(row,col,value)=>{if(row!==undefined&&col!==undefined)system[row][col]+=value};
   for(const {x,y,drop,mode,junction,conductance:onConductance} of switches){
     const conductance=mode?onConductance:reverseConductance;
     stamp(x,x,conductance);stamp(y,y,conductance);stamp(x,y,-conductance);stamp(y,x,-conductance);
     if(mode){stamp(x,size,conductance*drop);stamp(y,size,-conductance*drop)}
     if(mode&&junction?.beta){
       const collector=indices.get(junction.collector),gain=junction.beta*conductance;
       stamp(collector,x,gain);stamp(collector,y,-gain);
       stamp(y,x,-gain);stamp(y,y,gain);
       stamp(collector,size,gain*drop);stamp(y,size,-gain*drop);
     }
   }
   for(const {a,comparator} of comparators){
     const x=indices.get(a),y=indices.get(comparator.active?comparator.high:comparator.low),branch=comparator.branch;
     stamp(x,branch,1);stamp(branch,x,1);stamp(y,branch,-1);stamp(branch,y,-1);
   }
   result=solve(system);
   let stable=true;
   for(const {p,comparator} of comparators){
     const {high,low,plus,minus,active,logic,latch,inverted,register,counter,bit,debounce,traffic}=comparator;
     const supply=voltage(high)-voltage(low);
     if(!(supply>0))throw Error('Use a positive supply for '+p.designator);
     let next;
     if(traffic){
       if(supply<2.7||supply>5.5)throw Error('Use a 2.7–5.5 V supply for '+p.designator);
       const threshold=voltage(low)+0.5*supply,highAt=pin=>voltage(pin)>=threshold;
       const clock=highAt(traffic.clock),previous=traffic.previous;
       const reset=!highAt(traffic.reset)||!highAt(traffic.mcuReset);
       const phase=reset?0:previous?.phase===undefined?undefined:
         clock&&previous.clock===false?(previous.phase+1)%6:previous.phase;
       const patterns=[0b001100,0b001010,0b001001,0b100001,0b010001,0b001001];
       next=phase===undefined?false:Boolean(patterns[phase]&(1<<bit));
       traffic.next={phase,clock};
     }else if(debounce){
       if(supply<2.7||supply>5.5)throw Error('Use a 2.7–5.5 V supply for '+p.designator);
       const {previous,required}=debounce;
       const threshold=voltage(low)+0.5*supply,highAt=pin=>voltage(pin)>=threshold;
       const clock=highAt(debounce.clock),input=highAt(debounce.input);
       let candidate=previous?.candidate,samples=previous?.samples??0;
       next=previous?.q??false;
       if(!highAt(debounce.reset)||!highAt(debounce.mcuReset)){
         next=false;candidate=undefined;samples=0;
       }else if(clock&&previous?.clock===false){
         samples=candidate===input?Math.min(required,samples+1):1;
         candidate=input;
         if(samples===required)next=input;
       }
       debounce.next={q:next,clock,candidate,samples};
     }else if(counter?.decade){
       if(supply<3||supply>18)throw Error('Use a 3–18 V supply for '+p.designator);
       const threshold=voltage(low)+0.5*supply,highAt=pin=>voltage(pin)>=threshold;
       counter.clockHigh=highAt(counter.clock)&&!highAt(counter.inhibit);
       const rising=counter.clockHigh&&counter.previousClock===false;
       counter.count=highAt(counter.reset)?0:rising?(counter.stored+1)%10:counter.stored;
       const segments=['ABCDEF','BC','ABDEG','ABCDG','BCFG','ACDFG','ACDEFG','ABC','ABCDEFG','ABCDFG'][counter.count];
       const enabled=highAt(counter.enable);
       next=bit===7?counter.count<5:bit===8?enabled:bit===9?segments.includes('C'):enabled&&segments.includes('ABCDEFG'[bit]);
     }else if(counter){
       if(supply<2||supply>6)throw Error('Use a 2–6 V supply for '+p.designator);
       const threshold=voltage(low)+0.5*supply,highAt=pin=>voltage(pin)>=threshold;
       counter.clockHigh=highAt(counter.clock);
       const rising=counter.clockHigh&&counter.previousClock===false;
       const clear=!highAt(counter.clear),load=!highAt(counter.load);
       const enable=highAt(counter.enp)&&highAt(counter.ent);
       counter.count=clear?0:!rising?counter.stored:load?
         counter.bits.reduce((value,pin,index)=>value+Number(highAt(pin))*2**index,0):
         enable?(counter.stored+1)%16:counter.stored;
       next=bit===4?highAt(counter.ent)&&counter.count===15:Boolean(counter.count&(1<<bit));
     }else if(register){
       const {jk=false,stored}=register;
       const [minimum,maximum]=jk?[3,18]:[2,6];
       if(supply<minimum||supply>maximum)throw Error('Use a '+minimum+'–'+maximum+' V supply for '+p.designator);
       const threshold=voltage(low)+0.5*supply;
       const highAt=pin=>voltage(pin)>=threshold;
       const clockHigh=highAt(register.clock);
       const preset=highAt(register.preset)===jk,clear=highAt(register.clear)===jk;
       const rising=clockHigh&&register.previousClock===false;
       const captured=jk&&stored?!highAt(register.k):
         register.channel===undefined?highAt(register.data):(ringDrivers.get(register.data)??highAt(register.data));
       register.invalid=preset&&clear;
       next=preset||(!clear&&(rising?captured:stored));
       register.clockHigh=clockHigh;
       register.reason=register.invalid?'Invalid preset/clear':preset?'Preset':clear?'Cleared':rising?(jk?(next!==stored?'Clocked · changed':'Clocked · held'):'Captured D'):'Hold';
     }else if(logic||latch){
       if(supply<2||supply>6)throw Error('Use a 2–6 V supply for '+p.designator);
       const threshold=voltage(low)+0.7*supply;
       const inputA=voltage(plus)>=threshold,inputB=voltage(minus)>=threshold;
       if(latch){
         latch.invalid=inputA&&inputB;
         latch.next=inputA===inputB?latch.stored:inputA;
         next=!latch.invalid&&(inverted?!latch.next:latch.next);
       }else next=logic==='AND'?inputA&&inputB:logic==='OR'?inputA||inputB:inputA!==inputB;
     }else{
       const difference=voltage(plus)-voltage(minus);
       next=Math.abs(difference)<1e-10?(isSchmitt(p)?active:p.properties?.equality!=='low'):difference>0;
     }
     if(next!==active){comparator.active=next;stable=false}
   }
   for(const device of switches){
     const measured=device.mosfet?device.polarity*(voltage(device.gate)-voltage(device.source)):
       (result[device.x]??0)-(result[device.y]??0);
     if(device.mosfet&&!Number.isFinite(measured))throw Error('Connect a DC gate drive to '+doc.parts.find(p=>p.id===device.id).designator);
     const mode=device.mosfet?Number(measured>=device.threshold-1e-9):
       measured>device.threshold+(device.mode===1?-1e-9:1e-9)?1:
       device.clamp&&measured<-.7+(device.mode===-1?1e-9:-1e-9)?-1:0;
     if(mode!==device.mode){device.mode=mode;device.drop=device.mosfet?0:mode===-1?-.7:device.threshold;stable=false}
   }
   if(stable)break;
   if(iteration===32)throw Error('Semiconductor states did not settle');
 }
 const switchStates=new Map(switches.map(device=>[device.id,device]));
 const readings=new Map();
 for(const {p,a,b,resistance,label,hold,photocurrent,leg,comparator,inputs,positiveRail,negativeRail,coil,commandVoltage,currentInputShunt} of elements){
   if(commandVoltage!==undefined||currentInputShunt)continue;
   if(comparator?.traffic){
     if(comparator.bit!==0)continue;
     const {next}=comparator.traffic;
     relayStates?.set(p.id,next);
     const labels=['NS green','NS yellow','All red','EW green','EW yellow','All red'];
     const state=next.phase===undefined?'Assert reset to initialize':'Phase '+(next.phase+1)+' · '+labels[next.phase];
     readings.set(p.id,{id:p.id,designator:p.designator,phase:next.phase,state});
     continue;
   }
   if(comparator?.debounce){
     const {next,required}=comparator.debounce;
     relayStates?.set(p.id,next);
     const state='Q '+(next.q?'high':'low')+' · '+next.samples+'/'+required+' stable samples';
     readings.set(p.id,{id:p.id,designator:p.designator,active:next.q,voltage:voltage(a)-voltage(b),state});
     continue;
   }
   if(comparator?.counter){
     if(comparator.bit!==0)continue;
     const {count,clockHigh}=comparator.counter;
     relayStates?.set(p.id,{count,clock:clockHigh});
     readings.set(p.id,{id:p.id,designator:p.designator,count,
       state:'Count '+count+' · '+count.toString(2).padStart(4,'0')});
     continue;
   }
   if(comparator?.register){
     const {register,active}=comparator;
     const next={q:register.invalid?register.stored:active,clock:register.clockHigh};
     if(register.channel!==undefined){
       const prior=relayStates?.get(p.id)??[];
       const current=prior.slice();
       current[register.channel]=next;
       relayStates?.set(p.id,current);
       const outputs=readings.get(p.id)?.outputs??{};
       outputs['Q'+(register.channel+1)]=active;
       const state=Object.entries(outputs).map(([name,value])=>name+' '+(value?'high':'low')).join(' · ');
       readings.set(p.id,{id:p.id,designator:p.designator,outputs,state});
       continue;
     }
     relayStates?.set(p.id,next);
     const state=register.reason+' · Q '+(active?'high':'low');
     readings.set(p.id,{id:p.id,designator:p.designator,active,voltage:voltage(a)-voltage(b),state});
     continue;
   }
   if(comparator?.latch){
     if(comparator.inverted)continue;
     const {latch}=comparator;
     if(!latch.invalid)relayStates?.set(p.id,latch.next);
     const qVoltage=voltage(latch.q)-voltage(b),qBarVoltage=voltage(latch.qBar)-voltage(b);
     const state=latch.invalid?'Invalid set/reset · Q low · Q̅ low':
       latch.next?'Q high · Q̅ low':'Q low · Q̅ high';
     readings.set(p.id,{id:p.id,designator:p.designator,active:comparator.active,voltage:qVoltage,qBarVoltage,state});
     continue;
   }
   if(comparator){
     if(isSchmitt(p))relayStates?.set(p.id,comparator.active);
     const output=voltage(a)-voltage(b);
     const state=(comparator.active?'High':'Low')+' · '+Number(output.toPrecision(4))+' V';
     readings.set(p.id,{id:p.id,designator:p.designator,active:comparator.active,voltage:output,state});
     continue;
   }
   if(isSimulatorTps3710(p)||leg&&(isSourceNpn(p)||isKingbrightDisplay(p)))continue;
   if(leg){
     if(!readings.has(p.id))readings.set(p.id,{id:p.id,designator:p.designator,
       voltage:voltage(terminal(p,2))-voltage(terminal(p,3))});
     continue;
   }
   const drop=voltage(a)-voltage(b);
   if(isFestoDcWinding(p)){
     const currentA=drop/resistance,powerW=drop*currentA;
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA,powerW,
       state:Number((Math.abs(currentA)*1000).toPrecision(4))+' mA · '+Number(powerW.toPrecision(4))+' W · steady-state DC'});
     continue;
   }
   if(coil){
     const currentA=currentBranches.has(p.id)?result[currentBranches.get(p.id)]:drop/coil.resistance;
     const active=Math.abs(currentA)>=0.8*coil.nominal/coil.resistance;
     const state=(active?'Picked up':'Below pickup')+' · '+Number((Math.abs(currentA)*1000).toPrecision(4))+' mA';
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA,active,state});
     continue;
   }
   if(isColdPtc(p)){
     const currentA=resistance===0?result[currentBranches.get(p.id)]:drop/resistance;
     const state=Number((currentA*1000).toPrecision(4))+' mA'+
       (Math.abs(currentA)>hold?' · Above '+hold+' A hold current':'');
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA,state});
     continue;
   }
   if(isRheostat(p)||isNtc(p)){
     const currentA=resistance===0?result[currentBranches.get(p.id)]:drop/resistance;
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA,
       state:Number(resistance.toPrecision(4))+' Ω · '+Number(drop.toPrecision(4))+' V'});
     continue;
   }
   if(isXglInductor(p)&&!transient){
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA:drop/resistance,
       state:Number((resistance*1000).toPrecision(4))+' mΩ winding resistance · DC'});
     continue;
   }
   if(inputs){
     const warning=drop>positiveRail||drop<negativeRail?' · Exceeds supply swing':'';
     const state=Number(drop.toPrecision(4))+' V DC'+warning;
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA:-result[currentBranches.get(p.id)],state});
     continue;
   }
   if(currentBranches.has(p.id)){
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA:result[currentBranches.get(p.id)]});
     continue;
   }
   if(isCapacitor(p)&&!Number.isFinite(drop)){
     readings.set(p.id,{id:p.id,designator:p.designator,state:'Open at DC · floating terminal'});
     continue;
   }
   if(isPolarizedCapacitor(p)){
     const rating=polarizedCapacitorRating(p),reading=Number(drop.toPrecision(4))+' V';
     const state=drop < -1e-8?reading+' · Reverse polarity':
       rating!==undefined&&drop-rating>1e-8?reading+' · Above '+rating+' V rating':reading;
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,state});
     continue;
   }
   if(switchStates.has(p.id)){
     const device=switchStates.get(p.id),forwardCurrent=(drop-device.drop)*device.conductance;
     const active=Boolean(device.mode)&&(device.mosfet||forwardCurrent*device.mode>1e-8);
     const currentA=active?forwardCurrent:0;
     const powerW=drop*currentA;
     const state=active?`${Number(drop.toPrecision(4))} V · ${Number((currentA*1000).toPrecision(4))} mA`:'Off · 0 mA';
     const gateVoltage=device.mosfet?voltage(device.gate)-voltage(device.source):undefined;
     const warning=Math.abs(gateVoltage)>device.gateLimit?' · Above gate-source limit':
       device.clamp&&powerW>device.clamp.power?' · Above power limit':'';
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA,active,powerW,state:state+warning});
     continue;
   }
   if(isLinearSolar(p)||isLightResistor(p)){
     const currentA=(photocurrent??0)-drop/resistance;
     const state=isLinearSolar(p)?Number((currentA*1000).toPrecision(4))+' mA output':Number(resistance.toPrecision(4))+' Ω';
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,currentA:isLinearSolar(p)?currentA:-currentA,state});
     continue;
   }
   if(isTrimmer(p)){
     if(readings.has(p.id))continue;
     const reference=voltage(terminal(p,2))-voltage(terminal(p,0));
     const adc=reference>0?Math.round(clamp(drop/reference,0,1)*1023):undefined;
     const state=Number(drop.toPrecision(4))+' V at wiper'+(adc===undefined?'':' · ADC '+adc+'/1023');
     readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,adc,state});
     continue;
   }
   if(resistance===undefined)readings.set(p.id,{id:p.id,designator:p.designator,voltage:drop,
     ...(isResistor(p)?{currentA:drop/valueOf(p)}:{})});
   else{
     if(!readings.has(p.id))readings.set(p.id,{id:p.id,designator:p.designator,branchCurrents:{}});
     readings.get(p.id).branchCurrents[label]=drop/resistance;
   }
 }
 const displays=new Map(),transistors=new Map();
 for(const {p,a,b,leg,junction,segment} of elements){
   if(!junction)continue;
   const device=switchStates.get(leg);
   const current=device.mode?Math.max(0,(voltage(a)-voltage(b)-device.drop)*device.conductance):0;
   if(segment){
     const outputs=displays.get(p.id)??{};
     outputs[segment]=current>1e-8;
     displays.set(p.id,outputs);
     continue;
   }
   const reading=transistors.get(p.id)??{id:p.id,designator:p.designator,baseCurrentA:0,currentA:0};
   reading.baseCurrentA+=current;
   reading.currentA+=junction.beta?junction.beta*current:-current;
   if(!junction.beta)reading.saturated=current>1e-8;
   if(junction.beta){
     reading.voltage=voltage(junction.collector)-voltage(b);
     reading.emitterVoltage=voltage(b);
   }
   transistors.set(p.id,reading);
 }
 for(const p of doc.parts.filter(isKingbrightDisplay)){
   const outputs=displays.get(p.id)??{};
   const lit=Object.keys(outputs).filter(segment=>outputs[segment]).sort();
   readings.set(p.id,{id:p.id,designator:p.designator,outputs,active:lit.length>0,
     state:lit.length?'Segments '+lit.join(', '):'No active segments'});
 }
 for(const reading of transistors.values()){
   const active=reading.baseCurrentA>1e-8;
   const reverse=reading.voltage<0||reading.currentA<-1e-8;
   const region=reverse?'Reverse collector bias':active?(reading.saturated?'Saturation':'Forward active'):'Cutoff';
   const format=value=>Number(value.toPrecision(4));
   readings.set(reading.id,{...reading,active,state:region+' · VCE '+format(reading.voltage)+' V · IC '+format(reading.currentA*1000)+' mA'});
 }
 for(const reading of readings.values())if(reading.branchCurrents){
   reading.state=Object.entries(reading.branchCurrents).map(([label,amps])=>label+' '+Number((amps*1000).toPrecision(4))+' mA').join(' · ');
 }
 for(const part of doc.parts.filter(isVoltmeter)){
   const drop=voltage(terminal(part,0))-voltage(terminal(part,1));
   const state=Number.isFinite(drop)?Number(drop.toPrecision(4))+' V':'Connect both meter terminals to solved nodes';
   readings.set(part.id,{id:part.id,designator:part.designator,voltage:drop,state});
 }
 for(const part of doc.parts.filter(isAmmeter)){
   if(!readings.has(part.id))readings.set(part.id,{id:part.id,designator:part.designator,state:'Connect the ammeter in series'});
 }
 for(const part of doc.parts){
   const definition=sourceParts[part.type];
   if(!definition?.onboardAnalogInputs&&!definition?.analogModule)continue;
   const read=(first,second)=>{
     const node=id=>terminal(part,definition.terminals.findIndex(pin=>pin.id===id));
     return voltage(node(first))-voltage(node(second));
   };
   if(definition.analogModule){
     if(Object.keys(definition.analogModule.channels).length)readings.set(part.id,{id:part.id,designator:part.designator,
       ...g2AnalogReadings(part,definition.analogModule,g2AnalogResults.get(part.id)?.active,read,
         (positive,negative)=>read(positive,negative)*1000/g2InputShuntOhms)});
     continue;
   }
   const {powerPositivePin,powerNegativePin}=definition.plcChannels;
   const {minimumVoltageV,maximumVoltageV}=definition.controllerSupply;
   const supply=read(powerPositivePin,powerNegativePin);
   const powered=supply>=minimumVoltageV&&supply<=maximumVoltageV;
   readings.set(part.id,{id:part.id,designator:part.designator,...onboardAnalogReadings(definition,powered,read)});
 }
 return [...readings.values()];
}

function solveSurgePulse(doc,relayStates,source){
 if(doc.parts.some(part=>isInductor(part)||isXglInductor(part)||isCapacitor(part)))
   throw Error('The rectangular surge estimate requires a circuit without capacitors or inductors.');
 const fields=String(source.value).match(/^\s*([\d.]+)\s*V\s*idle\s*;\s*([\d.]+)\s*V\s*pulse\s*,\s*([\d.]+)\s*ms\s*$/i);
 const [idleVoltage,pulseVoltage,widthMs]=fields?.slice(1).map(Number)??[];
 if(![idleVoltage,pulseVoltage,widthMs].every(Number.isFinite)||pulseVoltage<=idleVoltage||widthMs<=0)
   throw Error('Enter idle voltage, a higher pulse voltage and positive pulse width for '+source.designator);
 const run=voltage=>solveDC(doc,relayStates,undefined,new Map([[source.id,voltage]]));
 const idle=new Map(run(idleVoltage).map(reading=>[reading.id,reading]));
 const format=value=>Number(value.toPrecision(4));
 return run(pulseVoltage).map(reading=>{
   const part=doc.parts.find(item=>item.id===reading.id);
   if(!Number.isFinite(reading.voltage))return reading;
   const before=idle.get(reading.id)?.voltage;
   const state=(Number.isFinite(before)?format(before)+' V idle · ':'')+format(reading.voltage)+' V pulse';
   if(!isClampDiode(part))return {...reading,state};
   const energyJ=reading.powerW*widthMs/1000,limits=clampSettings(part);
   const warnings=[reading.powerW>limits.power?'Above power limit':'',energyJ>limits.energy?'Above energy limit':''].filter(Boolean);
   return {...reading,energyJ,state:[state,format(reading.powerW)+' W',format(energyJ*1000)+' mJ',...warnings].join(' · ')};
 });
}

function solvePwmAverage(doc,relayStates,sources){
 if(doc.parts.some(part=>isInductor(part)||isXglInductor(part)||isCapacitor(part)))
   throw Error('PWM period-average analysis requires a circuit without capacitors or inductors.');
 const definitions=sources.map(part=>{
   const [frequencyText,dutyText,highText,...extra]=String(part.value??'').split(',').map(value=>value.trim());
   const frequencyMatch=frequencyText?.match(/^(.+?)\s*Hz$/i),dutyMatch=dutyText?.match(/^((?:\d+(?:\.\d*)?|\.\d+))\s*%$/);
   if(!frequencyMatch||!dutyMatch||!highText||extra.length)
     throw Error('Enter frequency, duty percentage and high voltage for '+part.designator);
   const frequency=valueOf({...part,value:frequencyMatch[1]}),duty=Number(dutyMatch[1])/100;
   const high=valueOf({...part,value:highText});
   if(frequency<=0||duty>1||high<0)throw Error('Invalid PWM frequency, duty or high voltage for '+part.designator);
   return {id:part.id,frequency,duty,high};
 });
 if(definitions.some(item=>item.frequency!==definitions[0].frequency))
   throw Error('Use the same frequency for synchronized PWM sources.');
 const edges=[...new Set([0,1,...definitions.map(({duty})=>duty)])].sort((a,b)=>a-b);
 const readings=new Map();
 for(let index=1;index<edges.length;index++){
   const start=edges[index-1],weight=edges[index]-start;
   const voltages=new Map(definitions.map(({id,duty,high})=>[id,start<duty?high:0]));
   for(const reading of solveDC(doc,relayStates,undefined,voltages)){
     if(!readings.has(reading.id))readings.set(reading.id,{
       id:reading.id,designator:reading.designator,voltage:0,active:false,
       ...(Number.isFinite(reading.currentA)?{currentA:0,peakCurrentA:0}:{})
     });
     const aggregate=readings.get(reading.id);
     if(Number.isFinite(reading.voltage))aggregate.voltage+=weight*reading.voltage;
     if(Number.isFinite(reading.currentA)){
       aggregate.currentA=(aggregate.currentA??0)+weight*reading.currentA;
       aggregate.peakCurrentA=Math.max(aggregate.peakCurrentA??0,Math.abs(reading.currentA));
     }
     if(reading.branchCurrents){
       aggregate.branchCurrents??={};
       for(const [label,current] of Object.entries(reading.branchCurrents))
         aggregate.branchCurrents[label]=(aggregate.branchCurrents[label]??0)+weight*current;
     }
     if(reading.active)aggregate.active=true;
   }
 }
 const format=value=>Number(value.toPrecision(4));
 for(const result of readings.values()){
   result.state=Number.isFinite(result.currentA)?
     format(result.currentA*1000)+' mA avg · '+format(result.peakCurrentA*1000)+' mA peak':
     format(result.voltage)+' V avg';
   if(result.branchCurrents)result.state=Object.entries(result.branchCurrents)
     .map(([label,current])=>label+' '+format(current*1000)+' mA avg').join(' · ');
   const source=definitions.find(item=>item.id===result.id);
   if(source)result.state=format(source.frequency)+' Hz · '+format(source.duty*100)+'% duty';
 }
 return [...readings.values()];
}

function reactiveValue(part,inductor){
 const coilcraft=sourceParts[part.type]?.fields?.inductanceMicrohenries;
 if(coilcraft&&isInductor(part)){
   const microhenries=Number(part.properties?.inductanceMicrohenries??coilcraft.default);
   if(!Number.isFinite(microhenries)||microhenries<coilcraft.min||microhenries>coilcraft.max)
     throw Error('Invalid model inductance for '+part.designator);
   return microhenries*1e-6;
 }
 const field=String(part.value??'').split(';',1)[0];
 const value=valueOf({...part,value:field.replace(inductor?/^\s*L\s+/i:/^\s*C\s+/i,'')});
 if(value<=0)throw Error('Enter a positive '+(inductor?'inductance':'capacitance')+' for '+part.designator);
 return value;
}

function solveReactiveTransient(doc,duration,includeInductors,sourceStep,initialSteadyState=false){
 if(!Number.isFinite(duration)||duration<=0)throw Error('Enter a positive duration in seconds.');
 const steps=240,capacitors=new Map(),inductors=new Map();
 const sourceVoltages=new Map();
 if(sourceStep){
   const source=doc.parts.find(part=>part.id===sourceStep.id&&isDcSource(part));
   if(!source)throw Error('Select a DC voltage source for the step.');
   if(!Number.isFinite(sourceStep.time)||sourceStep.time<0||sourceStep.time>=duration||!Number.isFinite(sourceStep.voltage))
     throw Error('Enter a finite step voltage and a step time within the analysis duration.');
 }
 const devices=doc.parts.filter(part=>isCapacitor(part)||(includeInductors&&isTransientInductor(part)));
 if(!devices.length)throw Error(includeInductors?'Place a capacitor or inductor to run RLC transient analysis.':
   'Place a capacitor to run RC transient analysis.');
 const monitors=includeInductors&&devices.some(isTransientInductor)
   ?doc.parts.filter(part=>isIdealMosfet(part)||isFixedDiode(part)||isSourceNpn(part)):[];
 const operatingPoint=initialSteadyState?
   new Map(solveDC(doc).map(reading=>[reading.id,reading])):undefined;
 const reactiveTraces=devices.map(part=>{
   const inductor=isTransientInductor(part),quantity=inductor?'currentA':'voltage';
   const details=String(part.value??'').split(';').slice(1);
   const magnitude=isDc12Coil(part)?dc12CoilSettings(part).henries:reactiveValue(part,inductor);
   const prefix=inductor?/^\s*Istart\s+/i:/^\s*Vstart\s+/i;
   const initial=details.find(detail=>prefix.test(detail));
   const start=initialSteadyState?operatingPoint.get(part.id)?.[quantity]:
     initial?valueOf({...part,value:initial.replace(prefix,'').replace(/\s*A\s*$/i,'')}):0;
   if(!Number.isFinite(start))throw Error('Missing initial '+quantity+' for '+part.designator);
   const seriesResistance=isXglInductor(part)?xglResistance(part):undefined;
   if(inductor)inductors.set(part.id,{henries:magnitude,currentA:start,seriesResistance});
   else capacitors.set(part.id,{farads:magnitude,voltage:start});
   const minimum=inductor?undefined:details.find(detail=>/^\s*Vmin\s+/i.test(detail));
   const minimumVoltage=minimum?valueOf({...part,value:minimum.replace(/^\s*Vmin\s+/i,'')}):undefined;
   return {id:part.id,designator:part.designator,quantity,minimumVoltage,
     ...(seriesResistance!==undefined?{modelNote:'Uses the part’s inductance value and catalog winding resistance. Frequency-dependent parasitics and saturation are excluded.'}:{}),
     ...(includeInductors&&!inductor?{peakMagnitude:{time:0,voltage:start}}:{}),
     belowMinimumAt:minimumVoltage!==undefined&&start<minimumVoltage?0:undefined,samples:[{time:0,[quantity]:start}]};
 });
 const monitorTraces=monitors.map(({id,designator})=>{
   const voltage=operatingPoint?.get(id)?.voltage;
   return {id,designator,quantity:'voltage',samples:voltage===undefined?[]:[{time:0,voltage}],
     peakMagnitude:voltage===undefined?undefined:{time:0,voltage}};
 });
 const series=[...reactiveTraces,...monitorTraces];
 const transient={capacitors,inductors,sourceVoltages,step:duration/steps};
 let time=0;
 const advance=nextTime=>{
   transient.step=nextTime-time;
   const readings=new Map(solveDC(doc,undefined,transient).map(reading=>[reading.id,reading]));
   for(const trace of reactiveTraces){
     const value=readings.get(trace.id)[trace.quantity];
     const state=(trace.quantity==='currentA'?inductors:capacitors).get(trace.id);
     const previous=state[trace.quantity];
     if(trace.minimumVoltage!==undefined&&trace.belowMinimumAt===undefined&&value<trace.minimumVoltage&&previous>=trace.minimumVoltage){
       const fraction=(previous-trace.minimumVoltage)/(previous-value);
       trace.belowMinimumAt=time+fraction*transient.step;
     }
     if(trace.peakMagnitude&&Math.abs(value)>Math.abs(trace.peakMagnitude.voltage))
       trace.peakMagnitude={time:nextTime,voltage:value};
     state[trace.quantity]=value;
   }
   for(const trace of monitorTraces){
     trace.latest=readings.get(trace.id).voltage;
     if(!trace.peakMagnitude||Math.abs(trace.latest)>Math.abs(trace.peakMagnitude.voltage))trace.peakMagnitude={time:nextTime,voltage:trace.latest};
   }
   time=nextTime;
 };
 for(let index=1;index<=steps;index++){
   const nextTime=duration*index/steps;
   if(sourceStep&&sourceStep.time<nextTime&&!sourceVoltages.has(sourceStep.id)){
     if(sourceStep.time>time)advance(sourceStep.time);
     sourceVoltages.set(sourceStep.id,sourceStep.voltage);
   }
   advance(nextTime);
   if(index%(steps/12)===0){
     for(const trace of reactiveTraces){
       const value=(trace.quantity==='currentA'?inductors:capacitors).get(trace.id)[trace.quantity];
       trace.samples.push({time,[trace.quantity]:value});
     }
     for(const trace of monitorTraces)trace.samples.push({time,voltage:trace.latest});
   }
 }
 return series;
}
export const solveRcTransient=(doc,duration,sourceStep)=>solveReactiveTransient(doc,duration,false,sourceStep);
export const solveRlcTransient=(doc,duration,sourceStep,initialSteadyState)=>solveReactiveTransient(doc,duration,true,sourceStep,initialSteadyState);

// Ideal wired control evaluation from ElectroCAD's wiredControl.ts.
export function evaluateControl(doc,runtime=new Map(),timerClock){
 const relays=doc.parts.filter(isRelay);
 const devices=doc.parts.filter(part=>isReversingStarter(part)||isWiredProximity(part)||isStarDeltaTimer(part)||isPlc(part)||isHmi(part)||isScalarSignal(part)||isValve(part)||isRelay(part)||isIndicator(part)||isSpsDcLoad(part)||isSimulatorRs485(part)||isSimulatorEeprom(part)||isSimulatorTc74(part)||isSimulatorBoost(part)||isSimulator1n4007(part)||isSimulatorSmbj(part)||isSimulatorNexperiaDiode(part)||isSimulatorTriac(part)||isSimulatorTiHc(part)||isSimulatorAnalogTemperature(part)||isSimulatorOpamp(part)||isSimulator555(part)||isSimulatorIr(part)||isSimulatorAvr(part)||isSimulatorPico(part)||isSimulatorXiao(part)||isSimulatorPic(part)||isSimulatorTps3710(part)||isSimulatorStm32(part)||isSimulatorMosfet(part)||isSimulatorBipolar(part)||isKingbrightDisplay(part)||isPowerLabHeater(part)||isPowerLabDownlight(part)||isPowerLabMeter(part)||isEvlink(part)||isControlDC(part)||isSafetyRelay(part)||isSolenoid(part));
 let states=new Map(runtime);
 for(const part of relays)if(!states.has(part.id))states.set(part.id,relayEnergized(part.properties));
 for(let iteration=0;iteration<=devices.length*2+1;iteration++){
   const results=evaluateWiredControl(doc,devices,states,timerClock);
   const next=new Map(states);
   for(const result of results)if(result.relay)next.set(result.id,result.relayState??result.active);
   if(results.every(result=>!result.relay||states.get(result.id)===next.get(result.id))){
     if(timerClock)for(const {id,timerStartedAt,starterState} of results){
       if(timerStartedAt===null)timerClock.started.delete(id);
       else if(timerStartedAt!==undefined)timerClock.started.set(id,timerStartedAt);
       if(starterState)timerClock.starters?.set(id,starterState);
     }
     return results;
   }
   states=next;
 }
 throw Error('Relay contacts did not settle');
}
export function evaluatePlcInputs(doc){
 return evaluateWiredControl(doc,doc.parts.filter(isPlc));
}
function evaluateWiredControl(doc,devices,relayStates,timerClock){
 if(!devices.length)return [];
 const roots=nets(doc,relayStates), terminals=new Map();
 for(const wire of doc.wires)for(const end of [wire.a,wire.b]){
   if(end.part)terminals.set(end.part+':'+end.pin,roots.get(wire.id));
 }
 const across=(component,a,b)=>{
   const first=terminals.get(component.id+':0'),second=terminals.get(component.id+':1');
   return a!==undefined&&b!==undefined&&a!==b&&((first===a&&second===b)||(first===b&&second===a));
 };
 const ledLoad=(output,ground,supply)=>{
   if(output===undefined||output===ground||output===supply)return null;
   const loads=doc.parts.filter(led=>sourceParts[led.type]?.modelId==='simulator-led-dc'&&terminals.get(led.id+':1')===ground).flatMap(led=>{
     const anode=terminals.get(led.id+':0');
     if(anode===ground||anode===supply)return [];
     return doc.parts.filter(resistor=>isResistor(resistor)&&across(resistor,output,anode)).map(resistor=>({
       resistance:valueOf(resistor),forwardVoltage:valueOf({...led,value:String(led.value).replace(/^\s*Vf\s+/i,'')})
     }));
   });
   return loads.length===1&&loads[0].forwardVoltage>0?loads[0]:null;
 };
 const supplies=doc.parts.filter(p=>isDcSource(p)||isControlAC(p)).map(p=>({
   value:isDcSource(p)?valueOf(p):Number(p.properties?.voltageV??sourceParts[p.type].fields.voltageV.default),
   frequency:sourceParts[p.type]?.fields?.frequencyHz?Number(p.properties?.frequencyHz??sourceParts[p.type].fields.frequencyHz.default):undefined,
   dc:isDcSource(p),positive:terminals.get(p.id+':0'),negative:terminals.get(p.id+':1')
 }));
 const converters=new Map();
 const inputSources=supplies.slice();
 for(const part of doc.parts.filter(isControlDC)){
   const definition=sourceParts[part.type],sps=definition.modelId==='sps-sitop-converter';
   const read=key=>part.properties?.[key]??definition.fields[key]?.default;
   if(definition.modelId==='simulator-st-lm317'){
     const net=index=>terminals.get(part.id+':'+index);
     const named=label=>definition.terminals.filter(pin=>pin.label===label).map(pin=>net(Number(pin.id)-1));
     const input=named('IN')[0],adjust=named('ADJ')[0];
     const output=named('OUT').concat(named('Tab')).find(root=>root!==undefined);
     const wiredNC=named('NC').some(root=>root!==undefined);
     const source=inputSources.find(s=>s.dc&&s.positive===input&&s.negative!==undefined&&s.negative!==input);
     const ground=source?.negative;
     const resistors=doc.parts.filter(isResistor);
     const resistance=(a,b)=>{
       if(a===undefined||b===undefined||a===b)return NaN;
       const matching=resistors.filter(r=>(netFor(r,0)===a&&netFor(r,1)===b)||(netFor(r,1)===a&&netFor(r,0)===b));
       return matching.length===1?valueOf(matching[0]):NaN;
     };
     const netFor=(component,pin)=>terminals.get(component.id+':'+pin);
     const upper=resistance(output,adjust),lower=resistance(adjust,ground);
     const volts=1.25*(1+lower/upper),headroom=Number(read('headroom'));
     const divider=Number.isFinite(volts)&&upper>0&&lower>0&&output!==input&&output!==ground;
     const active=!wiredNC&&divider&&Boolean(source)&&headroom>=0&&headroom<=10&&source.value>=volts+headroom;
     converters.set(part.id,{id:part.id,designator:part.designator,active,state:active?
       Number(volts.toFixed(3))+' V DC regulated':wiredNC?'Disconnect NC terminals':!divider?'Wire the OUT–ADJ–return divider':'Insufficient DC input'});
     if(active)supplies.push({value:volts,dc:true,positive:output,negative:ground});
     continue;
   }
   if(definition.modelId==='simulator-st-l78'){
     const net=index=>terminals.get(part.id+':'+index);
     const input=net(0),ground=net(1),output=net(2);
     const headroom=Number(read('headroom')),volts=definition.outputVoltage;
     const validOutput=output===undefined||(output!==ground&&output!==input);
     const powered=input!==undefined&&ground!==undefined&&input!==ground&&
       Number.isFinite(headroom)&&headroom>=0&&headroom<=10&&
       inputSources.some(s=>s.dc&&s.positive===input&&s.negative===ground&&s.value>=Math.max(volts+headroom,definition.minimumInputVoltage??0)&&
         s.value<=(definition.maximumInputVoltage??Infinity));
     const active=validOutput&&powered;
     converters.set(part.id,{id:part.id,designator:part.designator,active,
       state:active?volts+' V DC regulated':!validOutput?'Output shorted':definition.maximumInputVoltage?'DC input outside model range':'Insufficient DC input'});
     if(active&&output!==undefined)supplies.push({value:volts,dc:true,positive:output,negative:ground});
     continue;
   }
   if(definition.modelId==='powerlab-vedirect-inverter'){
     const profile=definition.inverterProfile,net=index=>terminals.get(part.id+':'+index);
     const positive=net(0),negative=net(1),frequency=Number(read('frequencyHz'));
     const input=positive!==undefined&&negative!==undefined&&positive!==negative&&inputSources.some(s=>s.dc&&
       s.positive===positive&&s.negative===negative&&s.value>=profile.minimumVoltageV&&s.value<=profile.maximumVoltageV);
     const enabled=String(read('outputEnabled'))==='true',active=enabled&&input&&profile.frequencies.includes(frequency);
     converters.set(part.id,{id:part.id,designator:part.designator,active,state:active?profile.voltage+' V AC · '+frequency+' Hz':
       enabled?'DC input or frequency invalid':'Output disabled'});
     if(active)supplies.push({value:profile.voltage,dc:false,frequency,positive:net(2),negative:net(3)});
     continue;
   }
   if(definition.modelId==='powerlab-as480'){
     const profile=definition.avrProfile,net=index=>terminals.get(part.id+':'+index);
     const a=net(0),b=net(1);
     const supply=a!==undefined&&b!==undefined&&a!==b?inputSources.find(s=>!s.dc&&profile.frequencies.includes(s.frequency)&&
       ((a===s.positive&&b===s.negative)||(b===s.positive&&a===s.negative))):undefined;
     const point=profile.points.find(point=>point.inputVAc===supply?.value);
     converters.set(part.id,{id:part.id,designator:part.designator,active:Boolean(point),
       state:point?point.outputVDc+' V DC field reference':'Catalog AC reference point unavailable'});
     if(point)supplies.push({value:point.outputVDc,dc:true,positive:net(2),negative:net(3)});
     continue;
   }
   if(definition.modelId==='powerlab-apc-ups'){
     const profile=definition.upsProfile,net=index=>terminals.get(part.id+':'+index);
     const line=net(0),neutral=net(1);
     const mains=line!==undefined&&neutral!==undefined&&line!==neutral&&inputSources.find(s=>!s.dc&&s.value===profile.inputVoltage&&
       profile.frequencies.includes(s.frequency)&&s.positive===line&&s.negative===neutral);
     const battery=String(read('batteryAvailable'))==='true',enabled=String(read('outputEnabled'))==='true';
     const voltage=Number(read('outputVoltage')),active=Boolean(enabled&&(mains||battery)&&profile.outputOptions.includes(voltage));
     converters.set(part.id,{id:part.id,designator:part.designator,active,state:active?(mains?'Mains':'Battery')+' · '+voltage+' V AC':
       enabled?'AC output unavailable':'Output disabled'});
     if(active)supplies.push({value:voltage,dc:false,frequency:mains?.frequency??profile.frequencies[0],
       positive:profile.outputGroups[0].map(net).find(value=>value!==undefined),
       negative:profile.outputGroups[1].map(net).find(value=>value!==undefined)});
     continue;
   }
   if(definition.modelId==='powerlab-abl6-transformer'){
     const profile=definition.transformerProfile, net=index=>terminals.get(part.id+':'+index);
     const common=net(3);
     const active=common!==undefined&&profile.inputVoltages.some(volts=>{
       const tap=net(volts===400?0:1);
       return tap!==undefined&&tap!==common&&inputSources.some(s=>!s.dc&&s.value===volts&&
         ((s.positive===tap&&s.negative===common)||(s.positive===common&&s.negative===tap)));
     });
     converters.set(part.id,{id:part.id,designator:part.designator,active,state:active?profile.secondaryVoltage+' V AC available':'Primary supply incomplete or mismatched'});
     if(active)supplies.push({value:profile.secondaryVoltage,dc:false,frequency:inputSources.find(s=>!s.dc&&(s.positive===common||s.negative===common))?.frequency,positive:net(5),negative:net(6)});
     continue;
   }
   if(definition.modelId==='eplan-wired-supply'){
     const profile=definition.supplyProfile;
     const net=i=>terminals.get(part.id+':'+i);
     const inputs=profile.inputs.map(net);
     const connected=inputs.filter(input=>input!==undefined);
     const inRange=(value,dc)=>profile.ranges.some(range=>range.dc===dc&&value>=range.min&&value<=range.max);
     const valid=connected.length>=2&&new Set(connected).size===connected.length&&
       (inputs.length===2?inputSources.some(s=>inRange(s.value,s.dc)&&connected.includes(s.positive)&&connected.includes(s.negative)&&s.positive!==s.negative):
         doc.parts.filter(phaseSupplyEnabled).some(source=>{
           const phases=[0,1,2].map(i=>terminals.get(source.id+':'+i));
           const key=phaseVoltageKey(source),value=Number(source.properties?.[key]??sourceParts[source.type].fields[key].default);
           return inRange(value,false)&&connected.every(input=>phases.includes(input));
         }));
     const enabled=String(read('outputEnabled'))==='true',active=enabled&&valid;
     converters.set(part.id,{id:part.id,designator:part.designator,active,state:!enabled?'Output disabled':
       active?profile.output+' V DC available':'Input incomplete or out of range'});
     if(active)supplies.push({value:profile.output,dc:true,positive:profile.outputs[0].map(net).find(value=>value!==undefined),negative:profile.outputs[1].map(net).find(value=>value!==undefined)});
     continue;
   }
   const line=terminals.get(part.id+':0'),neutral=terminals.get(part.id+':1');
   const attached=inputSources.filter(s=>[line,neutral].some(net=>net!==undefined&&(net===s.positive||net===s.negative)));
   const supply=attached.length===1?attached[0]:null;
   const input=Number(read('inputVoltageV')),output=Number(read('nominalVoltageV'));
   const correctPolarity=supply&&line===supply.positive&&neutral===supply.negative;
   const validInput=supply&&!supply.dc&&line!==undefined&&neutral!==undefined&&line!==neutral&&
     (sps?correctPolarity:
       (correctPolarity||(line===supply.negative&&neutral===supply.positive))&&input>=120&&input<=230&&Math.abs(supply.value-input)<=input*1e-6);
   const enabled=sps||String(read('outputEnabled'))==='true';
   const active=Boolean(enabled&&validInput&&Number.isFinite(output)&&output>0);
   converters.set(part.id,{id:part.id,designator:part.designator,active,state:!enabled?'Output disabled':active?`${output} V DC available`:'AC input incomplete or mismatched'});
   supplies.push({value:active?output:NaN,dc:true,positive:terminals.get(part.id+':3'),
     negative:terminals.get(part.id+':4')??terminals.get(part.id+':5')});
 }
 const terminalOf=(part,id)=>terminals.get(part.id+':'+sourceParts[part.type].terminals.findIndex(pin=>pin.id===id));
 for(const board of devices.filter(isSimulatorXiao)){
   const positive=terminalOf(board,'12'),negative=terminalOf(board,'13');
   if(!supplies.some(s=>s.dc&&s.positive===positive&&s.negative===negative)&&
      doc.parts.some(p=>isCapacitor(p)&&across(p,positive,negative)&&valueOf(p)>0))
     supplies.push({value:3.3,dc:true,positive,negative});
 }
 const g2DcRange={minimumVoltageV:20.4,maximumVoltageV:28.8};
 const hasSupply=(part,first,second,range,dc,reverse=false,frequencies)=>{
   const a=terminalOf(part,first),b=terminalOf(part,second);
   return a!==undefined&&b!==undefined&&a!==b&&supplies.some(s=>s.dc===dc&&(!frequencies||frequencies.includes(s.frequency))&&
     s.value>=range.minimumVoltageV&&s.value<=range.maximumVoltageV&&
     ((a===s.positive&&b===s.negative)||(reverse&&a===s.negative&&b===s.positive)));
 };
 const cpuPowered=part=>{
   const definition=sourceParts[part.type],{powerPositivePin,powerNegativePin}=definition.plcChannels;
   const rating=definition.controllerSupply??g2DcRange,ac=rating.kind==='single-phase-source';
   return hasSupply(part,powerPositivePin,powerNegativePin,rating,!ac,ac);
 };
 const inputState=(active,inputs,inactive)=>active?'Powered · '+Object.entries(inputs).map(([name,on])=>name+'='+Number(on)).join(' '):inactive;
 const forcedOutputs=(part,profile,active)=>{
   const channels=Object.keys(profile.outputPins);
   const powered=channels.map(channel=>{
     const [positive,negative]=profile.supplyPins?.[channel]??[profile.supplyPositive,profile.supplyNegative];
     return active&&(!negative||hasSupply(part,positive,negative,profile.supplyVoltage,true));
   });
   const outputs=Object.fromEntries(channels.map((channel,index)=>[
     channel,powered[index]&&String(part.properties?.['force'+channel])==='true'
   ]));
   // Push-pull boards use a separate power bit so an energized low output remains connected to M.
   const powerBit=profile.pushPull&&powered.every(Boolean)?1<<channels.length:0;
   const relayState=channels.reduce((mask,channel,index)=>outputs[channel]?mask|(1<<index):mask,powerBit);
   return {outputs,relay:true,relayState,powered:powered.some(Boolean),
     supplyWarning:active&&powered.some(on=>!on)?' · Output field supply incomplete or out of range':''};
 };
 const scalarSignals=new Map(),analogOutputs=new Map(),channelSignals=[];
 const g2AnalogStatus=new Map();
 for(const part of devices){
   const definition=sourceParts[part.type];
   if(definition.analogModule){
     const spec=definition.analogModule,cpu=resolveBackplaneCpu(doc,part);
     const linked=Boolean(cpu&&cpuPowered(cpu));
     const active=linked&&hasSupply(part,spec.powerPositive,spec.powerNegative,spec.fieldSupply,true);
     const outputs=Object.fromEntries(Object.entries(spec.outputs).map(([channel,{positive,negative}])=>{
       const signal=terminalOf(part,positive),common=terminalOf(part,negative);
       const minimum=g2CurrentRange(part,'mode'+channel);
       const current=minimum!==undefined;
       const raw=current?part.properties?.['current'+channel]??4:part.properties?.['voltage'+channel]??0;
       const value=String(raw).trim()?Number(raw):NaN;
       const reading=current?analogCurrentReading(value,minimum):analogVoltageReading(value,-10,10,27648);
       const driven=active&&reading.raw!==null&&signal!==undefined&&common!==undefined&&signal!==common;
       if(driven)channelSignals.push({active:true,signal,common,value,kind:current?'current':'differential-voltage'});
       return [channel,driven?reading:{[current?'currentMa':'voltage']:null,raw:null}];
     }));
     g2AnalogStatus.set(part.id,{active,linked,outputs});
   }
   if(definition.modelId==='sps-analog-output-module'){
     const outputs=Object.fromEntries(definition.analogChannels.map(channel=>{
       const signal=terminalOf(part,channel+'+'),common=terminalOf(part,channel+'−');
       const raw=part.properties?.[channel]??definition.fields[channel].default;
       const value=String(raw).trim()===''?NaN:Number(raw);
       const active=Number.isFinite(value)&&signal!==undefined&&common!==undefined&&signal!==common;
       channelSignals.push({active,signal,common,value,kind:'differential-voltage',state:value+' V'});
       return [channel,active?value:null];
     }));
     analogOutputs.set(part.id,outputs);
     continue;
   }
   if(isSimulatorAnalogTemperature(part)){
     const {profile}=definition,raw=part.properties?.temperatureC??definition.fields.temperatureC.default;
     const temperature=String(raw).trim()===''?NaN:Number(raw);
     const supply=terminalOf(part,'1'),signal=terminalOf(part,'2'),common=terminalOf(part,'3');
     const powered=hasSupply(part,'1','3',profile,true);
     const valid=Number.isFinite(temperature)&&temperature>=0&&temperature<=definition.fields.temperatureC.max;
     const shorted=signal!==undefined&&(signal===supply||signal===common);
     const active=powered&&valid&&!shorted,value=(profile.offsetMv+profile.gainMv*temperature)/1000;
     scalarSignals.set(part.id,{id:part.id,designator:part.designator,active,signal,common,value,
       kind:'differential-voltage',unit:'V',
       state:!powered?'Supply outside model range':!valid?'Invalid model temperature':shorted?'Output shorted to supply':
         value.toFixed(3)+' V at '+temperature+' °C'});
     continue;
   }
   if(definition.modelId==='sps-scalar-source'){
     const power=definition.signalPowerPins,loop=definition.signalLoop;
     const signal=terminalOf(part,loop?.outputPin??'SIG+');
     const supply=loop?supplies.filter(s=>s.dc&&s.positive!==undefined&&s.positive===terminalOf(part,loop.supplyPin)&&
       s.negative!==undefined&&s.negative!==s.positive&&s.positive!==signal&&
       s.value>=loop.minimumVoltageV&&s.value<=loop.maximumVoltageV):[];
     const common=loop?(supply.length===1?supply[0].negative:undefined):terminalOf(part,'SIG−');
     const receiver=loop&&devices.some(device=>sourceParts[device.type].modelId==='sps-scalar-indicator'&&
       sourceParts[device.type].signalKind==='current'&&terminalOf(device,'SIG+')===signal&&terminalOf(device,'SIG−')===common);
     const powered=loop?receiver:!power||hasSupply(part,power.positive,power.negative,power,true);
     const raw=part.properties?.signalValue??definition.fields.signalValue.default;
     const value=String(raw).trim()===''?NaN:Number(raw);
     const unit=definition.signalUnit??String(part.properties?.signalUnit??'').trim().slice(0,16);
     const active=powered&&Number.isFinite(value)&&value>=(definition.fields.signalValue.min??-Infinity)&&signal!==undefined&&common!==undefined&&signal!==common;
     scalarSignals.set(part.id,{id:part.id,designator:part.designator,active,signal,common,value,unit,kind:definition.signalKind,
       state:active?[value,unit].filter(item=>item!=='').join(' '):'Scalar output unavailable'});
     continue;
   }
   if(definition.modelId!=='sps-pressure-scalar')continue;
   const pressure=Number(part.properties?.pressureBar??0);
   const active=Number.isFinite(pressure)&&hasSupply(part,'pin-1-lplus','pin-3-lminus',{minimumVoltageV:18,maximumVoltageV:30},true);
   scalarSignals.set(part.id,{id:part.id,designator:part.designator,active,pressure,
     signal:terminalOf(part,'pin-2-out2'),common:terminalOf(part,'pin-3-lminus'),
     state:active?pressure+' bar':'Pressure signal unavailable'});
 }
 const differentialSources=(signal,common)=>signal===undefined||common===undefined||signal===common?[]:
   [...scalarSignals.values(),...channelSignals].filter(item=>item.active&&item.kind==='differential-voltage'&&
     ((item.signal===signal&&item.common===common)||(item.signal===common&&item.common===signal)));
 const readDifferentialVoltage=(part,pin,reference)=>{
   const signal=terminalOf(part,pin),common=terminalOf(part,reference);
   if(signal===undefined||common===undefined)return undefined;
   if(signal===common)return 0;
   const matches=differentialSources(signal,common).map(source=>source.signal===signal?source.value:-source.value);
   for(const source of supplies){
     if(!source.dc||!Number.isFinite(source.value))continue;
     if(source.positive===signal&&source.negative===common)matches.push(source.value);
     if(source.negative===signal&&source.positive===common)matches.push(-source.value);
   }
   return matches.length===1?matches[0]:undefined;
 };
 const logicOutput=label=>/^(?:[1-6]Y|[12]Y[0-3]|Y[0-7]_N|[12]Q(?:BAR)?|Q[0-2A-D]|GS|EO|RCO|DEO|COUT|UCS|SEG_[A-G])$/.test(label);
 const hcDevices=new Map(),hcDrivers=new Map(),hcValues=new Map(),hcResolving=new Set();
 for(const part of devices.filter(isSimulatorTiHc)){
   const definition=sourceParts[part.type];
   const rootsByLabel=new Map(definition.terminals.map(({label},index)=>[label,terminals.get(part.id+':'+index)]));
   const high=rootsByLabel.get('VCC')??rootsByLabel.get('VDD'),low=rootsByLabel.get('GND')??rootsByLabel.get('VSS');
   const [minimum,maximum]=definition.supplyRange??[2,6];
   const powered=high!==undefined&&low!==undefined&&high!==low&&
     supplies.some(s=>s.dc&&s.positive===high&&s.negative===low&&s.value>=minimum&&s.value<=maximum);
   hcDevices.set(part.id,{definition,rootsByLabel,high,low,powered});
   if(!powered)continue;
   for(const [label,root] of rootsByLabel){
     if(root===undefined||!logicOutput(label))continue;
     if(!hcDrivers.has(root))hcDrivers.set(root,[]);
     hcDrivers.get(root).push({part,label,high,low});
   }
 }
 const evaluateHcPin=(part,label)=>{
   const key=part.id+':'+label;
   if(hcValues.has(key))return hcValues.get(key);
   if(hcResolving.has(key))return undefined;
   hcResolving.add(key);
   const {definition,rootsByLabel,high,low}=hcDevices.get(part.id);
   const read=name=>{
     const root=rootsByLabel.get(name),drivers=hcDrivers.get(root)??[];
     if(root===high||root===low)return drivers.length?undefined:root===high;
     if(drivers.length!==1)return undefined;
     const driver=drivers[0];
     return driver.high===high&&driver.low===low?evaluateHcPin(driver.part,driver.label):undefined;
   };
   const op=definition.op;
   let value;
   if(op==='4555'){
     const channel=label[0],enable=read(channel+'E_N');
     const a=read(channel+'A'),b=read(channel+'B');
     if(enable===true)value=false;
     else if(enable===false&&a!==undefined&&b!==undefined)value=Number(label[2])===Number(a)+2*Number(b);
   }else if(op==='4532'){
     const enabled=read('EI');
     const inputs=Array.from({length:8},(_,index)=>read('D'+index));
     const highest=inputs.lastIndexOf(true);
     if(enabled===false)value=false;
     else if(enabled===true){
       const unknown=inputs.includes(undefined);
       if(label==='GS')value=highest>=0?true:unknown?undefined:false;
       else if(label==='EO')value=highest>=0?false:unknown?undefined:true;
       else if(!inputs.slice(highest+1).includes(undefined))value=Boolean(Math.max(highest,0)&(1<<Number(label[1])));
     }
   }else if(op==='4026'){
     const [reset,clock,inhibit,enabled]=['RESET','CLK','INH','DEI'].map(read);
     const previousClock=String(part.properties?.clock)==='true';
     const previousCount=Number(part.properties?.count??0);
     const valid=Number.isInteger(previousCount)&&previousCount>=0&&previousCount<10;
     const clockLow=clock===false||inhibit===true;
     const clockHigh=clock===true&&inhibit===false;
     const count=reset===true?0:reset===false&&valid?
       previousClock||clockLow?previousCount:clockHigh?(previousCount+1)%10:undefined:undefined;
     const segments=['ABCDEF','BC','ABDEG','ABCDG','BCFG','ACDFG','ACDEFG','ABC','ABCDEFG','ABCDFG'];
     if(label==='DEO')value=enabled;
     else if(label==='COUT'&&count!==undefined)value=count<5;
     else if(label==='UCS'&&count!==undefined)value=segments[count].includes('C');
     else if(label.startsWith('SEG_')){
       if(enabled===false)value=false;
       else if(enabled===true&&count!==undefined)value=segments[count].includes(label[4]);
     }
   }else if(op==='4027'){
     const channel=label[0],inverted=label.endsWith('BAR');
     const [set,reset,clock,j,k]=['SET','RESET','CLK','J','K'].map(name=>read(channel+name));
     const previousClock=String(part.properties?.['clock'+channel])==='true';
     const previousQ=String(part.properties?.['q'+channel])==='true';
     if((inverted?reset:set)===true)value=true;
     else if(set!==undefined&&reset!==undefined){
       if(set||reset)value=false;
       else{
         const q=previousClock||clock===false?previousQ:clock===true?(previousQ?(k===undefined?undefined:!k):j):undefined;
         if(q!==undefined)value=inverted?!q:q;
       }
     }
   }else if(op==='161'){
     const [clear,clock,load,enp,ent]=['CLR_N','CLK','LOAD_N','ENP','ENT'].map(read);
     const previousClock=String(part.properties?.clock)==='true';
     const previousCount=Number(part.properties?.count??0);
     let count;
     if(clear===false)count=0;
     else if(clear===true&&Number.isInteger(previousCount)&&previousCount>=0&&previousCount<=15){
       if(previousClock||clock===false)count=previousCount;
       else if(clock===true&&load===false){
         const bits=['A','B','C','D'].map(read);
         if(!bits.includes(undefined))count=bits.reduce((total,bit,index)=>total+Number(bit)*2**index,0);
       }else if(clock===true&&load===true){
         if(enp===false||ent===false)count=previousCount;
         else if(enp===true&&ent===true)count=(previousCount+1)%16;
       }
     }
     if(label==='RCO'){
       if(ent===false||(count!==undefined&&count!==15))value=false;
       else if(ent===true&&count===15)value=true;
     }else if(count!==undefined)value=Boolean(count&(1<<'ABCD'.indexOf(label[1])));
   }else if(op==='153'){
     const channel=label[0],disabled=read(channel+'G_N');
     const a=read('A'),b=read('B');
     if(disabled===true)value=false;
     else if(disabled===false&&a!==undefined&&b!==undefined)value=read(channel+'C'+(Number(a)+2*Number(b)));
   }else if(op==='138'){
     const enable=[read('G1'),read('G2A_N'),read('G2B_N')],bits=['A','B','C'].map(read);
     const selected=bits.every(b=>b!==undefined)?bits.reduce((n,b,i)=>n+(b?2**i:0),0):undefined;
     value=enable[0]===false||enable[1]===true||enable[2]===true?true:
       enable.includes(undefined)||selected===undefined?undefined:Number(label[1])!==selected;
   }else if(op==='74'){
     const i=label[0];
     const [clr,pre,clk,d]=['CLR','PRE','CLK','D'].map(name=>read(i+name));
     const past=String(part.properties?.['clock'+i])==='true';
     const q=clr===undefined||pre===undefined?undefined:!pre?true:!clr?false:
       clk===undefined?undefined:!past&&clk?d:String(part.properties?.['q'+i])==='true';
     value=label.endsWith('BAR')?(clr===false&&pre===false?true:q===undefined?undefined:!q):q;
   }else{
     const binary={'00':(a,b)=>!(a&&b),'02':(a,b)=>!(a||b),'08':(a,b)=>a&&b,'32':(a,b)=>a||b,'86':(a,b)=>a!==b}[op];
     const a=read(label[0]+'A'),b=binary?read(label[0]+'B'):false;
     value=a===undefined||b===undefined?undefined:binary?binary(a,b):!a;
   }
   hcResolving.delete(key);
   hcValues.set(key,value);
   return value;
 };
 const evaluateHc=part=>{
   const {definition,rootsByLabel,powered}=hcDevices.get(part.id);
   const result={id:part.id,designator:part.designator,active:powered};
   if(!powered)return {...result,state:'Wire '+(rootsByLabel.has('VDD')?'VDD':'VCC')+' and '+(rootsByLabel.has('VSS')?'VSS':'GND')+
     ' to a '+(definition.supplyRange??[2,6]).join('–')+' V DC source'};
   const outputs=Object.fromEntries([...rootsByLabel.keys()].filter(logicOutput).map(label=>[
     label.replace(/_N$/,''),evaluateHcPin(part,label)
   ]));
   return {...result,outputs,state:Object.entries(outputs).map(([label,value])=>label+' '+(value===undefined?'?':value?'1':'0')).join(' · ')};
 };
 const busPullup=(vcc,net)=>doc.parts.some(resistor=>{
   if(!isResistor(resistor))return false;
   const a=terminals.get(resistor.id+':0'),b=terminals.get(resistor.id+':1');
   return ((a===vcc&&b===net)||(b===vcc&&a===net))&&valueOf(resistor)>0;
 });
 return devices.map(part=>{
   if(scalarSignals.has(part.id))return scalarSignals.get(part.id);
   if(converters.has(part.id))return converters.get(part.id);
   if(isSafetyRelay(part)){
     const active=relayStates?.get(part.id)===true;
     return {id:part.id,designator:part.designator,active,state:active?'Enabled':'Inhibited'};
   }
   const definition=sourceParts[part.type];
   const terminal=id=>terminals.get(part.id+':'+definition.terminals.findIndex(p=>p.id===id));
   if(definition.modelId==='sps-analog-input-module'||analogOutputs.has(part.id)){
     const outputs=analogOutputs.get(part.id);
     const inputs=outputs?undefined:Object.fromEntries(definition.analogChannels.map(channel=>{
       const signal=terminal(channel+'+'),common=terminal(channel+'−');
       const matches=differentialSources(signal,common);
       const source=matches[0];
       return [channel,matches.length===1?(source.signal===signal?source.value:-source.value):null];
     }));
     const values=Object.entries(outputs??inputs);
     return {id:part.id,designator:part.designator,inputs,outputs,active:values.some(([,value])=>value!==null),
       state:values.map(([channel,value])=>channel+' '+(value===null?'—':value+' V')).join(' · ')};
   }
   if(definition.modelId==='sps-scalar-indicator'){
     const signal=terminal('SIG+'),common=terminal('SIG−');
     const kind=definition.signalKind, differential=kind==='differential-voltage';
     const label=differential?'voltage':kind==='current'?'current':'scalar';
     const sources=differential?differentialSources(signal,common):signal===undefined||common===undefined||signal===common?[]:
       [...scalarSignals.values(),...channelSignals].filter(item=>item.active&&item.kind===kind&&item.signal===signal&&item.common===common);
     const active=sources.length===1;
     const source=sources[0];
     const reading=active&&differential?`${source.signal===signal?source.value:-source.value} V`:source?.state??(active&&kind==='current'?source.value+' mA':undefined);
     return {id:part.id,designator:part.designator,active,state:active?reading:
       sources.length?'Conflicting '+label+' signals':
         differential?'No differential voltage signal':'No powered '+label+' signal'};
   }
   if(isEvlink(part)){
     const three=definition.evlinkPhases===3,phaseIds=three?['l1','l2','l3']:['l1'];
     const phases=phaseIds.map(terminal),neutral=terminal('n'),earth=terminal('pe');
     const enabled=String(part.properties?.enabled??definition.fields.enabled.default)==='true';
     const input=[...phases,neutral,earth];
     const separate=input.every(net=>net!==undefined)&&new Set(input).size===input.length;
     const power=three?doc.parts.filter(phaseSupplyEnabled).some(source=>{
       const sourcePhases=[0,1,2].map(i=>terminals.get(source.id+':'+i));
       return phases.every(phase=>sourcePhases.includes(phase));
     }):hasSupply(part,'l1','n',{minimumVoltageV:230,maximumVoltageV:230},false);
     const active=enabled&&separate&&power;
     return {id:part.id,designator:part.designator,active,state:!enabled?'Disabled':
       active?'Input detected · '+definition.specifications.powerKW+' kW rated':'AC input, neutral or PE wiring incomplete'};
   }
   if(isPowerLabMeter(part)){
     const range=definition.meterSupply;
     const active=hasSupply(part,range.line,range.neutral,range,false);
     return {id:part.id,designator:part.designator,active,state:active?'Meter powered':'Rated AC supply unavailable'};
   }
   if(isPowerLabDownlight(part)){
     const range=definition.lightingSupply;
     const powered=hasSupply(part,'l','n',range,false,false,range.frequencies);
     const active=powered&&(!definition.fields.lightCommand||String(part.properties?.lightCommand??definition.fields.lightCommand.default)==='true');
     return {id:part.id,designator:part.designator,active,state:active?'Lit · '+definition.specifications.luminousFluxLm+' lm rated':
       powered?'Off':'AC supply unavailable'};
   }
   if(isPowerLabHeater(part)){
     const {voltage,power}=definition.heaterRating,[first,second]=definition.terminals;
     const enabled=String(part.properties?.enabled??definition.fields.enabled.default)==='true';
     const active=enabled&&hasSupply(part,first.id,second.id,{minimumVoltageV:voltage,maximumVoltageV:voltage},false,true);
     return {id:part.id,designator:part.designator,active,state:active?'Heating · '+power+' W':enabled?'Rated AC supply unavailable':'Disabled'};
   }
   if(isSimulatorBipolar(part)){
     const emit=definition.terminals.find(pin=>pin.label==='E'||pin.label==='Emitter');
     const e=terminal(emit.id),c=definition.terminals.filter(pin=>pin.label.startsWith('C')).map(pin=>terminal(pin.id)).find(root=>root!==undefined);
     const result={id:part.id,designator:part.designator,active:false};
     if(e===undefined||c===undefined)return {...result,state:'Wire C and E to a DC source'};
     const biases=supplies.filter(item=>item.dc&&Number.isFinite(item.value)&&
       ((item.positive===c&&item.negative===e)||(item.negative===c&&item.positive===e)));
     if(e!==c&&biases.length!==1)return {...result,state:biases.length?'Multiple collector sources':'No direct DC collector bias'};
     const volts=e===c?0:biases[0].positive===c?biases[0].value:-biases[0].value;
     const limit=definition.voltageLimit;
     const active=Number.isFinite(limit)&&Math.abs(volts)>limit;
     return {...result,active,state:volts+' V VCE · '+(!Number.isFinite(limit)?'no catalog limit':
       (active?'above ':'within ')+limit+' V magnitude limit')};
   }
   if(definition.modelId==='simulator-onsemi-pwm-mosfet'){
     const [source,gate,drain]=['1','2','3'].map(terminal);
     const result={id:part.id,designator:part.designator,active:false};
     const driver=gate!==undefined&&devices.find(p=>p.type==='simulator:active.atmega328p-pwm-dimmer'&&terminalOf(p,'15')===gate);
     if(driver)return {...result,state:'PWM gate driven by '+driver.designator+' · see dimmer result'};
     if(source===undefined||gate===undefined||drain===undefined||drain===source)
       return {...result,state:'Wire source return, gate bias and drain load'};
     const threshold=Number(part.properties?.thresholdVoltage??definition.fields.thresholdVoltage.default);
     const duty=Number(part.properties?.dutyPercent??definition.fields.dutyPercent.default)/100;
     if(!Number.isFinite(threshold)||threshold<0.1||threshold>10||!Number.isFinite(duty)||duty<0||duty>1)
       return {...result,state:'Invalid threshold or gate duty'};
     const biases=supplies.filter(s=>s.dc&&((s.negative===source&&s.positive===gate)||(s.negative===gate&&s.positive===source)));
     if(gate!==source&&biases.length!==1)return {...result,state:'Wire one direct DC gate reference'};
     const gateVoltage=gate===source?0:biases[0].positive===gate?biases[0].value:-biases[0].value;
     const loads=doc.parts.filter(isResistor).flatMap(resistor=>{
       const [a,b]=[0,1].map(pin=>terminals.get(resistor.id+':'+pin));
       const rail=a===drain?b:b===drain?a:undefined;
       if(rail===undefined||rail===drain||rail===source)return [];
       return supplies.filter(s=>s.dc&&s.negative===source&&s.positive===rail&&s.value>0&&s.value<=60)
         .map(s=>({voltage:s.value,resistor}));
     });
     if(loads.length!==1)return {...result,state:'Wire one drain resistor to a positive DC load rail sharing source return'};
     const peakCurrentA=gateVoltage>threshold?loads[0].voltage/valueOf(loads[0].resistor):0;
     const averageCurrentA=peakCurrentA*duty;
     return {...result,active:averageCurrentA>0,gateVoltage,peakCurrentA,averageCurrentA,
       state:Number((averageCurrentA*1000).toPrecision(4))+' mA average · '+Number((peakCurrentA*1000).toPrecision(4))+' mA peak'};
   }
   if(isSimulatorMosfet(part)){
     const readings=definition.channels.map(([gate,,source])=>{
       const g=terminal(String(gate)),s=terminal(String(source));
       if(g===undefined||s===undefined)return {text:'wire G and S to a DC source'};
       if(g===s)return {text:'0 V VGS'};
       const biases=supplies.filter(item=>item.dc&&Number.isFinite(item.value)&&
         ((item.positive===g&&item.negative===s)||(item.negative===g&&item.positive===s)));
       if(biases.length!==1)return {text:biases.length?'multiple gate sources':'no direct DC gate bias'};
       const bias=biases[0],volts=bias.positive===g?bias.value:-bias.value;
       const match=definition.references.find(reference=>Math.abs(reference.volts-volts)<1e-6);
       return {match,text:volts+' V VGS'+(match?' · catalog max '+match.maxOhms+' Ω at test conditions':' · no matching catalog point')};
     });
     return {id:part.id,designator:part.designator,active:readings.some(row=>row.match),
       state:readings.map((row,i)=>readings.length===1?row.text:'Q'+(i+1)+': '+row.text).join(' / ')};
   }
   if(isSimulatorStm32(part)){
     const result={id:part.id,designator:part.designator,active:false};
     const board=definition.modelId==='simulator-stm32-nucleo-pwm';
     const supply=board?supplies.find(s=>s.dc&&s.positive===terminal('VCC')&&s.negative===terminal('GND')&&
       s.positive!==undefined&&s.negative!==undefined&&s.positive!==s.negative&&s.value>=3&&s.value<=3.6):null;
     if(board&&!supply)return {...result,state:'Wire CN4 VCC and GND to a 3.0–3.6 V DC source'};
     if(!board&&!hasSupply(part,'4','5',{minimumVoltageV:1.7,maximumVoltageV:3.6},true))return {...result,state:'Wire VDD and VSS to a 1.7–3.6 V DC source'};
     if(!board&&terminal('6')===terminal('5'))return {...result,state:'Reset held low'};
     const settings=Object.entries(definition.fields).map(([key,schema])=>{
       const raw=part.properties?.[key]??schema.default;
       const value=String(raw).trim()===''?NaN:Number(raw);
       return Number.isFinite(value)&&(board&&key==='timerClockHz'||Number.isInteger(value))&&value>=schema.min&&value<=schema.max?value:NaN;
     });
     if(!settings.every(Number.isFinite))return {...result,state:'Invalid timer settings'};
     const [clock,prescaler,reload,compare]=settings;
     const frequency=clock/((prescaler+1)*(reload+1)),dutyCycle=Math.min(compare/(reload+1),1);
     if(board){
       if(compare>reload||frequency<1||frequency>1000000)return {...result,state:'Invalid TIM2 compare or PWM frequency'};
       const output=terminal('PA0'),ground=terminal('GND');
       const load=ledLoad(output,ground,supply.positive);
       if(!load)return {...result,state:'Wire PA0 through a series resistor and LED to ground'};
       const peakCurrentA=Math.max(0,(supply.value-load.forwardVoltage)/load.resistance);
       const averageCurrentA=peakCurrentA*dutyCycle;
       return {...result,active:true,frequency,dutyCycle,peakCurrentA,averageCurrentA,
         state:'PA0 TIM2 · '+Number(frequency.toPrecision(6))+' Hz · '+(100*dutyCycle).toFixed(1)+'% · '+(1000*averageCurrentA).toFixed(3)+' mA avg'};
     }
     return {...result,active:true,frequency,dutyCycle,state:'PA0 TIM2 · '+Number(frequency.toPrecision(6))+' Hz · '+(100*dutyCycle).toFixed(1)+'%'};
   }
   if(isSimulatorTps3710(part)){
     const result={id:part.id,designator:part.designator,active:false};
     const positive=terminal('2'),ground=terminal('1'),sense=terminal('4'),output=terminal('6');
     const operating=[positive,ground,sense,output];
     const supply=supplies.find(s=>s.dc&&s.positive===positive&&s.negative===ground&&s.value>=1.8&&s.value<=18);
     if(!supply||operating.includes(undefined)||new Set(operating).size!==operating.length||terminal('3')!==ground||terminal('5')!==ground)
       return {...result,state:'Connect 1.8–18 V, all three grounds, SENSE and OUT on separate signal nets'};
     const resistors=doc.parts.filter(isResistor);
     const upper=resistors.filter(p=>across(p,positive,sense)),lower=resistors.filter(p=>across(p,sense,ground));
     const bypass=doc.parts.some(p=>isCapacitor(p)&&across(p,positive,ground)&&valueOf(p)>0);
     const load=ledLoad(positive,output,ground);
     const vref=String(part.value).match(/(?:^|;)\s*Vref\s+([^;]+)/i)?.[1];
     if(upper.length!==1||lower.length!==1||!bypass||!load||(vref!==undefined&&valueOf({...part,value:vref})!==.4))
       return {...result,state:'Use the nominal 0.4 V reference, divider, bypass and current-limited LED to OUT'};
     const batteryVoltage=supply.value,upperResistance=valueOf(upper[0]),lowerResistance=valueOf(lower[0]),ledResistance=load.resistance;
     const dividerResistance=upperResistance+lowerResistance,tripVoltage=.4;
     const dividerCurrentA=batteryVoltage/dividerResistance,senseVoltage=batteryVoltage*lowerResistance/dividerResistance;
     const tripBatteryVoltage=tripVoltage*dividerResistance/lowerResistance,lowBattery=senseVoltage<tripVoltage;
     const comparatorOutputVoltage=lowBattery?0:null;
     const ledCurrentA=lowBattery?Math.max(0,(batteryVoltage-load.forwardVoltage)/ledResistance):0;
     const sourceCurrentA=dividerCurrentA+ledCurrentA,ledOn=ledCurrentA>.0005;
     return {...result,active:true,batteryVoltage,upperResistance,lowerResistance,ledResistance,dividerCurrentA,senseVoltage,tripVoltage,
       tripBatteryVoltage,lowBattery,comparatorOutputVoltage,ledCurrentA,sourceCurrentA,ledOn,
       state:'SENSE '+senseVoltage.toFixed(3)+' V · trip '+tripBatteryVoltage.toFixed(2)+' V · '+(lowBattery?'OUT sinking':'OUT high impedance')+
         ' · '+(ledCurrentA*1000).toFixed(3)+' mA LED'};
   }
   if(isSimulatorPic(part)){
     const result={id:part.id,designator:part.designator,active:false};
     const positive=terminal('20'),ground=terminal('8'),input=terminal('2'),reset=terminal('1');
     const supply=hasSupply(part,'20','8',{minimumVoltageV:5,maximumVoltageV:5},true);
     const bypass=doc.parts.some(p=>isCapacitor(p)&&across(p,positive,ground)&&valueOf(p)>0);
     const pullup=doc.parts.some(p=>isResistor(p)&&across(p,reset,positive)&&valueOf(p)===10000);
     if(!supply||terminal('19')!==ground||!bypass||!pullup)
       return {...result,state:'Fit a 5 V supply, both VSS returns, bypass and 10 kΩ MCLR pull-up'};
     const pots=input===undefined||input===positive||input===ground?[]:doc.parts.filter(p=>
       p.type==='simulator:input.bourns-3296w-adc'&&terminalOf(p,'1')===ground&&terminalOf(p,'2')===input&&terminalOf(p,'3')===positive);
     const sinks=['21','22','23','24','25','26','11','12','13','14'].map(terminal);
     const displays=sinks.some(net=>net===undefined||net===positive||net===ground)||new Set(sinks).size!==10?[]:doc.parts.filter(p=>
       p.type==='simulator:output.kingbright-dc10ewa'&&sinks.every((net,i)=>terminalOf(p,String(20-i))===net));
     if(pots.length!==1||displays.length!==1)return {...result,state:'Connect AN0 to the trimmer and all ten cathodes to the PIC outputs'};
     const [pot]=pots,[display]=displays;
     const anodes=Array.from({length:10},(_,i)=>terminalOf(display,String(i+1)));
     const rails=doc.parts.filter(p=>p.type==='simulator:passive.bourns-4606x-bussed'&&terminalOf(p,'1')===positive&&
       Number(p.properties?.resistanceOhm??sourceParts[p.type].fields.resistanceOhm.default)===1000);
     const branches=rails.flatMap(p=>['2','3','4','5','6'].map(pin=>terminalOf(p,pin)));
     if(rails.length!==2||new Set(anodes).size!==10||anodes.some(net=>
       net===undefined||net===positive||net===ground||sinks.includes(net)||!branches.includes(net)))
       return {...result,state:'Connect all ten anodes through two powered 1 kΩ bussed networks'};
     const raw=pot.properties?.positionPercent??sourceParts[pot.type].fields.positionPercent.default;
     const positionPercent=String(raw).trim()===''?NaN:Number(raw);
     if(!(positionPercent>=0&&positionPercent<=100))return {...result,state:'Set the trimmer position from 0% to 100%'};
     const adcCount=Math.round(positionPercent*1023/100),illuminatedSegments=Math.min(10,Math.floor(adcCount*10/1023));
     const segments=Array.from({length:10},(_,i)=>i<illuminatedSegments),displayText=segments.map(on=>on?'█':'·').join('');
     return {...result,active:true,displayId:display.id,positionPercent,adcCount,illuminatedSegments,segments,displayText,
       state:display.designator+' · '+displayText+' · ADC '+adcCount+' / 1023'};
   }
   if(isSimulatorXiao(part)){
     const result={id:part.id,designator:part.designator,active:false};
     const positive=terminal('12'),ground=terminal('13'),adc=terminal('2'),tx=terminal('7');
     const signals=[positive,ground,adc,tx];
     const bypass=doc.parts.some(p=>isCapacitor(p)&&across(p,positive,ground)&&valueOf(p)>0);
     const powered=supplies.some(s=>s.dc&&s.value===3.3&&s.positive===positive&&s.negative===ground);
     if(signals.includes(undefined)||new Set(signals).size!==signals.length||!bypass||!powered)
       return {...result,state:'Wire 3V3, ground, supply bypass, ADC and TX'};
     const sensors=doc.parts.filter(p=>p.type==='simulator:microchip.mcp9700a-e-to'&&
       terminalOf(p,'1')===positive&&terminalOf(p,'2')===adc&&terminalOf(p,'3')===ground);
     const ports=doc.parts.filter(p=>p.type==='simulator:output.uart-telemetry-port'&&terminalOf(p,'DATA')===tx&&terminalOf(p,'GND')===ground);
     if(sensors.length!==1||ports.length!==1)return {...result,state:'Connect one powered MCP9700A to D1 and a local UART port to D6'};
     const [sensor]=sensors,[port]=ports,reading=scalarSignals.get(sensor.id);
     const device=String(part.properties?.device??definition.fields.device.default).trim();
     const rawSequence=part.properties?.sequence??definition.fields.sequence.default;
     const sequence=String(rawSequence).trim()===''?NaN:Number(rawSequence);
     if(!reading?.active||!device||device.length>40||!Number.isInteger(sequence)||sequence<0||sequence>2147483647)
       return {...result,state:'Set a 0–125 °C sample, a device ID and a valid sequence number'};
     const {offsetMv,gainMv}=sourceParts[sensor.type].profile;
     const sensorVoltageV=reading.value,adcCount=Math.round(sensorVoltageV/3.3*4095);
     const measuredTemperatureC=Number(((adcCount/4095*3.3-offsetMv/1000)/(gainMv/1000)).toFixed(1))||0;
     const payload={device,sequence,temperatureC:measuredTemperatureC},payloadText=JSON.stringify(payload);
     return {...result,active:true,adcCount,sensorVoltageV,measuredTemperatureC,payload,payloadText,transmitted:false,
       state:port.designator+' local UART · '+payloadText};
   }
   if(isSimulatorPico(part)){
     const result={id:part.id,designator:part.designator,active:false};
     const positive=terminal('36'),ground=terminal('38'),input=terminal('31'),sda=terminal('6'),scl=terminal('7');
     const required=[positive,ground,input,sda,scl];
     if(required.some(net=>net===undefined)||new Set(required).size!==required.length||terminal('33')!==ground)
       return {...result,state:'Wire 3V3, digital ground, AGND, ADC0, SDA and SCL'};
     const displays=doc.parts.filter(p=>p.type==='simulator:output.pico-ssd1306-oled-port'&&
       terminalOf(p,'VCC')===positive&&terminalOf(p,'GND')===ground&&terminalOf(p,'SDA')===sda&&terminalOf(p,'SCL')===scl);
     const display=displays.length===1?displays[0]:null;
     if(!display||String(display.properties?.address??sourceParts[display.type].fields.address.default).trim().toLowerCase()!=='0x3c')
       return {...result,state:'Connect the 3.3 V OLED on I²C address 0x3C'};
     const sensed=supplies.filter(s=>s.dc&&s.negative===ground&&s.positive!==undefined&&!required.includes(s.positive));
     const source=sensed.length===1?sensed[0]:null;
     const upper=source&&doc.parts.filter(p=>isResistor(p)&&across(p,source.positive,input));
     const lower=doc.parts.filter(p=>isResistor(p)&&across(p,input,ground));
     const filter=doc.parts.some(p=>isCapacitor(p)&&across(p,input,ground)&&valueOf(p)>0);
     if(!source||!(source.value>=0)||upper.length!==1||lower.length!==1||
       valueOf(upper[0])!==30000||valueOf(lower[0])!==10000||!filter)
       return {...result,state:'Connect the sensed source, 30 kΩ / 10 kΩ divider and ADC filter capacitor'};
     const adcReferenceV=3.3,inputVoltageV=source.value,dividerVoltageV=inputVoltageV/4;
     if(dividerVoltageV>adcReferenceV)return {...result,state:'Divider output exceeds the 3.3 V ADC reference'};
     const adcCount=Math.round(dividerVoltageV/adcReferenceV*4095),measuredDividerVoltageV=adcCount/4095*adcReferenceV;
     const estimatedInputVoltageV=measuredDividerVoltageV*4,displayText='Vin '+estimatedInputVoltageV.toFixed(2)+' V';
     return {...result,active:true,inputVoltageV,dividerVoltageV,adcReferenceV,adcCount,measuredDividerVoltageV,estimatedInputVoltageV,displayText,
       state:display.designator+' OLED · '+displayText+' · ADC '+adcCount+' / 4095'};
   }
   if(isSimulatorAvr(part)){
     const result={id:part.id,designator:part.designator,active:false};
     const positive=terminal('7'),ground=terminal('8');
     const powered=hasSupply(part,'7','8',{minimumVoltageV:2.7,maximumVoltageV:5.5},true);
     if(!powered)return {...result,state:'Wire VCC and GND to a 2.7–5.5 V DC source'};
     if(terminal('20')!==positive||terminal('22')!==ground)return {...result,state:'Connect AVCC and both GND pins'};
     if(terminal('1')===ground)return {...result,state:'Reset held low'};
     if(part.type==='simulator:active.atmega328p-pwm-dimmer'){
       const supply=supplies.find(s=>s.dc&&s.positive===positive&&s.negative===ground&&s.value>=4.5&&s.value<=5.5);
       const reset=terminal('1'),reference=terminal('21'),adc=terminal('23'),gate=terminal('15');
       const pullup=doc.parts.some(p=>isResistor(p)&&across(p,reset,positive)&&valueOf(p)>0);
       const bypass=doc.parts.filter(p=>isCapacitor(p)&&across(p,positive,ground)&&valueOf(p)>0);
       const referenceBypass=reference!==positive&&doc.parts.some(p=>isCapacitor(p)&&across(p,reference,ground)&&valueOf(p)>0);
       if(!supply||!pullup||bypass.length!==2||!referenceBypass)
         return {...result,state:'Fit a reset pull-up, two supply bypass capacitors and an AREF bypass with 4.5–5.5 V power'};
       const pullDown=doc.parts.some(p=>isResistor(p)&&across(p,gate,ground)&&valueOf(p)===100000);
       const switches=gate===undefined||gate===ground||gate===positive?[]:doc.parts.filter(p=>
         p.type==='simulator:active.2n7000-d74z'&&terminalOf(p,'1')===ground&&terminalOf(p,'2')===gate);
       const mosfet=switches.length===1?switches[0]:null;
       const drain=mosfet?terminalOf(mosfet,'3'):undefined;
       const load=drain===undefined||drain===ground||drain===positive?null:ledLoad(positive,drain,ground);
       if(!pullDown||!load)return {...result,state:'Wire D9 to the low-side MOSFET with a 100 kΩ pulldown and series LED load'};
       const trimmers=adc===undefined||adc===ground||adc===positive?[]:doc.parts.filter(p=>
         p.type==='simulator:input.bourns-3296w-adc'&&terminalOf(p,'1')===ground&&terminalOf(p,'2')===adc&&terminalOf(p,'3')===positive);
       const trimmer=trimmers.length===1?trimmers[0]:null;
       const setting=(device,key)=>{
         const field=sourceParts[device.type].fields[key],value=device.properties?.[key]??field.default;
         return String(value).trim()===''?NaN:Number(value);
       };
       const position=trimmer?setting(trimmer,'positionPercent'):NaN,frequency=setting(part,'frequencyHz');
       const threshold=setting(mosfet,'thresholdVoltage');
       if(!(position>=0&&position<=100&&frequency>=1&&frequency<=100000&&threshold>0&&threshold<=10))
         return {...result,state:'Connect the ADC trimmer and set valid position, frequency and threshold values'};
       const adcCount=Math.round(position*1023/100),dutyCycle=adcCount/1023;
       const peakCurrentA=supply.value>threshold?Math.max(0,(supply.value-load.forwardVoltage)/load.resistance):0;
       const averageCurrentA=peakCurrentA*dutyCycle;
       return {...result,active:true,adcCount,frequency,dutyCycle,peakCurrentA,averageCurrentA,
         state:'D9 PWM · ADC '+adcCount+' / 1023 · '+frequency+' Hz · '+(100*dutyCycle).toFixed(2)+'% · '+(1000*averageCurrentA).toFixed(3)+' mA avg'};
     }
     const blink=part.type==='simulator:active.atmega328p-blink',uart=part.type==='simulator:active.atmega328p-uart-tx';
     const uartReceiver=part.type==='simulator:active.atmega328p-uart-rx';
     const alu=part.type==='simulator:active.atmega328p-alu4';
     const debounce=part.type==='simulator:active.atmega328p-button-toggle';
     const temperatureMonitor=part.type==='simulator:active.atmega328p-temperature-monitor';
     const ranger=part.type==='simulator:active.atmega328p-ultrasonic-ranger';
     const servoController=part.type==='simulator:active.atmega328p-servo-control';
     const stepper=part.type==='simulator:active.atmega328p-stepper-control';
     if(blink||uart||uartReceiver||alu||debounce||temperatureMonitor||ranger||servoController||stepper){
       const supply=supplies.find(s=>s.dc&&s.positive===positive&&s.negative===ground&&s.value>=2.7&&s.value<=5.5);
       const reset=terminal('1');
       const pullup=doc.parts.some(p=>isResistor(p)&&across(p,reset,positive)&&valueOf(p)>0);
       const bypass=doc.parts.filter(p=>isCapacitor(p)&&across(p,positive,ground)&&valueOf(p)>0);
       if(!supply||!pullup||bypass.length<2)return {...result,state:'Fit a reset pull-up and two supply bypass capacitors'};
       if(uartReceiver){
         const rx=terminal('2'),output=terminal('14'),load=ledLoad(output,ground,positive);
         const sources=doc.parts.filter(p=>p.type==='simulator:input.uart-frame-source'&&terminalOf(p,'1')===rx);
         if(rx===undefined||rx===positive||rx===ground||rx===output||sources.length!==1||
           terminalOf(sources[0],'2')!==ground||!load||!(load.resistance>0))
           return {...result,state:'Connect one UART frame input, common return and a current-limited VALID LED'};
         const [frameSource]=sources,fields=sourceParts[frameSource.type].fields;
         const rawBits=String(frameSource.properties?.frameBits??fields.frameBits.default).split(',').map(bit=>bit.trim());
         const baud=Number(frameSource.properties?.baud??fields.baud.default);
         if(rawBits.length!==10||rawBits.some(bit=>!['0','1'].includes(bit))||!(baud>=300&&baud<=1000000))
           return {...result,state:'Set ten comma-separated binary bits and a rate from 300 to 1,000,000 baud'};
         const frameBits=rawBits.map(Number),startBit=frameBits[0],stopBit=frameBits[9];
         const dataBits=frameBits.slice(1,9),byte=dataBits.reduce((value,bit,index)=>value|(bit<<index),0);
         const byteHex='0x'+byte.toString(16).padStart(2,'0').toUpperCase();
         const framingError=startBit!==0||stopBit!==1,valid=!framingError;
         const validIndicatorCurrentA=valid?Math.max(0,(supply.value-load.forwardVoltage)/load.resistance):0;
         return {...result,active:true,baud,startBit,stopBit,dataBits,frameBits,byte,byteHex,framingError,valid,
           frameDurationSeconds:10/baud,validIndicatorCurrentA,
           state:valid?'RXD 8N1 · '+byteHex+' · '+baud+' baud':'RXD 8N1 · framing error'};
       }
       if(stepper){
         const [dir,step,enable]=['4','5','6'].map(terminal);
         const controls=[dir,step,enable];
         if(supply.value!==5||bypass.length!==2||controls.some(net=>net===undefined||net===positive||net===ground)||new Set(controls).size!==3)
           return {...result,state:'Use 5 V, two supply bypasses and separate DIR, STEP and EN signals'};
         const drivers=doc.parts.filter(p=>p.type==='simulator:active.pololu-1182-a4988'&&
           terminalOf(p,'DIR')===dir&&terminalOf(p,'STEP')===step&&terminalOf(p,'EN')===enable);
         if(drivers.length!==1)return {...result,state:'Connect D2, D3 and D4 to one A4988 carrier'};
         const [driver]=drivers,driverNet=pin=>terminalOf(driver,pin);
         const motorPower=driverNet('VMOT');
         const rail=motorPower!==undefined&&motorPower!==ground&&motorPower!==positive&&
           supplies.some(s=>s.dc&&s.value===12&&s.positive===motorPower&&s.negative===ground);
         const bulk=doc.parts.some(p=>isPolarizedCapacitor(p)&&terminals.get(p.id+':0')===motorPower&&
           terminals.get(p.id+':1')===ground&&valueOf(p)>=47e-6);
         const modes=['MS1','MS2','MS3','PGND','GND'].every(pin=>driverNet(pin)===ground)&&
           ['RST','SLP','VCC'].every(pin=>driverNet(pin)===positive);
         const biased=(a,b)=>doc.parts.some(p=>isResistor(p)&&across(p,a,b)&&valueOf(p)===10000);
         if(!rail||!bulk||!modes||!biased(enable,positive)||!biased(step,ground))
           return {...result,state:'Check 12 V VMOT, bulk capacitor, full-step straps and EN/STEP resistors'};
         const coils=['A1','A2','B1','B2'],coilNets=coils.map(driverNet);
         const motors=doc.parts.filter(p=>p.type==='simulator:output.pololu-1204-motor-port'&&
           coils.every(pin=>terminalOf(p,pin)===driverNet(pin)));
         if(coilNets.some(net=>net===undefined||net===ground||net===positive||net===motorPower)||new Set(coilNets).size!==4||motors.length!==1)
           return {...result,state:'Wire all four independent A4988 outputs to one motor port'};
         const [motor]=motors;
         const settings=sourceParts[motor.type].fields;
         const stepsPerRevolution=Number(motor.properties?.stepsPerRevolution??settings.stepsPerRevolution.default);
         const stepAngleDegrees=Number(motor.properties?.stepAngleDegrees??settings.stepAngleDegrees.default);
         const steps=Number(part.properties?.steps??definition.fields.steps.default),direction=part.properties?.direction??definition.fields.direction.default;
         const stepRateHz=Number(part.properties?.stepRateHz??definition.fields.stepRateHz.default);
         if(stepsPerRevolution!==200||stepAngleDegrees!==1.8||!Number.isInteger(steps)||steps<1||steps>100000||
           !['CW','CCW'].includes(direction)||!(stepRateHz>=1&&stepRateHz<=10000))
           return {...result,state:'Use a 200-step motor and valid step count, direction and rate'};
         const signedSteps=direction==='CW'?steps:-steps,angularTravelDegrees=signedSteps*stepAngleDegrees;
         const finalPositionDegrees=((angularTravelDegrees%360)+360)%360,motionDurationSeconds=steps/stepRateHz;
         const phaseTable=[[true,false,false,true],[true,false,true,false],[false,true,true,false],[false,true,false,true]];
         const phaseSequence=Array.from({length:Math.min(steps,8)},(_,i)=>{
           const phaseIndex=((signedSteps>0?i:3-i)%4+4)%4;
           return {step:i+1,phaseIndex,coils:phaseTable[phaseIndex]};
         });
         return {...result,active:true,direction,steps,signedSteps,stepRateHz,stepsPerRevolution,stepAngleDegrees,
           angularTravelDegrees,finalPositionDegrees,motionDurationSeconds,phaseSequence,
           state:motor.designator+' stepper · '+steps+' '+direction+' · '+angularTravelDegrees.toFixed(1)+'° travel · '+motionDurationSeconds+' s'};
       }
       if(servoController){
         const reference=terminal('21'),input=terminal('23'),pwm=terminal('15');
         const referenceBypass=reference!==positive&&doc.parts.some(p=>isCapacitor(p)&&across(p,reference,ground)&&valueOf(p)>0);
         const bulk=bypass.some(p=>isPolarizedCapacitor(p)&&terminals.get(p.id+':0')===positive&&
           terminals.get(p.id+':1')===ground&&Math.abs(valueOf(p)-470e-6)<1e-12);
         if(supply.value!==5||bypass.filter(p=>Math.abs(valueOf(p)-100e-9)<1e-12).length!==2||!referenceBypass||!bulk)
           return {...result,state:'Use 5 V with 100 nF supply bypasses, AREF bypass and the polarized 470 µF bulk capacitor'};
         const signals=[input,pwm];
         if(signals.some(net=>net===undefined||net===positive||net===ground)||input===pwm)
           return {...result,state:'Use separate A0 and D9 signal nets'};
         const trimmers=doc.parts.filter(p=>p.type==='simulator:input.bourns-3296w-adc'&&
           terminalOf(p,'1')===ground&&terminalOf(p,'2')===input&&terminalOf(p,'3')===positive);
         const servos=doc.parts.filter(p=>p.type==='simulator:output.fs90c-servo-port'&&
           terminalOf(p,'GND')===ground&&terminalOf(p,'VCC')===positive&&terminalOf(p,'PWM')===pwm);
         if(trimmers.length!==1||servos.length!==1)return {...result,state:'Wire one powered trimmer to A0 and one powered servo to D9'};
         const [servo]=servos,[trimmer]=trimmers;
         const positionRaw=trimmer.properties?.positionPercent??sourceParts[trimmer.type].fields.positionPercent.default;
         const positionPercent=String(positionRaw).trim()===''?NaN:Number(positionRaw);
         const fields=sourceParts[servo.type].fields;
         const [minPulse,maxPulse,minAngle,maxAngle,pwmFrequencyHz]=Object.entries(fields).map(([key,field])=>{
           const value=servo.properties?.[key]??field.default;
           return String(value).trim()===''?NaN:Number(value);
         });
         if(!(positionPercent>=0&&positionPercent<=100&&minPulse===1000&&maxPulse===2000&&pwmFrequencyHz===50&&
           Number.isFinite(minAngle)&&Number.isFinite(maxAngle)&&maxAngle>minAngle))
           return {...result,state:'Set valid position and angle endpoints and use the 50 Hz, 1000–2000 µs firmware pulse range'};
         const adcCount=Math.round(positionPercent*1023/100),fraction=adcCount/1023;
         const pulseWidthUs=minPulse+fraction*(maxPulse-minPulse),angleDegrees=minAngle+fraction*(maxAngle-minAngle);
         return {...result,active:true,positionPercent,adcCount,pwmFrequencyHz,pulseWidthUs,angleDegrees,angleRangeDegrees:[minAngle,maxAngle],
           state:servo.designator+' servo · '+angleDegrees.toFixed(1)+'° modeled · '+pulseWidthUs.toFixed(1)+' µs · '+pwmFrequencyHz+' Hz'};
       }
       if(ranger){
         const trigger=terminal('15'),echo=terminal('14'),sda=terminal('27'),scl=terminal('28');
         const signals=[trigger,echo,sda,scl];
         if(supply.value!==5||signals.some(net=>net===undefined||net===ground||net===positive)||new Set(signals).size!==signals.length)
           return {...result,state:'Use 5 V and four separate trigger, echo, SDA and SCL nets'};
         const sensors=doc.parts.filter(p=>p.type==='simulator:sensor.us100-echo-port'&&
           terminalOf(p,'VCC')===positive&&(terminalOf(p,'GND')===ground||terminalOf(p,'GND2')===ground)&&
           terminalOf(p,'TRIG')===trigger&&terminalOf(p,'ECHO')===echo);
         const displays=doc.parts.filter(p=>p.type==='simulator:output.ssd1306-oled-port'&&terminalOf(p,'GND')===ground&&
           terminalOf(p,'VCC')===positive&&terminalOf(p,'SDA')===sda&&terminalOf(p,'SCL')===scl);
         if(sensors.length!==1||displays.length!==1)return {...result,state:'Connect one powered US-100 and one SSD1306 to the assigned pins'};
         const sensor=sensors[0],display=displays[0];
         const fields=sourceParts[sensor.type].fields;
         const [echoTimeUs,minimumMm,maximumMm]=Object.entries(fields).map(([key,field])=>Number(sensor.properties?.[key]??field.default));
         const address=String(display.properties?.address??sourceParts[display.type].fields.address.default).trim().toLowerCase();
         if(!(echoTimeUs>0&&echoTimeUs<=25000&&Number.isFinite(minimumMm)&&Number.isFinite(maximumMm)&&minimumMm>0&&maximumMm>minimumMm)||address!=='0x3c')
           return {...result,state:'Set a valid echo and range, and OLED address 0x3C'};
         const distance=echoTimeUs*.343/2,measurementValid=distance>=minimumMm&&distance<=maximumMm;
         const distanceMm=measurementValid?distance:null,distanceCm=measurementValid?distance/10:null;
         const displayText=measurementValid?distanceCm.toFixed(1)+' cm':'Out of range';
         return {...result,active:true,echoTimeUs,distanceMm,distanceCm,minimumMm,maximumMm,measurementValid,displayText,
           state:display.designator+' OLED · '+displayText+' · echo '+echoTimeUs+' µs'};
       }
       if(temperatureMonitor){
         const reference=terminal('21'),input=terminal('23'),serial=terminal('14');
         const referenceBypass=reference!==positive&&doc.parts.some(p=>isCapacitor(p)&&across(p,reference,ground)&&valueOf(p)>0);
         if(supply.value!==5||bypass.length!==3||!referenceBypass)
           return {...result,state:'Use 5 V with three supply bypass capacitors and an AREF bypass'};
         const sensors=input===undefined?[]:doc.parts.filter(p=>p.type==='simulator:ti.lm35dz-nopb'&&
           terminalOf(p,'1')===positive&&terminalOf(p,'2')===input&&terminalOf(p,'3')===ground);
         const reading=sensors.length===1?scalarSignals.get(sensors[0].id):null;
         const displays=serial===undefined||serial===positive||serial===ground?[]:doc.parts.filter(p=>
           p.type==='simulator:output.parallax-serial-lcd-port'&&terminalOf(p,'GND')===ground&&
           terminalOf(p,'VCC')===positive&&terminalOf(p,'DATA')===serial);
         const display=displays.length===1?displays[0]:null;
         if(!reading?.active||!display||Number(display.properties?.baud??sourceParts[display.type].fields.baud.default)!==9600)
           return {...result,state:'Connect a powered LM35DZ to A0 and a 9600-baud LCD to D8'};
         const sensorVoltageV=reading.value,adcCount=Math.round(sensorVoltageV/supply.value*1023);
         const measuredVoltageV=adcCount/1023*supply.value,displayTemperatureC=measuredVoltageV/.01;
         const displayText=displayTemperatureC.toFixed(1)+' °C';
         return {...result,active:true,adcCount,sensorVoltageV,measuredVoltageV,displayTemperatureC,displayText,
           state:display.designator+' LCD · '+displayText+' · ADC '+adcCount+' / 1023'};
       }
       if(alu){
         const inputPins=['2','3','4','5','6','11','12','13','14'];
         const voltages=inputPins.map(pin=>{
           const signal=terminal(pin);
           if(signal===undefined)return NaN;
           const candidates=supplies.filter(s=>s!==supply&&s.dc&&s.negative===ground&&s.positive===signal);
           return candidates.length===1?candidates[0].value:NaN;
         });
         const outputs=['23','24','25','26','27'].map(pin=>ledLoad(terminal(pin),ground,positive));
         if(voltages.some(v=>!(v>=0&&v<=supply.value))||outputs.some(load=>!load))
           return {...result,state:'Wire both four-bit operands, SUB, and the five current-limited LED outputs'};
         const logicThresholdV=supply.value/2,bits=voltages.map(v=>v>=logicThresholdV);
         const aBits=bits.slice(0,4),bBits=bits.slice(4,8),subtract=bits[8];
         const number=operand=>operand.reduce((value,bit,i)=>value|(Number(bit)<<i),0);
         const a=number(aBits),b=number(bBits),adjustedB=subtract?b^15:b;
         const total=a+adjustedB+Number(subtract),sum=total&15,carryOut=Boolean(total&16),borrow=subtract&&!carryOut;
         const sumBits=[0,1,2,3].map(bit=>Boolean(sum&(1<<bit))),outputBits=[...sumBits,carryOut];
         const outputCurrents=outputs.map(({resistance,forwardVoltage},i)=>outputBits[i]?Math.max(0,(supply.value-forwardVoltage)/resistance):0);
         return {...result,active:true,a,b,aBits,bBits,subtract,adjustedB,sum,sumBits,carryOut,borrow,outputBits,outputCurrents,
           supplyVoltage:supply.value,logicThresholdV,operation:subtract?'subtract':'add',
           state:a+(subtract?' − ':' + ')+b+' = '+sum+' (4-bit) · '+(subtract?'borrow '+Number(borrow):'carry '+Number(carryOut))};
       }
       const load=ledLoad(terminal(uart?'3':'19'),ground,positive);
       if(!load)return {...result,state:'Wire '+(uart?'TXD':'D13')+' through a series resistor and LED to ground'};
       const ledCurrentA=Math.max(0,(supply.value-load.forwardVoltage)/load.resistance);
       if(debounce){
         const input=terminal('4');
         const buttons=input===undefined||input===ground||input===positive?[]:doc.parts.filter(p=>
           p.type==='simulator:input.b3f-1000-sample-sequence'&&terminalOf(p,'1')===positive&&terminalOf(p,'3')===input);
         const pulldown=doc.parts.some(p=>isResistor(p)&&across(p,input,ground)&&valueOf(p)===10000);
         if(buttons.length!==1||!pulldown)return {...result,state:'Wire the sampled button to D2 with a 10 kΩ pulldown'};
         const button=buttons[0],fields=sourceParts[button.type].fields;
         const tokens=String(button.properties?.samples??fields.samples.default).split(',').map(s=>s.trim());
         const sampleRateHz=Number(button.properties?.sampleRateHz??fields.sampleRateHz.default);
         const stableSamples=Number(part.properties?.stableSamples??definition.fields.stableSamples.default);
         if(tokens.length<3||tokens.length>200||tokens.some(token=>!['0','1'].includes(token))||
           !(sampleRateHz>=1&&sampleRateHz<=100000)||!Number.isInteger(stableSamples)||stableSamples<1||stableSamples>20)
           return {...result,state:'Set 3–200 binary samples, a valid sample rate, and 1–20 stable samples'};
         const samples=tokens.map(Number);
         let stableInput=0,candidate=null,count=0,outputOn=false,toggleCount=0;
         const trace=samples.map((sample,sampleIndex)=>{
           count=sample===candidate?count+1:1;
           candidate=sample;
           const acceptedTransition=count>=stableSamples&&stableInput!==candidate;
           if(acceptedTransition){
             stableInput=candidate;
             if(stableInput===1){outputOn=!outputOn;toggleCount++}
           }
           return {sampleIndex,sample,stableInput,acceptedTransition,gpioHigh:outputOn,ledOn:outputOn&&ledCurrentA>0};
         });
         return {...result,active:true,stableSamples,sampleRateHz,samples,trace,toggleCount,outputOn,ledCurrentA:outputOn?ledCurrentA:0,
           state:'D13 '+(outputOn?'on':'off')+' · '+toggleCount+' accepted presses · '+sampleRateHz+' Hz'};
       }
       if(uart){
         const raw=part.properties?.byte??definition.fields.byte.default;
         const byte=String(raw).trim()===''?NaN:Number(raw),baud=Number(part.properties?.baud??definition.fields.baud.default);
         if(!Number.isInteger(byte)||byte<0||byte>255||!(baud>=300&&baud<=1000000))
           return {...result,state:'Set a byte from 0 to 255 and a rate from 300 to 1,000,000 baud'};
         const byteHex='0x'+byte.toString(16).padStart(2,'0').toUpperCase();
         const dataBits=Array.from({length:8},(_,bit)=>Boolean(byte&(1<<bit))),frameBits=[false,...dataBits,true];
         return {...result,active:true,byte,byteHex,baud,dataBits,frameBits,bitPeriodSeconds:1/baud,frameDurationSeconds:10/baud,
           txIdleVoltage:supply.value,idleIndicatorCurrentA:ledCurrentA,
           state:'TXD 8N1 · '+byteHex+' · '+frameBits.map(Number).join('')+' · '+baud+' baud'};
       }
       const [highMs,lowMs,runtimeMs]=Object.entries(definition.fields).map(([key,field])=>Number(part.properties?.[key]??field.default));
       const periodMs=highMs+lowMs;
       if(![highMs,lowMs,runtimeMs].every(ms=>ms>0&&ms<=60000)||Math.ceil(runtimeMs/periodMs)>999)
         return {...result,state:'Set positive timings up to 60 s and a trace of at most 999 cycles'};
       const trace=[];
       for(let start=0;start<runtimeMs;start+=periodMs){
         const low=start+highMs;
         trace.push({timeMs:start,intervalMs:Math.min(low,runtimeMs)-start,gpioHigh:true,ledOn:ledCurrentA>.0005});
         if(low<runtimeMs)trace.push({timeMs:low,intervalMs:Math.min(start+periodMs,runtimeMs)-low,gpioHigh:false,ledOn:false});
       }
       const frequency=1000/periodMs;
       return {...result,active:true,frequency,ledCurrentA,trace,
         state:'D13 blink · '+Number(frequency.toPrecision(6))+' Hz · '+(1000*ledCurrentA).toFixed(3)+' mA high · '+trace.length+' intervals'};
     }
     return {...result,active:true,state:'Power pins connected'};
   }
   if(isSimulatorIr(part)){
     const result={id:part.id,designator:part.designator,active:false};
     if(!hasSupply(part,'3','2',{minimumVoltageV:2,maximumVoltageV:5.5},true))return {...result,state:'Supply outside model range'};
     const output=terminal('1');
     if(output!==undefined&&(output===terminal('2')||output===terminal('3')))return {...result,state:'Output tied to supply rail'};
     const raw=part.properties?.carrierKhz??definition.fields.carrierKhz.default;
     const carrier=String(raw).trim()===''?NaN:Number(raw);
     if(!Number.isFinite(carrier)||carrier<0||carrier>100)return {...result,state:'Invalid model carrier'};
     const detected=carrier===38;
     return {...result,active:true,outputHigh:!detected,state:detected?'OUT low · 38 kHz burst':'OUT high · idle'};
   }
   if(isSimulator555(part)){
     const dual=definition.modelId==='simulator-ne556';
     const [powerPin,groundPin]=dual?['14','7']:['8','1'];
     const high=terminal(powerPin),ground=terminal(groundPin);
     const result={id:part.id,designator:part.designator,active:false};
     if(!hasSupply(part,powerPin,groundPin,{minimumVoltageV:4.5,maximumVoltageV:16},true))
       return {...result,state:'Supply outside model range'};
     const between=(first,second,net)=>(component)=>{
       const a=net(component,0),b=net(component,1);
       return (a===first&&b===second)||(b===first&&a===second);
     };
     const componentValue=(filter,first,second,net=(component,pin)=>terminals.get(component.id+':'+pin))=>{
       const matches=doc.parts.filter(filter).filter(between(first,second,net));
       if(matches.length!==1)return NaN;
       try{return valueOf(matches[0])}catch{return NaN}
     };
     const astable=(reset,trigger,threshold,discharge)=>{
       if(reset===ground)return {active:false,state:'Reset held low'};
       if(reset!==high||trigger!==threshold||trigger===undefined||discharge===undefined||
         new Set([high,ground,trigger,discharge]).size!==4)
         return {active:false,state:'Wire the astable timing network'};
       const upper=componentValue(isResistor,high,discharge),lower=componentValue(isResistor,discharge,trigger);
       const capacitance=componentValue(isCapacitor,trigger,ground);
       if(![upper,lower,capacitance].every(value=>Number.isFinite(value)&&value>0))
         return {active:false,state:'Wire one resistor on each timing leg and one timing capacitor'};
       const frequency=1/(Math.LN2*(upper+2*lower)*capacitance),dutyCycle=(upper+lower)/(upper+2*lower);
       return {active:true,frequency,dutyCycle,state:frequency.toPrecision(4)+' Hz · '+(dutyCycle*100).toFixed(1)+'% high'};
     };
     if(dual){
       const channelA=astable(...['4','6','2','1'].map(terminal));
       const channelB=astable(...['10','8','12','13'].map(terminal));
       return {...result,active:channelA.active||channelB.active,channelA,channelB,
         state:'A: '+channelA.state+' / B: '+channelB.state};
     }
     const [reset,trigger,threshold,discharge]=['4','2','6','7'].map(terminal);
     if(reset===ground)return {...result,state:'Reset held low'};
     if(reset!==high||trigger===undefined||discharge===undefined)
       return {...result,state:'Wire reset high and connect trigger and discharge'};
     if(threshold===discharge&&trigger!==threshold){
       const switches=doc.parts.filter(p=>p.type==='simulator:input.pushbutton');
       const openStates=new Map(relayStates);
       for(const button of switches)openStates.set(button.id,false);
       const openNet=wiredTerminals(doc,openStates),index=id=>definition.pins.indexOf(id);
       const supply=openNet(part,index('8')),common=openNet(part,index('1'));
       const input=openNet(part,index('2')),timing=openNet(part,index('6'));
       const buttons=switches.filter(between(input,common,openNet));
       const resistance=componentValue(isResistor,supply,timing,openNet);
       const pullup=componentValue(isResistor,supply,input,openNet);
       const capacitance=componentValue(isCapacitor,timing,common,openNet);
       if(buttons.length!==1||new Set([supply,common,input,timing]).size!==4||
         ![resistance,pullup,capacitance].every(value=>Number.isFinite(value)&&value>0))
         return {...result,state:'Wire the monostable timing RC, trigger pull-up and pushbutton'};
       const button=buttons[0],pressed=contactsClosed(sourceParts[button.type],button.properties,relayStates?.get(button.id));
       const pulseWidthS=1.1*resistance*capacitance;
       return {...result,active:pressed,pulseWidthS,pulseCount:Number(pressed),
         state:(pressed?'One pulse':'Awaiting trigger')+' · '+Number((pulseWidthS*1000).toPrecision(4))+' ms'};
     }
     return {...result,...astable(reset,trigger,threshold,discharge)};
   }
   if(isSimulatorOpamp(part)){
     const high=terminal('8'),common=terminal('4');
     const powered=hasSupply(part,'8','4',definition.profile,true);
     const result={id:part.id,designator:part.designator,active:powered};
     if(!powered)return {...result,state:'Supply outside model range'};
     const voltage=pin=>{
       const signal=terminal(pin);
       if(signal===undefined)return undefined;
       if(signal===common)return 0;
       const dc=supplies.filter(s=>s.dc&&((s.positive===signal&&s.negative===common)||
         (s.positive===common&&s.negative===signal))).map(s=>s.positive===signal?s.value:-s.value);
       const analog=differentialSources(signal,common).map(s=>s.signal===signal?s.value:-s.value);
       const values=[...dc,...analog];
       return values.length===1&&Number.isFinite(values[0])?values[0]:undefined;
     };
     const outputs=[[3,2,1],[5,6,7]].map(([plus,minus,out])=>{
       const positive=voltage(String(plus)),negative=voltage(String(minus)),output=terminal(String(out));
       if(output!==undefined&&(output===common||output===high))return 'output tied to rail';
       if(output!==undefined&&(output===terminal(String(plus))||output===terminal(String(minus))))return 'feedback loop';
       if(positive===undefined||negative===undefined)return 'unknown inputs';
       return positive===negative?'balanced':positive>negative?'high tendency':'low tendency';
     });
     return {...result,state:'A: '+outputs[0]+' · B: '+outputs[1]};
   }
   if(isSimulatorTiHc(part))return evaluateHc(part);
   if(isSimulatorTriac(part)){
     const reference=terminal('1'),gate=terminal('3');
     const result={id:part.id,designator:part.designator,active:false};
     if(reference===undefined||gate===undefined||reference===gate)return {...result,state:'Wire gate and A1 separately'};
     const paths=doc.parts.filter(isResistor).flatMap(r=>{
       const a=terminals.get(r.id+':0'),b=terminals.get(r.id+':1');
       const drive=a===gate?b:b===gate?a:undefined;
       const ohms=valueOf(r);
       if(drive===undefined||drive===gate||drive===reference||!Number.isFinite(ohms)||ohms<=0)return [];
       return supplies.filter(s=>s.dc&&Number.isFinite(s.value)&&
         ((s.positive===drive&&s.negative===reference)||(s.negative===drive&&s.positive===reference)))
         .map(s=>({volts:Math.abs(s.value),ohms}));
     });
     if(paths.length!==1)return {...result,state:'Wire one series resistor and DC gate source'};
     const {volts,ohms}=paths[0],drop=Number(part.properties?.gateDrop??definition.fields.gateDrop.default);
     if(!Number.isFinite(drop)||drop<0||drop>5)return {...result,state:'Invalid gate drop'};
     const milliamps=1000*Math.max(0,volts-drop)/ohms,limit=definition.triggerCurrent;
     const active=milliamps>=limit;
     return {...result,active,state:milliamps.toFixed(2)+' mA estimated · '+(active?'meets ':'below ')+limit+' mA trigger rating'};
   }
   if(isSimulator1n4007(part)){
     const [a,k]=definition.terminals.map(({id})=>terminal(id));
     const result={id:part.id,designator:part.designator,active:false};
     if(a===undefined||k===undefined||a===k)return {...result,state:'Wire A and K to separate nets'};
     const direct=supplies.filter(s=>s.dc&&((s.positive===a&&s.negative===k)||(s.positive===k&&s.negative===a)));
     const loops=doc.parts.filter(isResistor).flatMap(resistor=>{
       const [p,q]=[0,1].map(pin=>terminals.get(resistor.id+':'+pin));
       if(p===undefined||q===undefined||p===q)return [];
       const other=net=>p===net?q:q===net?p:undefined;
       return supplies.filter(s=>s.dc).flatMap(s=>{
         if(s.positive===undefined||s.negative===undefined||s.positive===s.negative)return [];
         if((s.positive===a&&s.negative===other(k))||(s.negative===k&&s.positive===other(a)))
           return [{volts:s.value,resistor}];
         if((s.positive===k&&s.negative===other(a))||(s.negative===a&&s.positive===other(k)))
           return [{volts:-s.value,resistor}];
         return [];
       });
     });
     if(direct.length+loops.length!==1)return {...result,state:'Wire one DC source and a series resistor for forward operation'};
     const d=direct[0],loop=loops[0];
     const bias=d?(d.positive===a?d.value:-d.value):loop.volts;
     const drop=Number(part.properties?.forwardDrop??definition.fields.forwardDrop.default);
     if(!(drop>=0.1&&drop<=1.5))return {...result,state:'Invalid model forward drop'};
     if(bias<0)return {...result,reverseVoltageV:-bias,currentA:0,
       state:-bias>1000?'Reverse bias exceeds 1000 V rating':-bias+' V reverse bias · blocking'};
     if(bias<=drop)return {...result,currentA:0,state:'Below modeled forward drop'};
     if(!loop)return {...result,state:'Add a series resistor to limit forward current'};
     const currentA=(bias-drop)/valueOf(loop.resistor);
     return {...result,active:currentA<=1,currentA,state:currentA>1?'Estimated forward current exceeds 1 A':
       Number((currentA*1000).toPrecision(4))+' mA forward'};
   }
   if(isSimulatorNexperiaDiode(part)){
     const netFor=role=>terminal(definition.pins[definition.roles.indexOf(role)]);
     const a=netFor('A'),k=netFor('K');
     const result={id:part.id,designator:part.designator,active:false};
     if(definition.roles.includes('NC')&&netFor('NC')!==undefined)return {...result,state:'Disconnect NC terminal'};
     if(a===undefined||k===undefined)return {...result,state:'Wire A and K to a DC source'};
     if(a===k)return {...result,state:'0 V · same net'};
     const biases=supplies.filter(s=>s.dc&&Number.isFinite(s.value)&&
       ((s.positive===a&&s.negative===k)||(s.positive===k&&s.negative===a)));
     if(biases.length!==1)return {...result,state:biases.length?'Multiple DC sources':'No direct DC bias'};
     const source=biases[0],volts=source.positive===a?source.value:-source.value;
     return {...result,state:volts+' V A−K · '+(volts>0?'forward bias':volts<0?'reverse bias':'zero bias')};
   }
   if(isSimulatorSmbj(part)){
     const a=terminal('1'),b=terminal('2');
     const sources=a===undefined||b===undefined||a===b?[]:supplies.filter(s=>s.dc&&Number.isFinite(s.value)&&
       ((s.positive===a&&s.negative===b)||(s.positive===b&&s.negative===a)));
     const result={id:part.id,designator:part.designator,active:false};
     if(sources.length!==1)return {...result,state:sources.length?'Multiple DC sources':'Connect a DC source across both terminals'};
     const source=sources[0],signed=source.positive===a?source.value:-source.value;
     if(!definition.bidirectional&&signed<0)return {...result,state:'Forward polarity · reverse rating not applicable'};
     const observed=Math.abs(signed),rating=definition.standOffVoltage,active=observed>rating;
     return {...result,active,state:observed+' V DC · '+(active?'above ':'within ')+rating+' V stand-off'};
   }
   if(isSimulatorBoost(part)){
     const [comp,feedback,ground,sw,vinNet]=['1','2','3','4','5'].map(terminal);
     const result={id:part.id,designator:part.designator,active:false};
     if([comp,feedback,ground,sw,vinNet].includes(undefined)||new Set([comp,feedback,ground,sw,vinNet]).size!==5)
       return {...result,state:'Wire the five regulator terminals to distinct nets'};
     const matching=doc.parts.filter(p=>isBoostSchottky(p)&&terminals.get(p.id+':0')===sw);
     const diode=matching.length===1?matching[0]:undefined;
     const output=diode&&terminals.get(diode.id+':1');
     if(output===undefined||[comp,feedback,ground,sw,vinNet].includes(output))
       return {...result,state:'Wire one Schottky diode from SW to the output'};
     const matchingSupply=supplies.filter(s=>s.dc&&s.positive===vinNet&&s.negative===ground);
     const vin=matchingSupply.length===1?matchingSupply[0].value:NaN;
     const connected=(filter,one,two)=>doc.parts.filter(filter).filter(p=>{
       const a=terminals.get(p.id+':0'),b=terminals.get(p.id+':1');
       return a===one&&b===two||b===one&&a===two;
     });
     const value=(filter,a,b)=>{
       const matches=connected(filter,a,b);
       return matches.length===1?valueOf(matches[0]):NaN;
     };
     const l=value(p=>p.type==='L',vinNet,sw),c=value(isCapacitor,output,ground);
     const cin=value(isCapacitor,vinNet,ground);
     const top=value(isResistor,output,feedback),bottom=value(isResistor,feedback,ground);
     const load=value(isResistor,output,ground);
     const compensation=doc.parts.filter(isResistor).flatMap(p=>{
       const [a,b]=[0,1].map(i=>terminals.get(p.id+':'+i));
       const mid=a===comp?b:b===comp?a:undefined;
       if(mid===undefined||[comp,feedback,ground,sw,vinNet,output].includes(mid)||valueOf(p)!==2200)return [];
       const cap=value(isCapacitor,mid,ground);
       return Math.abs(cap-0.33e-6)<=0.01e-6?[cap]:[];
     });
     if(compensation.length!==1)return {...result,state:'Wire 2.2 kΩ in series with 0.33 µF from COMP to GND'};
     const diodeDefinition=sourceParts[diode.type];
     const vf=Number(diode.properties?.forwardDrop??diodeDefinition.fields.forwardDrop.default);
     if(![l,c,cin,top,bottom,load].every(v=>Number.isFinite(v)&&v>0)||
       l<1e-6||l>10||c<1e-6||c>10||!(vin>=3.5&&vin<=40)||!(vf>=0.1&&vf<=1.5))
       return {...result,state:'Check the input rail, inductor, capacitors, feedback divider and load'};
     const voltage=1.23*(1+top/bottom),duty=1-vin/(voltage+vf),frequency=52000;
     const reverseLimit=Number.parseFloat(diodeDefinition.specifications['Repetitive reverse voltage']);
     if(voltage<=vin||voltage>reverseLimit||duty<=0||duty>=0.85)
       return {...result,state:'Requested boost exceeds the modeled duty or '+diodeDefinition.short+' reverse-voltage range'};
     const loadCurrentA=voltage/load,inputCurrentA=(voltage+vf)*loadCurrentA/vin;
     const inductorRipplePpA=vin*duty/(l*frequency),peakSwitchCurrentA=inputCurrentA+inductorRipplePpA/2;
     if(inputCurrentA<=inductorRipplePpA/2||peakSwitchCurrentA>3)
       return {...result,state:peakSwitchCurrentA>3?'Estimated peak switch current exceeds 3 A':'Operating point falls outside continuous conduction'};
     const outputRipplePpV=loadCurrentA*duty/(c*frequency);
     const probe=doc.parts.find(p=>p.type==='simulator:output.boost-converter-report'&&
       terminalOf(p,'VOUT')===output&&terminalOf(p,'GND')===ground);
     return {...result,active:true,voltage,duty,loadCurrentA,peakSwitchCurrentA,outputRipplePpV,displayId:probe?.id,
       state:Number(voltage.toPrecision(4))+' V output · '+Number((outputRipplePpV*1000).toPrecision(3))+' mV p-p · CCM'};
   }
   if(isSimulatorTc74(part)){
     const [nc,sda,ground,scl,vdd]=['1','2','3','4','5'].map(terminal);
     const result={id:part.id,designator:part.designator,active:false};
     if(nc!==undefined)return {...result,state:'Leave pin 1 (NC) open'};
     if(!hasSupply(part,'5','3',{minimumVoltageV:2.7,maximumVoltageV:5.5},true))
       return {...result,state:'Wire VDD and GND to a 2.7–5.5 V DC source'};
     if(sda===undefined||scl===undefined||new Set([sda,scl,vdd,ground]).size!==4||
       !busPullup(vdd,sda)||!busPullup(vdd,scl))return {...result,state:'Wire separate SDA and SCLK pull-ups to VDD'};
     const temperature=Number(part.properties?.temperatureC??definition.fields.temperatureC.default);
     const register=String(part.properties?.register??definition.fields.register.default);
     if(!Number.isInteger(temperature)||temperature<-40||temperature>125||!['0','1'].includes(register))
       return {...result,state:'Invalid temperature or register'};
     const byte=register==='0'?temperature&255:0x40;
     const hex='0x'+byte.toString(16).toUpperCase().padStart(2,'0');
     return {...result,active:true,address:0x48,register:Number(register),byte,
       state:'0x48 · '+hex+(register==='0'?' · '+temperature+' °C':' · Data ready')};
   }
   if(isSimulatorEeprom(part)){
     const vcc=terminal('8'),ground=terminal('4'),sda=terminal('5'),scl=terminal('6'),wp=terminal('7');
     const supply=hasSupply(part,'8','4',{minimumVoltageV:2.5,maximumVoltageV:5.5},true);
     const addressPins=['1','2','3'].map(terminal),strapped=definition.capacityBytes!==256;
     const address=addressPins.reduce((acc,net,i)=>acc+(strapped&&net===vcc?1<<i:0),0x50);
     const read=key=>{
       const raw=part.properties?.[key]??definition.fields[key].default;
       return raw===''?NaN:Number(raw);
     };
     const [wordAddress,initialByte,writeByte]=['wordAddress','initialByte','writeByte'].map(read);
     const nc=!strapped&&addressPins.some(pin=>pin!==undefined);
     const active=supply&&!nc&&(wp===ground||wp===vcc)&&(!strapped||addressPins.every(pin=>pin===ground||pin===vcc))&&
       sda!==undefined&&scl!==undefined&&new Set([sda,scl,vcc,ground]).size===4&&busPullup(vcc,sda)&&busPullup(vcc,scl)&&
       Number.isInteger(wordAddress)&&wordAddress>=0&&wordAddress<definition.capacityBytes&&
       [initialByte,writeByte].every(byte=>Number.isInteger(byte)&&byte>=0&&byte<=255);
     const protectedWrite=active&&wp===vcc,byte=protectedWrite?initialByte:writeByte;
     const hex=value=>'0x'+value.toString(16).toUpperCase().padStart(2,'0');
     return {id:part.id,designator:part.designator,active,state:active?hex(address)+' · Read '+hex(byte)+(protectedWrite?' · Write protected':''):
       nc?'NC pin connected':'EEPROM fixture wiring or byte value invalid'};
   }
   if(isSimulatorRs485(part)){
     const pins=name=>definition.terminals.filter(p=>p.name===name).map(p=>terminal(p.id));
     const power=pins('VCC'),ground=pins('GND');
     const nc=pins('NC').some(net=>net!==undefined);
     const {min,max}=definition.rs485Range;
     const supply=supplies.find(s=>s.dc&&s.value>=min&&s.value<=max&&s.positive!==undefined&&s.negative!==undefined&&
       s.positive!==s.negative&&power.every(net=>net===s.positive)&&ground.every(net=>net===s.negative));
     const level=net=>net===supply?.positive?'High':net===supply?.negative?'Low':'Unresolved';
     const [driver,receiver]=[level(pins('DE')[0]),level(pins('RE_N')[0])];
     const state=nc?'NC pin connected':!supply?'DC supply incomplete or out of range':
       'Driver '+(driver==='High'?'enabled':driver==='Low'?'disabled':'unresolved')+
       ' · Receiver '+(receiver==='Low'?'enabled':receiver==='High'?'disabled':'unresolved');
     return {id:part.id,designator:part.designator,active:!nc&&Boolean(supply),state};
   }
   if(isKingbrightDisplay(part)){
     const commons=['3','8'].map(terminal),common=commons.find(net=>net!==undefined);
     const connected=definition.pins.filter(pin=>pin!=='3'&&pin!=='8'&&terminal(pin)!==undefined);
     const pin=connected[0],segment=pin&&terminal(pin),resistors=doc.parts.filter(device=>device.type==='R');
     if(!definition.commonAnode&&common!==undefined){
       const outputs={};
       for(const segmentPin of connected){
         const segmentNet=terminal(segmentPin);
         const drivers=resistors.flatMap(resistor=>{
           const [a,b]=[0,1].map(index=>terminals.get(resistor.id+':'+index));
           if(a===b)return [];
           const driverNet=a===segmentNet?b:b===segmentNet?a:undefined;
           const candidates=hcDrivers.get(driverNet);
           return candidates&&valueOf(resistor)>0?candidates:[];
         });
         const [driver]=drivers;
         if(drivers.length!==1||driver.low!==common||sourceParts[driver.part.type].op!=='4026')continue;
         const label=definition.terminals.find(t=>t.id===segmentPin).label;
         outputs[label]=evaluateHcPin(driver.part,driver.label);
       }
       if(Object.keys(outputs).length){
         const lit=Object.keys(outputs).filter(label=>outputs[label]===true);
         return {id:part.id,designator:part.designator,active:lit.length>0,outputs,
           state:lit.length?'Segments '+lit.join(', '):'No active segments'};
       }
     }
     const [anode,cathode]=definition.commonAnode?[common,segment]:[segment,common];
     const resistor=resistors.length===1?resistors[0]:undefined;
     const resistorNets=resistor?[0,1].map(i=>terminals.get(resistor.id+':'+i)):[];
     const between=(a,b)=>a!==undefined&&b!==undefined&&a!==b&&resistorNets.includes(a)&&resistorNets.includes(b);
     const target=(5-definition.forwardVoltage)/.01;
     const active=connected.length===1&&anode!==undefined&&cathode!==undefined&&anode!==cathode&&
       supplies.some(s=>s.dc&&s.value===5&&((anode===s.positive&&between(cathode,s.negative)&&cathode!==s.positive)||
         (cathode===s.negative&&between(anode,s.positive)&&anode!==s.negative)))&&
       Math.abs(valueOf(resistor)-target)<1e-6;
     return {id:part.id,designator:part.designator,active,state:active?
       definition.terminals.find(p=>p.id===pin).label+' · 10 mA':'Needs a 5 V single-segment fixture with '+Number(target.toFixed(6))+' Ω'};
   }
   if(isSpsDcLoad(part)){
     const [first,second]=definition.terminals;
     const voltage=Number(part.properties?.ratedVoltageV??definition.fields.ratedVoltageV.default);
     const tolerance=voltage*1e-6;
     const active=voltage>0&&Number.isFinite(voltage)&&hasSupply(part,first.id,second.id,
       {minimumVoltageV:voltage-tolerance,maximumVoltageV:voltage+tolerance},true,true);
     return {id:part.id,designator:part.designator,active,...(part.type==='sps:relayCoil'?{relay:true}:{}),state:active?definition.loadActiveState:'Off'};
   }
   if(definition.modelId==='sps-hmi-power'){
     const [positive,negative]=definition.terminals;
     const active=hasSupply(part,positive.id,negative.id,definition.loadSupply,true);
     return {id:part.id,designator:part.designator,active,state:active?'Panel powered':'DC supply incomplete or out of range'};
   }
   if(definition.modelId==='eplan-digital-io'){
     const [positive,negative]=definition.ioRails.map(group=>group.find(pin=>terminal(pin)!==undefined));
     const active=Boolean(positive&&negative&&hasSupply(part,positive,negative,g2DcRange,true));
     const low=definition.lowSide;
     const inputs=Object.fromEntries(definition.digitalInputs.map(pin=>[pin,active&&hasSupply(part,low?positive:pin,low?pin:negative,g2DcRange,true)]));
     const outputs=Object.fromEntries(definition.digitalOutputs.map(pin=>[pin,active&&String(part.properties?.['force'+pin])==='true']));
     const state=inputState(active,{...inputs,...outputs},definition.ioRails.length?'DC field supply incomplete or out of range':'Field connector only · side bus not modeled');
     return {id:part.id,designator:part.designator,active,inputs,outputs,relay:definition.digitalOutputs.length>0,state};
   }
   if(definition.modelId==='sps-digital-control'){
     const powered=definition.pins.includes('L+')?hasSupply(part,'L+','M',g2DcRange,true):undefined;
     const inputs=Object.fromEntries(definition.digitalInputs.map(pin=>[pin,powered!==false&&hasSupply(part,pin,'M',g2DcRange,true)]));
     const outputs=Object.fromEntries(definition.digitalOutputs.map(pin=>[pin,powered===true&&String(part.properties?.['force'+pin])==='true']));
     const active=powered??Object.values(inputs).some(Boolean);
     const readings=Object.entries({...inputs,...outputs}).map(([pin,on])=>pin+'='+Number(on)).join(' ');
     return {id:part.id,designator:part.designator,active,inputs,outputs,relay:definition.digitalOutputs.length>0,state:powered===false?'DC supply incomplete or out of range':readings};
   }
   if(definition.modelId==='sps-siemens-g2-cpu'||definition.modelId==='simatic-s7-1200-dc-cpu'){
     const {inputPins,inputCommonPins,inputPolarity,inputSignalVoltage=g2DcRange}=definition.plcChannels;
     const active=cpuPowered(part);
     const inputs=Object.fromEntries(Object.entries(inputPins).map(([channel,pin])=>[
       channel,active&&inputCommonPins.some(common=>hasSupply(part,pin,common,inputSignalVoltage,true,inputPolarity==='sink-source'))
     ]));
     const output=definition.outputModule?forcedOutputs(part,definition.outputModule,active):{};
     const state=inputState(active,{...inputs,...output.outputs},'CPU supply incomplete or out of range')+(output.supplyWarning??'');
     const result={id:part.id,designator:part.designator,active,inputs,state,...output};
     if(!definition.onboardAnalogInputs)return result;
     const analog=onboardAnalogReadings(definition,active,(pin,reference)=>readDifferentialVoltage(part,pin,reference));
     return {...result,analogInputs:analog.analogInputs,state:state+' · '+analog.state,digitalState:state};
   }
   if(definition.thermalModule){
     const profile=definition.thermalModule,cpu=resolveBackplaneCpu(doc,part);
     const active=Boolean(cpu&&cpuPowered(cpu));
     const temperatureInputs={};
     const labels=[];
     for(const [channel,{positive,negative,excitationPositive,excitationNegative}] of Object.entries(profile.channels)){
       const high=terminalOf(part,positive),low=terminalOf(part,negative);
       let temperatureC=null;
       let status=String(part.properties?.['enabled'+channel]??'true')==='false'?'Disabled':'Open or invalid input';
       if(active&&status!=='Disabled'&&high!==undefined&&low!==undefined&&high!==low){
         try{
           if(profile.type==='pt100'&&terminalOf(part,excitationPositive)===high&&terminalOf(part,excitationNegative)===low){
             const matches=doc.parts.flatMap(sensor=>{
               if(isResistor(sensor)&&across(sensor,high,low))return [valueOf(sensor)];
               if(sensor.type==='sps:resistanceSource'&&across(sensor,high,low))return [Number(sensor.properties?.signalValue??100)];
               if(sensor.type==='electrocad:sensor.pt100-two-lead'&&across(sensor,high,low))
                 return [nominalPt100ResistanceOhm(Number(sensor.properties?.temperatureC??20))];
               return [];
             });
             if(matches.length===1)temperatureC=temperatureFromReading(matches[0],nominalPt100ResistanceOhm,-200,850);
           }else if(profile.type==='type-k'){
             const cold=Number(part.properties?.coldJunctionC??0);
             const signal=readDifferentialVoltage(part,positive,negative);
             const matches=Number.isFinite(signal)?[signal*1000]:[];
             for(const sensor of doc.parts){
               if(sensor.type!=='electrocad:sensor.thermocouple-type-k'||!across(sensor,high,low))continue;
               const forward=terminalOf(sensor,'signal')===high;
               const emf=typeKThermocoupleMillivolt(Number(sensor.properties?.temperatureC??20),Number(sensor.properties?.referenceJunctionC??0));
               matches.push(forward?emf:-emf);
             }
             if(matches.length===1&&cold>=0&&cold<=60)temperatureC=temperatureFromReading(matches[0],
               temperature=>typeKThermocoupleMillivolt(temperature,cold),-200,1372);
           }
         }catch{temperatureC=null}
       }
       if(temperatureC!==null)status=temperatureC.toFixed(1)+' °C';
       temperatureInputs[channel]={temperatureC,raw:temperatureC===null?null:Math.round(temperatureC*10)};
       labels.push(channel+' '+status);
     }
     return {id:part.id,designator:part.designator,active,temperatureInputs,
       state:active?labels.join(' · '):'Select a powered compatible backplane CPU'};
   }
   if(definition.analogModule){
     const spec=definition.analogModule,{active,linked,outputs}=g2AnalogStatus.get(part.id);
     const analog=g2AnalogReadings(part,spec,active,(pin,reference)=>readDifferentialVoltage(part,pin,reference),
       (pin,reference)=>{
         const signal=terminalOf(part,pin),common=terminalOf(part,reference);
         if(signal===undefined||common===undefined||signal===common)return undefined;
         const currents=[...scalarSignals.values(),...channelSignals].filter(source=>source.active&&source.kind==='current'&&
           source.signal===signal&&source.common===common);
         return currents.length===1?currents[0].value:undefined;
       });
     const status=active?'Powered':linked?'Module supply incomplete or out of range':'Select a powered compatible backplane CPU';
     const digitalState=[status,formatOnboardAnalogInputs(outputs)].filter(Boolean).join(' · ');
     return {id:part.id,designator:part.designator,active,analogInputs:analog.analogInputs,analogOutputs:outputs,digitalState,
       state:[digitalState,analog.state].filter(Boolean).join(' · ')};
   }
   if(definition.inputModule||definition.outputModule){
     const {inputModule:spec,outputModule:output}=definition;
     const cpu=resolveBackplaneCpu(doc,part);
     const linked=cpu&&cpuPowered(cpu);
     const board=spec?.pushPullOutputSupply;
     const active=Boolean(linked&&(!board||hasSupply(part,board.positive,board.negative,spec.fieldSupply,true)));
     const positive=(spec?.fixedInputCommonRail??part.properties?.inputCommonRail)==='positive';
     const inputs=Object.fromEntries(Object.entries(spec?.channels.inputPins??{}).map(([channel,pin])=>{
       const group=spec.inputGroups?.find(group=>group.inputs.includes(pin));
       const on=active&&(board?hasSupply(part,positive?board.positive:pin,positive?pin:board.negative,spec.inputSignalVoltage,true):
         !!group&&[group.common,...(group.commonAliases??[])].some(common=>hasSupply(part,pin,common,spec.inputSignalVoltage,true,true)));
       return [channel,on];
     }));
     if(output){
       const {powered,supplyWarning,...result}=forcedOutputs(part,output,active);
       const state=inputState(active,{...inputs,...result.outputs},'Select a powered compatible backplane CPU')+supplyWarning;
       return {id:part.id,designator:part.designator,active:powered,inputs,state,...result};
     }
     const state=inputState(active,inputs,linked?'Field supply incomplete or out of range':'Select a powered compatible backplane CPU');
     return {id:part.id,designator:part.designator,active,inputs,state};
   }
   const valve=definition.valveTopology;
   const indicator=isIndicator(part);
   const solenoid=isSolenoid(part);
   const interfaceRelay=definition.modelId==='catalog-interface-relay';
   if(definition.indicatorSupply){
     const [a,b]=definition.indicatorTerminals,{dc,ac,frequencies}=definition.indicatorSupply;
     const active=hasSupply(part,a,b,dc,true,true)||hasSupply(part,a,b,ac,false,true,frequencies);
     return {id:part.id,designator:part.designator,active,state:active?'Lit':'Off · check supply'};
   }
   if(definition.starDeltaTimer){
     const {power,supply,changeoverSeconds}=definition.starDeltaTimer;
     const [a,b]=power;
     const dcPowered=hasSupply(part,a,b,supply,true,true);
     const controlAc=hasSupply(part,a,b,supply,false,true,[50,60]);
     const first=terminal(a),second=terminal(b);
     const acPowered=first!==undefined&&second!==undefined&&first!==second&&doc.parts.some(source=>{
       if(!isLinearAcSource(source)||!across(source,first,second))return false;
       const {amplitude,rms,frequency}=acSourceSettings(source);
       const voltage=amplitude*(rms?1:Math.SQRT1_2);
       return [50,60].includes(frequency)&&voltage>=supply.minimumVoltageV-1e-9&&voltage<=supply.maximumVoltageV+1e-9;
     });
     const delay=Number(part.properties?.delaySeconds??definition.fields.delaySeconds.default);
     const configured=Number.isFinite(delay)&&delay>=3&&delay<=60;
     const active=configured&&(dcPowered||controlAc||acPowered);
     const now=timerClock?.nowSeconds??0;
     const timerStartedAt=active?(timerClock?.started.get(part.id)??now):null;
     const changeoverAt=timerStartedAt+delay,deltaAt=changeoverAt+changeoverSeconds;
     const stage=!active?'off':now<changeoverAt?'star':now<deltaAt?'pause':'delta';
     const nextTimerAt=stage==='star'?changeoverAt:stage==='pause'?deltaAt:undefined;
     const state=stage==='star'?'Star contact closed':stage==='pause'?'Changeover · both contacts open':
       stage==='delta'?'Delta contact closed':configured?'Control supply incomplete or out of range':'Set a star delay of 3–60 s';
     return {id:part.id,designator:part.designator,active,relay:true,relayState:stage,timerStartedAt,nextTimerAt,state};
   }
   if(definition.proximitySwitch){
     const {positive,negative,output,supply,maximumDistanceMm}=definition.proximitySwitch;
     const powered=hasSupply(part,positive,negative,supply,true);
     const present=String(part.properties?.detected??'false')==='true';
     const distance=Number(part.properties?.targetDistanceMm??definition.fields.targetDistanceMm.default);
     const inRange=Number.isFinite(distance)&&distance>=0&&distance<=maximumDistanceMm;
     const supplyReturn=terminal(negative),outputNode=terminal(output);
     const shorted=supplyReturn!==undefined&&outputNode===supplyReturn;
     const active=powered&&present&&inRange&&!shorted;
     const state=!powered?'DC supply incomplete or out of range':shorted?'Output shorted to return':
       active?'PNP output on':present?'Target outside operating distance':'Target absent';
     return {id:part.id,designator:part.designator,active,relay:true,state};
   }
   if(definition.reversingStarter){
     const {controlSupply,commandVoltage}=definition.reversingStarter;
     const powered=hasSupply(part,'control-a1','control-a2',controlSupply,true);
     const forward=powered&&hasSupply(part,'control-in1','control-a2',commandVoltage,true);
     const reverse=powered&&hasSupply(part,'control-in2','control-a2',commandVoltage,true);
     const phases=['power-l1','power-l2','power-l3'].map(terminal);
     const lineReady=new Set(phases).size===3&&phases.every(net=>net!==undefined)&&doc.parts.filter(phaseSupplyEnabled).some(source=>{
       const nets=[0,1,2].map(index=>terminals.get(source.id+':'+index));
       return phases.every(net=>nets.includes(net));
     });
     const fault=powered&&String(part.properties?.faultPresent)==='true';
     const now=timerClock?.nowSeconds??0,previous=timerClock?.starters?.get(part.id);
     const pause=String(part.properties?.restartPause)==='0.5'?0.5:0.1;
     const running=previous?.direction;
     const keepRunning=(running==='forward'&&forward)||(running==='reverse'&&reverse);
     const stoppedAt=running&&!keepRunning?now+pause:previous?.stoppedAt??0;
     const ready=powered&&lineReady&&!fault;
     const direction=ready?(keepRunning?running:now>=stoppedAt?(forward?'forward':reverse?'reverse':null):null):null;
     const waiting=ready&&!direction&&(forward||reverse)&&stoppedAt>now;
     const active=Boolean(direction);
     const state=fault?'Simulated fault':!powered?'Control supply incomplete or out of range':!lineReady?'Three-phase input incomplete':
       direction==='forward'?'Forward · IN1':direction==='reverse'?'Reverse · IN2':waiting?'Restart pause · outputs open':'Ready · stopped';
     return {id:part.id,designator:part.designator,active,relay:true,relayState:fault?'fault':direction??'off',state,
       starterState:{direction,stoppedAt:ready?stoppedAt:0},nextTimerAt:waiting?stoppedAt:undefined};
   }
   if(definition.modelId==='eplan-wired-relay'||definition.modelId==='powerlab-wired-contactor'){
     const [a1,a2]=definition.coilTerminals,mode=definition.coilMode;
     const nominal=Number(part.properties?.coilVoltageV??definition.fields.coilVoltageV?.default);
     const supply=definition.coilSupply??{minimumVoltageV:nominal,maximumVoltageV:nominal};
     const active=(mode!=='AC'&&hasSupply(part,a1,a2,supply,true))||
       (mode!=='DC'&&hasSupply(part,a1,a2,supply,false,true,definition.coilFrequencyHz));
     return {id:part.id,designator:part.designator,active,relay:true,state:active?'Energized':'Released'};
   }
   if(definition.modelId==='powerlab-phase-relay'){
     const phases=['l1','l2','l3'].map(terminal);
     const active=phases.every(net=>net!==undefined)&&new Set(phases).size===3&&doc.parts.filter(phaseSupplyEnabled).some(source=>{
       const incoming=[0,1,2].map(i=>terminals.get(source.id+':'+i));
       const phaseOrder=phases.map(net=>incoming.indexOf(net)),[a,b,c]=phaseOrder;
       const key=phaseVoltageKey(source),v=Number(source.properties?.[key]??sourceParts[source.type].fields[key].default);
       return a>=0&&b===(a+1)%3&&c===(a+2)%3&&v>=definition.phaseRating.min&&v<=definition.phaseRating.max;
     });
     return {id:part.id,designator:part.designator,active,relay:true,state:active?'Phase sequence accepted':'Phase sequence, supply or voltage invalid'};
   }
   if(definition.modelId==='simulator-omron-g5v1'){
     const [a,b]=['2','9'].map(terminal);
     const {voltage,resistance}=definition.coilRating;
     const result={id:part.id,designator:part.designator,relay:true};
     const activeBefore=relayStates?.get(part.id)===true;
     const biases=a===undefined||b===undefined||a===b?[]:supplies.filter(s=>s.dc&&
       ((a===s.positive&&b===s.negative)||(a===s.negative&&b===s.positive)));
     const bias=biases.length===1?Math.abs(biases[0].value):0;
     if(bias>2*voltage)return {...result,active:false,state:'Coil voltage outside modeled range'};
     const unwired=a===undefined&&b===undefined;
     const active=unwired?relayEnergized(part.properties):bias>=(activeBefore?0.1:0.8)*voltage;
     const coilCurrentA=bias/resistance;
     return {...result,active,coilCurrentA,state:(active?'Energized · COM–NO':'Released · COM–NC')+
       (bias?' · '+Number((coilCurrentA*1000).toPrecision(4))+' mA coil':'')};
   }
   if(definition.modelId==='sps-wired-contactor'){
     const [positive,negative]=definition.coilTerminals;
     const active=hasSupply(part,positive,negative,definition.coilSupply,true);
     if(definition.changeoverReadout)return {id:part.id,designator:part.designator,active,relay:true,
       state:active?'Energized · 11–14 closed':'Released · 11–12 closed'};
     return {id:part.id,designator:part.designator,active,relay:true,state:active?'Energized · main and NO contacts closed':
     definition.switchedContacts.released.length?'Released · NC contact closed':'Released · contacts open'};
   }
   if(valve||isRelay(part)||indicator||solenoid){
     const [a1,a2]=indicator?(definition.indicatorTerminals??['t1','t2']):valve?.coil??['a1','a2'];
     const relay=isRelay(part);
     const a=terminal(a1),b=terminal(a2);
     const ratingKey=solenoid?'nominalVoltageV':indicator?'ratedVoltageV':'coilVoltageV',dcKey=indicator?'dc':'coilDc';
     const rating=Number(part.properties?.[ratingKey]??definition.fields[ratingKey].default);
     const dc=String(part.properties?.[dcKey]??definition.fields[dcKey]?.default??Boolean(definition.indicatorTerminals))==='true';
     const attached=supplies.filter(s=>[a,b].some(net=>net!==undefined&&(net===s.positive||net===s.negative)));
     const supply=attached.length===1?attached[0]:null;
     const acrossCoil=supply&&a!==undefined&&b!==undefined&&a!==b&&
       ((a===supply.positive&&b===supply.negative)||(a===supply.negative&&b===supply.positive));
     const coilPowered=Boolean(acrossCoil&&(solenoid||interfaceRelay||dc===supply.dc)&&Number.isFinite(rating)&&rating>0&&Math.abs(Math.abs(supply.value)-rating)<=rating*1e-6);
     if(solenoid){
       const wired=a!==undefined||b!==undefined;
       const active=wired?coilPowered:relayEnergized(part.properties);
       const stroke=Number(part.properties?.strokeMm??definition.fields.strokeMm.default);
       const spring=String(part.properties?.returnSpring??definition.fields.returnSpring.default)==='true';
       const state=active?(Number.isFinite(stroke)&&stroke>0?`Extended · ${stroke} mm`:'Extended · stroke unset'):spring?'Retracted':'Hold';
       return {id:part.id,designator:part.designator,active,state};
     }
     if(indicator){
       const active=coilPowered&&(!dc||(supply.value>0?a===supply.positive:a===supply.negative));
       return {id:part.id,designator:part.designator,active,state:active?'Lit':rating>0?'Off':'Set rated voltage'};
     }
     if(relay){
       if(interfaceRelay){
         const active=a!==undefined||b!==undefined?coilPowered:relayEnergized(part.properties);
         return {id:part.id,designator:part.designator,active,relay,state:active?'Energized · NO contacts closed':'Released · NC contacts closed'};
       }
       const active=attached.length||definition.switchedContacts?coilPowered:relayEnergized(part.properties);
       if(definition.switchedContacts)return {id:part.id,designator:part.designator,active,relay,state:active?'Energized · main poles closed':'Released · main poles open'};
       return {id:part.id,designator:part.designator,active,relay,state:active?'Energized 11↔14':'Released 11↔12'};
     }
     const active=coilPowered;
     const routes=(active?valve.energized:valve.released).map(pair=>pair.map(id=>id.slice(5)).join('↔'));
     return {id:part.id,designator:part.designator,active,state:(active?'Energized':'Released')+' '+routes.join(', ')};
   }
   function energized(positive,common){
     const a=terminal(positive),b=terminal(common);
     if(a===undefined||b===undefined||a===b)return false;
     const attached=supplies.filter(s=>[a,b].some(net=>net===s.positive||net===s.negative));
     return attached.length===1&&attached[0].dc&&attached[0].value===24&&a===attached[0].positive&&b===attached[0].negative;
   }
   let state='UNPOWERED';
   if(energized('x10-1','x10-2')){
     const high=Array.from({length:8},(_,channel)=>channel).filter(channel=>{
       const connector=channel<4?'x10':'x11';
       return energized(connector+'-'+(channel%4+4),connector+'-3');
     });
     state=high.length?high.map(channel=>'I'+channel).join(', '):'None';
   }
   return {designator:part.designator,state};
 });
}
