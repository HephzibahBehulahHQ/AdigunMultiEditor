import assert from 'node:assert/strict';
import test from 'node:test';
import {conductiveGroups,importCircuit,nets,normalizeCircuit,parts,pinOffsets,sourceParts} from '../circuit.mjs';
import {readSpsElectricalProject} from '../sps-project-import.mjs';
import {readSimulatorSchematic} from '../simulator-project-import.mjs';
import {linkedSimulationCircuit} from '../linked-simulation.mjs';
import {collectWiringNets} from '../wiring-reference.mjs';
import {validateSchematic} from '../circuit-validation.mjs';
import {dcSimulationSupport,evaluateControl,isDcSource,evaluateMotors,solveAcSweep,solveDC,solveRlcTransient} from '../simulation.mjs';

const wire=(id,a,aPin,b,bPin)=>({id,a:{part:a,pin:aPin},b:{part:b,pin:bPin}});
const makePart=(id,type,properties={})=>({id,type,designator:id.toUpperCase(),value:parts[type][1],properties});

test('compact Eplan LAPP cables retain separate conductors and their documented earth terminals',()=>{
  for(const [code,count] of [['1119504',4],['1120360',4],['1120307',3]]){
    const type='eplan:lapp-'+code,source=sourceParts[type];
    assert.deepEqual(source.terminals.slice(-2).map(terminal=>terminal.id),['a-PE','b-PE']);
    assert.deepEqual(conductiveGroups(makePart('w',type)),Array.from({length:count},(_,i)=>[i*2,i*2+1]));
    for(const field of ['route','lengthAssumption','comment'])assert.ok(source.fields[field]);
  }
});

test('Simulator imports use native part identities and map logical EEPROM, IR and SPI terminals',()=>{
  const devices=[
    ['active.24lc02b-ip','simulator:microchip.24lc02b-i-p',{GND:3,SDA:4,SCL:5,WP:6,VCC:7}],
    ['sensor.vishay-tsop38438','simulator:vishay.tsop38438',{OUT:0,GND:1,VCC:2}],
    ['active.atmega328p-ir-decoder','simulator:active.atmega328p-ir-decoder',
      {INT0:3,TX:2,MCU_RESET_N:0,GND:7,AGND:21,VCC:6,AVCC:19}],
    ['active.atmega328p-spi-display','simulator:active.atmega328p-spi-display',
      {SCK:18,MOSI:16,CS:15,MCU_RESET_N:0,GND:7,AGND:21,VCC:6,AVCC:19,
        BIT0:1,BIT1:2,BIT2:3,BIT3:4,BIT4:5,BIT5:10,BIT6:11,BIT7:12}]
  ];
  for(const [libraryId,type,terminals] of devices){
    const schematic=readSimulatorSchematic({
      schemaVersion:1,metadata:{name:'Terminal mapping'},
      components:[{libraryId,instanceId:'u',reference:'U1',position:{schematic:[0,0]}},
        ...Object.keys(terminals).map((_,i)=>({libraryId:'passive.resistor',instanceId:'r'+i,reference:'R'+i,
          position:{schematic:[240,120*i]}}))],
      nets:Object.keys(terminals).map((name,i)=>({endpoints:['u:'+name,'r'+i+':1']}))
    }).pages[0];
    assert.equal(schematic.parts[0].type,type);
    assert.deepEqual(schematic.wires.map(wire=>wire.a),Object.values(terminals).map(pin=>({part:'u',pin})));
  }
});

test('compact Eplan variants retain the declared rail bond and independent motor terminals',()=>{
  const rail=makePart('x1','eplan:phoenix-contact-3212147-rail-view');
  const motor=makePart('m1','eplan:sew-eurodrive-drn132m4-delta-board');
  const breaker=makePart('f1','eplan:siemens-5sy4110-7');
  assert.deepEqual(conductiveGroups(rail),[[0,1],[0,2]]);
  assert.deepEqual(conductiveGroups(motor),[]);
  assert.deepEqual(conductiveGroups(breaker),[]);
});

test('imported AdigunSPs protection devices preserve the saved or signaled open state',()=>{
  const read=(type,properties,active)=>readSpsElectricalProject({electrical:{
    components:[{id:'p',type,reference:'P1',tag:'Protection',x:0,y:0,...properties}],
    inputStates:{Protection:active},wires:[]
  }}).pages[0].parts[0];
  assert.deepEqual(conductiveGroups(read('overloadNC',{tripped:true},false)),[]);
  assert.deepEqual(conductiveGroups(read('overloadNC',{tripped:false},false)),[[0,1]]);
  const relay='siemens3RU21264BC0OverloadRelay';
  assert.notDeepEqual(conductiveGroups(read(relay,{},true)),conductiveGroups(read(relay,{},false)));
  assert.deepEqual(conductiveGroups(read('fuse',{closed:true},true)),[]);
  assert.deepEqual(conductiveGroups(read('fuse',{closed:true},false)),[[0,1]]);
  const breaker='siemensSirius3RV20111JA10';
  assert.equal(read(breaker,{breakerOpen:false},true).properties.switchingStep,'2');
  assert.equal(read(breaker,{breakerOpen:false},false).properties.switchingStep,'1');
});

test('importing the alternate ElectroCAD Siemens breaker preserves manual continuity on all poles',()=>{
  for(const closed of [undefined,false,true]){
    const doc=importCircuit({components:[{
      id:'q1',definitionId:'iec.industrial-miniature-breaker.01',x:0,y:0,reference:'Q1',properties:{closed}
    }],wires:[]});
    const [part]=doc.parts;
    assert.equal(part.type,'electrocad:siemens.5sy6332-7');
    assert.equal(part.properties.knifePosition,closed?'closed':'open');
    assert.deepEqual(conductiveGroups(part),closed?[[0,1],[2,3],[4,5]]:[]);
  }
});

