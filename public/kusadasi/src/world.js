import { createCollision, inside, rectangle } from './collision.js';
import { spawn, shore, coastAt, island, causeway, inn, plaza, photoSpots, streets, buildings } from './layout.js';
import { architecture } from './architecture.js';
import { landmarks } from './landmarks.js';
import { coast } from './environment.js';
import { createPeople } from './people.js';
export { spawn };

const stone = [.64,.55,.43];
const paving = [.63,.59,.51];
const city = [.60,.51,.41];

export function geometry() {
  const vertices = [], solids = [], surfaces = [], signs = [];
  let seed = 542;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const tint = (color, n) => color.map(value => value * n);
  function triangle(a,b,c,color,material=0) {
    const u=b.map((n,i)=>n-a[i]), v=c.map((n,i)=>n-a[i]);
    const cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const normal=cross.map(value=>value/(Math.hypot(...cross)||1));
    for(const [i,p] of [a,b,c].entries()) vertices.push(...p,...normal,...(Array.isArray(color[0])?color[i]:color),material);
  }
  function quad(a,b,c,d,color,material) {
    if(Array.isArray(color[0])){
      triangle(a,b,c,color.slice(0,3),material);
      triangle(a,c,d,[color[0],color[2],color[3]],material);
    }else{
      triangle(a,b,c,color,material);
      triangle(a,c,d,color,material);
    }
  }
  function slab(points,top,bottom,color,side=stone,material=0) {
    const upper=points.map(([x,z])=>[x,top,z]), lower=points.map(([x,z])=>[x,bottom,z]);
    for(let i=1;i<upper.length-1;i++){
      const [a,b,c]=[upper[0],upper[i],upper[i+1]];
      const normalY=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);
      if(normalY>0) triangle(a,b,c,color,material);
      else triangle(a,c,b,color,material);
    }
    const area=points.reduce((sum,[x,z],i)=>{
      const [nx,nz]=points[(i+1)%points.length];
      return sum+x*nz-z*nx;
    },0);
    for(let i=0;i<upper.length;i++){
      const j=(i+1)%upper.length, shade=tint(side,.92+random()*.11);
      if(area>0) quad(lower[i],upper[i],upper[j],lower[j],shade,material);
      else quad(lower[j],upper[j],upper[i],lower[i],shade,material);
    }
  }
  function box(x,z,w,d,h,color,bottom=0,solid=false,material=0) {
    const points=rectangle(x-w/2,x+w/2,z-d/2,z+d/2);
    if(w<=0||d<=0||h<=0) throw new RangeError('Geometri boyutları pozitif olmalı.');
    slab(points,bottom+h,bottom,color,color,material);
    if(solid) solids.push({points,bottom,top:bottom+h});
  }
  function surface(left,right,front,back,low,high,color) {
    const points=rectangle(left,right,front,back);
    if(low===high) slab(points,high,0,color);
    else{
      quad([left,low,front],[left,low,back],[right,high,back],[right,high,front],color);
      quad([left,0,front],[left,low,front],[right,high,front],[right,0,front],color);
      quad([right,0,back],[right,high,back],[left,low,back],[left,0,back],color);
    }
    surfaces.push({ points,height:x=>low+(high-low)*(x-left)/(right-left) });
  }
  function cylinder(x,z,r,h,color,bottom=0,sides=9,solid=false,material=0) {
    const points=Array.from({length:sides},(_,i)=>[x+Math.cos(i*2*Math.PI/sides)*r,z+Math.sin(i*2*Math.PI/sides)*r]);
    slab(points,bottom+h,bottom,color,color,material);
    if(solid) solids.push({points,bottom,top:bottom+h});
  }
  function beam(a,b,width,color,material=0){
    const [x,y,z]=a,[u,v,w]=b;
    const length=Math.hypot(u-x,w-z)||1;
    const px=(w-z)/length*width/2||width/2, pz=(x-u)/length*width/2;
    const left=[x-px,y,z-pz],right=[x+px,y,z+pz],endL=[u-px,v,w-pz],endR=[u+px,v,w+pz];
    quad(left,endL,endR,right,color,material);
    const lower=p=>[p[0],p[1]-width,p[2]];
    quad(left,lower(left),lower(endL),endL,color,material);
    quad(endR,lower(endR),lower(right),right,color,material);
  }
  function leaf(x,z,y,w,h,color){
    for(const angle of [0,1.1,2.2]){
      const c=Math.cos(angle)*w,s=Math.sin(angle)*w;
      quad([x-c,y,z-s],[x,y+h*.5,z],[x+c,y,z+s],[x,y-h*.5,z],color,4);
    }
  }
  function planter(x,z,scale=.6,bottom=0) {
    cylinder(x,z,.42*scale,.48*scale,[.54,.32,.225],bottom,11,true);
    cylinder(x,z,.46*scale,.10*scale,[.62,.40,.30],bottom+.40*scale,11);
    for(let i=0;i<11;i++){
      const a=i*2.399, r=scale*(.1+random()*.34), y=bottom+scale*(.58+random()*.47);
      leaf(x+Math.cos(a)*r,z+Math.sin(a)*r,y,.18*scale,.47*scale,tint([.39,.46,.27],.75+random()*.37));
    }
  }
  function bench(x,z,rotated=false,bottom=0) {
    const wood=[.49,.31,.19], metal=[.21,.26,.24];
    const part=(u,v,w,d,h,c,y,solid=false)=>box(x+(rotated?v:u),z+(rotated?u:v),
      rotated?d:w,rotated?w:d,h,c,bottom+y,solid);
    for(const u of [-.83,.83]) part(u,0,.075,.43,.43,metal,0,true);
    part(0,0,2.02,.48,.087,wood,.43,true);
    for(const v of [-.14,0,.14]) part(0,v,2.07,.126,.028,wood,.518,false);
    for(const y of [.64,.78]) part(0,-.24,2.03,.079,.104,wood,y,true);
  }
  function lamp(x,z,y=0) {
    const metal=[.21,.26,.24];
    cylinder(x,z,.074,2.75,metal,y,8,true);
    cylinder(x,z,.145,.18,metal,y,10);
    cylinder(x,z,.145,.32,[.94,.78,.50],y+2.72,8,false,5);
    cylinder(x,z,.22,.08,metal,y+3.03,8);
  }
  function sign(x,y,z,width,height,name,color,[nx,nz]){
    const slot=signs.length;
    signs.push({name,color});
    const tx=nz,tz=-nx;
    const p=(u,v)=>[x+tx*u*width/2,y+v*height/2,z+tz*u*width/2];
    const v0=(slot*64+1)/1024,v1=(slot*64+63)/1024;
    quad(p(-1,1),p(-1,-1),p(1,-1),p(1,1),[[.002,v0,0],[.002,v1,0],[.998,v1,0],[.998,v0,0]],2);
  }
  return {vertices,solids,surfaces,signs,random,tint,triangle,quad,slab,box,surface,cylinder,beam,planter,bench,leaf,lamp,sign};
}

