// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Entity-relationship wire presets.
const rows=[
 ["Untitled Relation","plain","",""],
 ["Mandatory Participation (0:1)","plain","","1"],
 ["Mandatory Participation (0:N)","plain","","N"],
 ["Mandatory Participation (M:N)","plain","M","N"],
 ["Optional Participation (0:1)","dashed","","1"],
 ["Optional Participation (0:N)","dashed","","N"],
 ["Optional Participation (M:N)","dashed","M","N"],
 ["Recursive Relationship (0:1)","double","","1"],
 ["Recursive Relationship (0:N)","double","","N"],
 ["Recursive Relationship (M:N)","double","M","N"],
 ["0 to Many Optional","crow","","ERzeroToMany"],
 ["1 to Many","crow","","ERoneToMany"],
 ["1 Mandatory","crow","","ERmandOne"],
 ["1 to 1","crow","ERmandOne","ERmandOne"],
 ["1","crow","","ERone"],
 ["0 to 1","crow","","ERzeroToOne"],
 ["Many","crow","","ERmany"],
 ["Many to Many","crow","ERmany","ERmany"],
 ["1 Optional to Many Optional","crow","ERzeroToOne","ERzeroToMany"],
 ["1 Mandatory to Many Optional","crow","ERmandOne","ERzeroToMany"],
 ["1 Mandatory to 1 Optional","crow","ERmandOne","ERzeroToOne"],
 ["1 Mandatory to Many Mandatory","crow","ERmandOne","ERoneToMany"],
 ["1 Optional to Many Mandatory","crow","ERzeroToOne","ERoneToMany"],
 ["Many Mandatory to Many Mandatory","crow","ERoneToMany","ERoneToMany"],
 ["Many Optional to Many Mandatory","crow","ERzeroToMany","ERoneToMany"],
 ["Many Optional to Many Optional","crow","ERzeroToMany","ERzeroToMany"]
];
export const entityConnectors=Object.fromEntries(rows.map(([name,notation,start,end])=>{
 const key='er:'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
 const style={dashed:notation==='dashed'?'1':'0',double:notation==='double',
  startArrow:notation==='crow'?start:start&&'er-label-'+start,
  endArrow:notation==='crow'?end:end&&'er-label-'+end,
  startSize:18,endSize:18};
 return [key,{name,category:'Entity relationships',style}];
}));
