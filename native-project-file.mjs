// Native project JSON only. No browser-storage fallback and no account/network request.
export async function saveNativeProjectFile(project,{isCurrent=()=>true,picker=globalThis.showSaveFilePicker?.bind(globalThis),download}={}){
 if(!isCurrent())throw Error('STALE_WORKSPACE_AUTHORITY');
 if(!project||typeof project.title!=='string'||!project.title.trim()||!Array.isArray(project.pages)||!project.pages.length)throw Error('NAMED_NATIVE_PROJECT_REQUIRED');
 const text=JSON.stringify(project,null,2),name=project.title.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g,'-').slice(0,100)+'.json';
 if(!picker){if(typeof download!=='function')throw Error('FILE_DOWNLOAD_UNAVAILABLE');if(!isCurrent())throw Error('STALE_WORKSPACE_AUTHORITY');download(new Blob([text],{type:'application/json'}),name);return {status:'download-requested',name};}
 let writer;
 try{
  // Invoke directly in the initiating user gesture, before the first await.
  const handle=await picker({suggestedName:name,types:[{description:'MultiEditor native project JSON',accept:{'application/json':['.json']}}]});
  if(!isCurrent())throw Error('STALE_WORKSPACE_AUTHORITY');writer=await handle.createWritable();
  if(!isCurrent())throw Error('STALE_WORKSPACE_AUTHORITY');await writer.write(text);
  if(!isCurrent())throw Error('STALE_WORKSPACE_AUTHORITY');await writer.close();writer=null;
  if(!isCurrent())throw Error('STALE_WORKSPACE_AUTHORITY');return {status:'saved',name};
 }catch(error){await writer?.abort?.().catch(()=>{});if(error?.name==='AbortError')return {status:'cancelled'};throw error;}
}
