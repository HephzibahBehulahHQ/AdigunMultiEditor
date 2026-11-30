// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · SAP protocol and interface badges.
const source=[
 ["SAML2/OIDC",{"name":"SAML2/OIDC","width":72,"height":16,"parts":[[0,0,72,16,"SAML2/OIDC","#f5fae5","#188918","#266f3a",10,false,true,true,null,true,2,{"font":"Helvetica, Arial","radius":8,"strokeWidth":1.5}]]}],
 ["SCIM",{"name":"SCIM","width":38,"height":16,"parts":[[0,0,38,16,"SCIM","#f1ecff","#470BED","#470bed",10,false,true,true,null,true,2,{"font":"Helvetica, Arial","radius":8,"strokeWidth":1.5}]]}],
 ["HTTPS",{"name":"HTTPS","width":48,"height":16,"parts":[[0,0,48,16,"HTTPS","#F5F6F7","#475E75","#475E75",10,false,true,true,null,true,2,{"font":"Helvetica, Arial","radius":8,"strokeWidth":1.5}]]}],
 ["User Store",{"name":"User Store","width":71,"height":21.77,"parts":[[0,0,71,21.77,"User Store","#edf8ff","#0070F2","#0070F2",11,false,false,true,null,true,2,{"font":"Helvetica, Arial","radius":8,"strokeWidth":1.5}]]}],
 ["Interface (Blue)",{"name":"Interface","width":57,"height":16,"parts":[[0,0,57,16,"Interface","#ffffff","#0070f3","#0a74f3",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}]]}],
 ["Interface (Slate)",{"name":"Interface","width":57,"height":16,"parts":[[0,0,57,16,"Interface","#ffffff","#475f75","#475f75",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}]]}],
 ["Authenticate",{"name":"Authenticate","width":125,"height":16,"parts":[[40,0,41.99,16,"TEXT","#f5fae5","#188918","#188918",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}],[0,0,125,16,"","none","#178b1b",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M0 8H40M82.62 8.08L120 7.95"}],[0,0,125,16,"","#178b1b","#178b1b",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M119 6L124.25 7.95L119 9.9Z"}]]}],
 ["Authorize",{"name":"Authorize","width":125,"height":16,"parts":[[40,0,41.99,16,"TEXT","#f1edff","#470bed","#5d36ff",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}],[0,0,125,16,"","none","#470bed",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M0 8H40M82.62 8.08L120 7.95"}],[0,0,125,16,"","#470bed","#470bed",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M119 6L124.25 7.95L119 9.9Z"}]]}],
 ["Generic Protocol",{"name":"Generic Protocol","width":125,"height":16,"parts":[[40,0,41.99,16,"TEXT","#f5f6f7","#475f75","#475f75",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}],[0,0,125,16,"","none","#475f75",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M0 8H40M82.62 8.08L120 7.95"}],[0,0,125,16,"","#475f75","#475f75",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M119 6L124.25 7.95L119 9.9Z"}]]}],
 ["Trust",{"name":"Trust","width":125,"height":16,"parts":[[40,0,41.99,16,"TEXT","#fff0fa","#CC00DC","#cc00dc",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}],[0,0,125,16,"","none","#cc00dc",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M0 8H40M82.62 8.08L120 7.95"}],[0,0,125,16,"","#cc00dc","#cc00dc",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M119 6L124.25 7.95L119 9.9Z"}]]}],
 ["Protocol (Blue)",{"name":"Protocol","width":125,"height":16,"parts":[[40,0,41.99,16,"TEXT","#EBF8FF","#0070F2","#0070f2",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}],[0,0,125,16,"","none","#0070F2",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M0 8H40M82.62 8.08L120 7.95"}],[0,0,125,16,"","#0070F2","#0070F2",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M119 6L124.25 7.95L119 9.9Z"}]]}],
 ["Protocol (Teal)",{"name":"Protocol","width":125,"height":16,"parts":[[40,0,41.99,16,"TEXT","#dafdf5","#07838f","#07838f",10,false,true,true,null,true,2,{"font":"Arial","radius":8,"strokeWidth":1.5}],[0,0,125,16,"","none","#07838f",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M0 8H40M82.62 8.08L120 7.95"}],[0,0,125,16,"","#07838f","#07838f",null,10,false,false,false,"inline-edit-path",false,2,{"strokeWidth":1.5,"path":"M119 6L124.25 7.95L119 9.9Z"}]]}]
];
export const sapProtocolBadgeFamily={
 namespace:'sap',slug:'protocol-badges',name:'Protocol badges',discipline:'IT infrastructure',category:'SAP',
 manufacturer:'SAP',prefix:'SAP',package:'SAP architecture diagram',minScale:1,fitLongSide:true,
 rows:source.map(([name,{width,height,parts}])=>{
  const artwork=[],fields=[];
  for(const [x,y,w,h,label,fill,stroke,ink,size,,bold,,,,,options={}] of parts){
   const index=artwork.length+1;
   const fillField='Fill color '+index,lineField='Line color '+index;
   fields.push([fillField,fill],[lineField,stroke]);
   const paint={fill:fillField,stroke:lineField,'stroke-width':options.strokeWidth??1.5};
   artwork.push(options.path?['path',{d:options.path,...paint}]:
    ['rect',{x,y,width:w,height:h,rx:options.radius??0,...paint}]);
   if(label){
    fields.push(['Caption',label],['Text color',ink]);
    artwork.push(['text',{x:x+w/2,y:y+h/2,fill:'Text color','text-anchor':'middle','dominant-baseline':'central',
     'font-size':size,'font-weight':bold?'bold':'normal','font-family':options.font??'Arial'},{field:'Caption'}]);
   }
  }
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  return [key,name,'SAP protocol '+name,null,null,width,height,[[0,.5],[1,.5]],fields,artwork];
 })
};
