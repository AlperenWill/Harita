import * as T from 'three';
import {front,level,stair} from './layout.js';
import {exhibits,guides} from './content.js';

function seeded(seed) {
  return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
}
function texture(colors, style) {
  const c=document.createElement('canvas'); c.width=c.height=256;
  const g=c.getContext('2d'), random=seeded(313);
  g.fillStyle=colors[0];g.fillRect(0,0,256,256);
  for(let i=0;i<5500;i++){
    g.fillStyle=colors[1+i% (colors.length-1)];g.globalAlpha=random()*.19;
    const x=random()*256,z=random()*256;
    g.fillRect(x,z,style==='wood'?1+random()*2:1+random()*4,style==='wood'?18+random()*98:1+random()*4);
  }
  g.globalAlpha=1;
  if(style==='stone' || style==='tile'){
    const h=style==='stone'?32:16;
    g.strokeStyle=colors[1];g.lineWidth=2;
    for(let y=0;y<256;y+=h){
      g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke();
      for(let x=y/h%2*24;x<256;x+=48){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h);g.stroke();}
    }
  }
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  return tex;
}
function woven(kilim) {
  const c=document.createElement('canvas');c.width=256;c.height=384;
  const g=c.getContext('2d');g.fillStyle=kilim?'#853f32':'#75292d';g.fillRect(0,0,256,384);
  for(let i=0;i<5;i++){g.strokeStyle=['#e0b16d','#304e50','#d09b66','#43292b','#e0b16d'][i];g.lineWidth=5;g.strokeRect(8+i*6,8+i*6,240-i*12,368-i*12);}
  for(let y=77;y<340;y+=76) for(const x of [79,177]) for(let i=0;i<3;i++){
    const n=30-i*9;g.fillStyle=['#dfb373','#355c57','#efe0b1'][i];
    g.beginPath();g.moveTo(x,y-n);g.lineTo(x+n,y);g.lineTo(x,y+n);g.lineTo(x-n,y);g.fill();
  }
  const rand=seeded(71);for(let j=0;j<5000;j++){g.fillStyle=j%2?'#0002':'#fff2';g.fillRect(rand()*256,rand()*384,3,1);}
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex;
}
export function createScene(){
  const scene=new T.Scene();scene.background=new T.Color('#b9cbd0');scene.fog=new T.Fog('#b9cbd0',27,82);
  const solids=[];const markers=new Map();
  const material=(color,roughness=.85,map=null,metalness=0)=>new T.MeshStandardMaterial({color,roughness,map,metalness});
  const blue=material('#b8d6dc',.93,texture(['#f4f5ed','#bbb7ab','#fff'],'plaster'));
  const cream=material('#f4ebd7',.9);const interior=material('#d9e6dc',.91,blue.map);
  const stone=material('#b9b4a9',.95,texture(['#c0b8a8','#777565','#e8dfcc'],'stone'));
  const street=material('#aba69c',.99,texture(['#c9c0ab','#827d72','#eae2cf'],'stone'));
  const wood=material('#936248',.73,texture(['#ba835a','#442517','#ebbd86'],'wood'));
  const dark=material('#624532',.76,wood.map);const floor=material('#b88b65',.84,wood.map);
  const iron=material('#323333',.44,null,.45);const brass=material('#b68042',.49,null,.64);
  const red=material('#a95a49',.93,texture(['#c67a60','#814839','#e59a79'],'tile'));
  const pane=material('#7e9fa5',.32,null,.18);const grass=material('#657762');
  const marble=material('#dccbb1',.93);
  const cube=new T.BoxGeometry(); const geoCylinder=new T.CylinderGeometry(.5,.5,1,20);
  function mesh(geo,m,x,y,z,w=1,h=1,d=1){
    const o=new T.Mesh(geo,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;
  }
  function box(x,y,z,w,h,d,m,solid=false){
    if(solid)solids.push({x,y,z,w,h,d});
    return mesh(cube,m,x,y+h/2,z,w,h,d);
  }
  function wall(x,y,z,w,h,d,m=blue){return box(x,y,z,w,h,d,m,true);}
  box(0,-.23,4,110,.2,110,grass).castShadow=false;
  for(let x=-12;x<12;x+=2)for(let z=-9;z<17;z+=2)box(x+1,-.09,z+1,2,.09,2,street).castShadow=false;
  for(const side of [-1,1]){
    box(side*10.4,-.03,.4,1.55,.13,13.5,stone);
    box(side*10.4,.08,.4,1.40,.04,13.3,grass);
    for(let j=0;j<3;j++){
      const z=j*4-4;
      mesh(geoCylinder,dark,side*10.45,.83,z,.22,1.66,.22);
      mesh(new T.IcosahedronGeometry(1,1),grass,side*10.45,2.1,z,.9,1.15,.85);
    }
    wall(side*12.1,0,3.45,.45,.67,25,stone);
  }
  wall(0,0,-9.04,24.4,.73,.32,stone);
  box(0,0,0,14,.035,11,stone);
  for(const y of [.036,level]){
    for(let i=0;i<56;i++){
      const x=-6.875+i*.25;
      const start=y===level&&Math.abs(x)<1.02?stair.start:-5.45;
      box(x,y,(start+5.45)/2,.245,.025,5.45-start,i%5===1?wood:floor);
      if(start!==-5.45)box(x,y,-4.97,.245,.025,.96,floor);
    }
  }
  box(0,level-.17,2.58,14,.17,5.74,dark);
  box(0,level-.17,-4.98,14,.17,.94,dark);
  for(const s of [-1,1])box(s*4,level-.17,-2.4,6,.17,4.1,dark);
  box(0,level,5.66,14.45,.025,.52,floor);
  box(0,6.17,0,14,.16,11,floor);
  for(let x=-6.75;x<7;x+=.5)box(x,6.12,0,.035,.055,10.93,dark);
  for(const y of [0,level]){
    const h=y?2.97:3.2;
    for(const x of [-2,2]){
      wall(x,y,-1.7,.17,h,7.55,interior);
      wall(x,y,4.84,.17,h,1.23,interior);
      wall(x,y+2.13,3.27,.17,h-2.13,1.94,interior);
      for(const z of [2.27,4.27])box(x,y,z,.25,2.18,.12,wood);
      box(x,y+2.1,3.27,.26,.13,2.13,wood);
    }
  }
  function window(x,y,z,rotation,w,h,bars,trim=dark){
    const group=new T.Group();group.position.set(x,y,z);group.rotation.y=rotation;scene.add(group);
    function part(a,b,c,u,v,t,m){
      const piece=new T.Mesh(cube,m);piece.scale.set(u,v,t);piece.position.set(a,b,c);
      piece.castShadow=true;piece.receiveShadow=true;group.add(piece);
    }
    part(0,0,0,w,h,.045,pane);
    for(const s of [-1,1]){
      part(s*w/2,0,0,.09,h+.14,.19,trim);
      part(0,s*h/2,0,w+.12,.09,.19,trim);
    }
    part(0,0,0,.045,h,.14,trim);part(0,.12,0,w,.045,.15,trim);
    part(0,-h/2-.077,.043,w+.24,.08,.27,cream);
    if(bars)for(let a=-.4;a<=.41;a+=.2)part(a,0,.16,.018,h,.023,iron);
  }
  function facade(y, height, center, length, rotation, openings, mat){
    const along=(u)=>[center[0]+u*Math.cos(rotation),center[1]-u*Math.sin(rotation)];
    function segment(a,b,bottom,top){
      if(b-a<.005 || top-bottom<.005)return;
      const [x,z]=along((a+b)/2);
      if(rotation===Math.PI/2 || rotation===-Math.PI/2)wall(x,y+bottom,z,.29,top-bottom,b-a,mat);
      else wall(x,y+bottom,z,b-a,top-bottom,.29,mat);
    }
    let cursor=-length/2;
    for(const opening of openings){
      const {u,w,b,t,door}=opening;
      segment(cursor,u-w/2,0,height);
      segment(u-w/2,u+w/2,0,b);segment(u-w/2,u+w/2,t,height);
      if(!door){const [x,z]=along(u);window(x,y+(b+t)/2,z,rotation,w,t-b,y===0);}
      cursor=u+w/2;
    }
    segment(cursor,length/2,0,height);
  }
  const openings=(xs,w,b,t)=>xs.map(u=>({u,w,b,t}));
  facade(0,level,[0,front],14,0,[...openings([-5.38,-3.31],1.14,.92,2.3),{u:0,w:2.08,b:0,t:2.78,door:true},...openings([3.31,5.38],1.14,.92,2.3)],stone);
  facade(level,2.97,[0,front+.44],14,0,openings([-5.55,-3.7,-1.85,0,1.85,3.7,5.55],1.19,.65,2.49),blue);
  for(const s of [-1,1]){
    facade(0,level,[s*7,0],11,s*Math.PI/2,openings([-3.7,-1.4,1.5,3.8],1.09,1,2.27),stone);
    facade(level,2.97,[s*7.24,0],11.85,s*Math.PI/2,openings([-4,-2,0,2,4],1.1,.68,2.49),blue);
    box(s*7.21,level-.14,.2,.55,.16,11.9,cream);
    box(s*7.23,6.07,.19,.34,.13,11.9,cream);
  }
  for(const y of [0,level])facade(y,y?2.97:level,[0,-5.5],14,Math.PI,openings([-5.35,-3.35,3.35,5.35],1.08,.93,2.43),y?blue:stone);
  // Close window gaps in the collision perimeter.
  for(const y of [0,level]){
    for(const s of [-1,1])solids.push({x:s*(y?7.24:7),y,z:0,w:.29,h:3.2,d:11.9});
    solids.push({x:0,y,z:-5.5,w:14.5,h:3.2,d:.29});
  }
  for(const s of [-1,1])solids.push({x:s*4.02,y:0,z:front,w:5.96,h:3.2,d:.29});
  solids.push({x:0,y:level,z:5.94,w:14.5,h:3,d:.29});
  box(0,level-.22,5.71,14.58,.2,.78,cream);
  box(0,6.04,5.94,14.6,.16,.3,cream);
  for(const x of [-6.82,-2.83,2.83,6.82]){
    box(x,level+.03,6.092,.16,2.91,.11,cream);
    for(let j=0;j<4;j++)box(x,level-.22-j*.12,5.96-j*.08,.18,.13,.37,cream);
  }
  function roof(){
    const a=[-7.9,6.29,-6.06],b=[7.9,6.29,-6.06],c=[7.9,6.29,6.53],d=[-7.9,6.29,6.53],e=[-4.45,8.06,.18],f=[4.45,8.06,.18];
    const geo=new T.BufferGeometry();const verts=[],uv=[];
    for(const [p,q,r] of [[a,e,f],[a,f,b],[b,f,c],[c,f,e],[c,e,d],[d,e,a]]){
      for(const point of [p,q,r]){verts.push(...point);uv.push(point[0]/2.5, (point[2]+point[1]*.6)/2.5);}
    }
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
    red.side=T.DoubleSide;red.map.wrapS=red.map.wrapT=T.RepeatWrapping;
    mesh(geo,red,0,0,0);
    box(0,8.04,.18,8.96,.10,.19,red);
    box(0,6.18,.22,15.23,.12,12.41,dark);
  }
  roof();
  // Segmented masonry arch, layered wooden reveal and two recessed open leaves.
  for(let i=0;i<13;i++){
    const a=(i+.5)*Math.PI/13;
    const x=Math.cos(a)*1.04,y=1.99+Math.sin(a)*.69;
    box(x,y-.095,5.67,.24,.19,.31,marble).rotation.z=a-Math.PI/2;
    box(Math.cos(a)*.97,1.98+Math.sin(a)*.607-.04,5.58,.15,.105,.26,dark).rotation.z=a-Math.PI/2;
  }
  for(const s of [-1,1]){
    box(s*1.065,0,5.51,.14,2.05,.35,marble);
    box(s*.978,.04,5.48,.12,2.02,.31,dark);
    box(s*.932,.05,5.02,.09,2.06,.85,wood);
    for(let j=0;j<4;j++)for(let k=0;k<2;k++){
      const x=s*.877,z=4.81+k*.40,y=.12+j*.46;
      box(x,y,z,.024,.38,.32,dark);
      box(x-s*.018,y+.043,z,.026,.29,.24,wood);
      box(x-s*.036,y+.096,z,.023,.17,.126,dark);
    }
    for(const y of [.22,1.83])box(s*.891,y,5.38,.047,.12,.12,iron);
    mesh(geoCylinder,brass,s*.848,1.02,4.68,.08,.12,.08).rotation.z=Math.PI/2;
  }
  box(0,.01,5.51,2.08,.042,.53,wood);
  box(0,0,5.93,2.7,.035,.39,marble);
  const plaque=document.createElement('canvas');plaque.width=1024;plaque.height=200;
  const ctx=plaque.getContext('2d');ctx.fillStyle='#243532';ctx.fillRect(0,0,1024,200);
  ctx.strokeStyle='#c5a573';ctx.lineWidth=7;ctx.strokeRect(15,15,994,170);
  ctx.fillStyle='#f4dcad';ctx.textAlign='center';ctx.font='bold 59px Georgia';ctx.fillText('ATATÜRK VE ETNOGRAFYA MÜZESİ',512,115);
  const sign=new T.CanvasTexture(plaque);sign.colorSpace=T.SRGBColorSpace;
  box(0,2.69,5.71,2.47,.24,.055,material('#ffffff',.92,sign));
  const count=22;
  for(let i=0;i<count;i++){
    const d=(stair.start-stair.end)/count;
    box(0,level*i/count,stair.start-d*(i+.5),stair.width,level/count,d+.012,i%3?wood:floor);
  }
  for(const s of [-1,1]){
    const x=s*.94;
    for(let i=0;i<=10;i++){
      const y=i*level/10,z=stair.start+i*(stair.end-stair.start)/10;
      box(x,y,z,.062,.91,.064,wood);
    }
    const rail=box(x,level/2+.88,(stair.start+stair.end)/2,.115,.085,5.2,dark);
    rail.rotation.x=Math.atan2(level,stair.start-stair.end);
    box(x,level,stair.start+.02,.12,.9,.12,dark);
  }
  box(0,level+.77,stair.start,.0+1.78,.07,.11,dark);
  for(const x of [-.6,-.3,0,.3,.6])box(x,level,stair.start,.045,.78,.045,wood);
  solids.push({x:0,y:level,z:stair.start,w:1.87,d:.13,h:.88});
  for(const s of [-1,1])solids.push({x:s*.94,y:0,z:-2.4,w:.11,d:4.12,h:level+.86});
  function lantern(x,y,z){
    box(x,y-.55,z,.05,.55,.05,iron);
    mesh(geoCylinder,brass,x,y-.55,z,.48,.065,.48);
    for(let a=0;a<4;a++){
      const t=a*Math.PI/2;
      mesh(new T.SphereGeometry(.075,8,6),cream,x+Math.cos(t)*.21,y-.47,z+Math.sin(t)*.21);
    }
    const light=new T.PointLight('#ffdfac',17,7,2);light.position.set(x,y-.6,z);scene.add(light);
  }
  for(const y of [0,level])for(const x of [-4.55,0,4.55])lantern(x,y+3.04,2.5);
  function rack(x,y,z,w,d){
    box(x,y,z,w,.77,d,dark,true);box(x,y+.77,z,w+.08,.06,d+.08,wood);
  }
  for(const [i,e] of exhibits.entries()){
    const y=e.floor*level;
    const dot=mesh(new T.TorusGeometry(.11,.022,8,24),new T.MeshBasicMaterial({color:'#ffe2a6'}),e.x,y+1.28,e.z);
    dot.castShadow=false;markers.set(e.id,dot);
    if(e.id==='wood')continue;
    if(e.id==='carpet'||e.id==='kilim'){
      const panel=box(e.x-.64,y+.12,e.z,.11,2.38,1.53,dark,true);
      const mat=material('#ffffff',1,woven(e.id==='kilim'));mat.side=T.DoubleSide;
      const rug=mesh(new T.PlaneGeometry(1.37,2.1),mat,panel.position.x+.069,y+1.3,e.z);
      rug.rotation.y=Math.PI/2;
    }else if(e.id==='ewer'||e.id==='tray'){
      rack(e.x+.65,y,e.z,1,1);
      if(e.id==='ewer'){
        mesh(new T.LatheGeometry([[0,0],[.1,0],[.16,.10],[.15,.23],[.08,.32],[.057,.4],[.085,.43]].map(([a,b])=>new T.Vector2(a,b)),24),brass,e.x+.65,y+.83,e.z);
        mesh(new T.TorusGeometry(.105,.022,8,18,4.5),brass,e.x+.78,y+1.08,e.z);
        mesh(geoCylinder,brass,e.x+.49,y+1.14,e.z,.057,.29,.057).rotation.z=-.73;
      }else{
        mesh(geoCylinder,brass,e.x+.65,y+.86,e.z,.75,.06,.75);
        for(const a of [-.15,.15])mesh(geoCylinder,material('#777f6a'),e.x+.65+a,y+.92,e.z,.18,.09,.18);
      }
    }else if(e.id==='clothes'){
      rack(e.x+.73,y,e.z,1,1.12);
      const cloth=material('#743f4a',1,woven(true));const figure=material('#d2b78d');
      mesh(new T.ConeGeometry(.34,.92,8),cloth,e.x+.73,y+1.30,e.z);
      mesh(new T.SphereGeometry(.095,12,10),figure,e.x+.73,y+1.85,e.z);
      for(const s of [-1,1])mesh(geoCylinder,cloth,e.x+.73,y+1.52,e.z+s*.19,.18,.52,.18).rotation.x=s*.33;
    }else{
      const s=e.x<0?-1:1;
      box(e.x+s*.52,y,e.z,.065,.99,.065,iron);
      box(e.x+s*.52,y+.94,e.z,.12,.31,.68,wood);
    }
    dot.rotation.y=i;
  }
  const skin=material('#bd8c68'), hair=material('#3b2c29'), shoes=material('#312e2a');
  for(const [i,g] of guides.entries()){
    const y=g.floor*level, outfit=material(['#315a59','#754953','#4a556e'][i]);
    const capsule=new T.CapsuleGeometry(.5,1,5,10);
    mesh(capsule,outfit,g.x,y+1.16,g.z,.36,.30,.23);
    mesh(new T.SphereGeometry(.13,16,12),skin,g.x,y+1.63,g.z,1,1.14,1);
    mesh(new T.SphereGeometry(.135,16,8,0,Math.PI*2,0,1.65),hair,g.x,y+1.67,g.z);
    for(const s of [-1,1]){
      mesh(capsule,outfit,g.x+s*.107,y+.49,g.z,.135,.41,.14);
      mesh(capsule,outfit,g.x+s*.216,y+1.12,g.z,.11,.25,.11).rotation.z=s*.12;
      mesh(new T.SphereGeometry(.06,10,8),skin,g.x+s*.244,y+.89,g.z);
      box(g.x+s*.107,y,g.z+.046,.155,.105,.26,shoes);
    }
    solids.push({x:g.x,y,z:g.z,w:.46,d:.35,h:1.7});
    const marker=mesh(new T.TorusGeometry(.094,.017,8,22),new T.MeshBasicMaterial({color:'#b5e0c9'}),g.x,y+1.98,g.z);
    marker.castShadow=false;markers.set(g.id,marker);
  }
  scene.add(new T.HemisphereLight('#f1f7ff','#8a7564',2.25));
  const sun=new T.DirectionalLight('#fff0d0',2.4);
  sun.position.set(-10,16,13);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-17;sun.shadow.camera.right=17;
  sun.shadow.camera.top=17;sun.shadow.camera.bottom=-17;sun.shadow.normalBias=.025;sun.shadow.bias=-.00015;
  scene.add(sun);
  return {scene,solids,markers,sun};
}

