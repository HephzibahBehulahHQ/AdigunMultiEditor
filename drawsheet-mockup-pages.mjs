// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Navigation pagination.
function pagination(properties){
  const size=Math.max(1,Math.min(120,Number(properties?.['Text size'])||17));
  return [['text',{x:175,y:15,'font-size':size,fill:'Text color','text-anchor':'middle',
    'dominant-baseline':'central','text-decoration':'underline'},{field:'Text'}]];
}
function pages(properties){
  const current=Math.max(1,Math.min(4,Math.trunc(Number(properties?.['Current page'])||1)));
  return [5,35,65,95].map((cx,i)=>['circle',{cx,cy:15,r:5,fill:i+1===current?'Active color':'Inactive color'}]);
}
export const mockupPageFamily={
  slug:'navigation',name:'Navigation',fitLongSide:true,minScale:1,
  fieldOptions:{'Text size':{type:'number'},Text:{maximumLength:256},
    'Current page':{type:'choice',choices:{1:'1',2:'2',3:'3',4:'4'}}},
  renderArtwork:{pagination,pages},
  rows:[
    ['pagination','Pagination','mockup navigation pagination',null,null,350,30,[[0,.5],[1,.5]],
      [['Text','<< Prev 1 2 3 4 5 6 7 8 9 10 Next >>'],['Text size','17'],['Text color','#0000ff']],pagination()],
    ['pages','Page Control','mockup navigation page control',null,null,100,30,[[0,.5],[1,.5]],
      [['Current page','1'],['Active color','#ddeeff'],['Inactive color','#999999']],pages()]
  ]
};
