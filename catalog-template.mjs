export const repositoryOrder=Object.freeze([
 'AdigunElectroCAD',
 'AdigunAiAutoCad',
 'AdigunSPs',
 'adigunEplanAI',
 'AdigunPowerLab',
 'AdigunSimulator',
 'AdigunDrawSheet'
]);

export const disciplineOrder=Object.freeze([
 'Electrical',
 'Electronics',
 'Engineering',
 'PLC',
 'Mechanical',
 'Pneumatics',
 'Hydraulics',
 'Networking',
 'Cybersecurity',
 'Cloud',
 'AdigunSimulator'
]);

export function createLibraryGroups(sourceParts){
 const groups=new Map([
   ['Electrical / Sources',['V','G']],
   ['Electronics / Passive',['R','C','L','D']],
   ['Electronics / Semiconductors',['Q','U','IC']]
 ]);
 const orderedParts=Object.entries(sourceParts).sort(([,a],[,b])=>
   repositoryOrder.indexOf(a.source)-repositoryOrder.indexOf(b.source));
 for(const [type,source] of orderedParts){
   if(source.libraryAliasOf||source.importOnly)continue;
   const {category,model}=source;
   const discipline=source.discipline||'Electronics';
   const family=source.family||model.split('-')[0];
   const path=[discipline,category,family];
   if(source.source===repositoryOrder.at(-1))path.unshift(source.source);
   const key=path.join(' / ');
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(type);
 }
 const rank=path=>{
   const discipline=path.split(' / ')[0];
   if(discipline===repositoryOrder.at(-1))return Infinity;
   const index=disciplineOrder.indexOf(discipline);
   return index<0?disciplineOrder.length:index;
 };
 return new Map([...groups].sort(([a],[b])=>rank(a)-rank(b)||a.localeCompare(b)));
}