export function createWorld() {
  const g=geometry();
  const {box, slab, surface, random, tint}=g;
  // Water, walking environment, background and furniture are authored independently.
  for(let i=1;i<shore.length;i++){
    const [az,ax]=shore[i-1],[bz,bx]=shore[i];
    slab([[ax,az],[105,az],[105,bz],[bx,bz]],0,-1.8,city);
    slab([[ax,az],[ax+8.7,az],[bx+8.7,bz],[bx,bz]],.012,-1.8,paving);
    for(let z=az+.45;z<bz-.4;z+=.92){
      const edge=coastAt(z);
      for(let lane=0;lane<7;lane++){
        box(edge+.93+lane*1.18,z+(lane%2)*.16,1.14,.83,.014,tint(paving,.92+random()*.14),.012);
      }
    }
  }
  coast(g);
  const landmarkPoints=landmarks(g);
  const shops=architecture(g);

  surface(14,18,-41,-37,0,.54,paving);
  surface(18,22,-41,-37,.54,.54,paving);
  for(let i=0;i<3;i++) surface(22+i*.38,22+(i+1)*.38,-41,-37,.54-i*.18,.54-i*.18,stone);

  function playable(x,z) {
    return (z>-93 && z<95 && x>coastAt(z)+.38 && x<100)
      || inside(x,z,causeway) || inside(x,z,island);
  }
  const collision=createCollision(playable,g.solids,g.surfaces);
  return {
    vertices:new Float32Array(g.vertices),
    signs:g.signs,
    solids:g.solids,
    npcs:createPeople(shops),
    points:[
      {...photoSpots[0],id:'sahil',text:'Mendirek üzerinden Güvercinada’ya yürüyebilirsiniz.',photo:true},
      {id:'baglanti',x:15,z:-11,title:'Sahilden çarşıya',text:'Taş döşeli geçiş kıyıyı ticari sokaklara bağlar.'},
      {id:'cephe',x:23,z:-14,title:'Çarşı cephesi',text:'Taş söveler, ahşap doğramalar ve farklı kat yükseklikleri Kaleiçi’ndeki cephe çeşitliliğinden esinlendi.'},
      {id:'mendirek',x:7,z:13,title:'Güvercinada yönü',text:'Adanın ana karaya bağlantısını sağlayan mendireğin oyun mesafesi kısaltıldı.'},
      {id:'mola',x:84,z:63,title:'Dinlenme açıklığı',text:'Sokakların arkasındaki bu küçük dinlenme alanı oyun için yorumlandı.',seat:{x:82,z:65,yaw:Math.PI/2}},
      {id:'sahil-bank',x:coastAt(34)+3.1,z:34,title:'Sahil bankı',text:'Sahil yürüyüşüne burada kısa bir mola verebilirsiniz.',seat:{x:coastAt(34)+1.9,z:34,yaw:-Math.PI/2}},
      ...landmarkPoints,...shops,
    ],
    ...collision,
    canStand(x,z) {return collision.occupiable(x,z,collision.ground(x,z));},
    area(x,z){
      if(inside(x,z,island)) return 'Güvercinada';
      if(inside(x,z,causeway)) return 'Mendirek';
      if(inside(x,z,plaza)) return 'Dinlenme alanı';
      if(Math.abs(x-inn.x)<inn.width/2 && Math.abs(z-inn.z)<inn.depth/2) return 'Kervansaray';
      const shop=buildings.find(b=>b.shop&&Math.abs(x-b.x)<b.width/2&&Math.abs(z-b.z)<b.depth/2);
      if(shop) return shop.shop.name;
      if(x>19 && z>-33 && z<71){
        if(z>51) return streets[3].name;
        if(x>70 && z>-11) return streets[1].name;
        if(x>42 && x<52 && z>-14) return streets[2].name;
        return streets[0].name;
      }
      return 'Sahil';
    },
  };
}
