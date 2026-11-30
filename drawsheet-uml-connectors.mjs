// UML 2.5 connector presets from DrawSheet workspace/editor.js at 986aa7e.
const presets=[
 ['interface-generalization','Interface Generalization','interfaceOval','','Interface1, Interface2...'],
 ['required-interface','Required Interface','interfaceSocket','','Interface1'],
 ['port-with-provided-interface','Port with provided interface','umlPort','interfaceOval',''],
 ['port-with-required-interface','Port with required interface','umlPort','interfaceSocket',''],
 ['object-flow','Object Flow','','umlOpen','']
];
export const umlConnectors=Object.fromEntries(presets.map(([id,name,start,end,caption])=>[
 'uml25-'+id,{name,caption,category:'UML 2.5',width:1,style:{startArrow:start,endArrow:end}}
]));
