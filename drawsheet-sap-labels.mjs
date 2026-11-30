// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · SAP number badges and product text labels.
const badges=[
 ["Slate 1","1","#5b738b","#223548"],
 ["Slate 2","2","#5b738b","#223548"],
 ["Slate 3","3","#5b738b","#223548"],
 ["Slate 4","4","#5b738b","#223548"],
 ["Slate 5","5","#5b738b","#223548"],
 ["Slate 6","6","#5b738b","#223548"],
 ["Slate 7","7","#5b738b","#223548"],
 ["Blue 1","1","#2395FF","#0057D2"],
 ["Blue 2","2","#2395FF","#0057D2"],
 ["Blue 3","3","#2395FF","#0057D2"],
 ["Blue 4","4","#2395FF","#0057D2"],
 ["Blue 5","5","#2395FF","#0057D2"],
 ["Blue 6","6","#2395FF","#0057D2"],
 ["Blue 7","7","#2395FF","#0057D2"],
 ["Blue 8","8","#2395FF","#0057D2"],
 ["Violet 1","1","#9B76FF","#470CED"],
 ["Magenta 1","1","#F65AF2","#A100C2"],
 ["Red 1","1","#FF5C77","#AA0808"],
 ["Green 1","1","#5DC122","#256F3A"],
 ["Orange 1","1","#FFB300","#C35500"],
 ["Teal 1","1","#00CEAC","#07838F"]
];
const brands=["SAP Ariba","SAP Concur","SAP Fieldglass","SAP Signavio","SAP SuccessFactors","SAP S/4HANA","SAP S/4HANA Cloud","SAP Customer Experience","SAP Business Network","SAP BTP"];
const base={namespace:'sap',discipline:'IT infrastructure',category:'SAP',manufacturer:'SAP',
 prefix:'SAP',package:'SAP architecture diagram',minScale:1,fitLongSide:true};
const key=name=>name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const anchors=[[0,.5],[1,.5]];
const caption=(x,y,anchor)=>['text',{x,y,'dominant-baseline':'central','text-anchor':anchor,
 fill:'Text color','font-family':'Helvetica, Arial','font-size':16,'font-weight':'bold'},{field:'Caption'}];
export const sapLabelFamilies=[
 {...base,slug:'numbers',name:'Number badges',rows:badges.map(([name,value,from,to])=>[
  key(name),name,'SAP number '+name,null,null,30,30,anchors,
  [['Caption',value],['Start color',from],['End color',to],['Text color','#ffffff']],
  [['circle',{cx:15,cy:15,r:15,fill:'Start color'}],caption(15,15,'middle')],['Start color','End color','east']
 ])},
 {...base,slug:'product-labels',name:'Product labels',rows:brands.map(name=>[
  key(name),name,'SAP product label '+name,null,null,Math.max(120,name.length*10),30,anchors,
  [['Caption',name],['Text color','#1a2733']],[caption(4,15,'start')]
 ])}
];
