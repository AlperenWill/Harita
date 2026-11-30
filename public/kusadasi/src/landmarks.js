import { island, causeway, inn, keep, photoSpots } from './layout.js';
import { rectangle } from './collision.js';

const limestone=[.64,.58,.48];
const rubble=[.53,.49,.43];
const brick=[.57,.37,.27];
const marble=[.79,.73,.63];
const floor=[.60,.54,.46];

export function landmarks(g) {
  const { box, slab, quad, triangle, cylinder, random, tint, surface, solids, bench } = g;
  const points = [];
  const { x:kx,z:kz,width:kw,depth:kd }=keep;
  const platform = 1.8;
  const keepLeft=kx-kw/2, keepRight=kx+kw/2, keepNorth=kz-kd/2, keepSouth=kz+kd/2;
  g.slab(island,0,-2.4,[.44,.43,.31]);
  g.slab(causeway,-.025,-2.1,[.64,.59,.51]);
  for(let i=0;i<island.length;i++){
    const a=island[i],b=island[(i+1)%island.length];
    if(i===8){
      const gate=[-74,-21.2], edge=[-77.9,-19.5];
      wall(a,gate,3.1,.85,rubble);
      wall(edge,b,3.1,.85,rubble);
      arch(-75.95,-20.35,2.95,.9,2.28,1.5,limestone,.078,[.916,-.402],0);
      cylinder(-72.75,-21.9,1.54,4.18,limestone,0,12,true);
      cylinder(-79,-19.0,1.62,3.95,rubble,0,5,true);
    }else{
      wall(a,b,3.05,.83,rubble);
    }
  }

  // Courtyard and lookout paths lie on the shared ground plane, with a raised keep platform.
  path([[-70,-24],[-87,-26],[-110,-42],[-115,-68],[-137,-66],[-165,-59],[-178,-65],[-178,-75],[-183,-93],[-178,-101]],2.4);
  path([[-137,-66],[-159,-93],[-160,-108],[-178,-101]],2.3);
  path([[-87,-26],[-91,-55],[-92,-71],[-115,-68]],2.0);
  surface(kx-11,kx+11,kz-12,keepSouth+.35,platform,platform,rubble);
  for(let i=0;i<10;i++){
    const z=keepSouth+.35+i*.4;
    surface(kx-1.25,kx+1.25,z,z+.4,platform-i*.18,platform-i*.18,rubble);
  }
  const height=10.7;
  box(keepLeft+1.775,kz,3.55,kd,height,limestone,platform,true);
  box(keepRight-1.02,kz,2.04,kd,height,limestone,platform,true);
  box(kx,keepNorth+1.52,kw-5.59,3.04,height,limestone,platform,true);
  for(const side of [-1,1]) {
    const start=side<0?keepLeft+3.55:kx+1.2;
    const end=side<0?kx-1.2:keepRight-2.04;
    box((start+end)/2,keepSouth-1.55,end-start,3.1,height,limestone,platform,true);
  }
  arch(kx,keepSouth-1.55,2.4,3.1,2.1,1.2,marble,.30,[1,0],platform);
  box(kx-.45,keepSouth-1.55,kw-7.6,3.1,7.0,limestone,platform+3.7,true);
  box(kx,kz,kw,kd,.5,rubble,platform+height);
  for(const x of [keepLeft+.4,keepRight-.4]) box(x,kz,.75,kd,.76,limestone,platform+height+.40);
  for(const z of [keepNorth+.35,keepSouth-.35]) box(kx,z,kw,.75,.76,limestone,platform+height+.40);
  for (const [a,b,c] of [[keepLeft,keepNorth,keepRight],[keepLeft,keepSouth,keepRight]]) {
    courses([a,b],[c,b],height,platform,.032,limestone);
  }
  courses([keepLeft,keepNorth],[keepLeft,keepSouth],height,platform,.025,limestone);
  courses([keepRight,keepNorth],[keepRight,keepSouth],height,platform,.025,limestone);
  // A finished, small interpretive room. Collection objects are illustrative geometry.
  box(kx+.65,kz+.1,3.9,.86,.13,marble,platform+3.52);
  for(const [x,z,scale] of [[kx-2,kz-2,1],[kx+2.6,kz-2.3,.75],[kx+1.3,kz-3,.65]]) {
    box(x,z,.69,.62,.85,[.31,.27,.21],platform,true);
    cylinder(x,z,.15*scale,.41*scale,brick,platform+.85,11);
    cylinder(x,z,.066*scale,.14*scale,brick,platform+.85+.41*scale,10);
    cylinder(x,z,.09*scale,.035,brick,platform+.85+.55*scale,10);
  }
  box(kx-2.1,kz+2,.65,.76,.7,[.32,.28,.21],platform,true);
  box(kx-2.1,kz+2,.5,.59,.17,[.43,.35,.25],platform+.7);
  const view=photoSpots[1];
  surface(-207,-198,-80,-71,3.6,3.6,rubble);
  surface(-198,-179,-77,-73,3.6,0,limestone);
  bench(-203,-78,false,3.6);
  bench(-159,-101);
  g.planter(-88,-33,.45);
  g.planter(-159,-62,.68);
  points.push(
    {id:'ada',x:-82,z:-25,title:'Güvercinada girişi',text:'Güneydoğuya bakan giriş, farklı planlarda iki kuleyle korunur.'},
    {id:'savunma',x:-187,z:-55,title:'Çevre surları',text:'Tok’un rölöve çalışması ve Sağlam’ın araştırması, çevre hattının kayalık araziyi izlediğini ve batıda denize bakan mazgallar bulunduğunu gösterir.'},
    {id:'muze',x:kx,z:kz+2,title:'Deniz ticareti',text:'Belediye, iç kalede açılan Deniz Ticaret Tarihi Sergi Alanı’nda sikke, terazi ve ticari mal örnekleri bulunduğunu bildiriyor. Bu mekândaki örnekler oyuna özgü yorumdur.'},
    {...view,text:'Kıyı çizgisini ve günün son ışığını izleyin.', photo:true},
  );

  const {x,z,width,depth}=inn;
  const l=x-width/2,r=x+width/2,n=z-depth/2,s=z+depth/2;
  const courtW=28.5,courtD=21.5;
  const left=x-courtW/2,right=x+courtW/2,front=z-courtD/2,back=z+courtD/2;
  const outer=[.66,.60,.51], inner=[.75,.68,.58];
  const h=8.75;
  const entranceWidth=3.65, wallWidth=1.26;
  box(l+wallWidth/2,z,wallWidth,depth,h,outer,0,true);
  box(r-wallWidth/2,z,wallWidth,depth,h,outer,0,true);
  box(x,s-wallWidth/2,width,wallWidth,h,outer,0,true);
  for(const side of [-1,1]){
    const span=(width-entranceWidth)/2;
    box(x+side*(entranceWidth/2+span/2),n+wallWidth/2,span,wallWidth,h,outer,0,true);
  }
  arch(x,n+.70,entranceWidth,1.44,2.85,1.82,marble,.28,[1,0],.085);
  box(x,n+.65,entranceWidth,1.3,3.8,outer,4.95,true);
  courses([l,n],[x-entranceWidth/2,n],h,0,.04,outer);
  courses([x+entranceWidth/2,n],[r,n],h,0,.04,outer);
  courses([r,n],[r,s],h,0,.035,outer);
  courses([l,s],[r,s],h,0,.035,outer);
  courses([l,n],[l,s],h,0,.035,outer);
  for (const side of [-1,1]){
    const wx=side<0?l:r;
    box(wx,z,1.6,depth+.42,.19,marble,h-.31);
    for(let dz=n+.68;dz<s;dz+=1.3) crown(wx,dz,[0,1]);
    for(let dx=l+.55;dx<r;dx+=1.34) crown(dx,side<0?n:s,[1,0]);
  }
  function crown(x,z,dir){
    const [a,b]=dir;
    box(x,z,a?.64:1.24,a?1.24:.64,.21,outer,h);
    const p=(u,v,y)=>[x+a*u-b*v,y,z+b*u+a*v];
    triangle(p(-.32,.62,h+.20),p(.32,.62,h+.20),p(0,.62,h+.63),outer);
    triangle(p(.32,-.62,h+.20),p(-.32,-.62,h+.20),p(0,-.62,h+.63),outer);
    quad(p(-.32,-.62,h+.20),p(-.32,.62,h+.20),p(0,.62,h+.63),p(0,-.62,h+.63),outer);
    quad(p(0,-.62,h+.63),p(0,.62,h+.63),p(.32,.62,h+.20),p(.32,-.62,h+.20),outer);
  }
  surface(x-1.78,x+1.78,n-.55,n+1.7,.085,.085,marble);
  slab(rectangle(left,right,front,back),.021,0,[.64,.58,.49]);
  for(let cx=left+.35;cx<right-.3;cx+=.73){
    for(let cz=front+.34;cz<back-.3;cz+=.69)
      box(cx,cz,.70,.65,.008,tint(floor,.93+random()*.19),.022);
  }
  const gallery=3.45;
  for(const wx of [left,right]){
    for(let dz=front+1.6;dz<back-1;dz+=3.45) {
      box(wx,dz,.59,.58,2.23,inner,0,true);
      arch(wx,dz+1.72,2.87,.67,2.02,1.40,inner,.19,[0,1]);
      arch(wx,dz+1.72,2.87,.56,1.32,1.40,inner,.16,[0,1],4.14);
    }
    box(wx+(wx< x?-1:1)*gallery/2,z,gallery+.42,courtD,.32,outer,3.8,true);
    box(wx,z,.53,courtD,.44,inner,3.93);
    const end=wx<x?l+1.25:r-1.25;
    box((end+wx)/2,z,Math.abs(end-wx),courtD,.43,outer,7.16);
    for(let dz=front+1.6;dz<back;dz+=3.45) {
      box(wx+(wx<x?-3.8:3.8),dz,.19,1.2,2.05,[.25,.20,.16],0,true);
      box(wx+(wx<x?-3.68:3.68),dz,.10,1.46,.15,inner,2.03);
    }
  }
  for(const wz of [front,back]){
    for(let dx=left+1.2;dx<right-2;dx+=3.51) {
      if(wz===front && Math.abs(dx-x)<2.3) continue;
      box(dx,wz,.57,.57,2.22,inner,0,true);
      if(wz!==front || Math.abs(dx+1.75-x)>2.7){
        arch(dx+1.75,wz,2.95,.62,2.00,1.40,inner,.18,[1,0]);
        arch(dx+1.75,wz,2.95,.54,1.30,1.40,inner,.16,[1,0],4.14);
      }
    }
    box(x,wz+(wz<z?-1:1)*gallery/2,courtW,gallery+.4,.34,outer,3.8,true);
    box(x,wz,courtW,.55,.45,inner,3.94);
  }
  for (const [xx,zz] of [[x-10,z+6],[x+9,z+6]]) {
    bench(xx,zz);
    g.planter(xx-1,zz+1.9,.48);
  }
  points.push(
    {id:'han',x,z:n-2,title:'Öküz Mehmet Paşa Kervansarayı',text:'Kültür Portalı’na göre 1618’de yaptırılan iki katlı hanın kuzey girişi açık avluya bağlanır.'},
    {id:'avlu',x:x-4,z,title:'Kervansaray avlusu',text:'Avlu çevresindeki revaklar, üst ve alt kat odalarının ortak dolaşımını sağlıyordu.'},
    {...photoSpots[2],text:'Avlunun taş revaklarını kadraja alın.',photo:true},
  );

  return points;

  function path(polyline,width){
    for(let i=1;i<polyline.length;i++){
      const [x,z]=polyline[i-1],[a,b]=polyline[i];
      const length=Math.hypot(a-x,b-z), dx=(b-z)/length*width/2,dz=(x-a)/length*width/2;
      slab([[x+dx,z+dz],[a+dx,b+dz],[a-dx,b-dz],[x-dx,z-dz]],.016,0,floor);
    }
  }

  function wall([x,z],[a,b],height,width,color){
    const length=Math.hypot(a-x,b-z), dx=(b-z)/length*width/2,dz=(x-a)/length*width/2;
    const shape=[[x+dx,z+dz],[a+dx,b+dz],[a-dx,b-dz],[x-dx,z-dz]];
    slab(shape,height,0,color);
    solids.push({points:shape,bottom:0,top:height});
    courses([x+dx,z+dz],[a+dx,b+dz],height,0,.027,color);
    courses([a-dx,b-dz],[x-dx,z-dz],height,0,.027,color);
    // Low, irregular coping follows the terrain wall, with shallow breaks.
    for(let d=.2;d<length-.3;d+=.85) {
      const t=d/length;
      box(x+(a-x)*t,z+(b-z)*t,.55,.56,.11+random()*.10,tint(color,.93+random()*.17),height);
    }
  }

  function courses([x,z],[a,b],height,base,depth,color) {
    const length=Math.hypot(a-x,b-z), tx=(a-x)/length,tz=(b-z)/length;
    for(let y=.15;y<height-.16;y+=.37){
      for(let d=.08+(Math.floor(y/.37)%2)*.24;d<length-.2;){
        const w=Math.min(.29+random()*.77,length-d-.05), shift=(random()-.5)*.05;
        const shade=tint(color,.84+random()*.27);
        const h=.25+random()*.10;
        const p=(u,v,f)=>[x+tx*u+tz*f,base+v,z+tz*u-tx*f];
        for (const side of [-1,1]) {
          const f=side*depth;
          const q=[p(d,y+shift,f),p(d+w,y+shift,f),p(d+w-.06,y+h,f),p(d+.08,y+h-.02,f)];
          if(side<0) q.reverse();
          quad(...q,shade,9);
        }
        d+=w+.035;
      }
    }
  }

  function arch(x,z,width,depth,spring,rise,color,band,dir,base=0) {
    const [ux,uz]=dir, vx=-uz,vz=ux;
    const p=(u,y,v)=>[x+ux*u+vx*v,base+y,z+uz*u+vz*v];
    const count=13;
    for(let i=0;i<count;i++){
      const a=i*Math.PI/count+.014,b=(i+1)*Math.PI/count-.014;
      const ring=(t,outer,v)=>p(Math.cos(t)*(width/2+(outer?band:0)),
        spring+Math.sin(t)*(rise+(outer?band:0)),v);
      for(const side of [-1,1]){
        const v=side*depth/2;
        const face=[ring(a,false,v),ring(b,false,v),ring(b,true,v),ring(a,true,v)];
        if(side<0) face.reverse();
        quad(...face,tint(color,.91+random()*.16));
      }
      quad(ring(a,false,-depth/2),ring(a,false,depth/2),ring(b,false,depth/2),ring(b,false,-depth/2),color);
      quad(ring(a,true,depth/2),ring(a,true,-depth/2),ring(b,true,-depth/2),ring(b,true,depth/2),color);
    }
    for(const side of [-1,1]) {
      const [wx,,wz]=p(side*(width/2+band*.56),0,0);
      box(wx,wz,Math.abs(ux)*band+Math.abs(vx)*depth,Math.abs(uz)*band+Math.abs(vz)*depth,spring,color,base);
    }
  }
}
