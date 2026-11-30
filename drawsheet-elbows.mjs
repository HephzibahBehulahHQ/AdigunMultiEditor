export const drawsheetElbows={
 'drawsheet-horizontal-elbow':{name:'Horizontal Elbow',category:'DrawSheet',axis:'x',style:{endArrow:'elbowHorizontal',endFill:'1'}},
 'drawsheet-vertical-elbow':{name:'Vertical Elbow',category:'DrawSheet',axis:'y',style:{endArrow:'elbowVertical',endFill:'1'}}
};

export function elbowRoute(a,b,axis,snap){
 const mid=snap((a[axis]+b[axis])/2);
 if(axis==='x')return [a,{x:mid,y:a.y},{x:mid,y:b.y},b];
 return [a,{x:a.x,y:mid},{x:b.x,y:mid},b];
}
