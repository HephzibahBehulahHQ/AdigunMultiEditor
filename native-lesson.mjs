// Editable ideal DC example using the existing native R/V/G definitions and terminals.
// Matches the native basic-component regression: no replacement catalog or solver.
export const nativeLesson = {
 title: 'Native DC loop — 5 V and 100 Ω',
 pages: [{
  name: 'DC loop',
  parts: [
   {id:'lesson-R1',type:'R',designator:'R1',value:'100 Ω',x:-160,y:0,r:0},
   {id:'lesson-V1',type:'V',designator:'V1',value:'5 V',x:160,y:0,r:0},
   {id:'lesson-G1',type:'G',designator:'G1',value:'',x:-160,y:160,r:0}
  ],
  wires: [
   {id:'lesson-hot',a:{part:'lesson-R1',pin:1},b:{part:'lesson-V1',pin:0},via:[],bend:false},
   {id:'lesson-source-return',a:{part:'lesson-V1',pin:1},b:{part:'lesson-G1',pin:0},via:[{x:220,y:140}],bend:false},
   {id:'lesson-load-return',a:{part:'lesson-R1',pin:0},b:{part:'lesson-G1',pin:0},via:[{x:-220,y:140}],bend:false}
  ]
 }]
};
export const nativeLessonRoute = '#studio?circuit=' + encodeURIComponent(JSON.stringify(nativeLesson));
