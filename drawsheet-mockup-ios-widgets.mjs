// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mobile utility widgets.
const rect=(x,y,width,height,fill,rx=0,stroke='none')=>['rect',{x,y,width,height,fill,rx,stroke}];
const caption=(field,x,y)=>['text',{x,y,'font-size':8,fill:'Text color','text-anchor':'middle','dominant-baseline':'central'},{field}];
const url=[
  rect(0,0,165,12.5,'Fill color'),rect(8.25,1.875,148.5,8.75,'Address background',1.25),caption('Address',82.5,6.25),
  ['path',{d:'M-5 0A3 3 0 1 1-8-3',fill:'none',stroke:'Text color',transform:'translate(156.75 6.25)'}],
  ['path',{d:'M-8-4L-6-3L-8-2Z',fill:'Text color',transform:'translate(156.75 6.25)'}]
];
function toggle(initial,properties){
  const on=String(properties?.State??initial).toLowerCase()==='on';
  return [
    rect(0,0,43.5,15,on?'On color':'Knob color',7.5,on?'On color':'Outline color'),
    ['circle',{cx:on?36:7.5,cy:7.5,r:on?6.5:7.5,fill:on?'Knob color':'none',stroke:on?'none':'Outline color'}]
  ];
}
function pages(properties){
  const active=Math.min(5,Math.max(1,Number.parseInt(properties?.Page,10)||5));
  return Array.from({length:5},(_,i)=>['circle',{cx:2.5+i*11.25,cy:2.5,r:2.5,
    fill:i+1===active?'Active color':'Inactive color'}]);
}
const ends=[[0,.5],[1,.5]];
const states=[['switch-on','On'],['switch-off','Off']];
export const iosWidgetFamily={
  slug:'ios-ui-widgets',name:'Mobile utility controls',fitLongSide:true,minScale:1,
  fieldOptions:{Address:{maximumLength:256},State:{type:'choice',choices:{On:'On',Off:'Off'}},
    Page:{type:'choice',choices:{1:'1',2:'2',3:'3',4:'4',5:'5'}}},
  renderArtwork:{'page-control':pages,...Object.fromEntries(states.map(([key,state])=>[key,p=>toggle(state,p)]))},
  rows:[
    ['url','URL','mobile wireframe URL',null,null,165,12.5,ends,
      [['Address','draw.io'],['Fill color','#e0e0e0'],['Address background','#d8d8d8'],['Text color','#222222']],url],
    ...states.map(([key,state])=>[key,'On-off button ('+state+')','mobile wireframe switch',null,null,43.5,15,ends,
      [['State',state],['On color','#38d145'],['Knob color','#ffffff'],['Outline color','#aaaaaa']],toggle(state)]),
    ['page-control','Page control','mobile wireframe page control',null,null,50,5,ends,
      [['Page','5'],['Active color','#222222'],['Inactive color','#aaaaaa']],pages()],
    ['icon','Icon','mobile wireframe icon',null,null,40,36,ends,
      [['Caption','Icon'],['Icon top','#00d0f0'],['Icon bottom','#0080f0'],['Text color','#ffffff']],
      [rect(0,0,40,36,'Icon top',4),caption('Caption',20,18)],['Icon top','Icon bottom','south']]
  ]
};
