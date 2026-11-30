// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · SAP product logo lockups.
import {sapLogo} from './drawsheet-sap-frames.mjs';

const marks=[
 ["SAP",""],
 ["SAP Concur","Concur"],
 ["SAP Signavio","Signavio"],
 ["SAP SuccessFactors","SuccessFactors"],
 ["SAP Business Network","Business Network"],
 ["SAP Customer Experience","Customer Experience"],
 ["SAP S/4HANA","S/4HANA"],
 ["SAP s/4HANA Cloud","S/4HANA Cloud"],
 ["SAP Ariba","Ariba"],
 ["SAP LeanIX","LeanIX"]
];
export const sapBrandMarkFamily={
 namespace:'sap',slug:'brand-marks',name:'Brand marks',discipline:'IT infrastructure',category:'SAP',
 manufacturer:'SAP',prefix:'SAP',package:'SAP architecture diagram',minScale:1,fitLongSide:true,
 fieldOptions:{Caption:{maximumLength:80}},
 rows:marks.map(([name,caption])=>{
  const width=37+caption.length*10;
  const artwork=[['image',{width:37,height:19,href:sapLogo,preserveAspectRatio:'none'}]];
  const fields=[];
  if(caption){
   fields.push(['Caption',caption],['Text color','currentColor']);
   artwork.push(['text',{x:37,y:9.5,fill:'Text color','dominant-baseline':'central',
    'font-family':'Helvetica, Arial','font-size':16,'font-weight':'bold'},{field:'Caption'}]);
  }
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  return [key,name,'SAP logo '+name,null,null,width,19,[[0,.5],[1,.5]],fields,artwork];
 })
};
