import {nets} from './circuit.mjs';

const multipliers={p:1e-12,n:1e-9,u:1e-6,'µ':1e-6,'μ':1e-6,m:1e-3,k:1e3,K:1e3,M:1e6,G:1e9};
function valueOf(part){
 const match=String(part.value).trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*([pnuµμmkKMG]?)\s*(?:Ω|ohms?|V|F|H)?$/i);
 if(!match||(match[2]&&!Object.hasOwn(multipliers,match[2])))throw Error('Invalid value for '+part.designator);
 const value=Number(match[1])*(multipliers[match[2]]??1);
 if(!Number.isFinite(value)||(part.type==='R'&&value<=0))throw Error('Invalid value for '+part.designator);
 return value;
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

export function solveDC(doc){
 const unsupported=doc.parts.find(p=>!['R','V','C','L','G'].includes(p.type));
 if(unsupported)throw Error('DC mode does not support '+unsupported.designator);
 const wireNets=nets(doc), terminals=new Map();
 const terminalKey=(p,i)=>p+':'+i;
 for(const wire of doc.wires)for(const end of [wire.a,wire.b]){
   if(end.part)terminals.set(terminalKey(end.part,end.pin),'wire:'+wireNets.get(wire.id));
 }
 const terminal=(p,i)=>terminals.get(terminalKey(p.id,i))||'terminal:'+terminalKey(p.id,i);
 const grounds=new Set(doc.parts.filter(p=>p.type==='G').map(p=>terminal(p,0)));
 if(!grounds.size)throw Error('Place a ground to run DC analysis');
 const elements=doc.parts.filter(p=>p.type!=='G').map(p=>({p,a:terminal(p,0),b:terminal(p,1)}));
 if(!elements.length)throw Error('Place circuit components to run DC analysis');
 const nodeIds=[...new Set(elements.flatMap(({a,b})=>[a,b]))].filter(id=>!grounds.has(id));
 const indices=new Map(nodeIds.map((id,index)=>[id,index]));
 const sources=elements.filter(({p})=>p.type==='V'||p.type==='L');
 const size=nodeIds.length+sources.length;
 const matrix=Array.from({length:size},()=>new Float64Array(size+1));
 const add=(row,col,value)=>{if(row!==undefined&&col!==undefined)matrix[row][col]+=value};
 for(const {p,a,b} of elements){
   if(p.type!=='R')continue;
   const x=indices.get(a),y=indices.get(b),g=1/valueOf(p);
   add(x,x,g);add(y,y,g);add(x,y,-g);add(y,x,-g);
 }
 sources.forEach(({p,a,b},i)=>{
   const x=indices.get(a),y=indices.get(b),branch=nodeIds.length+i;
   add(x,branch,1);add(branch,x,1);add(y,branch,-1);add(branch,y,-1);
   add(branch,size,p.type==='V'?valueOf(p):0);
 });
 const result=solve(matrix);
 const voltage=id=>grounds.has(id)?0:result[indices.get(id)];
 return elements.map(({p,a,b})=>({designator:p.designator,voltage:voltage(a)-voltage(b)}));
}