test('imported six-lead motors check winding links, phase sequence and documented SEW ratings',()=>{
  const star=[[3,4],[4,5]],delta=[[3,2],[4,0],[5,1]];
  const read=(type,links,{voltageV=400,frequencyHz=50,order=[0,1,2]}={})=>{
    const motor=makePart('m',type);
    const supply=makePart('feed','sps:supply3phase',{voltageV,frequencyHz});
    return evaluateMotors({parts:[supply,motor],wires:[
      ...order.map((pin,index)=>wire('phase'+index,'feed',pin,'m',index)),
      ...links.map(([a,b],index)=>wire('link'+index,'m',a,'m',b))
    ]})[0];
  };
  const sewSmall='autocad:sew-eurodrive-drn63ms4';
  const sewLarge='autocad:sew-eurodrive-drn132m4';
  const nominal=read(sewSmall,star);
  assert.equal(nominal.currentA,0.405);
  assert.equal(nominal.speedRpm,1380);
  const reversed=read(sewLarge,delta,{order:[2,1,0]});
  assert.equal(reversed.direction,'Reverse');
  assert.equal(reversed.speedRpm,-1468);
  assert.equal(reversed.currentA,15.2);
  assert.equal(reversed.feeds[0].source,'feed:2');
  assert.equal(read(sewLarge,star).currentA,undefined);
  assert.match(read(sewLarge,star).state,/690 V/);
  assert.match(read(sewLarge,star,{voltageV:690}).state,/matched/);
  assert.match(read(sewSmall,star,{frequencyHz:60}).state,/Outside/);
  assert.match(read(sewSmall,[]).state,/open/);
  assert.match(read(sewSmall,star,{order:[0,0,2]}).state,/invalid/);
  for(const type of ['sps:wegW22XBCMotor','sps:wegW22IE2Motor']){
    assert.equal(read(type,star).direction,'Forward');
    assert.equal(read(type,delta,{order:[2,1,0]}).direction,'Reverse');
    assert.match(read(type,[[3,4]]).state,/invalid/);
  }
});
test('classic SM 1221 inputs require their own group common and a powered compatible CPU',()=>{
  const cpu=makePart('cpu','autocad:siemens-6es7212-1ae40-0xb0');
  const channels=sourceParts[cpu.type].plcChannels;
  const supply={...makePart('v','V'),value:'24 V'};
  const pinIndex=(part,terminal)=>sourceParts[part.type].terminals.findIndex(pin=>pin.id===terminal);
  const power=[wire('p','v',0,'cpu',pinIndex(cpu,channels.powerPositivePin)),
    wire('n','v',1,'cpu',pinIndex(cpu,channels.powerNegativePin))];
  for(const [suffix,count] of [['1bf32',8],['1bh32',16]]){
    const module=makePart('di','autocad:siemens-6es7221-'+suffix+'-0xb0',{backplaneCpu:'id:cpu'});
    const spec=sourceParts[module.type].inputModule;
    assert.equal(Object.keys(spec.channels.inputPins).length,count);
    for(const [channel,pin] of Object.entries(spec.channels.inputPins)){
      const group=spec.inputGroups.find(group=>group.inputs.includes(pin));
      const other=spec.inputGroups.find(candidate=>candidate!==group);
      for(const polarity of [0,1]){
        const signal=wire('signal','v',polarity,'di',pinIndex(module,pin));
        const common=terminal=>wire('common','v',1-polarity,'di',pinIndex(module,terminal));
        const read=(wires,controller=cpu)=>evaluateControl({parts:[supply,controller,module],wires})
          .find(result=>result.id==='di');
        const result=read([...power,signal,common(group.common)]);
        assert.ok(result.active);
        assert.deepEqual(Object.keys(result.inputs).filter(key=>result.inputs[key]),[channel]);
        assert.equal(read([...power,signal,common(other.common)]).inputs[channel],false);
        assert.equal(read([signal,common(group.common)]).active,false);
        assert.equal(read([...power,signal,common(group.common)],{...cpu,type:'autocad:siemens-6es7211-1ae40-0xb0'}).active,false);
      }
    }
  }
});
test('SM 1223 reads isolated inputs and sources only forced outputs on a valid field supply',()=>{
  const cpu=makePart('cpu','autocad:siemens-6es7214-1ag40-0xb0');
  const type='electrocad:siemens.sm1223.6es7223-1bh32-0xb0';
  const {inputModule,outputModule,terminals}=sourceParts[type];
  const cpuPins=sourceParts[cpu.type].terminals;
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const modulePin=id=>terminals.findIndex(pin=>pin.id===id);
  const cpuPin=id=>cpuPins.findIndex(pin=>pin.id===id);
  const parts=[{...makePart('v','V'),value:'24 V'},cpu,makePart('g','G'),
    {...makePart('load','R'),value:'100 Ω'}];
  const busPower=[wire('cpu-l','v',0,'cpu',cpuPin(powerPositivePin)),
    wire('cpu-m','v',1,'cpu',cpuPin(powerNegativePin)),wire('ground','v',1,'g',0)];
  const fieldPower=[wire('field-l','v',0,'io',modulePin(outputModule.supplyPositive)),
    wire('field-m','v',1,'io',modulePin(outputModule.supplyNegative))];
  for(let i=0;i<8;i++){
    const input='I'+i,output='Q'+i,inputPin=inputModule.channels.inputPins[input];
    const common=inputModule.inputGroups.find(group=>group.inputs.includes(inputPin)).common;
    const module=makePart('io',type,{backplaneCpu:'id:cpu',['force'+output]:'true'});
    const field=[wire('input','v',0,'io',modulePin(inputPin)),wire('common','v',1,'io',modulePin(common)),
      wire('out','io',modulePin(outputModule.outputPins[output]),'load',0),wire('return','load',1,'v',1)];
    const doc={parts:[...parts,module],wires:[...busPower,...fieldPower,...field]};
    const result=evaluateControl(doc).find(item=>item.id==='io');
    assert.deepEqual(Object.keys(result.inputs).filter(channel=>result.inputs[channel]),[input]);
    assert.deepEqual(Object.keys(result.outputs).filter(channel=>result.outputs[channel]),[output]);
    near(solveDC(doc,new Map([['io',result.relayState]])).find(item=>item.id==='load').voltage,24,output);
    doc.wires=doc.wires.filter(connection=>connection.id!=='input');
    doc.wires.push(wire('feedback','io',modulePin(outputModule.outputPins[output]),'io',modulePin(inputPin)));
    assert.equal(evaluateControl(doc).find(item=>item.id==='io').inputs[input],true);
    doc.wires=[...busPower,...field];
    const unpowered=evaluateControl(doc).find(item=>item.id==='io');
    assert.equal(unpowered.inputs[input],true);
    assert.equal(unpowered.outputs[output],false);
  }
});
test('SM 1222 forces the documented output and keeps relay commons isolated',()=>{
  const cpu=makePart('cpu','autocad:siemens-6es7214-1ag40-0xb0');
  const cpuChannels=sourceParts[cpu.type].plcChannels;
  const pinIndex=(part,terminal)=>sourceParts[part.type].terminals.findIndex(pin=>pin.id===terminal);
  const busPower=[wire('cpu-l','v',0,'cpu',pinIndex(cpu,cpuChannels.powerPositivePin)),
    wire('cpu-m','v',1,'cpu',pinIndex(cpu,cpuChannels.powerNegativePin)),wire('ground','v',1,'g',0)];
  for(const [suffix,relay,count] of [['1hf32',true,8],['1bh32',false,16]]){
    const type='autocad:siemens-6es7222-'+suffix+'-0xb0';
    const {outputPins,commonPins,supplyPositive,supplyNegative}=sourceParts[type].outputModule;
    assert.equal(Object.keys(outputPins).length,count);
    for(const [channel,output] of Object.entries(outputPins)){
      const io=makePart('io',type,{backplaneCpu:'id:cpu',['force'+channel]:'true'});
      const parts=[cpu,io,makePart('g','G'),{...makePart('v','V'),value:'24 V'},
        {...makePart('contact','V'),value:'12 V'},{...makePart('load','R'),value:'100 Ω'}];
      const field=wire('field-l','v',0,'io',pinIndex(io,supplyPositive));
      const fixed=[...busPower,wire('field-m','v',1,'io',pinIndex(io,supplyNegative)),
        wire('contact-return','contact',1,'v',1),wire('return','load',1,'v',1),
        wire('out','io',pinIndex(io,output),'load',0)];
      const contactFeed=terminal=>wire('feed','contact',0,'io',pinIndex(io,terminal));
      const expectedCommon=Number(channel.slice(2))<3?'x10-4':'x11-2';
      if(relay)assert.equal(commonPins[channel],expectedCommon);
      const feed=relay?[contactFeed(expectedCommon)]:[];
      const evaluate=wires=>{
        const doc={parts,wires};
        const result=evaluateControl(doc).find(item=>item.id==='io');
        const voltage=solveDC(doc,new Map([['io',result.relayState]])).find(item=>item.id==='load').voltage;
        return {result,voltage};
      };
      const {result,voltage}=evaluate([...fixed,field,...feed]);
      assert.deepEqual(Object.keys(result.outputs).filter(key=>result.outputs[key]),[channel]);
      near(voltage,relay?12:24,channel);
      near(evaluate([...fixed,...feed]).voltage,0,'Missing module power');
      if(relay)near(evaluate([...fixed,field,contactFeed(expectedCommon==='x10-4'?'x11-2':'x10-4')]).voltage,0,'Wrong group common');
    }
  }
});
test('G2 output groups source from their own field supply or isolated relay common',()=>{
  const cpu=makePart('cpu','sps:siemensS71212CG2');
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const pinIndex=(part,terminal)=>sourceParts[part.type].terminals.findIndex(pin=>pin.id===terminal);
  const power=[wire('cpu-l','v',0,'cpu',pinIndex(cpu,powerPositivePin)),
    wire('cpu-m','v',1,'cpu',pinIndex(cpu,powerNegativePin)),wire('ground','v',1,'g',0)];
  for(const [suffix,relay,count] of [['SM1222G2Relay16',true,16],['SM1222G2Transistor16',false,16],
    ['SM1223G2DI8DQ8',false,8],['SM1223G2DI8Relay8',true,8]]){
    const type='sps:siemens'+suffix,profile=sourceParts[type].outputModule;
    assert.equal(Object.keys(profile.outputPins).length,count);
    for(const [channel,output] of Object.entries(profile.outputPins)){
      const io=makePart('io',type,{backplaneCpu:'id:cpu',['force'+channel]:'true'});
      const [positive,negative]=profile.supplyPins?.[channel]??['X11-1','X11-2'];
      const common=profile.commonPins[channel];
      const parts=[cpu,io,makePart('g','G'),{...makePart('v','V'),value:'24 V'},
        {...makePart('contact','V'),value:'12 V'},{...makePart('load','R'),value:'100 Ω'}];
      const field=wire('field-l','v',0,'io',pinIndex(io,positive));
      const fixed=[...power,wire('field-m','v',1,'io',pinIndex(io,negative)),
        wire('contact-return','contact',1,'v',1),wire('return','load',1,'v',1),
        wire('out','io',pinIndex(io,output),'load',0)];
      const commonAlias=common==='X10-1'?'X10-2':'X11-14';
      const relayFeed=relay?[wire('feed','contact',0,'io',pinIndex(io,commonAlias))]:[];
      const doc={parts,wires:[...fixed,field,...relayFeed]};
      const result=evaluateControl(doc).find(item=>item.id==='io');
      assert.deepEqual(Object.keys(result.outputs).filter(key=>result.outputs[key]),[channel]);
      near(solveDC(doc,new Map([['io',result.relayState]])).find(item=>item.id==='load').voltage,relay?12:24,channel);
      doc.wires=[...fixed,...relayFeed];
      assert.equal(evaluateControl(doc).find(item=>item.id==='io').outputs[channel],false);
    }
  }
});
test('classic and G2 CPUs separate onboard output power from processor power',()=>{
  const variants=[
    ...['1212CG2','1212CG2Relay','1212CG2AcRelay','1214CG2Relay','1214CG2Transistor','1214CG2AcRelay']
      .map(variant=>['sps:siemensS7'+variant,variant.startsWith('1212')?6:10]),
    ...[['11-1ae40',4],['12-1ae40',6],['14-1ag40',10],['11-1he40',4],['12-1he40',6],['14-1hg40',10]]
      .map(([variant,count])=>['autocad:siemens-6es72'+variant+'-0xb0',count])
  ];
  for(const [type,count] of variants){
    const {plcChannels,outputModule,terminals}=sourceParts[type];
    const relay=!outputModule.supplyNegative;
    const ac=type.endsWith('AcRelay');
    const indexOf=id=>terminals.findIndex(pin=>pin.id===id);
    assert.equal(Object.keys(outputModule.outputPins).length,count);
    for(const [channel,output] of Object.entries(outputModule.outputPins)){
      const cpu=makePart('cpu',type,{['force'+channel]:'true'});
      const parts=[cpu,makePart('g','G'),{...makePart('v','V'),value:'24 V'},
        {...makePart('load','R'),value:'100 Ω'}];
      if(ac)parts.push(makePart('ac','sps:singlePhaseSupply'));
      const power=[wire('cpu-l',ac?'ac':'v',0,'cpu',indexOf(plcChannels.powerPositivePin)),
        wire('cpu-m',ac?'ac':'v',1,'cpu',indexOf(plcChannels.powerNegativePin))];
      const classicRelay=relay&&type.startsWith('autocad:');
      const secondBank=type.includes('7212')&&['a.4','a.5'].includes(channel)||
        type.includes('7214')&&['a.5','a.6','a.7','b.0','b.1'].includes(channel);
      const outputPositive=classicRelay?(secondBank?(count===6?'x12-6':'x12-7'):'x12-1'):
        relay?plcChannels.relayCommonPins[1]:outputModule.supplyPositive;
      const outputFeed=[wire('field-l','v',0,'cpu',indexOf(outputPositive))];
      if(!relay)outputFeed.push(wire('field-m','v',1,'cpu',indexOf(outputModule.supplyNegative)));
      const load=[wire('ground','v',1,'g',0),wire('return','load',1,'v',1),
        wire('out','cpu',indexOf(output),'load',0)];
      const doc={parts,wires:[...power,...outputFeed,...load]};
      const result=evaluateControl(doc).find(item=>item.id==='cpu');
      assert.deepEqual(Object.keys(result.outputs).filter(key=>result.outputs[key]),[channel]);
      near(solveDC(doc,new Map([['cpu',result.relayState]])).find(item=>item.id==='load').voltage,24,type+' '+channel);
      if(classicRelay&&count>4){
        const otherCommon=secondBank?'x12-1':count===6?'x12-6':'x12-7';
        doc.wires=[...power,...load,wire('wrong-common','v',0,'cpu',indexOf(otherCommon))];
        near(solveDC(doc,new Map([['cpu',result.relayState]])).find(item=>item.id==='load').voltage,0,type+' isolated common');
      }
      doc.wires=[...outputFeed,...load];
      assert.equal(evaluateControl(doc).find(item=>item.id==='cpu').outputs[channel],false);
      if(!relay){
        doc.wires=[...power,...load];
        const noField=evaluateControl(doc).find(item=>item.id==='cpu');
        assert.equal(noField.active,true);
        assert.equal(noField.outputs[channel],false);
      }
    }
  }
});
function seriesCircuit(device,from,to){
  return {
    parts:[{...makePart('v','V'),value:'5 V'},device,{...makePart('r','R'),value:'10 Ω'},makePart('g','G')],
    wires:[wire('1','v',0,device.id,from),wire('2',device.id,to,'r',0),
      wire('3','r',1,'g',0),wire('4','v',1,'g',0)]
  };
}
function setAc(doc,value='5 V'){
  Object.assign(doc.parts[0],{type:'simulator:power.ac-source',value,properties:{frequencyHz:50}});
}
function near(actual,expected,description){
  assert.ok(Math.abs(actual-expected)<1e-8,description+': expected '+expected+', received '+actual);
}

