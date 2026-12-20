// Product-local browser records: the caller must supply provider-confirmed live authority.
const uuid=value=>typeof value==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value);
const accepted=key=>typeof key==='string'&&(key==='adigun-multi-editor:recent-projects'||key==='adigun-multi-editor:scratchpad'||key==='adigunmultieditor:plugins'||/^adigun-circuit:[A-Za-z0-9_-]{1,120}$/.test(key));
export function createOwnerBrowserStore({authority,storage=localStorage}){
 const initial=authority(),owner=initial.owner,epoch=initial.epoch;
 if(!uuid(owner)||!initial.allowed)throw Error('VERIFIED_OWNER_REQUIRED');
 const prefix='hb-multieditor-owner-v1:'+owner+':';
 const guard=()=>{const now=authority();if(!now.allowed||now.owner!==owner||now.epoch!==epoch)throw Error('STALE_WORKSPACE_AUTHORITY');};
 const keyOf=key=>{if(!accepted(key))throw Error('UNKNOWN_PROJECT_RECORD');return prefix+key;};
 return Object.freeze({owner,epoch,read(key){guard();return storage.getItem(keyOf(key));},write(key,value){guard();if(typeof value!=='string')throw Error('SERIALIZED_RECORD_REQUIRED');const scoped=keyOf(key);storage.setItem(scoped,value);guard();if(storage.getItem(scoped)!==value)throw Error('BROWSER_SAVE_NOT_ACKNOWLEDGED');},remove(key){guard();storage.removeItem(keyOf(key));},keys(){guard();return Object.keys(storage).filter(key=>key.startsWith(prefix)&&accepted(key.slice(prefix.length))).map(key=>key.slice(prefix.length));}});
}
