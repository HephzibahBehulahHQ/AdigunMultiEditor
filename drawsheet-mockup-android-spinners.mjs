// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android spinner states.
const variants=[
 ['Normal',null,'#999999'],
 ['Focused',null,'#33b5e5'],
 ['Disabled Focused','#207585','#999999','#33b5e5','#ffffff',true],
 ['Disabled Focused Bright','#ccf2ff','#cccccc','#88c5f5','#666666'],
 ['Pressed','#33b5e5','#aaeeff','#33b5e5','#ffffff'],
 ['Pressed Bright','#33b5e5','#666666','#33b5e5','#ffffff']
];
export const androidSpinnerFamily={
 slug:'android-spinners',name:'Android spinners',minScale:1,fitLongSide:true,
 rows:variants.map(([state,fill,mark,outline=mark,ink='currentColor',bold=false])=>{
  const name='Spinner '+state;
  const width=fill?117:110,height=fill?28:10;
  const left=fill?3:0,right=fill?113:110,bottom=fill?24:10,size=10;
  const fields=[['Indicator color',mark],['Text color',ink],['Caption','Item']];
  if(fill)fields.push(['Fill color',fill],['Outline color',outline]);
  const artwork=[
   ['rect',{width,height,rx:fill?height*.15:0,fill:fill?'Fill color':'transparent',
    stroke:fill?'Outline color':'none','stroke-width':1}],
   ['path',{d:'M'+left+' '+bottom+'H'+right,fill:'none',stroke:'Indicator color'}],
   ['path',{d:'M'+(right-size)+' '+bottom+'L'+right+' '+(bottom-size)+'V'+bottom+'Z',
    fill:'Indicator color',stroke:'Indicator color'}],
   ['text',{x:width/2,y:fill?height/2:0,fill:'Text color','font-size':12,'font-family':'Arial',
    'font-weight':bold?'bold':'normal','text-anchor':'middle','dominant-baseline':'central'},{field:'Caption'}]
  ];
  return [state.toLowerCase().replaceAll(' ','-'),name,'Android '+name,null,null,width,height,
   [[0,.5],[1,.5]],fields,artwork];
 })
};
