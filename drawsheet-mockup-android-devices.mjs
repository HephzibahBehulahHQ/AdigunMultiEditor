// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android phone and tablet frame artwork.
const frames={
 Phone2:[
  ["path",{"d":"M0 36A36 36 0 0 1 36 0L164 0A36 36 0 0 1 200 36L200 354A36 36 0 0 1 164 390L36 390A36 36 0 0 1 0 354ZZM8 35L8 355L193 355L193 35Z"},"#ffffff"],
  ["ellipse",{"cx":67,"cy":8,"rx":3,"ry":3},"#ffffff"],
  ["rect",{"x":76,"y":366,"width":48,"height":14,"rx":6.0004},"#ffffff"],
  ["rect",{"x":77,"y":7,"width":45,"height":5,"rx":2},"#ffffff"],
  ["ellipse",{"cx":130,"cy":8,"rx":3,"ry":3},"#ffffff"],
  ["ellipse",{"cx":140,"cy":8,"rx":3,"ry":3},"#ffffff"],
  ["ellipse",{"cx":165,"cy":12,"rx":4,"ry":4},"#ffffff"],
  ["path",{"d":"M8 35L8 355L193 355L193 35Z"},"none"]
 ],
 Tab2:[
  ["path",{"d":"M0 36A36 36 0 0 1 36 0L436 0A36 36 0 0 1 472 36L472 650A36 36 0 0 1 436 686L36 686A36 36 0 0 1 0 650ZM52 52L52 636L417 636L417 52Z"},"#ffffff"],
  ["ellipse",{"cx":444,"cy":368,"rx":4,"ry":4},"#ffffff"],
  ["path",{"d":"M5 41A30 30 0 0 1 32 12L442 12A30 30 0 0 1 469 41L469 647A30 30 0 0 1 439 677L32 677A30 30 0 0 1 5 647Z"},"none"],
  ["path",{"d":"M267 12A5 5 0 0 1 272 7L396 7A5 5 0 0 1 401 12"},"none"],
  ["path",{"d":"M267 677A5 5 0 0 0 272 682L396 682A5 5 0 0 0 401 677"},"none"],
  ["path",{"d":"M52 52L52 636L417 636L417 52Z"},"none"]
 ]
};
const devices=[
 ["Phone",200,390,true,false],
 ["Phone (landscape)",390,200,true,true],
 ["Tab",472,686,false,false],
 ["Tab (landscape)",686,472,false,true]
];
export const androidDeviceFamily={
 slug:'android-devices',name:'Android device frames',minScale:1,
 rows:devices.map(([name,width,height,phone,landscape])=>{
  const transform=landscape?(phone?'translate('+width+' 0) rotate(90)':'translate(0 '+height+') rotate(-90)'):undefined;
  const artwork=frames[phone?'Phone2':'Tab2'].map(([tag,geometry,fill])=>[
   tag,{...geometry,...(transform?{transform}:{}),fill:fill==='none'?'none':'Fill color',
    stroke:'Line color','stroke-width':1,'fill-rule':'evenodd'}
  ]);
  const key=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  return [key,name,'Android device wireframe '+name,null,null,width,height,
   [[.5,0],[1,.5],[.5,1],[0,.5]],[['Fill color','#ffffff'],['Line color','#c0c0c0']],artwork];
 })
};