test('classic CPU analog inputs read direct voltage and DC divider nodes against 2M',()=>{
  const variants=Object.keys(sourceParts).filter(type=>sourceParts[type].onboardAnalogInputs);
  assert.equal(variants.length,6);
  for(const type of variants){
    const cpu=makePart('cpu',type);
    const pin=id=>sourceParts[type].terminals.findIndex(terminal=>terminal.id===id);
    const {plcChannels,onboardAnalogInputs}=sourceParts[type];
    const {pins,common}=onboardAnalogInputs;
    const parts=[cpu,makePart('g','G'),{...makePart('v','V'),value:'24 V'},
      {...makePart('signal','V'),value:'10 V'},...['a','b'].map(id=>({...makePart(id,'R'),value:'10 kΩ'}))];
    const power=[wire('cpu-l','v',0,'cpu',pin(plcChannels.powerPositivePin)),
      wire('cpu-m','v',1,'cpu',pin(plcChannels.powerNegativePin))];
    const direct=[wire('reference','signal',1,'cpu',pin(common)),
      wire('ai0','signal',0,'cpu',pin(pins['AI 0']))];
    const divider=[wire('ground','signal',1,'g',0),wire('power-ground','v',1,'g',0),
      wire('upper','signal',0,'a',0),wire('lower','b',1,'g',0),
      wire('mid-a','a',1,'cpu',pin(pins['AI 1'])),wire('mid-b','b',0,'cpu',pin(pins['AI 1']))];
    const doc={parts,wires:[...power,...direct,...divider]};
    const read=results=>results.find(result=>result.id==='cpu').analogInputs;
    assert.deepEqual(read(evaluateControl(doc))['AI 0'],{voltage:10,raw:27648});
    assert.deepEqual(read(solveDC(doc)),{'AI 0':{voltage:10,raw:27648},'AI 1':{voltage:5,raw:13824}});
    doc.wires=[...direct,...divider];
    assert.equal(read(evaluateControl(doc))['AI 0'].raw,null);
    doc.wires=[...power,wire('reverse-ref','signal',0,'cpu',pin(common)),
      wire('reverse-ai','signal',1,'cpu',pin(pins['AI 0']))];
    assert.deepEqual(read(evaluateControl(doc))['AI 0'],{voltage:-10,raw:null});
    assert.deepEqual(read(evaluateControl(doc))['AI 1'],{voltage:null,raw:null});
  }
});

