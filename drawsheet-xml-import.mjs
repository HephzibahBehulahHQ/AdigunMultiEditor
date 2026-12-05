const stencil='drawsheet:stencil-general:';
const shapes=new Map([
 ['rectangle','rectangle'],['ellipse','ellipse'],['rhombus','diamond'],
 ['cylinder','cylinder'],['cylinder2','cylinder']
]);

export function readDrawSheetXml(source){
 if(source.length>8_000_000||/<!DOCTYPE|<!ENTITY/i.test(source))throw Error('Choose a DrawSheet XML file without a document type, up to 8 MB.');
 const root=new DOMParser().parseFromString(source,'application/xml').documentElement;
 const models=root.localName==='mxfile'?[...root.children]:root.localName==='mxGraphModel'?[root]:[];
 if(!models.length||models.length>100)throw Error('Expected DrawSheet XML with 1 to 100 pages.');
 const pages=models.map((entry,index)=>{
   const model=entry.localName==='diagram'?entry.firstElementChild:entry;
   const graph=model?.querySelector(':scope > root');
   const fail=message=>{throw Error((entry.getAttribute('name')||'Page '+(index+1))+': '+message)};
   if(model?.localName!=='mxGraphModel'||!graph)fail('Expected an uncompressed mxGraphModel.');
   const cells=new Map(),layers=[],parts=[],wires=[],vertices=new Map();
   for(const cell of graph.children){
     const id=cell.getAttribute('id');
     if(cell.localName!=='mxCell'||!id||cells.has(id))fail('Unsupported cell wrapper or duplicate ID.');
     cells.set(id,cell);
   }
   const rootCells=[...cells.values()].filter(cell=>!cell.hasAttribute('parent'));
   if(rootCells.length!==1)fail('Expected one graph root.');
   const rootId=rootCells[0].getAttribute('id');
   for(const [id,cell] of cells){
     if(cell.getAttribute('parent')===rootId&&cell.getAttribute('vertex')!=='1'&&cell.getAttribute('edge')!=='1'){
       layers.push({id,name:cell.getAttribute('value')||'Default',hidden:cell.getAttribute('visible')==='0'});
     }
   }
   const layerIds=new Set(layers.map(layer=>layer.id));
   const styles=cell=>new Map((cell.getAttribute('style')||'').split(';').filter(token=>token.includes('=')).map(token=>{
     const separator=token.indexOf('=');return [token.slice(0,separator),token.slice(separator+1)];
   }));
   const number=(node,name,fallback=0)=>{
     const val=node.hasAttribute(name)?Number(node.getAttribute(name)):fallback;
     if(!Number.isFinite(val))fail('Invalid '+name+' coordinate.');
     return val;
   };
   for(const [id,cell] of cells){
     if(id===rootId||layerIds.has(id)||cell.getAttribute('edge')==='1')continue;
     if(cell.getAttribute('vertex')!=='1'||!layerIds.has(cell.getAttribute('parent')))fail('Only top-level flowchart shapes are supported.');
     const style=styles(cell),bare=(cell.getAttribute('style')||'').split(';')[0];
     const shape=style.get('shape')||(['ellipse','rhombus','cylinder','cylinder2'].includes(bare)?bare:'rectangle');
     const kind=shape==='rectangle'&&style.get('rounded')==='1'?'rounded-rectangle':shapes.get(shape);
     if(!kind||(bare&&!bare.includes('=')&&!shapes.has(bare))||style.has('image')||style.get('html')==='1'||style.get('sketch')==='1')
       fail('Unsupported shape or rich text in cell '+id+'.');
     const bounds=cell.querySelector(':scope > mxGeometry');
     if(!bounds||bounds.getAttribute('relative')==='1')fail('Expected absolute shape geometry.');
     const width=number(bounds,'width'),height=number(bounds,'height');
     if(width<=0||height<=0)fail('Expected a positive shape size.');
     const x=number(bounds,'x')+width/2,y=number(bounds,'y')+height/2;
     const rotation=Number(style.get('rotation')||0);
     if(!Number.isFinite(rotation)||rotation%90)fail('Only right-angle rotations are supported.');
     const properties={Caption:cell.getAttribute('value')||''};
     for(const [key,field] of [['fillColor','Fill color'],['strokeColor','Line color'],['fontColor','Text color']]){
       const value=style.get(key);
       if(/^(?:#[0-9a-f]{6}|none)$/i.test(value??''))properties[field]=value;
     }
     const part={id,type:stencil+kind,x,y,r:rotation,fx:style.get('flipH')==='1'?-1:1,fy:style.get('flipV')==='1'?-1:1,
       designator:'',value:'',layerId:cell.getAttribute('parent'),properties};
     parts.push(part);vertices.set(id,part);
   }
   for(const [id,cell] of cells){
     if(cell.getAttribute('edge')!=='1')continue;
     const a=vertices.get(cell.getAttribute('source')),b=vertices.get(cell.getAttribute('target'));
     if(!a||!b||a===b||!layerIds.has(cell.getAttribute('parent')))fail('Only connectors between supported shapes are accepted.');
     const style=styles(cell),bounds=cell.querySelector(':scope > mxGeometry');
     if(style.get('curved')==='1'||style.get('html')==='1')fail('Curved connectors and rich text are unsupported.');
     const via=[...(bounds?.querySelectorAll(':scope > Array[as="points"] > mxPoint')??[])].map(point=>({x:number(point,'x'),y:number(point,'y')}));
     const terminal=(part,target)=>{
       const angle=part.r*Math.PI/180,dx=target.x-part.x,dy=target.y-part.y;
       const x=(dx*Math.cos(angle)+dy*Math.sin(angle))*part.fx;
       const y=(-dx*Math.sin(angle)+dy*Math.cos(angle))*part.fy;
       return Math.abs(x)>=Math.abs(y)?(x>=0?1:3):(y>=0?2:0);
     };
     const caption=cell.getAttribute('value');
     wires.push({id,a:{part:a.id,pin:terminal(a,via[0]??b)},b:{part:b.id,pin:terminal(b,via.at(-1)??a)},
       via,layerId:cell.getAttribute('parent'),style:{...(style.get('endArrow')!=='none'?{relationship:'uml25-object-flow'}:{}),
         ...(style.get('dashed')==='1'?{pattern:'Dashed'}:{}),...(caption?{caption}:{})}});
   }
   return {parts,wires,layers};
 });
 return {title:root.getAttribute('name')||'Imported DrawSheet',pages};
}
