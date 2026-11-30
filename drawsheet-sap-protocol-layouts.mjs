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

const identityImage="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAyOCIgaGVpZ2h0PSIyOCIgd2lkdGg9IjI4Ij4mI3hhOwkgIDxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+LnN0MCB7IHN0b3AtY29sb3I6IHJnYig5MSwgMTE1LCAxMzkpOyB9IC5zdDEgeyBzdG9wLWNvbG9yOiByZ2IoMzQsIDUzLCA3Mik7IH0gPC9zdHlsZT4mI3hhOwk8ZGVmcz4mI3hhOwkJPGxpbmVhckdyYWRpZW50IGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB5Mj0iMjUuMzA5IiB4Mj0iMjMuNDU0IiB5MT0iMy40NzQiIHgxPSIyLjAzOSIgaWQ9IkEiPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MCIvPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MSIgb2Zmc2V0PSIxIi8+JiN4YTsJCTwvbGluZWFyR3JhZGllbnQ+JiN4YTsJPC9kZWZzPiYjeGE7CTxwYXRoIGZpbGw9InVybCgjQSkiIGQ9Ik0yMS43NDcgMTMuMmExMS4zNSAxMS4zNSAwIDAgMSA0LjE2NCAzLjk0NWMxLjA1OSAxLjY4IDEuNTg5IDMuNTc5IDEuNTg5IDUuNjk5djMuMTIzYzAgMS4wMjItLjUzIDEuNTM0LTEuNTg5IDEuNTM0SDcuMjgyYy0uNDc1IDAtLjg1OS0uMTQ2LTEuMTUyLS40MzgtLjI5MS0uMjU2LS40MzgtLjYyMS0uNDM4LTEuMDk2di0xLjU4OUgxLjAzNGMtMS4wMjIgMC0xLjUzNC0uNTEyLTEuNTM0LTEuNTM0VjE5LjcyYTcuMjcgNy4yNyAwIDAgMSAxLjI2MS00LjE2NmMuODAzLTEuMjA5IDEuOTIxLTIuMTc1IDMuMjMzLTIuNzkzLS40NjQtLjUyOC0uODE4LTEuMTQzLTEuMDQyLTEuODA5YTYuODggNi44OCAwIDAgMS0uMzMtMi4wODFjMC0uODc3LjE2NS0xLjY4LjQ5NC0yLjQxMWE2LjE3IDYuMTcgMCAwIDEgMS4zMTUtMS45NzNjLjU2OC0uNTczIDEuMjM3LTEuMDM3IDEuOTczLTEuMzY5YTYuMDYgNi4wNiAwIDAgMSAyLjQxMS0uNDkzYy4yNTYgMCAuNDkzLjAxOC43MTIuMDUzYTIuNjUgMi42NSAwIDAgMSAuNzEyLjExQTcuNDEgNy40MSAwIDAgMSAxMi45MjYuMzc3YzEuMTM0LS41ODUgMi4zOTQtLjg4NiAzLjY3LS44NzcgMS4wOTYgMCAyLjEyLjIwMiAzLjA2OC42MDNzMS43NzEuOTY4IDIuNDY1IDEuNjk5Yy42OTQuNjk0IDEuMjQzIDEuNTE1IDEuNjQ1IDIuNDY1LjQwMy45MTIuNjAzIDEuOTE4LjYwMyAzLjAxNC4wMDMgMS4xNTItLjIzOSAyLjI5MS0uNzEyIDMuMzQyLS40MjIgMS4wMDEtMS4wOCAxLjg4NS0xLjkxOCAyLjU3NnpNMTYuNTk0IDIuNjIzYy0xLjMxNSAwLTIuNDI4LjQ1Ni0zLjM0MiAxLjM3MS0uODc3Ljg3Ny0xLjMxNSAxLjk3My0xLjMxNSAzLjI4OHMuNDM4IDIuNDI4IDEuMzE1IDMuMzQyYy45MTIuODc3IDIuMDI3IDEuMzE1IDMuMzQyIDEuMzE1czIuNDExLS40MzggMy4yODgtMS4zMTVhNC41NCA0LjU0IDAgMCAwIDEuMzY5LTMuMzQyYzAtMS4zMTUtLjQ1Ni0yLjQxMS0xLjM2OC0zLjI4OC0uODc3LS45MTQtMS45NzQtMS4zNzEtMy4yODktMS4zNzF6TTguNjUxIDUuNzQ5Yy0uODQyIDAtMS41NzEuMzEtMi4xOTIuOTMxLS41ODQuNTg0LS44NzcgMS4zMTUtLjg3NyAyLjE5MmEzLjA5IDMuMDkgMCAwIDAgLjg3NyAyLjE5MiAzLjA5IDMuMDkgMCAwIDAgMi4xOTIuODc3aDEuNzUzYTcuOTggNy45OCAwIDAgMS0xLjE1LTIuMTM3IDcuNjMgNy42MyAwIDAgMS0uNDM4LTIuNTJ2LS43NzFhNC4wMSA0LjAxIDAgMCAxIC4xNjMtLjc2NmgtLjMyOHpNMi42MjMgMjEuMzExaDMuMjMzYy4zMy0yLjUyMSAxLjM2OS00LjYwMyAzLjEyMy02LjI0N0g3LjI4M2MtMS4zMTUgMC0yLjQzLjQ1Ni0zLjM0NCAxLjM2OS0uODc3Ljg3Ny0xLjMxNSAxLjk3NC0xLjMxNSAzLjI4OXptMjEuNzU0IDEuNTM0YTcuNCA3LjQgMCAwIDAtLjYwMy0zLjAxNGMtLjM4My0uOTIxLS45NDItMS43NTgtMS42NDUtMi40NjVhNy4yNiA3LjI2IDAgMCAwLTIuNDY1LTEuNjk5Yy0uOTcxLS40MDYtMi4wMTUtLjYxMS0zLjA2OC0uNjAzLTEuMDk2IDAtMi4xMTguMjAyLTMuMDY4LjYwMy0uOTEyLjQwMy0xLjczNi45NjgtMi40NjUgMS42OTlhNy42NyA3LjY3IDAgMCAwLTEuNjQ1IDIuNDY1IDcuNCA3LjQgMCAwIDAtLjYwMSAzLjAxNHYxLjUzNGgxNS41NjF6Ii8+JiN4YTs8L3N2Zz4=";
const samlFields=[['SAML label','SAML2/OIDC'],['SAML label fill','#f5fae5'],['SAML label outline','#188918']];
const identityLine=(d,stroke)=>['path',{d,fill:'none',stroke,'stroke-width':1.5}];
sapProtocolLayoutFamily.rows.push(
 ['saml-oidc','SAML/OIDC','SAP Essentials SAML OIDC protocol diagram',null,null,120,100,anchors,
  [...samlFields,['Connector color','#188918']],
  [line('M36 0V84'),line('M72 92H120'),arrow('M120 92L114 89V95Z'),...badge('SAML label',0,84,72,16)]],
 ['identity-provider-protocols','3rd Party IdP and Protocols','SAP Essentials identity provider protocol diagram',null,null,200,100,anchors,
  [...samlFields,['SCIM label','SCIM'],['SCIM label fill','#f1ecff'],['SCIM label outline','#470bed'],
   ['Authentication color','#188918'],['Authorization color','#470bed'],['Provider name','3rd party identity provider /'],
   ['Provider detail','identity management'],['Text color','#556b82']],
  [identityLine('M36 0V20M36 36V50','Authentication color'),identityLine('M119 0V20M119 36V48H130V54','Authorization color'),
   ...badge('SAML label',0,20,72,16),...badge('SCIM label',100,20,38,16),
   ['image',{x:22,y:60,width:28,height:28,href:identityImage}],
   ['text',{x:62,y:70,fill:'Text color','font-size':10,'font-family':'Helvetica, Arial'},{field:'Provider name'}],
   ['text',{x:62,y:82,fill:'Text color','font-size':10,'font-family':'Helvetica, Arial'},{field:'Provider detail'}]]
 ]
);