test('G2 analog voltage modules read signed counts within the configured range',()=>{
  const cpu=makePart('cpu','sps:siemensS71212CG2');
  const pin=(part,id)=>sourceParts[part.type].terminals.findIndex(terminal=>terminal.id===id);
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const power=[wire('cpu-l','v',0,'cpu',pin(cpu,powerPositivePin)),
    wire('cpu-m','v',1,'cpu',pin(cpu,powerNegativePin))];
  const types=Object.keys(sourceParts).filter(type=>Object.keys(sourceParts[type].analogModule?.channels??{}).length);
  assert.equal(types.length,4);
  let channels=0;
  for(const type of types){
    const profile=sourceParts[type].analogModule;
    for(const [channel,{positive,negative,rangeField}] of Object.entries(profile.channels)){
      channels++;
      const io=makePart('io',type,{backplaneCpu:'id:cpu',[rangeField]:'5'});
      const parts=[cpu,io,makePart('g','G'),{...makePart('v','V'),value:'24 V'},
        {...makePart('signal','V'),value:'5 V'}];
      const field=[wire('field-l','v',0,'io',pin(io,profile.powerPositive)),
        wire('field-m','v',1,'io',pin(io,profile.powerNegative))];
      const signal=[wire('plus','signal',1,'io',pin(io,positive)),wire('minus','signal',0,'io',pin(io,negative)),
        wire('ground','signal',1,'g',0),wire('dc-ground','v',1,'g',0)];
      const doc={parts,wires:[...power,...field,...signal]};
      const read=results=>results.find(result=>result.id==='io').analogInputs[channel];
      assert.deepEqual(read(evaluateControl(doc)),{voltage:-5,raw:-27648});
      assert.deepEqual(read(solveDC(doc)),{voltage:-5,raw:-27648});
      io.properties[rangeField]='2.5';
      assert.deepEqual(read(evaluateControl(doc)),{voltage:-5,raw:null});
      io.properties[rangeField]='10';
      assert.deepEqual(read(evaluateControl(doc)),{voltage:-5,raw:-13824});
      doc.wires=[...power,...signal];
      assert.deepEqual(read(evaluateControl(doc)),{voltage:null,raw:null});
      doc.wires=[...field,...signal];
      assert.deepEqual(read(evaluateControl(doc)),{voltage:null,raw:null});
    }
  }
  assert.equal(channels,18);
});

test('G2 analog outputs drive the documented voltage pair only with valid power and command',()=>{
  const cpu=makePart('cpu','sps:siemensS71212CG2');
  const pin=(part,id)=>sourceParts[part.type].terminals.findIndex(terminal=>terminal.id===id);
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const power=[wire('cpu-l','v',0,'cpu',pin(cpu,powerPositivePin)),
    wire('cpu-m','v',1,'cpu',pin(cpu,powerNegativePin)),wire('ground','v',1,'g',0)];
  const types=Object.keys(sourceParts).filter(type=>Object.keys(sourceParts[type].analogModule?.outputs??{}).length);
  assert.equal(types.length,4);
  let channels=0;
  for(const type of types){
    const profile=sourceParts[type].analogModule;
    for(const [channel,{positive,negative}] of Object.entries(profile.outputs)){
      channels++;
      const io=makePart('io',type,{backplaneCpu:'id:cpu',['voltage'+channel]:-5});
      const parts=[cpu,io,makePart('g','G'),{...makePart('v','V'),value:'24 V'},
        {...makePart('load','R'),value:'1 kΩ'}];
      const field=[wire('field-l','v',0,'io',pin(io,profile.powerPositive)),
        wire('field-m','v',1,'io',pin(io,profile.powerNegative))];
      const signal=[wire('plus','io',pin(io,positive),'load',0),wire('minus','io',pin(io,negative),'g',0),
        wire('load-return','load',1,'g',0)];
      const doc={parts,wires:[...power,...field,...signal]};
      const read=()=>evaluateControl(doc).find(result=>result.id==='io').analogOutputs[channel];
      assert.deepEqual(read(),{voltage:-5,raw:-13824});
      near(solveDC(doc).find(result=>result.id==='load').voltage,-5,channel);
      io.properties['voltage'+channel]=10;
      assert.deepEqual(read(),{voltage:10,raw:27648});
      near(solveDC(doc).find(result=>result.id==='load').voltage,10,channel);
      io.properties['voltage'+channel]=11;
      assert.deepEqual(read(),{voltage:null,raw:null});
      io.properties['voltage'+channel]=5;
      doc.wires=[...power,...signal];
      assert.deepEqual(read(),{voltage:null,raw:null});
      near(solveDC(doc).find(result=>result.id==='load').voltage,0,'Unpowered output');
      doc.wires=[...power,...field,...signal,wire('short','load',0,'g',0)];
      assert.deepEqual(read(),{voltage:null,raw:null});
    }
  }
  assert.equal(channels,18);
});

test('G2 analog current outputs drive grounded loads in both current ranges',()=>{
  const cpu=makePart('cpu','sps:siemensS71212CG2');
  const pin=(part,id)=>sourceParts[part.type].terminals.findIndex(terminal=>terminal.id===id);
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const power=[wire('cpu-l','v',0,'cpu',pin(cpu,powerPositivePin)),
    wire('cpu-m','v',1,'cpu',pin(cpu,powerNegativePin)),wire('ground','v',1,'g',0)];
  let channels=0;
  for(const [type,definition] of Object.entries(sourceParts)){
    const profile=definition.analogModule;
    for(const [channel,{positive,negative}] of Object.entries(profile?.outputs??{})){
      channels++;
      const io=makePart('io',type,{backplaneCpu:'id:cpu',['mode'+channel]:'4-20mA',['current'+channel]:12});
      const parts=[cpu,io,makePart('g','G'),{...makePart('v','V'),value:'24 V'},
        {...makePart('load','R'),value:'600 Ω'}];
      const field=[wire('field-l','v',0,'io',pin(io,profile.powerPositive)),
        wire('field-m','v',1,'io',pin(io,profile.powerNegative))];
      const signal=[wire('plus','io',pin(io,positive),'load',0),wire('minus','io',pin(io,negative),'g',0),
        wire('load-return','load',1,'g',0)];
      const doc={parts,wires:[...power,...field,...signal]};
      const read=()=>evaluateControl(doc).find(result=>result.id==='io').analogOutputs[channel];
      assert.deepEqual(read(),{currentMa:12,raw:13824});
      near(solveDC(doc).find(result=>result.id==='load').voltage,7.2,channel);
      if(profile.channels.AI1){
        const input=profile.channels.AI1;
        const feedback={parts:parts.filter(part=>part.id!=='load'),wires:[...power,...field,
          wire('feedback','io',pin(io,positive),'io',pin(io,input.positive)),signal[1],
          wire('reference','io',pin(io,input.negative),'g',0)]};
        io.properties[input.rangeField]='4-20mA';
        const expected={currentMa:12,raw:13824};
        assert.deepEqual(evaluateControl(feedback).find(result=>result.id==='io').analogInputs.AI1,expected);
        assert.deepEqual(solveDC(feedback).find(result=>result.id==='io').analogInputs.AI1,expected);
      }
      io.properties['current'+channel]=2;
      assert.deepEqual(read(),{currentMa:null,raw:null});
      io.properties['mode'+channel]='0-20mA';
      assert.deepEqual(read(),{currentMa:2,raw:2765});
      near(solveDC(doc).find(result=>result.id==='load').voltage,1.2,channel);
      doc.wires=[...power,...signal];
      near(solveDC(doc).find(result=>result.id==='load').voltage,0,'Missing field supply');
    }
  }
  assert.equal(channels,18);
});

