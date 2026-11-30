const containerTypes=new Set(['container','vertical-container','horizontal-container']
 .map(name=>'drawsheet:stencil-general:'+name));
export const isContainer=part=>containerTypes.has(part?.type);

export function containerMembers(parts,selected){
 const children=new Map();
 const containers=new Set(parts.filter(isContainer).map(p=>p.id));
 for(const p of parts){
  if(!containers.has(p.containerId))continue;
  if(!children.has(p.containerId))children.set(p.containerId,[]);
  children.get(p.containerId).push(p.id);
 }
 const members=new Set(selected);
 for(const id of members)for(const child of children.get(id)??[])members.add(child);
 return members;
}

export function assignContainer(parts,part){
 const excluded=containerMembers(parts,[part.id]);
 const parent=orderedContainers(parts).findLast(candidate=>!excluded.has(candidate.id)&&
  Math.abs(part.x-candidate.x)<=100&&Math.abs(part.y-candidate.y)<=100);
 if(parent)part.containerId=parent.id;
 else delete part.containerId;
}

export function orderedContainers(parts){
 const byId=new Map(parts.map(p=>[p.id,p]));
 const depth=part=>{
  const seen=new Set([part.id]);
  let parent=byId.get(part.containerId);
  while(parent&&!seen.has(parent.id)){seen.add(parent.id);parent=byId.get(parent.containerId);}
  return seen.size;
 };
 return parts.filter(isContainer).map(part=>({part,depth:depth(part)}))
  .sort((a,b)=>a.depth-b.depth)
  .map(({part})=>part);
}
