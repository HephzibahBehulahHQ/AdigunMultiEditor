// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile toggle artwork.
const gradients=[['On top','On bottom','south'],['Off top','Off bottom','south'],['Knob top','Knob bottom','south']];
function toggle(properties){
  const on=properties?.State!=='Off';
  return [
    ['rect',{width:43.5,height:15,rx:7.5,ry:7.5,fill:on?'On top':'Off top',stroke:'Outline color'}],
    ['ellipse',{cx:on?36:7.5,cy:7.5,rx:7.5,ry:7.5,fill:'Knob top',stroke:'Outline color'}],
    ['text',{x:on?14.75:28.75,y:7.5,'font-size':8,'dominant-baseline':'central','text-anchor':'middle',
      fill:'Text color'},{field:on?'On label':'Off label'}]
  ];
}
export const mobileToggleFamily={
  slug:'ios6',name:'Mobile forms',fitLongSide:true,renderArtwork:{toggle},
  fieldOptions:{State:{type:'choice',choices:{On:'On',Off:'Off'}}},
  rows:[['toggle','On-off button','mobile wireframe on off toggle',null,null,43.5,15,[[0,.5],[1,.5]],
    [['State','On'],['On label','ON'],['Off label','OFF'],['Outline color','#444444'],['Text color','#ffffff'],
      ['On top','#E2FFEB'],['On bottom','#008215'],['Off top','#cc9999'],['Off bottom','#881100'],
      ['Knob top','#ffffff'],['Knob bottom','#888888']],toggle(),gradients]]
};