test('G2 current inputs load the loop and scale 0–20 mA and 4–20 mA independently',()=>{
  const cpu=makePart('cpu','sps:siemensS71212CG2');
  const pin=(part,id)=>sourceParts[part.type].terminals.findIndex(terminal=>terminal.id===id);
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const power=[wire('cpu-l','v',0,'cpu',pin(cpu,powerPositivePin)),
    wire('cpu-m','v',1,'cpu',pin(cpu,powerNegativePin)),wire('ground','v',1,'g',0)];
  let channels=0;
  for(const [type,definition] of Object.entries(sourceParts)){
    const profile=definition.analogModule;
    for(const [channel,{positive,negative,rangeField}] of Object.entries(profile?.channels??{})){
      channels++;
      const io=makePart('io',type,{backplaneCpu:'id:cpu',[rangeField]:'4-20mA'});
      const loopSupply={...makePart('loop','V'),value:'6.72 V'};
      const parts=[cpu,io,makePart('g','G'),{...makePart('v','V'),value:'24 V'},loopSupply,
        {...makePart('series','R'),value:'280 Ω'}];
      const field=[wire('field-l','v',0,'io',pin(io,profile.powerPositive)),
        wire('field-m','v',1,'io',pin(io,profile.powerNegative))];
      const loop=[wire('feed','loop',0,'series',0),wire('input','series',1,'io',pin(io,positive)),
        wire('reference','io',pin(io,negative),'g',0),wire('return','loop',1,'g',0)];
      const doc={parts,wires:[...power,...field,...loop]};
      const read=()=>solveDC(doc).find(result=>result.id==='io').analogInputs[channel];
      assert.deepEqual(read(),{currentMa:12,raw:13824});
      io.properties[rangeField]='0-20mA';
      assert.deepEqual(read(),{currentMa:12,raw:16589});
      io.properties[rangeField]='4-20mA';
      loopSupply.value='1.12 V';
      assert.deepEqual(read(),{currentMa:2,raw:null});
      doc.wires=[...power,...loop];
      assert.deepEqual(read(),{currentMa:null,raw:null});
    }
  }
  assert.equal(channels,18);
});

test('G2 temperature boards read wired Pt100 and Type K channels',()=>{
  const cpu=makePart('cpu','sps:siemensS71212CG2');
  const pin=(part,id)=>sourceParts[part.type].terminals.findIndex(terminal=>terminal.id===id);
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const power=[wire('cpu-l','v',0,'cpu',pin(cpu,powerPositivePin)),
    wire('cpu-m','v',1,'cpu',pin(cpu,powerNegativePin))];
  for(const [suffix,probe,temperatureC,count] of [
    ['RTD2','pt100-two-lead',-40,2],['TC4','thermocouple-type-k',350,4]
  ]){
    const type='sps:siemensSB1231G2'+suffix;
    const channels=sourceParts[type].thermalModule.channels;
    assert.equal(Object.keys(channels).length,count);
    for(const [channel,{positive,negative,excitationPositive,excitationNegative}] of Object.entries(channels)){
      const io=makePart('io',type,{backplaneCpu:'id:cpu',coldJunctionC:25});
      const sensor=makePart('sensor','electrocad:sensor.'+probe,{temperatureC,referenceJunctionC:25});
      const parts=[cpu,io,sensor,{...makePart('v','V'),value:'24 V'}];
      const sense=[wire('sense+','sensor',pin(sensor,'signal'),'io',pin(io,positive)),
        wire('sense-','sensor',pin(sensor,'common'),'io',pin(io,negative))];
      const excitation=excitationPositive?[wire('drive+','sensor',pin(sensor,'signal'),'io',pin(io,excitationPositive)),
        wire('drive-','sensor',pin(sensor,'common'),'io',pin(io,excitationNegative))]:[];
      const doc={parts,wires:[...power,...sense,...excitation]};
      const read=()=>evaluateControl(doc).find(result=>result.id==='io').temperatureInputs[channel];
      assert.deepEqual(read(),{temperatureC,raw:temperatureC*10});
      io.properties['enabled'+channel]='false';
      assert.equal(read().raw,null);
      io.properties['enabled'+channel]='true';
      doc.wires.pop();
      assert.equal(read().raw,null);
      doc.wires=[...sense,...excitation];
      assert.equal(read().raw,null);
    }
  }
});

test('G2 signal-board push-pull outputs drive both rails and release when unpowered',()=>{
  const cpu=makePart('cpu','sps:siemensS71212CG2');
  const pin=(part,id)=>sourceParts[part.type].terminals.findIndex(terminal=>terminal.id===id);
  const {powerPositivePin,powerNegativePin}=sourceParts[cpu.type].plcChannels;
  const cpuPower=[wire('cpu-l','cpu-supply',0,'cpu',pin(cpu,powerPositivePin)),
    wire('cpu-m','cpu-supply',1,'cpu',pin(cpu,powerNegativePin)),wire('cpu-ground','cpu-supply',1,'g',0)];
  for(const [suffix,volts,count] of [['1222G2DQ8',24,8],['1223G2DI4DQ4',24,4],['1223G2DI4DQ4_5V',5,4]]){
    const type='sps:siemensSB'+suffix;
    const profile=sourceParts[type].outputModule;
    assert.equal(Object.keys(profile.outputPins).length,count);
    for(const [channel,output] of Object.entries(profile.outputPins)){
      const io=makePart('io',type,{backplaneCpu:'id:cpu',['force'+channel]:'true'});
      const field=wire('field-l','field-supply',0,'io',pin(io,'X19-1'));
      const parts=[cpu,io,makePart('g','G'),{...makePart('cpu-supply','V'),value:'24 V'},
        {...makePart('field-supply','V'),value:volts+' V'},
        ...['upper','lower'].map(id=>({...makePart(id,'R'),value:'10 kΩ'}))];
      const fixed=[...cpuPower,wire('field-ground','field-supply',1,'g',0),
        wire('field-m','io',pin(io,'X19-2'),'g',0),wire('pullup','field-supply',0,'upper',0),
        wire('pulldown','lower',1,'g',0),wire('out-up','io',pin(io,output),'upper',1),wire('out-down','io',pin(io,output),'lower',0)];
      const doc={parts,wires:[...fixed,field]};
      const read=()=>{
        const result=evaluateControl(doc).find(item=>item.id==='io');
        return solveDC(doc,new Map([['io',result.relayState]])).find(item=>item.id==='lower').voltage;
      };
      const input=sourceParts[type].inputModule?.channels.inputPins.I1;
      if(input)doc.wires.push(wire('feedback','io',pin(io,output),'io',pin(io,input)));
      const inputOn=()=>evaluateControl(doc).find(item=>item.id==='io').inputs.I1;
      near(read(),volts,channel+' high');
      if(input)assert.equal(inputOn(),volts===24);
      io.properties['force'+channel]='false';
      near(read(),0,channel+' low');
      if(input)assert.equal(inputOn(),volts===5);
      doc.wires=fixed;
      near(read(),volts/2,channel+' unpowered');
    }
  }
});

test('Siemens star-delta timer switches through a break-before-make interval and resets on power loss',()=>{
  const timer=makePart('t','autocad:siemens-3rp2576-2nw30',{delaySeconds:3});
  const supply={...makePart('v','V'),value:'24 V'},ground=makePart('g','G');
  const loads=['star','delta'].map(id=>({...makePart(id,'R'),value:'1 kΩ'}));
  const feed=wire('timer-l','v',0,'t',0);
  const fixed=[wire('timer-m','t',1,'g',0),wire('source-return','v',1,'g',0),
    wire('common','v',0,'t',2),wire('star','t',3,'star',0),wire('delta','t',4,'delta',0),
    wire('star-return','star',1,'g',0),wire('delta-return','delta',1,'g',0)];
  const doc={parts:[supply,timer,ground,...loads],wires:[...fixed,feed]};
  for(const ac of [false,true]){
    if(ac)setAc(doc,'24 V RMS');
    const clock={started:new Map(),nowSeconds:0};
    const check=(time,stage,star,delta)=>{
      clock.nowSeconds=time;
      const state=evaluateControl(doc,new Map(),clock).find(result=>result.id==='t');
      assert.equal(state.relayState,stage);
      const results=solveDC(doc,new Map([['t',state.relayState]]));
      near(results.find(result=>result.id==='star').voltage,star,stage+' star');
      near(results.find(result=>result.id==='delta').voltage,delta,stage+' delta');
    };
    check(0,'star',24,0);
    check(2.999,'star',24,0);
    check(3,'pause',0,0);
    check(3.049,'pause',0,0);
    check(3.05,'delta',0,24);
    doc.wires=fixed;
    check(4,'off',0,0);
    doc.wires=[...fixed,feed];
    check(5,'star',24,0);
  }
});

