// DrawSheet taper dimensions, applied along the studio's orthogonal route.
export function taperedArrowPath(route){
 const points=route.filter((p,i)=>!i||p.x!==route[i-1].x||p.y!==route[i-1].y);
 if(points.length<2)return '';
 const lengths=[0],normals=[];
 for(let i=1;i<points.length;i++){
  const dx=points[i].x-points[i-1].x,dy=points[i].y-points[i-1].y;
  const length=Math.hypot(dx,dy);
  lengths.push(lengths[i-1]+length);
  normals.push({x:-dy/length,y:dx/length});
 }
 const tip=points.at(-1),last=points.at(-2),total=lengths.at(-1);
 const endLength=total-lengths.at(-2),head=Math.min(8,endLength/2),neckLength=total-head;
 const neck={x:tip.x+(last.x-tip.x)*head/endLength,y:tip.y+(last.y-tip.y)*head/endLength};
 const capNormal=normals.at(-1);
 const offset=(p,n,width)=>[p.x+n.x*width,p.y+n.y*width].join(' ');
 const sides=[-1,1].map(side=>points.slice(0,-1).map((p,i)=>{
  const next=normals[i],prev=normals[i-1]??next;
  const divisor=1+prev.x*next.x+prev.y*next.y;
  const normal=divisor>0?{x:(prev.x+next.x)/divisor,y:(prev.y+next.y)/divisor}:next;
  return offset(p,normal,side*(6-5*lengths[i]/neckLength));
 }));
 return 'M'+[...sides[0],offset(neck,capNormal,-1),offset(neck,capNormal,-4),
  [tip.x,tip.y].join(' '),offset(neck,capNormal,4),offset(neck,capNormal,1),...sides[1].reverse()].join('L')+'Z';
}
