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

function volume(properties){
  const raw=Number(properties?.Position??60);
  const position=18+116*Math.max(0,Math.min(100,Number.isFinite(raw)?raw:60))/100;
  return [
    rect(0,0,160,14,'transparent'),
    ['path',{d:'M0 32H35L64 0V100L35 68H0Z',fill:'Speaker color',transform:'translate(0 3) scale(.09375 .08)'}],
    ['path',{d:'M0 39H22L41 18V82L22 61H0Z M47 38L50 33A22 22 0 0 1 50 70L47 65A16 16 0 0 0 47 38Z M56.5 20L60 14A42 42 0 0 1 60 86L56.5 81A36 36 0 0 0 56.5 20Z M66 5L70 0A60 60 0 0 1 70 100L66 95A55 55 0 0 0 66 5Z',
      fill:'Speaker color',transform:'translate(146 0) scale(.14458 .14)'}],
    ['path',{d:'M18 7H134',stroke:'Track color'}],
    ['path',{d:'M18 7H'+position,stroke:'Progress color'}],
    ['circle',{cx:position,cy:7,r:7,fill:'Handle color',stroke:'Track color'}]
  ];
}
const pickerItems=Array.from({length:5},(_,i)=>'Item '+(i+1));
const picker=[
  rect(0,0,175,160,'transparent'),
  ['path',{d:'M0 64H172 M0 96H172',stroke:'Divider color','stroke-width':2}],
  ...pickerItems.map((field,i)=>['text',{x:i===2?86:87.5,y:16+32*i,'font-size':15,
    'text-anchor':'middle','dominant-baseline':'central',fill:i===2?'Selected text color':'Other text color'},{field}])
];
function iconGrid(properties){
  const count=key=>Math.max(1,Math.min(20,Number.parseInt(properties?.[key],10)||3));
  const rows=count('Rows'),columns=count('Columns');
  const width=175/(columns+(columns-1)*.1),height=280/(rows+(rows-1)*.1);
  return Array.from({length:rows*columns},(_,i)=>rect(
    (i%columns)*width*1.1,Math.floor(i/columns)*height*1.1,width,height,'Cell color'));
}
const around=[[.5,0],[1,.5],[.5,1],[0,.5]];
iosWidgetFamily.renderArtwork.volume=volume;
iosWidgetFamily.renderArtwork['icon-grid']=iconGrid;
Object.assign(iosWidgetFamily.fieldOptions,{Position:{type:'number'},Rows:{type:'number'},Columns:{type:'number'}});
iosWidgetFamily.rows.push(
  ['volume','Volume Control','mobile wireframe volume slider',null,null,160,14,ends,
    [['Position','60'],['Speaker color','#666666'],['Track color','#bbbbbb'],['Progress color','#0680ff'],
      ['Handle color','#ffffff']],volume()],
  ['picker','Picker','mobile wireframe picker',null,null,175,160,around,
    [...pickerItems.map(field=>[field,field]),['Divider color','#a0a0a0'],
      ['Selected text color','#222222'],['Other text color','#a0a0a0']],picker],
  ['icon-grid','Icon grid','mobile wireframe icon grid',null,null,175,280,around,
    [['Columns','3'],['Rows','3'],['Cell color','#c0c0c0']],iconGrid()]
);
