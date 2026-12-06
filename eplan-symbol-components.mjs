import {engineeringSymbols} from './eplan-engineering-symbols.mjs';

const categories={
 power:['Electrical','Power equipment','PS'],
 switching:['Electrical','Switches & Pushbuttons','S'],
 motors:['Electrical','Motors','M'],
 instrumentation:['Electrical','Meters & sensors','B'],
 building:['Electrical','Building systems','E'],
 protection:['Electrical','Protection','Q'],
 automation:['PLC','Automation interfaces','U'],
 industrial:['Electrical','Industrial control','U'],
 connections:['Electrical','Wiring & Cables','X']
};
const conductorGroups={
 'busbar-four-taps':[[0,1,2,3]],
 'connector-two-pole':[[0,1],[2,3]],
 'connector-l-n-pe':[[0,1],[2,3],[4,5]],
 'cable-four-core-shield':[[0,1],[2,3],[4,5],[6,7],[8,9]],
 'plug-two-pole':[[0,1],[2,3]],
 'socket-two-pole':[[0,1],[2,3]]
};
// Each blade index refers to a line in the original symbol artwork.
const switchProfiles={
 'nc-contact':{closed:true,blades:[[1,4,-4]],removeWhenOpen:[3],poles:[[0,1]]},
 'emergency-stop-nc':{closed:true,blades:[[1,5,2]],removeWhenOpen:[5],poles:[[0,1]]},
 'limit-switch-nc':{closed:true,blades:[[1,5,4]],removeWhenOpen:[5],poles:[[0,1]]},
 'pushbutton-no':{blades:[[4,5,6,-5,6]],poles:[[0,1]]},
 'measurement-disconnect-terminal':{blades:[[2,7,0]],poles:[[0,1]]},
 'wall-switch-single-pole':{blades:[[3,7,0]],poles:[[0,1]]},
 'circuit-breaker':{blades:[[2,7,0]],poles:[[0,1]]},
 'mcb-single-pole':{blades:[[6,7,0]],poles:[[0,1]]},
 'mccb-three-pole':{blades:[[6,7,-18],[15,7,0],[24,7,18]],poles:[[0,1],[2,3],[4,5]]},
 'rcd-two-pole':{blades:[[2,11,-8],[5,11,8]],poles:[[0,2],[1,3]]},
 'rcbo-two-pole':{blades:[[2,7,-8],[7,7,8]],poles:[[0,1],[2,3]]},
 'isolator-three-pole-pe':{blades:[[2,8,-12],[7,8,-4],[12,8,4]],poles:[[0,3],[1,4],[2,5]],permanent:[[6,7]]},
 'motor-protection-three-pole':{blades:[[7,7,-12],[17,7,0],[27,7,12]],poles:[[0,3],[1,4],[2,5]]}
};
const separation=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
const coordinate=n=>Number(n.toFixed(2));
const path=(a,b)=>`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`;
const outline={fill:'none',stroke:'currentColor','stroke-width':2};

function coilModel(symbol,artwork,variant){
 if(symbol.id!=='relay-spdt'&&symbol.id!=='contactor-three-pole')return undefined;
 const relay=symbol.id==='relay-spdt';
 return {
   modelId:'eplan-wired-relay',coilMode:'DC',coilTerminals:['A1','A2'],
   switchedContacts:relay?{released:[[2,3]],energized:[[2,4]]}:{released:[],energized:[[0,3],[1,4],[2,5]]},
   artwork:relay?variant([[9,10,-12]]):artwork,
   energizedArtwork:relay?variant([[9,10,12]]):variant([[2,7,-16],[7,7,-4],[12,7,8]]),
   field:{type:'number',label:'Nominal DC coil voltage (V)',default:24,min:0.1},
   documentation:'Ideal voltage-operated DC coil. The specified nominal voltage operates the contacts. Coil current, timing and contact ratings are outside this model.'
 };
}

function bladeArtwork(symbol,artwork,scaled,blades,remove=[]){
 const copy=artwork.slice();
 for(const [index,x,y,fromX,fromY] of blades){
   const original=symbol.artwork[index].from;
   const start=fromX===undefined?original:{x:fromX,y:fromY};
   copy[index]=['path',{...outline,d:path(scaled(start),scaled({x,y}))}];
 }
 return copy.filter((_,index)=>!remove.includes(index));
}

