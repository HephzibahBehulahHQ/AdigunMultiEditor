import {processBarType,processBarBounds} from './drawsheet-process-bar.mjs';

const containerTypes=new Set(['container','vertical-container','horizontal-container']
 .map(name=>'drawsheet:stencil-general:'+name).concat(processBarType,'drawsheet:stencil-general-text:advanced-container'));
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
 const parent=orderedContainers(parts).findLast(candidate=>{
  if(excluded.has(candidate.id))return false;
  const {width,height}=candidate.type===processBarType?processBarBounds:{width:200,height:200};
  const rotated=(candidate.r??0)%180!==0;
  return Math.abs(part.x-candidate.x)<=(rotated?height:width)/2&&Math.abs(part.y-candidate.y)<=(rotated?width:height)/2;
 });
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
