// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Forms widgets.
const paint=[['Fill color','#ffffff'],['Line color','#999999']];
const outline={fill:'Fill color',stroke:'Line color'};
const pickerBox={width:40,height:40,rx:2,...outline};
const colorPicker=[
  ['rect',pickerBox],
  ['rect',{x:4,y:4,width:32,height:32,fill:'Color',stroke:'none'}],
  ['path',{d:'M30 30H40V38Q40 40 38 40H30Z',fill:'#ffffff',stroke:'none'}],
  ['path',{d:'M30.8 30.8L35 39.2L39.2 30.8Z',fill:'#999999',stroke:'none'}],
  ['rect',{...pickerBox,fill:'none'}]
];
function slider(properties){
  const input=Number(properties?.Position??20);
  const position=Math.min(100,Math.max(0,Number.isFinite(input)?input:20))/100;
  return [
    ['path',{d:'M0 15H150',fill:'none',stroke:'Line color'}],
    ['path',{d:'M0 15H'+(150*position),fill:'none',stroke:'Track color'}],
    ['circle',{cx:5+140*position,cy:15,r:10,...outline}]
  ];
}
const splitter=[
  ['rect',{width:350,height:10,fill:'Fill color'}],
  ['path',{d:'M0 0H350M0 10H350',fill:'none',stroke:'Line color'}],
  ...[160,175,190].map(cx=>['circle',{cx,cy:5,r:2,fill:'Line color'}])
];
const rotate=(art,length)=>art.map(([tag,attrs])=>[tag,{...attrs,transform:'translate(0 '+length+') rotate(-90)'}]);
const horizontal=[[0,.5],[1,.5]],vertical=[[.5,0],[.5,1]];
const sliderFields=[...paint,['Track color','#ddeeff'],['Position','20']];
const renderArtwork={'slider-horizontal':slider,'slider-vertical':properties=>rotate(slider(properties),150)};
export const mockupWidgetFamily={
  slug:'forms',name:'Forms',fitLongSide:true,minScale:1,renderArtwork,
  fieldOptions:{Position:{type:'number'}},
  rows:[
    ['color-picker','Color Picker','mockup color picker',null,null,40,40,horizontal,[...paint,['Color','#aaddff']],colorPicker],
    ['slider-horizontal','Horizontal Slider','mockup horizontal slider',null,null,150,30,horizontal,sliderFields,slider()],
    ['slider-vertical','Vertical Slider','mockup vertical slider',null,null,30,150,vertical,sliderFields,renderArtwork['slider-vertical']()],
    ['splitter-horizontal','Horizontal Splitter','mockup horizontal splitter',null,null,350,10,horizontal,paint,splitter],
    ['splitter-vertical','Vertical Splitter','mockup vertical splitter',null,null,10,350,vertical,paint,rotate(splitter,350)]
  ]
};