test('named PNP proximity sensors drive a PLC input only with a powered in-range target',()=>{
  const cpu=makePart('cpu','autocad:siemens-6es7212-1ae40-0xb0');
  const {powerPositivePin,powerNegativePin,inputPins,inputCommonPins}=sourceParts[cpu.type].plcChannels;
  const pin=(part,id)=>sourceParts[part.type].terminals.findIndex(terminal=>terminal.id===id);
  const rail=[wire('cpu-l','v',0,'cpu',pin(cpu,powerPositivePin)),
    wire('cpu-m','g',0,'cpu',pin(cpu,powerNegativePin)),
    wire('cpu-common','g',0,'cpu',pin(cpu,inputCommonPins[0])),wire('return','v',1,'g',0)];
  for(const [type,maximum] of [['autocad:ifm-ifs204',3.24],['electrocad:omron.e2e-x5mb1d12-m1',4]]){
    const sensor=makePart('s',type,{detected:'true',targetDistanceMm:maximum});
    const supply={...makePart('v','V'),value:'24 V'};
    const {positive,negative,output}=sourceParts[type].proximitySwitch;
    const feed=wire('sensor-l','v',0,'s',pin(sensor,positive));
    const fixed=[...rail,wire('sensor-m','s',pin(sensor,negative),'g',0),
      wire('out','s',pin(sensor,output),'cpu',pin(cpu,inputPins['a.0'])),
      wire('load-l','s',pin(sensor,output),'load',0),wire('load-m','load',1,'g',0)];
    const doc={parts:[sensor,cpu,supply,makePart('g','G'),{...makePart('load','R'),value:'1 kΩ'}],wires:[...fixed,feed]};
    const check=on=>{
      const results=evaluateControl(doc);
      assert.equal(results.find(result=>result.id==='s').active,on);
      assert.equal(results.find(result=>result.id==='cpu').inputs['a.0'],on);
      near(solveDC(doc,new Map([['s',on]])).find(result=>result.id==='load').voltage,on?24:0,type);
    };
    check(true);
    sensor.properties.targetDistanceMm=maximum+0.01;
    check(false);
    sensor.properties.targetDistanceMm=maximum;
    sensor.properties.detected='false';
    check(false);
    sensor.properties.detected='true';
    doc.wires=fixed;
    check(false);
  }
});

test('Siemens 3RM1 keeps the running direction and reverses only after the restart pause',()=>{
  const starter=makePart('starter','autocad:siemens-3rm1201-1aa04');
  const pins=sourceParts[starter.type].terminals;
  const pin=id=>pins.findIndex(terminal=>terminal.id===id);
  const parts=[starter,makePart('line','sps:supply3phase'),makePart('g','G'),{...makePart('control','V'),value:'24 V'}];
  const phaseWires=['l1','l2','l3'].map((name,index)=>wire(name,'line',index,'starter',pin('power-'+name)));
  const probes=['t1','t2','t3'].map((name,index)=>({id:name,a:{part:'starter',pin:pin('power-'+name)},b:{x:40*index,y:100}}));
  const monitor=['signal-out','signal-95','signal-96','signal-98'].map((id,index)=>({
    id,a:{part:'starter',pin:pin(id)},b:{x:40*index,y:120}
  }));
  const a1=wire('a1','control',0,'starter',pin('control-a1'));
  const fixed=[a1,wire('a2','control',1,'starter',pin('control-a2')),...phaseWires,...probes,...monitor];
  const direction1=wire('in1','control',0,'starter',pin('control-in1'));
  const direction2=wire('in2','control',0,'starter',pin('control-in2'));
  const clock={started:new Map(),starters:new Map(),nowSeconds:0};
  const doc={parts,wires:[]};
  function check(now,commands,expected,phaseOrder=[]){
    clock.nowSeconds=now;
    doc.wires=[...fixed,...commands];
    const result=evaluateControl(doc,new Map(),clock).find(item=>item.id==='starter');
    assert.equal(result.relayState,expected);
    const connections=nets(doc,new Map([['starter',result.relayState]]));
    const connected=(a,b)=>connections.get(a)===connections.get(b);
    for(let i=0;i<3;i++){
      assert.equal(phaseWires.find(line=>connected(line.id,probes[i].id))?.id,phaseOrder[i]);
    }
    assert.equal(connected('a1','signal-out'),phaseOrder.length>0);
    assert.equal(connected('signal-95','signal-96'),expected!=='fault');
    assert.equal(connected('signal-95','signal-98'),expected==='fault');
    return result;
  }
  check(0,[direction1,direction2],'forward',['l1','l2','l3']);
  const stopped=check(1,[direction2],'off');
  assert.equal(stopped.nextTimerAt,1.1);
  check(1.09,[direction2],'off');
  check(1.1,[direction2],'reverse',['l3','l2','l1']);
  check(1.2,[direction1,direction2],'reverse',['l3','l2','l1']);
  starter.properties.faultPresent='true';
  check(2,[direction1],'fault');
});

test('fuse states isolate the main terminals and switch any auxiliary alarm',()=>{
  const fuses=Object.entries(sourceParts).filter(([,source])=>source.modelId==='ideal-fuse-link');
  assert.ok(fuses.length>=3677);
  for(const [type,source] of fuses){
    for(const step of ['1','2']){
      const fuse=makePart('f',type,{switchingStep:step});
      const doc=seriesCircuit(fuse,0,1);
      near(solveDC(doc).find(result=>result.id==='r').voltage,step==='1'?5:0,type);
      if(source.fuseIndicator){
        const {common,normallyOpen,normallyClosed}=source.fuseIndicator;
        const closed=step==='1'?normallyClosed:normallyOpen;
        const open=step==='1'?normallyOpen:normallyClosed;
        near(solveDC(seriesCircuit(fuse,common,closed)).find(result=>result.id==='r').voltage,5,type+' indicated');
        near(solveDC(seriesCircuit(fuse,common,open)).find(result=>result.id==='r').voltage,0,type+' isolated');
      }
    }
  }
});

test('ETITEC surge paths stay open in steady state and single paths report RMS rating',()=>{
  const devices=Object.entries(sourceParts).filter(([,source])=>source.surgeDevice);
  assert.equal(devices.length,421);
  const supply={...makePart('v','V'),value:'5 V'},load={...makePart('load','R'),value:'100 Ω'};
  const ground=makePart('g','G');
  for(const [type,source] of devices){
    const surge=makePart('spd',type);
    const line=source.terminals.findIndex(pin=>pin.id.startsWith('power-'));
    const earth=source.terminals.findIndex(pin=>/^pe(?:-|$)/.test(pin.id));
    const doc={parts:[supply,load,ground,surge],wires:[
      wire('load-l','v',0,'load',0),wire('load-n','load',1,'g',0),wire('source-n','v',1,'g',0),
      wire('spd-l','v',0,'spd',line),wire('spd-pe','spd',earth,'g',0)
    ]};
    near(solveDC(doc).find(result=>result.id==='load').voltage,5,type);
    if(!source.surgeDevice.ratedPair)continue;
    const limit=source.surgeDevice.continuousAcVoltage;
    setAc(doc,limit+' V RMS');
    let result=solveDC(doc).find(result=>result.id==='spd');
    assert.equal(result.aboveContinuousRating,false);
    near(result.rmsVoltage,limit,type);
    doc.parts[0].value=(limit+10)*Math.SQRT2+' V';
    result=solveDC(doc).find(result=>result.id==='spd');
    assert.equal(result.aboveContinuousRating,true);
    near(result.rmsVoltage,limit+10,type);
    Object.assign(supply,{type:'V',value:'5 V',properties:{}});
  }
});

