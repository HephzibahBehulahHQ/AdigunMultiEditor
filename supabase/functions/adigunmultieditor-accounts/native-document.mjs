// Original MultiEditor project JSON, retained without artwork/terminal/solver conversion.
const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&Object.getPrototypeOf(value)===Object.prototype;
export const label=(value,max)=>typeof value==='string'&&value.trim().length>0&&value.length<=max&&!/[\x00-\x1f\x7f]/.test(value);
const requireValid=value=>{if(!value)throw Error('invalid-native-document');};
export function nativeDocument(input,id){
 requireValid(plain(input)&&input.schemaVersion===1&&input.id===id&&label(id,200)&&input.kind==='multieditor-native'&&label(input.name,240)&&plain(input.data)&&input.data.title===input.name);
 requireValid(Array.isArray(input.data.pages)&&input.data.pages.length>0&&input.data.pages.length<=64);
 for(const page of input.data.pages){
  requireValid(plain(page)&&Array.isArray(page.parts)&&page.parts.length<=10000&&Array.isArray(page.wires)&&page.wires.length<=10000);
  for(const part of page.parts){requireValid(plain(part)&&label(part.id,200)&&label(part.type,240));for(const axis of ['x','y','r'])if(Object.hasOwn(part,axis))requireValid(Number.isFinite(part[axis])&&Math.abs(part[axis])<=1e9);}
  for(const wire of page.wires)requireValid(plain(wire)&&plain(wire.a)&&plain(wire.b));
 }
 let count=0;function inspect(value,depth=0){requireValid(depth<=80&&++count<=200000);if(typeof value==='number')requireValid(Number.isFinite(value));if(value&&typeof value==='object'){requireValid(Array.isArray(value)||plain(value));for(const key of Object.keys(value)){requireValid(!['__proto__','constructor','prototype'].includes(key));inspect(value[key],depth+1);}}else requireValid(value===null||['string','number','boolean'].includes(typeof value));}
 inspect(input);const text=JSON.stringify(input);requireValid(new TextEncoder().encode(text).byteLength<=5242880);return JSON.parse(text);
}
