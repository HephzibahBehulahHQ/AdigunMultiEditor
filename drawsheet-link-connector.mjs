// DrawSheet Link Connector uses two rails offset by two world units.
export function linkRailPath(route){
 const points=route.filter((p,i)=>!i||p.x!==route[i-1].x||p.y!==route[i-1].y);
 if(points.length<2)return '';
 const normals=points.slice(1).map((p,i)=>{
  const dx=p.x-points[i].x,dy=p.y-points[i].y,length=Math.hypot(dx,dy);
  return [-dy/length,dx/length];
 });
 const offsets=points.map((_,i)=>{
  const [ax,ay]=normals[Math.max(0,i-1)];
  const [bx,by]=normals[i]??[ax,ay];
  const divisor=1+ax*bx+ay*by;
  return divisor>.1?[(ax+bx)/divisor,(ay+by)/divisor]:[ax,ay];
 });
 return [-2,2].map(side=>'M'+points.map(({x,y},i)=>{
  const [nx,ny]=offsets[i];
  return [x+side*nx,y+side*ny].join(' ');
 }).join('L')).join('');
}
