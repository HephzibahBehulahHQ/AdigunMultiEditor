export function componentInventory(sheets,parts,sourceParts){
 const groups=new Map();
 for(const {sheet,index} of sheets){
   for(const part of sheet.parts){
     const source=sourceParts[part.type];
     if(!Object.hasOwn(parts,part.type)||source?.logical||source?.source==='AdigunDrawSheet'||part.type==='G')continue;
     const type=source?.libraryAliasOf??part.type;
     const entry=sourceParts[type]??source;
     const manufacturer=entry?.manufacturer??entry?.evidence?.manufacturer??'';
     const catalogCode=entry?.orderCode??entry?.evidence?.orderCode??entry?.specifications?.orderCode;
     const orderCode=typeof catalogCode==='object'?catalogCode?.value??'':catalogCode??'';
     const value=part.value??'',key=JSON.stringify([type,value]);
     if(!groups.has(key))groups.set(key,{
       category:[entry?.discipline,entry?.category].filter(Boolean).join(' / '),
       name:parts[type]?.[0]??parts[part.type][0],manufacturer,orderCode,value,references:[]
     });
     groups.get(key).references.push({id:part.id,designator:part.designator||'(unlabeled)',sheet:sheet.name||'Page-'+(index+1),index});
   }
 }
 return [...groups.values()].sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name)||String(a.value).localeCompare(String(b.value)));
}

export function inventoryCsv(groups){
 const cells=[['Category','Component','Manufacturer','Order code','Value','Quantity','Sheet and designators']];
 for(const row of groups)cells.push([row.category,row.name,row.manufacturer,row.orderCode,row.value,row.references.length,
   row.references.map(({sheet,designator})=>sheet+' / '+designator).join('; ')]);
 return cells.map(row=>row.map(cell=>{
   let text=String(cell);
   if(typeof cell==='string'&&/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(text))text="'"+text;
   return '"'+text.replaceAll('"','""')+'"';
 }).join(',')).join('\r\n')+'\r\n';
}
