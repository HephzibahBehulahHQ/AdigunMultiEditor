// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · SAP protocol layouts.
const anchors=[[0,.5],[1,.5],[.5,0],[.5,1]];
const badge=(field,x,y,width,height,bold=true)=>[
 ['rect',{x,y,width,height,rx:8,fill:field+' fill',stroke:field+' outline','stroke-width':1.5}],
 ['text',{x:x+width/2,y:y+height/2,'text-anchor':'middle','dominant-baseline':'central',
  'font-family':'Helvetica, Arial','font-weight':bold?'bold':'normal','font-size':bold?10:11,fill:field+' outline'},{field}]
];
const line=d=>['path',{d,fill:'none',stroke:'Connector color','stroke-width':1.5}];
const arrow=d=>['path',{d,fill:'Connector color'}];
export const sapProtocolLayoutFamily={
 namespace:'sap',slug:'protocol-layouts',name:'Protocol layouts',discipline:'IT infrastructure',category:'SAP',
 manufacturer:'SAP',prefix:'SAP',package:'SAP architecture diagram',minScale:1,fitLongSide:true,
 rows:[
  ['https-protocol','HTTPS Protocol','SAP Essentials HTTPS protocol layout',null,null,214,50,anchors,
   [['HTTPS label','HTTPS'],['HTTPS label fill','#F5F6F7'],['HTTPS label outline','#475E75'],
    ['Connector color','#475E75']],
   [line('M0 50V8H94'),line('M142 8H214'),arrow('M214 8L208 5V11Z'),
    ...badge('HTTPS label',94,0,48,16)]],
  ['user-store-and-scim','User Store and SCIM','SAP Essentials User Store and SCIM layout',null,null,71,132,anchors,
   [['User Store label','User Store'],['User Store label fill','#edf8ff'],['User Store label outline','#0070F2'],
    ['SCIM label','SCIM'],['SCIM label fill','#f1ecff'],['SCIM label outline','#470BED'],
    ['Connector color','#470BED']],
   [line('M35.5 21.77V90'),arrow('M35.5 21.77L32.5 27.77H38.5Z'),line('M35.5 106L35.995 132'),
    ...badge('User Store label',0,0,71,21.77,false),...badge('SCIM label',16.495,90,38.01,16)]]
 ]
};