function switchModel(symbol,artwork,variant){
 if(symbol.id==='selector-changeover')return {
   modelId:'ideal-terminal-block',wiring:[],switchingSequence:[[[0,1]],[[0,2]]],
   switchingArtwork:[variant([[2,7,-10]]),variant([[2,7,10]])],
   field:{type:'choice',label:'Selector position',default:'1',choices:{1:'11–12',2:'11–14'}},
   documentation:'Ideal manual changeover. Only the selected throw conducts.'
 };
 const profile=switchProfiles[symbol.id];
 if(!profile)return undefined;
 const {closed,blades,removeWhenOpen,poles,permanent}=profile;
 return {
   modelId:'ideal-terminal-block',wiring:permanent??[],switchingSequence:closed?[poles,[]]:[[],poles],
   switchingArtwork:closed?[variant(blades,removeWhenOpen),artwork]:[artwork,variant(blades)],
   field:{type:'choice',label:'Contact position',default:'1',choices:closed?{1:'Closed',2:'Open'}:{1:'Open',2:'Closed'}},
   documentation:'Ideal manual contact continuity. Trip curves, timing and contact ratings are outside this model.'
 };
}

export function registerEplanSymbols(parts,sourceParts,snap){
 for(const symbol of engineeringSymbols){
   const type='eplan:symbol:'+symbol.id;
   const [discipline,category,prefix]=categories[symbol.category];
   const centers=symbol.pins.map(pin=>pin.position);
   const smallest=Math.min(...centers.flatMap((first,index)=>centers.slice(index+1).map(second=>separation(first,second))));
   const scale=centers.length===2?120/smallest:Math.max(120/Math.max(symbol.width,symbol.height),20/smallest);
   const scaled=({x,y})=>[coordinate(x*scale),coordinate(y*scale)];
   const leads=centers.map(scaled),points=leads.map(point=>point.map(snap));
   const artwork=symbol.artwork.map(shape=>{
     if(shape.kind==='line')return ['path',{...outline,d:path(scaled(shape.from),scaled(shape.to))}];
     const [cx,cy]=scaled(shape.center);
     return ['circle',{...outline,cx,cy,r:coordinate(shape.radiusMm*scale)}];
   });
   for(const [index,point] of points.entries()){
     const end=leads[index];
     if(end[0]!==point[0]||end[1]!==point[1])artwork.push(['path',{d:path(end,point)}]);
   }
   const mechanical=symbol.connectionClass==='mechanical',wiring=conductorGroups[symbol.id];
   const variant=(blades,remove)=>bladeArtwork(symbol,artwork,scaled,blades,remove);
   const {field:switchingStep,documentation:switchDocumentation,...switching}=switchModel(symbol,artwork,variant)??{};
   const {field:coilVoltageV,documentation:coilDocumentation,...coil}=coilModel(symbol,artwork,variant)??{};
   const battery=symbol.id==='battery',bridge=symbol.id==='bridge-rectifier';
   const value=battery?'12 V':bridge?'0.7 V':'';
   const meter=symbol.id==='voltmeter'?'voltage':symbol.id==='ammeter'?'current':undefined;
   const width=Math.ceil(symbol.width*scale)+32,height=Math.ceil(symbol.height*scale)+32;
   sourceParts[type]={
     source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline,category,
     family:'Engineering symbols',model:symbol.name,short:symbol.name.split(' ').slice(0,3).join(' '),prefix,
     pins:symbol.pins.map(pin=>pin.id),
     terminals:symbol.pins.map(({id,kind})=>({id,label:id,kind,direction:'bidirectional'})),
     artwork,previewBounds:`${-width/2} ${-height/2} ${width} ${height}`,
     ...(mechanical?{logical:true,mechanical:true}:{}),
     ...(wiring?{wiring,modelId:'ideal-terminal-block'}:{}),
     ...(battery?{modelId:'sps-dc-supply'}:{}),
     ...(bridge?{modelId:'simulator-diode-bridge'}:{}),
     ...(meter?{modelId:meter==='voltage'?'simulator-dc-voltmeter':'eplan-ideal-ammeter'}:{}),
     ...switching,
     ...coil,
     fields:{
       marking:{type:'string',label:'Marking',default:'',maximumLength:40},
       notes:{type:'string',label:'Engineering notes',default:'',maximumLength:200},
       ...(switchingStep?{switchingStep}:{}),
       ...(coilVoltageV?{coilVoltageV}:{})
     },
     documentation:mechanical?'Mechanical engineering symbol with no electrical terminals.':
       wiring?'Ideal continuity between the mapped conductor terminals.':
       battery?'Ideal DC source. Set the voltage in Value.':
       bridge?'Full-wave rectifier using the original AC1, AC2, positive and negative terminals. Set the forward voltage drop per diode in Value.':
       meter==='voltage'?'Ideal voltage probe. Connect in parallel to measure AC or DC voltage.':
       meter==='current'?'Ideal zero-burden current probe. Connect in series to measure AC or DC current.':
       (switchDocumentation??coilDocumentation??'Source engineering symbol with wireable terminals. Use it for schematic drafting.')
   };
   parts[type]=[symbol.name,value,'',points];
 }
}
