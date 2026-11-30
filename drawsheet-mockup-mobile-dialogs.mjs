// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile dialogs.
const variants=[
  ['mobile-alert','Alert Box','Alert description text\ndescription text second line',['Button']],
  ['mobile-dialog','Dialog Box','Dialog question text\nquestion text second line',['Cancel','OK']]
];
const gradients=[['Background top','Background bottom','south'],['Button top','Button bottom','south']];
const fields=[['Title','Something happened'],['Background top','#497198'],['Background bottom','#193168'],
  ['Button top','#497198'],['Button bottom','#c5cee1'],['Outline color','#dddddd'],
  ['Button outline','#ffffff'],['Text color','#ffffff']];
function caption(field,x,y,size,layout={}){
  return ['text',{x,y,'font-size':size,fill:'Text color','text-anchor':'middle',
    'dominant-baseline':'central'},{field,...layout}];
}
export const mobileDialogFamily={
  slug:'ios6',name:'Mobile forms',
  fieldOptions:{Description:{multiline:true,maximumLength:512}},
  rows:variants.map(([key,name,description,buttons])=>[
    key,name,'mobile wireframe '+name,null,null,150,100,[[.5,0],[1,.5],[.5,1],[0,.5]],
    [...fields,['Description',description],...buttons.map((label,i)=>['Button '+(i+1),label])],
    [
      ['rect',{width:150,height:100,rx:8,fill:'Background top',stroke:'Outline color',opacity:.8}],
      caption('Title',75,12.5,12),
      caption('Description',75,45,8,{wrap:34,leading:10,maxLines:5,center:true}),
      ...buttons.flatMap((_,i)=>{
        const x=buttons.length>1?5+i*75:35,width=buttons.length>1?65:80;
        return [['rect',{x,y:75,width,height:20,rx:3,fill:'Button top',stroke:'Button outline',opacity:.8}],
          caption('Button '+(i+1),x+width/2,85,8)];
      })
    ],gradients
  ])
};