test('a three-pole fuse base closes only the socket set to intact',()=>{
  const type=Object.keys(sourceParts).find(id=>sourceParts[id].fuseSocketPairs?.length===3);
  assert.ok(type);
  const holder=makePart('f',type,{fusePole2:'intact',fusePole3:'operated'});
  const pairs=sourceParts[type].fuseSocketPairs;
  for(const [index,[a,b]] of pairs.entries()){
    const doc=seriesCircuit(holder,a,b);
    setAc(doc);
    near(solveDC(doc).find(result=>result.id==='r').voltage,index===1?5:0,type+' pole '+(index+1));
  }
});

test('isolated transformer load is reflected at the primary',()=>{
  const type='autocad:eti-003801001';
  const transformer=makePart('t',type);
  const doc={
    parts:[makePart('v','V'),transformer,{...makePart('r','R'),value:'10 Ω'},
      {...makePart('load','R'),value:'25 Ω'},makePart('g','G')],
    wires:[wire('1','v',0,'r',0),wire('2','r',1,'t',1),wire('3','t',0,'v',1),wire('4','v',1,'g',0),
      wire('5','t',5,'load',0),wire('6','load',1,'t',3)]
  };
  setAc(doc,'230 V RMS');
  const ratio=24/230,reflected=25/ratio**2;
  const sweep=solveAcSweep(doc,{start:10,stop:100,count:3});
  for(const sample of sweep.find(trace=>trace.id==='load').samples){
    near(sample.voltage,24*reflected/(10+reflected),type);
  }
  assert.equal(sweep.filter(trace=>trace.id==='t').length,2);
});

test('AC solves peak and RMS sources on a common basis and references sweep phase to the selected source',()=>{
  const type='simulator:power.ac-source';
  const doc={parts:[
    {...makePart('a',type),value:'10 V RMS'},
    {...makePart('b',type),value:String(-10*Math.SQRT2)+' V'},
    {...makePart('load','R'),value:'100 Ω'},makePart('g','G')
  ],wires:[wire('1','a',0,'b',1),wire('2','b',0,'load',0),wire('3','load',1,'a',1),wire('4','a',1,'g',0)]};
  near(solveDC(doc).find(result=>result.id==='load').voltage,0,'opposing equal sources');
  doc.parts[0].value='5 V RMS';
  const sweep=solveAcSweep(doc,{start:10,stop:100,count:2,referenceId:'b'});
  for(const sample of sweep.find(trace=>trace.id==='load').samples){
    near(sample.voltage,5,'RMS load magnitude');
    near(sample.phase,0,'load phase relative to the negative source');
    near(sample.gainDb,20*Math.log10(0.5),'gain relative to source RMS');
  }
});

test('imported Eplan meters measure the wired series current and parallel voltage',()=>{
  const doc={parts:[{...makePart('v','V'),value:'5 V'},makePart('a','eplan:symbol:ammeter'),
    makePart('meter','eplan:symbol:voltmeter'),{...makePart('r','R'),value:'100 Ω'},makePart('g','G')],wires:[
    wire('feed','v',0,'a',0),wire('series','a',1,'r',0),wire('return','v',1,'r',1),
    wire('ground','v',1,'g',0),wire('sense+','meter',0,'r',0),wire('sense-','meter',1,'r',1)
  ]};
  const result=()=>new Map(solveDC(doc).map(item=>[item.id,item]));
  near(result().get('a').currentA,0.05,'DC ammeter');
  near(result().get('meter').voltage,5,'DC voltmeter');
  setAc(doc,'5 V RMS');
  near(result().get('a').currentA,0.05,'AC ammeter');
  near(result().get('meter').voltage,5,'AC voltmeter');
  const trace=solveAcSweep(doc,{start:10,stop:50,count:2}).find(item=>item.id==='a');
  assert.equal(trace.measurement,'current');
  assert.ok(trace.samples.every(sample=>Math.abs(sample.currentA-0.05)<1e-10&&sample.gainDb===undefined));
  doc.wires=doc.wires.filter(w=>w.id!=='feed');
  assert.equal(result().get('a').state,'Connect the ammeter in series');
});

test('imported Eplan bridge rectifies either input polarity using its source terminal order',()=>{
  const bridge={...makePart('bridge','eplan:symbol:bridge-rectifier'),value:'0.7 V'};
  const doc={parts:[{...makePart('v','V'),value:'5 V'},bridge,{...makePart('load','R'),value:'100 Ω'},makePart('g','G')],wires:[
    wire('feed','v',0,'bridge',0),wire('return','v',1,'bridge',1),
    wire('positive','bridge',2,'load',0),wire('negative','bridge',3,'load',1),wire('ground','v',1,'g',0)
  ]};
  const load=()=>solveDC(doc).find(result=>result.id==='load');
  const expected=(5-2*0.7)*100/(100+2*0.001);
  near(load().voltage,expected,'forward DC input');
  doc.parts[0].value='-5 V';
  near(load().voltage,expected,'reversed DC input');
  bridge.value='0.5 V';
  near(load().voltage,4*100/(100+2*0.001),'edited forward drop');
  bridge.value='0.7 V';
  setAc(doc,'5 V');
  const waveform=load();
  near(waveform.peak,expected,'full-wave peak');
  assert.ok(waveform.average>1.8&&waveform.average<2.1);
});

