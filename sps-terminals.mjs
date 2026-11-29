// AdigunSPs 5c5426cc350900e8fae6dc468343de4f4e9b5781
// Source catalog: src/electrical.js. Original geometry: src/electrical-ui.js.
const records=[
 ['3209510','PT 2,5','Feed-through terminals','X',[
   'M4 22H31 M31 12h34v20H31z M38 22H58 M65 22H92',
   [['PT 2,5',48,9],['24 A',48,28]],[],120/88,22,[[-60,0],[60,0]]
 ],'feed-through-terminal-block-pt-25-3209510'],
 ['3209536','PT 2,5-PE','Protective-earth terminals','XPE',[
   'M5 22H31 M31 10h34v24H31z M65 22H91 M48 34V38 M39 38H57 M42 41H54 M45 44H51',
   [['PE',48,25]],[],120/86,22,[[-60,0],[60,0]]
 ],'ground-terminal-block-pt-25-pe-3209536'],
 ['3209549','PT 2,5-TWIN','Multi-conductor terminals','X',[
   'M9 5H87Q90 5 90 8V36Q90 39 87 39H9Q6 39 6 36V8Q6 5 9 5Z M50 22H78 M50 12V32 M18 12H50 M18 32H50',
   [],[[18,12,3,'currentColor'],[18,32,3,'currentColor'],[78,22,3,'currentColor']],2,22,[[-60,-20],[-60,20],[60,0]]
 ],'multi-conductor-terminal-block-pt-25-twin-3209549'],
 ['3209578','PT 2,5-QUATTRO','Multi-conductor terminals','X',[
   'M11 5H85Q88 5 88 8V36Q88 39 85 39H11Q8 39 8 36V8Q8 5 11 5Z M21 23H75 M21 23V32 M39 23V32 M57 23V32 M75 23V32',
   [['PT 2,5-QUATTRO',48,15]],[[21,32,2,'currentColor'],[39,32,2,'currentColor'],[57,32,2,'currentColor'],[75,32,2,'currentColor']],
   20/9,32,[[-60,0],[-20,0],[20,0],[60,0]]
 ],'multi-conductor-terminal-block-pt-25-quattro-3209578']
];
export const spsTerminals=records.map(([model,name,family,prefix,[path,labels,circles,scale,centerY,pinPoints],url])=>({
 id:'sps:phoenix-contact:'+model,
 source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',
 discipline:'Electrical',category:'Terminals and wiring',family,manufacturer:'Phoenix Contact',
 model,short:model,prefix,caption:'Phoenix Contact '+name+' · '+model,
 package:name,pins:pinPoints.map((_,i)=>String(i+1)),pinPoints,
 modelId:'ideal-terminal-block',wiring:[pinPoints.map((_,i)=>i)],
 path,labels,circles,transform:'scale('+scale+') translate(-48 '+(-centerY)+')',
 previewBounds:'-96 -65 192 130',
 specifications:model==='3209536'?{}:{nominalVoltage:{value:800,unit:'V'},nominalCurrent:{value:24,unit:'A'}},
 datasheet:'https://www.phoenixcontact.com/en-us/products/'+url
}));
