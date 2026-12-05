const endSignature=0x06054b50,centralSignature=0x02014b50,localSignature=0x04034b50;
const decoder=new TextDecoder('utf-8',{fatal:true});

export function readDiagramZip(buffer){
 const view=new DataView(buffer);
 const invalid=()=>{throw Error('Invalid or unsupported diagram ZIP archive.')};
 const u16=offset=>view.getUint16(offset,true),u32=offset=>view.getUint32(offset,true);
 let end=buffer.byteLength-22;
 const earliest=Math.max(0,end-65535);
 for(;end>=earliest;end--){
   if(u32(end)===endSignature&&end+22+u16(end+20)===buffer.byteLength)break;
 }
 if(end<earliest||u16(end+4)!==0||u16(end+6)!==0||u16(end+8)!==u16(end+10))invalid();
 const count=u16(end+10),directory=u32(end+16),stop=directory+u32(end+12);
 if(count>4096||stop>end)invalid();
 const entries=new Map();
 let offset=directory;
 for(let i=0;i<count;i++){
   if(offset+46>stop||u32(offset)!==centralSignature||u16(offset+34)!==0)invalid();
   const nameLength=u16(offset+28);
   const next=offset+46+nameLength+u16(offset+30)+u16(offset+32);
   if(!nameLength||next>stop)invalid();
   const name=decoder.decode(new Uint8Array(buffer,offset+46,nameLength));
   if(entries.has(name))invalid();
   entries.set(name,{flags:u16(offset+8),method:u16(offset+10),checksum:u32(offset+16),
     compressed:u32(offset+20),size:u32(offset+24),header:u32(offset+42)});
   offset=next;
 }
 if(offset!==stop)invalid();
 return {
   names:[...entries.keys()],
   async text(name,maxSize){
     const entry=entries.get(name);
     if(!entry)throw Error('Missing ZIP entry: '+name);
     const {flags,method,checksum,compressed,size,header}=entry;
     if(size>maxSize)throw Error('Uncompressed diagram exceeds the import limit.');
     if((flags&1)||![0,8].includes(method)||header+30>directory||u32(header)!==localSignature||u16(header+8)!==method)invalid();
     const nameLength=u16(header+26),start=header+30+nameLength+u16(header+28);
     if(start+compressed>directory||decoder.decode(new Uint8Array(buffer,header+30,nameLength))!==name)invalid();
     const bytes=new Uint8Array(buffer,start,compressed);
     const data=method===0?bytes:await inflate(bytes,size);
     if(data.length!==size||crc32(data)!==checksum)invalid();
     return decoder.decode(data);
   }
 };
}

async function inflate(bytes,size){
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
 const data=new Uint8Array(size);
 let offset=0;
 try{
   for(;;){
     const {done,value}=await reader.read();
     if(done)break;
     if(offset+value.length>data.length)throw Error('Invalid uncompressed ZIP entry size.');
     data.set(value,offset);offset+=value.length;
   }
 }finally{
   await reader.cancel().catch(()=>{});
   reader.releaseLock();
 }
 return data.subarray(0,offset);
}

function crc32(bytes){
 let checksum=-1;
 for(const byte of bytes){
   checksum^=byte;
   for(let i=0;i<8;i++)checksum=(checksum>>>1)^((checksum&1)?0xedb88320:0);
 }
 return (checksum^-1)>>>0;
}
