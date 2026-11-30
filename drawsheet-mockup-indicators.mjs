// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · iOS6 page indicators.
const variants=[['home-page-control','Home page control',true],['page-control','Page control',false]];
function indicator(home,properties){
  const active=Math.min(4,Math.max(1,Math.trunc(Number(properties?.['Active indicator'])||1)));
  return [2.5,17.5,32.5,47.5].flatMap((cx,index)=>{
    const color=index+1===active?'Active color':'Inactive color';
    if(home&&index===0)return [
      ['circle',{cx:2,cy:2,r:1.5,fill:'none',stroke:color,'stroke-width':1}],
      ['path',{d:'M2.875 3.125L4 4.5',fill:'none',stroke:color,'stroke-width':1}]
    ];
    return [['circle',{cx,cy:2.5,r:2.5,fill:color}]];
  });
}
export const mockupIndicatorFamily={
  slug:'ios6',name:'Page indicators',fitLongSide:true,
  fieldOptions:{'Active indicator':{type:'choice',choices:{1:'1',2:'2',3:'3',4:'4'}}},
  renderArtwork:Object.fromEntries(variants.map(([key,,home])=>[key,p=>indicator(home,p)])),
  rows:variants.map(([key,name,home])=>[
    key,name,'ios6 mobile page indicator '+name,null,null,50,5,[[0,.5],[1,.5]],
    [['Active indicator','1'],['Active color','#cccccc'],['Inactive color','#666666']],indicator(home)
  ])
};
