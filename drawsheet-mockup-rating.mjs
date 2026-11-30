// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Misc Rating.
const star='M0 .33H.364L.475 0L.586 .33H.95L.66 .551L.775 .9L.475 .684L.175 .9L.29 .551Z';
const heart='M.519 .947C.558 .908 .778 .682 .916 .54C1.039 .414 1.036 .229 .924 .115C.812 0 .631 0 .519 .115C.408 0 .227 0 .115 .115C.03 .229 0 .414 .123 .54Z';
const fields=[['Grade','4'],['Scale','5'],['Symbol','Star'],['Filled symbol color','#ffff00'],
  ['Empty symbol color','#ffffff'],['Line color','#999999']];

const count=value=>Math.min(1000,Math.max(0,Math.trunc(Number(value)||0)));
function ratingArtwork(properties){
  const grade=count(properties?.Grade??4);
  const scale=count(properties?.Scale??5);
  const d=String(properties?.Symbol??'Star').trim().toLowerCase()==='heart'?heart:star;
  return Array.from({length:Math.max(scale,grade)},(_,index)=>['path',{
    d,fill:index<grade?'Filled symbol color':'Empty symbol color',stroke:'Line color',
    'stroke-width':1/30,transform:'translate('+index*45+' 0) scale(30)'
  }]);
}

export const mockupRatingFamily={
  slug:'misc',name:'Miscellaneous',fitLongSide:true,minScale:1,
  renderArtwork:{rating:ratingArtwork},
  fieldOptions:{Grade:{type:'number'},Scale:{type:'number'},Symbol:{type:'choice',choices:{Star:'Star',Heart:'Heart'}}},
  rows:[['rating','Rating','mockup rating star heart',null,null,225,30,[[0,.5],[1,.5]],fields,ratingArtwork()]]
};