test('winding-only XGL models preserve DC resistance and reject AC extrapolation',()=>{
  const type='coilcraft.xgl5020-500mec';
  assert.equal(dcSimulationSupport({type}),'supported');
  const doc=seriesCircuit(makePart('l',type),0,1);
  const resistance=10.00065,tau=0.05e-6/resistance;
  near(solveDC(doc).find(result=>result.id==='l').currentA,5/resistance,type);
  const trace=solveRlcTransient(doc,4*tau).find(result=>result.id==='l');
  near(trace.samples.at(-1).currentA,5/resistance*(1-(1+4/240)**-240),type+' transient');
  setAc(doc);
  assert.throws(()=>solveDC(doc),/No frequency-dependent AC model/);
});
test('Simulator XGL imports select the source impedance or winding model and retain pin order',()=>{
  for(const [libraryId,model] of [['coilcraft.xgl5020-821mec','simulator-xgl-impedance'],
    ['coilcraft.xgl5020-500mec','simulator-xgl-winding']]){
    const schematic=readSimulatorSchematic({
      schemaVersion:1,metadata:{name:'Winding model'},
      components:[
        {libraryId,instanceId:'l',reference:'L1',position:{schematic:[0,0]}},
        {libraryId:'passive.resistor',instanceId:'r',reference:'R1',position:{schematic:[240,0]}}
      ],
      nets:[{endpoints:['l:1','r:2']},{endpoints:['l:2','r:1']}],
      schematicWires:[{id:'route',from:'l:2',to:'r:1',waypoints:[[80,40],[160,40]]}]
    }).pages[0];
    assert.equal(schematic.parts[0].type,libraryId);
    assert.equal(sourceParts[schematic.parts[0].type].modelId,model);
    assert.deepEqual(schematic.wires.map(wire=>[wire.a,wire.b]),[
      [{part:'l',pin:0},{part:'r',pin:1}],[{part:'l',pin:1},{part:'r',pin:0}]
    ]);
    assert.deepEqual(schematic.wires[1].via,[{x:80,y:40},{x:160,y:40}]);
  }
});
test('Simulator branches retain shared junctions and documented conductor appearance',()=>{
  const sizeMm2=Math.PI/4*(.127*92**((36-16)/39))**2;
  const sheet=readSimulatorSchematic({
    schemaVersion:1,metadata:{name:'Wired branch'},palette:{colors:{wire:'#224466'}},
    components:['r','s','t'].map((instanceId,i)=>({libraryId:'passive.resistor',instanceId,reference:instanceId.toUpperCase(),
      position:{schematic:[i*200,0]}})),
    nets:[{endpoints:['r:2','s:1','t:1'],connections:[['r:2','s:1'],['r:2','t:1']]}],
    schematicWires:[
      {id:'trunk',from:'r:2',to:'s:1',waypoints:[[150,10]],appearance:{color:'#ff8800',sizeMm2,gaugeAwg:16}},
      {id:'branch',from:'t:1',to:null,end:[150,10],waypoints:[]}
    ],
    schematicJunctions:[{id:'J1',point:[150,10],wires:['trunk','branch'],bridges:[['r:2','t:1']]}]
  }).pages[0];
  const {wires}=sheet,[branch,trunk]=wires;
  assert.equal(wires.length,2);
  assert.deepEqual(trunk.via,[{x:160,y:20,j:'source-junction:J1'}]);
  assert.deepEqual(branch.b,trunk.via[0]);
  assert.deepEqual(branch.style,{color:'#224466'});
  assert.deepEqual(trunk.style,{color:'#ff8800',width:1.5+Math.log10(1+sizeMm2)*1.5});
  assert.deepEqual(trunk.sourceConductor,{sizeMm2,gaugeAwg:16});
  const [net]=collectWiringNets(sheet,{nets,sourceParts});
  assert.deepEqual(net.conductors,[{wireId:trunk.id,sizeMm2,gaugeAwg:16,color:'#ff8800'}]);
  assert.equal(net.junctions.length,1);
  assert.deepEqual(net.looseEnds,[]);
});
test('AdigunSPs imports the saved manual states of normally-open and normally-closed contacts',()=>{
  const read=(type,active)=>readSpsElectricalProject({electrical:{
    components:[{id:'p',type,reference:'P1',tag:'Guard',x:0,y:0}],
    inputStates:{Guard:active},wires:[]
  }}).pages[0].parts[0];
  for(const [type,active,closed] of [['limitSwitchNO',true,true],['limitSwitchNO',false,false],
    ['temperatureSwitchNC',true,false],['temperatureSwitchNC',false,true]]){
    const part=read(type,active);
    assert.equal(part.properties.switchingStep,active?'2':'1');
    assert.deepEqual(conductiveGroups(part),closed?[[0,1]]:[]);
  }
});
test('AdigunSPs auxiliary contacts follow the imported coil in a wired circuit',()=>{
  const components=[
    ['s','supply24vdc','PS1'],['k','relayCoil','K1'],['no','auxiliaryNO','K1.1',' k1 '],
    ['nc','auxiliaryNC','K1.2','K1'],['l1','pilotLamp','H1'],['l2','pilotLamp','H2']
  ].map(([id,type,reference,coilRef],i)=>({id,type,reference,coilRef,x:i*200,y:0}));
  const wires=[
    ['s','+','k','A1'],['s','−','k','A2'],['s','+','no','13'],['no','14','l1','X1'],
    ['l1','X2','s','−'],['s','+','nc','21'],['nc','22','l2','X1'],['l2','X2','s','−']
  ].map(([a,ap,b,bp],i)=>({id:'w'+i,from:{componentId:a,terminal:ap},to:{componentId:b,terminal:bp}}));
  const read=wires=>readSpsElectricalProject({electrical:{components,wires}}).pages[0];
  const circuit=read(wires);
  assert.deepEqual(circuit.parts.slice(2,4).map(part=>part.properties.linkedCoilId),['k','k']);
  const check=(circuit,expected)=>{
    const results=evaluateControl(circuit);
    assert.deepEqual(['k','l1','l2'].map(id=>results.find(result=>result.id===id).active),expected);
  };
  check(circuit,[true,true,false]);
  check(read(wires.slice(1)),[false,false,true]);
});
test('linked sheet simulation scopes auxiliary coil references to their source sheet',()=>{
  const supply=makePart('s','sps:supply24vdc');
  const coil=makePart('k','sps:relayCoil');
  const contact=makePart('no','sps:auxiliaryNO',{linkedCoilId:'k'});
  const lamp=makePart('h','sps:pilotLamp');
  const continuation=(id,link,part,pin)=>({id,a:{part,pin},b:{x:200,y:40},
    continuations:[{id:link,name:link,side:'b',direction:'right'}]});
  const sheets=[
    {name:'Controls',parts:[supply,coil,contact],wires:[
      wire('wp','s',0,'k',0),wire('wn','s',1,'k',1),wire('wc','s',0,'no',0),
      continuation('feed','Feed','no',1),continuation('common','Return','s',1)
    ]},
    {name:'Load',parts:[lamp,makePart('k','sps:relayCoil')],wires:[
      continuation('feed','Feed','h',0),continuation('common','Return','h',1)
    ]}
  ];
  for(const index of [0,1]){
    const circuit=linkedSimulationCircuit(sheets,index);
    const remoteCoilId=circuit.parts.find(part=>part.designator.endsWith('/ K')&&part.type==='sps:relayCoil')?.id;
    const linkedContact=circuit.parts.find(part=>part.type==='sps:auxiliaryNO');
    assert.equal(linkedContact.properties.linkedCoilId,index===0?'k':remoteCoilId);
    const results=evaluateControl(circuit);
    assert.ok(results.find(result=>result.designator==='H'||result.designator==='Load / H').active);
  }
  assert.equal(contact.properties.linkedCoilId,'k');
});
test('wiring reports include fixed terminal and cable links while keeping breaker poles out',()=>{
  const terminal=makePart('x','sps:phoenix-contact:3209549');
  const cable=makePart('w','eplan:lapp-1119504');
  const breaker=makePart('q','powerlab:schneider-electric:gv3p13',{knifePosition:'closed'});
  const wires=[...Array.from({length:3},(_,pin)=>({id:'x'+pin,a:{part:'x',pin},b:{x:0,y:pin*20}})),
    ...Array.from({length:4},(_,pin)=>({id:'w'+pin,a:{part:'w',pin},b:{x:100,y:pin*20}})),
    ...Array.from({length:2},(_,pin)=>({id:'q'+pin,a:{part:'q',pin},b:{x:200,y:pin*20}}))];
  const report=()=>collectWiringNets({parts:[terminal,cable,breaker],wires},{nets,sourceParts}).map(net=>net.wireIds);
  const expected=[['x0','x1','x2'],['w0','w1'],['w2','w3'],['q0'],['q1']];
  assert.deepEqual(report(),expected);
  breaker.properties.knifePosition='open';
  assert.deepEqual(report(),expected);
});
test('wiring reports follow documented mating contacts without joining connector poles',()=>{
  const models=[
    ['eplan:wago-770-102_041-000',[[0,1,2],[3,4,5]]],
    ['eplan:wago-2091-1102',[[0,1],[2,3]]],
    ['simulator:schmalztech.st-0603-4',Array.from({length:8},(_,i)=>[i*2,i*2+1])]
  ];
  for(const [type,groups] of models){
    const connector=makePart('x',type);
    const wires=sourceParts[type].terminals.map((_,pin)=>({id:String(pin),a:{part:'x',pin},b:{x:200,y:pin*20}}));
    const report=collectWiringNets({parts:[connector],wires},{nets,sourceParts});
    assert.deepEqual(report.map(net=>net.wireIds),groups.map(group=>group.map(String)),type);
  }
});
test('schematic validation accepts cleared optional dial settings and still checks populated values',()=>{
  const breaker=makePart('q','powerlab:schneider-electric:gv3p13',{thermalSettingA:''});
  const coil=makePart('k','sps:relayCoil',{ratedVoltageV:''});
  const errors=()=>validateSchematic({parts:[breaker,coil].map((part,i)=>({...part,x:i*200,y:0})),wires:[]},
    {nets,normalizeCircuit,pinOffsets,sourceParts,isDcSource}).filter(item=>item.severity==='Error').map(item=>item.ids);
  assert.deepEqual(errors(),[['k']]);
  breaker.properties.thermalSettingA='14';
  coil.properties.ratedVoltageV='24';
  assert.deepEqual(errors(),[['q']]);
  breaker.properties.thermalSettingA='10.5';
  assert.deepEqual(errors(),[]);
});
