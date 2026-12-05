// Adapted from AdigunPowerLab T01, revision 826c065cd1a353fd086d76a6410095fffda4db46.
export function solveOhmsLaw(input){
 const given=Object.fromEntries(['voltage','current','resistance','power']
   .filter(key=>input[key]!=null&&String(input[key]).trim()!=='')
   .map(key=>[key,Number(input[key])]));
 if(Object.keys(given).length<2)throw Error('Enter at least two independent quantities.');
 for(const [key,value] of Object.entries(given)){
   if(!Number.isFinite(value)||value<0)throw Error('Enter a finite, non-negative '+key+'.');
 }
 let {voltage,current,resistance,power}=given;
 if(resistance!==undefined&&current!==undefined){
   voltage=current*resistance;power=voltage*current;
 }else if(resistance>0&&voltage!==undefined){
   current=voltage/resistance;power=voltage*current;
 }else if(resistance>0&&power!==undefined){
   current=Math.sqrt(power/resistance);voltage=current*resistance;
 }else if(voltage!==undefined&&current!==undefined&&(voltage>0||current>0)){
   resistance=current?voltage/current:Infinity;power=voltage*current;
 }else if(voltage>0&&power!==undefined){
   current=power/voltage;resistance=current?voltage/current:Infinity;
 }else if(current>0&&power!==undefined){
   voltage=power/current;resistance=voltage/current;
 }else throw Error('These values do not determine a unique operating point.');
 const result={voltage,current,resistance,power};
 if(![voltage,current,power].every(Number.isFinite)||(!Number.isFinite(resistance)&&current!==0))
   throw Error('The result exceeds the supported numerical range.');
 for(const [key,value] of Object.entries(given)){
   const expected=result[key];
   if(!Number.isFinite(expected)||Math.abs(value-expected)>1e-8*Math.max(1,Math.abs(value),Math.abs(expected)))
     throw Error('Inconsistent '+key+' for the same resistor.');
 }
 return result;
}
