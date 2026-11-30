function world(T,scene,s){
let rng=381;const random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
const mats=new Map(), shapes=new Map(), motions=[],walls=[];
function material(color){if(mats.has(color))return mats.get(color);const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#ededeb';g.fillRect(0,0,128,128);for(let i=0;i<1600;i++){const a=random()*.24;g.fillStyle='rgba(80,65,55,'+a+')';g.fillRect(random()*128,random()*128,random()*6+1,random()*2+1)}const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;const m=new T.MeshStandardMaterial({color,map:tex,roughness:.88});mats.set(color,m);return m}
function obj(type,x,y,z,w,h,d,color){if(!shapes.has(type))shapes.set(type,type==='rock'?new T.IcosahedronGeometry(1,1):type==='tube'?new T.CylinderGeometry(.5,.55,1,12):type==='ball'?new T.SphereGeometry(.5,12,8):new T.BoxGeometry(1,1,1));const o=new T.Mesh(shapes.get(type),material(color));o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
const box=(...a)=>obj('box',...a),rock=(...a)=>obj('rock',...a),tube=(...a)=>obj('tube',...a);
function wall(x,z,w,h,d,c){box(x,h/2,z,w,h,d,c);walls.push([x,z,w/2+.22,d/2+.22])}
function arch(x,z,r,leg,col,depth=1){for(let side of [-1,1])wall(x+side*(r+.25),z,.52,leg,depth,col);for(let i=0;i<17;i++){const a=(i+.5)*Math.PI/17;box(x+Math.cos(a)*(r+.25),leg+Math.sin(a)*(r+.25),z,(r+.25)*Math.PI/17+.025,.51,depth,col).rotation.z=a-Math.PI/2}}
const sky=s.sky;scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,s.cave?.052:.024);scene.add(new T.HemisphereLight(s.cave?0xe8efff:0xfff2cf,s.cave?0x59506b:0x807960,s.cave?.83:1.05));const sun=new T.DirectionalLight(0xffe4bd,1.45);sun.position.set(-12,18,13);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-22,right:22,top:23,bottom:-23,near:.1,far:75});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.035;sun.shadow.bias=-.0003;scene.add(sun);
const ground=box(0,-.22,-2,110,.4,100,s.floor);ground.material=ground.material.clone();ground.material.map=ground.material.map.clone();ground.material.map.repeat.set(55,50);ground.material.map.needsUpdate=true;
if(s.cave){box(0,8.2,-2,23,1.5,45,s.rock[1]);sun.intensity=.38}
function lamp(x,z,color){const l=new T.PointLight(color,1.08,10);l.position.set(x,2.2,z);scene.add(l);tube(x,.6,z,.13,1.2,.13,'#4d443b');const m=box(x,1.26,z,.25,.42,.25,'#ffe7a1');m.material=new T.MeshBasicMaterial({color:0xffe6a1})}
function tree(x,z){tube(x,1.1,z,.42,2.2,.4,'#755743');for(let i=0;i<3;i++){const o=rock(x+(i-1)*.61,2.8+i*.25,z,1.55,1.63,1.3,['#647c58','#83995d','#738b58'][i]);motions.push(t=>o.rotation.z=.03*Math.sin(t+i+x))}}
function cave(){const colors=s.rock;for(let side of [-1,1])for(let j=0;j<18;j++){let z=14-j*1.85,x=side*(7.6+1.3*Math.sin(j*.73));const o=rock(x,2.8,z,2.1+random(),3.8+random()*1.5,2.2,colors[j%colors.length]);o.rotation.z=side*.14;rock(x*.7,6.2,z,4.5,1.8+random(),3,colors[(j+1)%colors.length])}for(let i=0;i<7;i++)rock(i*2-6,2.6,-18,2.8,4,2.3,colors[i%colors.length]);}
function river(x){const water=box(x,-.02,-2,6,.16,55,'#547f7d');for(let k=0;k<23;k++){let z=15-k*1.7;const glint=box(x+Math.sin(k)*1.7,.085,z,.4+random()*1.2,.02,.08,'#91b5ac');motions.push(t=>glint.position.z=z+Math.sin(t+k)*.48)}walls.push([x,-3,2.95,27])}
function skyline(){for(let i=0;i<18;i++){let a=i*Math.PI/9;rock(Math.sin(a)*38,-1,Math.cos(a)*37,8+random()*5,5+random()*7,8,'#9c977f')}for(let i=0;i<8;i++){let a=i*.87;let cloud=obj('ball',Math.sin(a)*32,15+random()*5,Math.cos(a)*34,7,1.4,2,'#f1eada');motions.push(t=>cloud.position.x=Math.sin(a)*32+Math.sin(t*.045+a)*3)}}
function plaque(x,z,c){
 const n=s.stops.reduce((best,item)=>Math.hypot(item.x-x,item.z-z)<Math.hypot(best.x-x,best.z-z)?item:best);
 const sx=n.x>0?n.x+1.45:n.x-1.45,sz=n.z+.8;
 tube(sx,.68,sz,.13,1.36,.13,'#594d40');
 const cv=document.createElement('canvas');cv.width=768;cv.height=224;const g=cv.getContext('2d');
 g.fillStyle='#353d39';g.fillRect(0,0,768,224);g.fillStyle='#e2b875';g.fillRect(0,0,768,10);g.textAlign='center';g.font='26px sans-serif';g.fillText(s.city.toLocaleUpperCase('tr'),384,71);g.fillStyle='#fff2d6';g.font='bold 51px sans-serif';g.fillText(n.name,384,152,735);
 const tex=new T.CanvasTexture(cv);tex.anisotropy=4;
 const face=new T.MeshBasicMaterial({map:tex}),edge=material(c);
 const board=new T.Mesh(new T.BoxGeometry(1.72,.51,.09),[edge,edge,edge,edge,face,face]);board.position.set(sx,1.45,sz);scene.add(board);
 walls.push([sx,sz,.99,.29])
}

skyline();function portal(x,z,style){const c=['#b29c83','#c1a687','#bbab93'][style];arch(x,z,1.45,2.25,c,1.3);for(let side of [-1,1]){wall(x+side*2.37,z,1.22,5.5,1.55,c);for(let j=0;j<13;j++){let y=.43+j*.37;if(style===1){for(let p of [-1,1])obj('ball',x+side*2.37+p*.15,y,z+.82,.43,.24,.16,'#a48b70').rotation.z=p*.55}else{box(x+side*2.37,y,z+.83,.42,.42,.13,'#a89579').rotation.z=Math.PI/4;box(x+side*2.37,y,z+.91,.19,.19,.07,c).rotation.z=Math.PI/4}}}box(x,5.35,z,5.95,.56,1.65,c);for(let j=0;j<13;j++)box(x+(j-6)*.41,5.42,z+.87,.24,.24,.13,'#a08c73').rotation.z=Math.PI/4}
portal(-3.7,2,0);portal(4.2,-4.7,1);portal(-1.8,-13.5,2);for(let i=0;i<12;i++){box(0,.012,12-i*2.3,3.4,.04,2.22,'#ccbea7');rock(13,1.2,12-i*3,3,2,3,'#b4a38d')}for(const n of s.stops)plaque(n.x,n.z,'#baa78a');

const marker=new T.Mesh(new T.TorusGeometry(.22,.045,8,24),new T.MeshBasicMaterial({color:0xffcb70}));scene.add(marker);return {marker,walk:(x,z)=>Math.abs(x)<(s.cave?5.4:9.2)&&z<12&&z> -15&&!walls.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d),animate:t=>{marker.rotation.y=t;for(const run of motions)run(t)}}}
