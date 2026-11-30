// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android keyboard and indeterminate progress artwork.
const keys=[
 ["rect",0,0,174,100,0,"#000000","none"],
 ["rect",29,78,13.5,19,2.5002,"#333333","none"],
 ["path","M33.17 83.5A2.25 2.25 0 0 1 37.67 83.5L37.67 88A2.25 2.25 0 0 1 33.17 88Z","#ffffff","#ffffff"],
 ["path","M31.67 87.28L31.67 87.78A3.75 3.75 0 0 0 39.17 87.78L39.17 87.28M35.42 91.53L35.42 94.78M33.17 94.78L37.67 94.78","none","#ffffff"],
 ["rect",2,3,13.5,19,2.5002,"#999999","none"],
 ["rect",20,3,13.5,19,2.5002,"#999999","none"],
 ["rect",38,3,13.5,19,2.5002,"#999999","none"],
 ["rect",56,3,13.5,19,2.5002,"#999999","none"],
 ["rect",2,78,22,19,2.5004,"#333333","none"],
 ["rect",150,78,22,19,2.5004,"#333333","none"],
 ["rect",46.44,78,82.56,19,2.5004,"#999999","none"],
 ["rect",73,3,13.5,19,2.5002,"#999999","none"],
 ["rect",90,3,13.5,19,2.5002,"#999999","none"],
 ["rect",107,3,13.5,19,2.5002,"#999999","none"],
 ["rect",124,3,13.5,19,2.5002,"#999999","none"],
 ["rect",141,3,13.5,19,2.5002,"#999999","none"],
 ["rect",158,3,13.5,19,2.5002,"#999999","none"],
 ["rect",11,29,13.5,19,2.5002,"#999999","none"],
 ["rect",29,29,13.5,19,2.5002,"#999999","none"],
 ["rect",47,29,13.5,19,2.5002,"#999999","none"],
 ["rect",65,29,13.5,19,2.5002,"#999999","none"],
 ["rect",82,29,13.5,19,2.5002,"#999999","none"],
 ["rect",99,29,13.5,19,2.5002,"#999999","none"],
 ["rect",116,29,13.5,19,2.5002,"#999999","none"],
 ["rect",133,29,13.5,19,2.5002,"#999999","none"],
 ["rect",150,29,13.5,19,2.5002,"#999999","none"],
 ["rect",150,53.5,22,19,2.5004,"#333333","none"],
 ["rect",133,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",116,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",99,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",82,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",65,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",47,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",29,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",2,53.5,22,19,2.5004,"#333333","none"],
 ["path","M11 63L9 63L13 58L17 63L15 63L15 67L11 67ZM159 59L167 59L167 67L159 67L155 63Z","#ffffff","#ffffff"],
 ["path","M161 61L165 65M165 61L161 65","none","#333333"],
 ["rect",null,null,null,null,null,"none","#000000"],
 ["text",8,13,10,"#ffffff","Q"],
 ["text",27,13,10,"#ffffff","W"],
 ["text",44,13,10,"#ffffff","E"],
 ["text",62,13,10,"#ffffff","R"],
 ["text",80,13,10,"#ffffff","T"],
 ["text",97,13,10,"#ffffff","Y"],
 ["text",114,13,10,"#ffffff","U"],
 ["text",131,13,10,"#ffffff","I"],
 ["text",147,13,10,"#ffffff","O"],
 ["text",164,13,10,"#ffffff","P"],
 ["text",17,38,10,"#ffffff","A"],
 ["text",35,38,10,"#ffffff","S"],
 ["text",53,38,10,"#ffffff","D"],
 ["text",72,38,10,"#ffffff","F"],
 ["text",88,38,10,"#ffffff","G"],
 ["text",106,38,10,"#ffffff","H"],
 ["text",122,38,10,"#ffffff","J"],
 ["text",139,38,10,"#ffffff","K"],
 ["text",156,38,10,"#ffffff","L"],
 ["text",35,63,10,"#ffffff","Z"],
 ["text",53,63,10,"#ffffff","X"],
 ["text",72,63,10,"#ffffff","C"],
 ["text",88,63,10,"#ffffff","V"],
 ["text",106,63,10,"#ffffff","B"],
 ["text",122,63,10,"#ffffff","N"],
 ["text",139,63,10,"#ffffff","M"],
 ["text",12,88,10,"#ffffff","123"],
 ["rect",133,78,13.5,19,2.5002,"#333333","none"],
 ["path","M156 85L156 90L153 87.5Z","#ffffff","#ffffff"],
 ["path","M156 87.5L165 87.5L165 84","none","#ffffff"],
 ["text",139,88,10,"#ffffff","."],
 ["rect",null,null,null,null,null,"none","#000000"],
 ["text",169,5,5,"#333333","0"],
 ["text",151,5,5,"#333333","9"],
 ["text",134,5,5,"#333333","8"],
 ["text",117,5,5,"#333333","7"],
 ["text",100,5,5,"#333333","6"],
 ["text",83,5,5,"#333333","5"],
 ["text",66,5,5,"#333333","4"],
 ["text",48,5,5,"#333333","3"],
 ["text",30,5,5,"#333333","2"],
 ["text",12,5,5,"#333333","1"],
 ["rect",9,69.5,8,1,0,"#000000","#000000"]
];
const transform='scale('+185/174+' 1)';
const palette={'#000000':'Background color','#333333':'Dark key color','#999999':'Light key color','#ffffff':'Legend color'};
const paint=value=>palette[value]??value;
const keyboardFields=Object.entries(palette).map(([value,field])=>[field,value]);
let label=0;
const keyboardArtwork=keys.map(([tag,...values])=>{
 if(tag==='rect'){
  const [x,y,width,height,rx,fill,stroke]=values;
  return [tag,{x,y,width,height,rx,transform,fill:paint(fill),stroke:paint(stroke)}];
 }
 if(tag==='path'){
  const [d,fill,stroke]=values;
  return [tag,{d,transform,fill:paint(fill),stroke:paint(stroke)}];
 }
 const [x,y,size,fill,value]=values;
 const field='Key label '+(++label);
 keyboardFields.push([field,value]);
 return ['text',{x,y,transform,fill:paint(fill),'font-size':size,'font-family':'Arial',
  'text-anchor':'middle','dominant-baseline':'central'},{field}];
});
const anchors=[[0,.5],[1,.5]];
const gradientCoordinates={gradientUnits:'userSpaceOnUse',x1:0,y1:0,x2:0,y2:50};
export const androidWidgetFamily={
 slug:'android-widgets',name:'Android widgets',minScale:1,fitLongSide:true,
 rows:[
  ['keyboard','Keyboard','Android keyboard',null,null,185,100,anchors,keyboardFields,keyboardArtwork],
  ['indeterminate-progress','Indeterminate Progress Bar','Android indeterminate progress',null,null,149,5,anchors,
   [['Line color','#33b5e5']],[['path',{d:'M0 2.5H25M30 2.5H95M100 2.5H149',fill:'none',stroke:'Line color'}]]],
  ['indeterminate-spinner','Indeterminate Spinner','Android indeterminate spinner',null,null,50,50,anchors,
   [['Left color','#aaaaaa'],['Right color','#ffffff'],['End color','#dddddd']],
   [['path',{d:'M50 10A40 40 0 0 0 50 90V100A50 50 0 0 1 50 0Z',fill:'Left color',transform:'scale(.5)'}],
    ['path',{d:'M50 10A40 40 0 0 1 50 90V100A50 50 0 0 0 50 0Z',fill:'Right color',transform:'scale(.5)'}]],
   [['Left color','End color','south',gradientCoordinates],['Right color','End color','south',gradientCoordinates]]]
 ]
};
