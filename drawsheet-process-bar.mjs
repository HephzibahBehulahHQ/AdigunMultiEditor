// DrawSheet Process Bar dimensions and child offsets at 986aa7e.
export const processBarType='drawsheet:stencil-process-bar:process-bar';
export const processStepType='drawsheet:stencil-process-step:process-step';
export const processBarBounds={width:296,height:100};
export const processStepOffsets=Array.from({length:3},(_,index)=>({
 x:60+88*index-processBarBounds.width/2,y:61.5-processBarBounds.height/2
}));
const family={namespace:'stencil',discipline:'Design',category:'Diagram shapes',prefix:'SH',
 manufacturer:'',package:'Diagram stencil',fitLongSide:true,minScale:1};
const ink='Text color';
const text=(x,y)=>['text',{x,y,fill:ink,'font-size':14,'font-family':'Arial, sans-serif',
 'text-anchor':'middle','dominant-baseline':'central'},{field:'Caption'}];
const surface=(width,height)=>['rect',{width,height,fill:'transparent','pointer-events':'all'}];
const anchors=[[0,.5],[1,.5]];
export const processBarFamily={
 ...family,slug:'process-bar',name:'Process bars',
 rows:[['process-bar','Process Bar','Process Bar',null,null,296,100,anchors,
  [['Caption','Process Bar'],[ink,'#dceaff']],[surface(296,100),text(148,15)]]]
};
export const processStepFamily={
 ...family,slug:'process-step',name:'Process steps',hidden:true,
 rows:[['process-step','Process Step','Process Step',null,null,100,57,anchors,
  [['Caption','Step'],[ink,'#dceaff'],['Fill color','#18314a'],['Line color','#dceaff']],
  [surface(100,57),['path',{d:'M0 0H80L100 28.5L80 57H0L20 28.5Z',fill:'Fill color',stroke:'Line color'}],text(51,28.5)]]]
};
