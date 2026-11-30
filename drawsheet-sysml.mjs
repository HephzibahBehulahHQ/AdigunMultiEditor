// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · SysML / Model Elements.
const fields = [['Fill color','#ffffff'],['Line color','#000000'],['Text color','#000000']];
const outline = [
  ['path',{d:'M0 40H135L150 55V80H0Z M135 40V55H150',fill:'Fill color',stroke:'Line color'}],
  ['text',{x:10,y:64,'font-size':12,fill:'Text color'},{field:'Note text'}],
  ['path',{d:'M60 40L20 0 M120 40L180 0',fill:'none',stroke:'Line color','stroke-dasharray':'3 3'}]
];

export const sysmlNoteRows = [
  ['comment','Comment','sysml model element comment','Comment text'],
  ['constraint-note','Constraint Note','sysml model element constraint note','{C1: {L1} E1.x > E2.y}']
].map(([key,name,tags,label])=>[
  key,name,tags,null,null,180,80,[[20/180,0],[1,0]],[...fields,['Note text',label]],outline
]);

export const sysmlNoteConnectors = Object.fromEntries(['Left','Right'].map(side=>[
  'sysml-note-'+side.toLowerCase(),
  {name:side+' Association',category:'SysML Note',color:'#000000',width:1,style:{dashed:'1',dashPattern:'3 3'}}
]));
