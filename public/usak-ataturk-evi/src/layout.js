export const level = 3.2;
export const front = 5.5;
export const width = 14;
export const depth = 11;
export const stair = {x:0, width:1.65, start:-.35, end:-4.45};
export const spawn = {x:0,z:15.35,y:0,yaw:0,pitch:.18};
export const rooms = [
  {floor:0,name:'Hayat',x:0,z:2.5,w:4,d:6},
  {floor:0,name:'Dokumalar',x:-4.5,z:0,w:5,d:11},
  {floor:0,name:'Giyim ve ev yaşamı',x:4.5,z:0,w:5,d:11},
  {floor:1,name:'Üst kat sofası',x:0,z:0,w:4,d:11},
  {floor:1,name:'Millî Mücadele',x:-4.5,z:0,w:5,d:11},
  {floor:1,name:'Atatürk sergisi',x:4.5,z:0,w:5,d:11},
];
export function canMove(x,z,y,boxes,r=.27) {
  if(Math.abs(x)>12-r || z < -9+r || z > 17-r) return false;
  return !boxes.some(b=>y<b.y+b.h-.04 && y+1.62>b.y &&
    Math.abs(x-b.x)<b.w/2+r && Math.abs(z-b.z)<b.d/2+r);
}
export function ground(x,z,y) {
  const inside=Math.abs(x-stair.x)<stair.width/2;
  if(inside && z<stair.start && z>stair.end)
    return level*(stair.start-z)/(stair.start-stair.end);
  return y>level/2 ? level : 0;
}
export function stepPlayer(p,dx,dz,boxes) {
  const tryMove=(x,z)=>{
    const y=ground(x,z,p.y);
    if(Math.abs(y-p.y)<.3 && canMove(x,z,y,boxes)){
      p.x=x;p.z=z;p.y=y;
    }
  };
  tryMove(p.x+dx,p.z);
  tryMove(p.x,p.z+dz);
}
