// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Graphics charts.
const valuesDefault='10,20,35', colorsDefault='#e0e0e0,#d0d0d0,#c0c0c0,#b0b0b0,#a0a0a0';
function pie(properties){
  const values=String(properties?.Values??valuesDefault).split(',').slice(0,60)
    .map(value=>Math.min(1e12,Math.max(0,Number.parseInt(value,10)||0)));
  const colors=String(properties?.Colors??colorsDefault).split(',').map(value=>value.trim());
  const total=values.reduce((sum,value)=>sum+value,0);
  const circle={cx:100,cy:100,rx:100,ry:100,stroke:'Line color','stroke-width':2};
  const artwork=[['ellipse',{...circle,fill:'Fill color'}]];
  const point=angle=>[100-100*Math.sin(angle),100-100*Math.cos(angle)].join(' ');
  let angle=0;
  for(const [index,value] of values.entries()){
    if(!value)continue;
    const portion=value/total,next=angle+portion*2*Math.PI;
    const fill=/^#[0-9a-f]{6}$/i.test(colors[index]??'')?colors[index]:'#ff0000';
    if(portion===1)artwork.push(['ellipse',{...circle,fill}]);
    else artwork.push(['path',{d:'M100 100L'+point(next)+'A100 100 0 '+Number(portion>.5)+' 1 '+point(angle)+'Z',
      fill,stroke:circle.stroke,'stroke-width':2}]);
    angle=next;
  }
  return artwork;
}
const bands=[
  ['M5 50A40 40 0 0 1 95 50H100A50 50 0 0 0 0 50Z','Upper band'],
  ['M5 50A45 45 0 0 0 18.2 81.8L14.6 85.4A50 50 0 0 1 0 50Z','Lower band'],
  ['M100 50A50 50 0 0 1 85.4 85.4L81.8 81.8A45 45 0 0 0 95 50Z','Higher band']
];
const caption=(field,x,y,anchor)=>['text',{x,y,'font-size':12,'text-anchor':anchor,'dominant-baseline':'central',fill:'Text color'},{field}];
function gauge(properties){
  const value=Number(properties?.Position??25);
  const angle=225+2.7*Math.min(100,Math.max(0,Number.isFinite(value)?value:25));
  return [
    ['circle',{cx:50,cy:50,r:50,fill:'Fill color'}],
    ...bands.map(([d,fill])=>['path',{d,fill}]),
    ['path',{d:'M50 12L55 50A5 5 0 0 1 50 55A5 5 0 0 1 45 50Z',fill:'Needle color',transform:'rotate('+angle+' 50 50)'}],
    ['rect',{x:49,y:49,width:2,height:2,fill:'Fill color'}],
    ['circle',{cx:50,cy:50,r:50,fill:'none',stroke:'Line color'}],
    ['path',{d:'M14.6 85.4L21.9 78.1M85.4 85.4L78.1 78.1',stroke:'Line color',fill:'none'}],
    caption('Title',50,30,'middle'),caption('Minimum',20,85,'start'),caption('Maximum',80,85,'end')
  ];
}
const anchors=[[.5,0],[1,.5],[.5,1],[0,.5]];
export const mockupChartFamily={
  slug:'graphics',name:'Graphics',minScale:1,renderArtwork:{pie,gauge},
  fieldOptions:{Values:{multiline:true,maximumLength:1024},Colors:{multiline:true,maximumLength:512},Position:{type:'number'}},
  rows:[
    ['pie','Pie Chart','mockup graphics pie chart',null,null,200,200,anchors,
      [['Values',valuesDefault],['Colors',colorsDefault],['Fill color','#ffffff'],['Line color','#008cff']],pie()],
    ['gauge','Gauge','mockup graphics gauge dial',null,null,100,100,anchors,
      [['Position','25'],['Title','CPU[%]'],['Minimum','0'],['Maximum','100'],['Fill color','#ffffff'],
        ['Line color','#999999'],['Upper band','#ddeeff'],['Lower band','#bbddff'],['Higher band','#99ccff'],
        ['Needle color','#008cff'],['Text color','#666666']],gauge()]
  ]
};
