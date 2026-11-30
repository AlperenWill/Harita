import { coastAt, shore, island } from './layout.js';

const stone=[.55,.51,.43], rock=[.44,.43,.38], soil=[.48,.44,.32];
const metal=[.21,.29,.29], sand=[.52,.49,.38], wood=[.47,.30,.19];
const plants=[[.38,.46,.29],[.34,.42,.29],[.36,.40,.27],[.46,.48,.32]];

export function coast(g) {
  const { box,quad,triangle,slab,cylinder,beam,leaf,planter,bench,lamp,random,tint }=g;
  // Distinct seabed strips for shallow water and an opaque, view-dependent surface.
  quad([-1600,-1.18,-1600],[-1600,-1.18,1600],[1600,-1.18,1600],[1600,-1.18,-1600],[0,0,0],1);
  for(let i=1;i<shore.length;i++){
    const [az,ax]=shore[i-1],[bz,bx]=shore[i];
    quad([ax-11,-1.177,az],[bx-11,-1.177,bz],[bx,-1.177,bz],[ax,-1.177,az],
      [[.3,0,.1],[.3,0,.1],[.06,.82,.22],[.06,.82,.22]],1);
  }
  for(let i=0;i<island.length;i++){
    const [x,z]=island[i],[a,b]=island[(i+1)%island.length];
    const ox=(z+66)*.12, oz=-(x+136)*.10;
    for(let d=0;d<1;d+=.09){
      const f=d+(random()*.035), px=x+(a-x)*f, pz=z+(b-z)*f;
      crag(px+ox*.30,pz+oz*.30,1.1+random()*1.9,-1.77,.86+random()*.67);
    }
  }
  for(let z=-99;z<101;z+=2.4){
    const x=coastAt(z);
    crag(x-.44-random()*1.4,z,.6+random()*1.12,-1.9,.55+random()*.8);
    if(z<2||z>32){
      if(Math.floor(z/2.4)%3===0) box(x+.20,z,.52,1.12,.74,stone,0,true);
      else box(x+.18,z,.42,2.4,.31,stone,0,true);
    }
  }

  for(const z of [-89,-74,-56,-39,-26,-11,4,24,37,51,70,85,97]) lamp(coastAt(z)+1,z);
  for(const z of [-84,-64,-49,-33,-7,19,34,54,79,92]) {
    bench(coastAt(z)+1.9,z,true);
    if(z%2===0) planter(coastAt(z)+2.1,z+1.52,.68);
  }
  for(const [x,z,s] of [[14,-32,1],[15,-61,.88],[24,-48,1.15],[19,45,1.04],[22,79,.95],
    [82,63,.85],[76,-34,1],[-100,-45,.67],[-126,-65,.74],[-155,-67,.83],[-163,-33,.88],
    [-185,-82,.75],[-178,-98,.68],[-113,-103,.84],[-146,-101,.73],[-103,-78,.9]]) {
    tree(x,z,s,(Math.floor(x+z)&1)===0);
  }
  for(let i=0;i<36;i++){
    const x=-190+random()*106,z=-99+random()*66;
    if(x>-150&&x<-122&&z<-61) continue;
    if(x>-103&&z>-45) continue;
    for(let j=0;j<4;j++) leaf(x+random()*.8,z+random()*.8,.18,.25,.38,tint(plants[i%4],.83+random()*.25));
  }

  for(const z of [-79,-60,47,76]){
    const x=coastAt(z)+5.6;
    for (const [dx,dz] of [[-1,-1.5],[1,-1.5],[-1,1.5],[1,1.5]]) cylinder(x+dx,z+dz,.068,2.55,wood,0,8,true);
    for(let k=-1.05;k<=1.05;k+=.21) box(x+k,z,.14,3.36,.11,wood,2.45);
  }
  // Moorings are offset from the walkable shore and face parallel to the quay.
  boat(-6.1,42,8.1,2.65,[.83,.77,.64],0);
  boat(-8,55,10.7,3.02,[.44,.62,.63],1);
  boat(-4.2,67,6.26,1.9,[.76,.52,.35],2);
  const dockX=coastAt(58);
  slab([[dockX-9,57],[dockX,57],[dockX,59.25],[dockX-9,59.25]],-.13,-.76,[.51,.46,.38]);
  for(let x=dockX-8.5;x<dockX;x+=2) cylinder(x,57.2,.10,.64,metal,-.73);

  // Solid terrain behind the walking boundary. Coarser vegetation and clustered silhouettes.
  for(const [x,z,h,w,d] of [[143,-130,14,150,175],[196,-25,24,170,174],[266,64,43,185,223],[325,-105,64,215,217]]){
    const top=[x,h,z], color=tint(soil,.84+random()*.2);
    for(let i=0;i<10;i++){
      const a=2*Math.PI*i/10,b=2*Math.PI*(i+1)/10;
      triangle(top,[x+Math.cos(b)*w/2,-.9,z+Math.sin(b)*d/2],
        [x+Math.cos(a)*w/2,-.9,z+Math.sin(a)*d/2],tint(color,.87+random()*.22));
    }
  }
  for(let j=0;j<105;j++){
    const x=104+random()*158,z=-117+random()*243,y=-(x-102)*.015+Math.max(0,x-130)*.16;
    box(x,z,4+random()*9,5+random()*7,3+random()*8,tint([[.72,.64,.51],[.78,.73,.64],[.63,.56,.46]][j%3],.79+random()*.19),y);
  }
  for(let z=-89;z<95;z+=5.5){
    box(101,z,.93,4.9,1.65,stone,0,true);
    if(z%2<1) tree(102,z,1.15,true,true);
  }

  function crag(x,z,r,y,h) {
    const points=Array.from({length:6},(_,i)=>{
      const a=i*Math.PI/3,radius=r*(.64+random()*.46);
      return [x+Math.cos(a)*radius,y+random()*.19,z+Math.sin(a)*radius];
    });
    const high=[x+(random()-.5)*r*.8,y+h,z+(random()-.5)*r*.8];
    for(let i=0;i<points.length;i++) triangle(high,points[(i+1)%6],points[i],tint(rock,.78+random()*.34));
    if(random()>.56) quad([x-r*.51,-1.174,z-.38],[x-r*.65,-1.174,z+.2],[x-r*.14,-1.174,z+.24],[x-r*.12,-1.174,z-.22],[.17,.75,.20],1);
  }

  function tree(x,z,scale,tall,far=false) {
    const trunk=[.39,.31,.22], base=0;
    cylinder(x,z,.122*scale,scale*(tall?3.35:1.95),trunk,base,far?5:8,true);
    if(far){
      for(let i=0;i<5;i++) leaf(x,z,1.8+i*.53,1-i*.08,.91,tint(plants[1],.84+i*.03));
      return;
    }
    for(let i=0;i<(tall?24:19);i++){
      const a=i*2.399,r=scale*(.28+random()*.99)*(tall?.64:1.05);
      const y=scale*(tall?2.35+i*.102:1.66+random()*1.08);
      const ex=x+Math.cos(a)*r,ez=z+Math.sin(a)*r;
      if(i%3===0) beam([x,scale*(tall?2.29:1.36),z],[ex,y,ez],.085*scale,trunk);
      const color=tint(plants[i%4],.81+random()*.22);
      leaf(ex,ez,y,scale*(tall?.44:.71),scale*(tall?.66:.48),color);
      if(i%2===0) leaf(ex+.19,ez-.25,y+.21,.41*scale,.29*scale,color);
    }
  }

  function boat(x,z,len,width,color,type){
    const base=-1.36, deck=-.61, material=3;
    const points=[[x,z-len/2],[x-width*.44,z-len*.27],[x-width*.5,z+len*.24],
      [x-width*.39,z+len*.48],[x+width*.39,z+len*.48],[x+width*.5,z+len*.24],[x+width*.44,z-len*.27]];
    const upper=points.map(([x,z])=>[x,deck,z]), lower=points.map(([a,b])=>[x+(a-x)*.68,base,z+(b-z)*.9]);
    for(let i=0;i<upper.length;i++){
      const j=(i+1)%upper.length;
      quad(lower[j],upper[j],upper[i],lower[i],tint(color,.82+random()*.14),material);
      beam(upper[i].map((v,j)=>j===1?v+.05:v),upper[j].map((v,j)=>j===1?v+.05:v),.065,[.91,.89,.79],material);
    }
    slab(points,deck,deck-.07,[.55,.43,.30],color,material);
    for(let k=-len*.35;k<len*.42;k+=.26) box(x,z+k,width*(k<-len*.26?.38:.66),.015,.018,[.34,.27,.20],deck,false,material);
    if(type<2){
      const w=width*.62,d=len*(type===0?.28:.39);
      box(x,z+.25,w,d,type===0?.96:1.19,[.84,.82,.70],deck,false,material);
      box(x,z+.25,w+.19,d+.18,.12,color,deck+(type===0?.96:1.19),false,material);
      for(const side of [-1,1]) box(x+side*w/2,z+.24,.027,d*.69,.39,[.19,.33,.37],deck+.50,false,material);
      box(x,z-d/2+.23,w*.76,.027,.43,[.18,.31,.34],deck+.49,false,material);
    } else{
      for(const k of [-.8,.13,.95]) box(x,z+k,width*.74,.24,.11,wood,deck+.15,false,material);
    }
    if(type===1){
      cylinder(x,z-1.46,.042,2.9,metal,deck,8,false,material);
      beam([x,deck+2.12,z-1.48],[x,deck+1.3,z+.74],.066,metal,material);
    }
    beam([x+width*.36,deck,z+len*.34],[coastAt(z)+.2,.12,z+len*.47],.055,[.63,.57,.44]);
  }
}
