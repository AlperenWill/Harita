/* El yapımı sahne geometrisi ve yerel malzemeler. */
function makeWorld(scene, level, index) {
  const T=THREE, group=new T.Group(), solid=[], moving=[], people=[], pins=[], gates=[];
  scene.add(group);
  let seed=level.kind.split('').reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,15);
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const cache=new Map(), geometry=new Map();
  function mat(color,rough=true){
    const key=color+(rough?'r':'s'); if(cache.has(key))return cache.get(key);
    const m=new T.MeshStandardMaterial({color,roughness:.88,flatShading:true});
    if(rough){
      const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;
      const c=canvas.getContext('2d');c.fillStyle='#eeeeea';c.fillRect(0,0,128,128);
      for(let i=0;i<550;i++){c.fillStyle='rgba(45,37,24,'+rand()*.17+')';c.fillRect(rand()*128,rand()*128,rand()*4+.5,rand()*2+.5)}
      m.map=new T.CanvasTexture(canvas);m.map.wrapS=m.map.wrapT=T.RepeatWrapping;
    }
    cache.set(key,m);return m;
  }
  function mesh(g,m,x,y,z,parent=group){
    const o=new T.Mesh(g,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
  }
  function geo(key,fn){if(!geometry.has(key))geometry.set(key,fn());return geometry.get(key)}
  function box(x,y,z,w,h,d,c,p=group){const o=mesh(geo('box',()=>new T.BoxGeometry(1,1,1)),c,x,y,z,p);o.scale.set(w,h,d);return o}
  function cyl(x,y,z,top,bot,h,c,n=12,p=group){return mesh(geo(['c',top,bot,h,n].join(),()=>new T.CylinderGeometry(top,bot,h,n)),c,x,y,z,p)}
  function rock(x,y,z,w,h,d,c,p=group){const o=mesh(geo('rock',()=>new T.IcosahedronGeometry(1,0)),c,x,y,z,p);o.scale.set(w,h,d);return o}
  function oval(x,y,z,w,h,d,c,p){const o=mesh(geo('oval',()=>new T.SphereGeometry(1,12,10)),mat(c,false),x,y,z,p);o.scale.set(w,h,d);return o}
  const k=level.kind, indoor=['museum','mosaics'].includes(k), stone=k==='basaltfort'?'#625d57':k==='reliefs'?'#827e6f':'#d6bc91', trim='#efdbb5', shadow='#aa9270',wood='#79553b';
  const green=['#73856a','#526f59','#859361','#607b68'];
  const waterScene=['lakefort','islandfort','island','port'].includes(k);

function masonry(color){
    const key='duvar'+color;if(cache.has(key))return cache.get(key);
    const cv=document.createElement('canvas');cv.width=512;cv.height=256;const c=cv.getContext('2d');c.fillStyle='#928779';c.fillRect(0,0,512,256);
    for(let row=0;row<6;row++){const y=row*256/6;for(let j=-1;j<=5;j++){
      const x=(j+(row%2)*.46)*102.4,t=Math.round(206+rand()*26);
      c.fillStyle='rgb('+t+','+(t-3)+','+(t-9)+')';c.fillRect(x+1,y+1,100.9,41.5);
      c.fillStyle='rgba(255,250,234,.36)';c.fillRect(x+2,y+2,99,2);
      for(let n=0;n<55;n++){c.fillStyle='rgba(86,69,52,'+(rand()*.15)+')';c.fillRect(x+rand()*101,y+rand()*40,rand()*7+1,rand()*2+1)}
    }}
    const texture=new T.CanvasTexture(cv);texture.wrapS=texture.wrapT=T.RepeatWrapping;
    const m=new T.MeshStandardMaterial({color,map:texture,roughness:.94});cache.set(key,m);return m
  }
  function block(x,z,w,h,d,col=stone){
    const g=geo(['wall',w,h,d].join(),()=>{const b=new T.BoxGeometry(w,h,d);const pos=b.attributes.position,n=b.attributes.normal,uv=b.attributes.uv;
      for(let i=0;i<pos.count;i++){const u=Math.abs(n.getX(i))>.5?pos.getZ(i):pos.getX(i),v=Math.abs(n.getY(i))>.5?pos.getZ(i):pos.getY(i);uv.setXY(i,u/5,v/2.5)}return b});
    mesh(g,masonry(col),x,h/2,z);solid.push([x,z,w/2+.24,d/2+.24])
  }
  function column(x,z,h=5){
    box(x,.17,z,1.22,.34,1.22,trim);cyl(x,.48,z,.54,.62,.28,shadow);
    cyl(x,h/2+.38,z,.39,.49,h-.4,stone,16);cyl(x,h+.25,z,.59,.43,.38,trim);box(x,h+.52,z,1.35,.22,1.35,trim);
    solid.push([x,z,.59,.59]);
  }
  function arch(x,z,r,leg,depth,col=stone){
    for(const side of [-1,1])block(x+side*(r+.32),z,.65,leg,depth,col);
    const shape=new T.Shape();shape.absarc(0,0,r+.66,0,Math.PI,false);shape.absarc(0,0,r,Math.PI,0,true);shape.closePath();
    mesh(geo(['arch',r,depth].join(),()=>new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:12})),col,x,leg,z-depth/2);
    for(let i=0;i<9;i++){const a=(i+.5)*Math.PI/9;const joint=box(x+(r+.32)*Math.cos(a),leg+(r+.32)*Math.sin(a),z+depth/2+.025,.035,.65,.05,shadow);joint.rotation.z=a-Math.PI/2}
  }
  function water(x,y,z,w,d){
    const g=new T.PlaneGeometry(w,d,32,24);g.rotateX(-Math.PI/2);
    const o=mesh(g,new T.MeshStandardMaterial({color:k==='fountain'?'#6eccc2':'#4eaaa9',roughness:.32,metalness:.13,flatShading:true}),x,y,z);o.castShadow=false;
    const pos=g.attributes.position;moving.push(t=>{for(let i=0;i<pos.count;i++)pos.setY(i,.055*Math.sin(pos.getX(i)*.8+t*1.6)+.04*Math.sin(pos.getZ(i)*1.1+t));pos.needsUpdate=true;g.computeVertexNormals()});
  }
  function mosaic(x,z,w){
    const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');c.fillStyle='#b5a385';c.fillRect(0,0,256,256);
    for(let i=0;i<40;i++)for(let j=0;j<40;j++){
      const a=i-19.5,b=j-19.5,r=Math.hypot(a,b),edge=Math.min(i,j,39-i,39-j);
      const pattern=edge<3?(i+j)%4<2:Math.cos(Math.atan2(b,a)*(k==='stadium'?8:6))*3+9>r||Math.abs(r-14)<1.2;
      c.fillStyle=pattern?['#34574d','#4f665a','#7c4935'][Math.floor(rand()*3)]:['#d4b281','#e6d0a4','#c3986d'][Math.floor(rand()*3)];
      c.fillRect(i*6.4,j*6.4,5.9,5.9)
    }
    const m=new T.MeshStandardMaterial({map:new T.CanvasTexture(cv),roughness:.98});box(x,.11,z,w,.12,w,m);
  }
  function temple(x,z,w=9){for(let i=0;i<3;i++)box(x,.13+i*.17,z,w+2-i,.22,6.5-i*.6,trim);
    for(let i=0;i<4;i++)column(x-w/2+i*w/3,z+1.8,4.4);
    block(x,z-1.5,w-1,4.5,1.3);box(x,5.13,z,w+1,.55,5,trim);
    const s=new T.Shape();s.moveTo(-w*.57,0);s.lineTo(w*.57,0);s.lineTo(0,2);s.closePath();
    mesh(new T.ExtrudeGeometry(s,{depth:5.4,bevelEnabled:false}),stone,x,5.4,z-2.7);
  }
  function battlement(x,z,w,h){block(x,z,w,h,1.5);for(let a=-w/2+.5;a<w/2;a+=1.45)box(x+a,h+.4,z,.8,.8,1.5,trim)}
  function tower(x,z,r,h){cyl(x,h/2,z,r,r+.3,h,stone,10);cyl(x,h-.23,z,r+.25,r+.13,.48,trim,10);
    for(let i=0;i<10;i++){const a=i*Math.PI/5;box(x+Math.sin(a)*r,h+.35,z+Math.cos(a)*r,.68,.72,.67,trim)}
    box(x,h*.68,z+r,.23,.85,.09,'#574e42');solid.push([x,z,r+.2,r+.2]);
  }
  function gate(x,z){const p=new T.Group();p.position.set(x-1.4,0,z);group.add(p);box(1.4,1.45,0,2.8,2.9,.18,wood,p);
    for(const y of [.55,2.3])box(1.4,y,.15,2.74,.16,.1,'#514838',p);
    const barrier=[x,z,1.62,.34];solid.push(barrier);
    const item={p,x,z,open:false};gates.push(item);moving.push((t,dt)=>{p.rotation.y+=((item.open?-1.42:0)-p.rotation.y)*Math.min(1,dt*5);barrier[2]=Math.abs(p.rotation.y)>1?.03:1.62;barrier[0]=barrier[2]<1?x-1.4:x});
  }
  function house(x,z,n){const wall=['#d8c3a0','#d9a880','#d5c5ad'][n%3];block(x,z,4.9,5,4.8,wall);box(x,3.65,z+2.53,3.45,2.25,.95,wall);
    for(const a of [-1.5,-.5,.5,1.5]){box(x+a,3.9,z+3.03,.56,1.04,.08,'#465b59');box(x+a,3.9,z+3.08,.065,1.08,.06,wood)}
    for(const a of [-1.75,1.75])box(x+a,3.65,z+3.02,.12,2.3,.12,wood);
    box(x,.98,z+2.45,1.1,1.96,.14,wood);box(x,2.48,z+2.65,3.75,.23,1,wood);
    const roof=cyl(x,5.52,z,0,4.3,1.23,'#aa6549',4);roof.rotation.y=Math.PI/4;
  }
  function point(x,z){pins.push({x,z})}
  if(k==='sinkholes'){
    const shape=new T.Shape();shape.moveTo(-73,-73);shape.lineTo(73,-73);shape.lineTo(73,73);shape.lineTo(-73,73);shape.closePath();
    for(const x of [-5,5]){const hole=new T.Path();hole.absarc(x,6,3.2,0,Math.PI*2,true);shape.holes.push(hole);
      const wall=new T.CylinderGeometry(3.22,2.35,6.5,28,4,true);const m=mat(shadow).clone();m.side=T.DoubleSide;mesh(wall,m,x,-3.25,-6);cyl(x,-6.53,-6,2.4,2.4,.1,'#453f32',28)}
    const top=new T.ShapeGeometry(shape,32);top.rotateX(-Math.PI/2);mesh(top,mat('#bba87f'),0,-.03,0)
  }else{
    const w=waterScene?37:145,d=waterScene?44:145,cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');
    c.fillStyle=indoor?'#bdb5a5':k==='port'?'#bdaf8c':'#af9f79';c.fillRect(0,0,256,256);
    for(let i=0;i<145;i++){const a=rand()*256,b=rand()*256,r=6+rand()*21,gr=c.createRadialGradient(a,b,0,a,b,r);gr.addColorStop(0,indoor?'rgba(115,101,85,.08)':'rgba(88,101,55,.24)');gr.addColorStop(1,'rgba(89,96,63,0)');c.fillStyle=gr;c.fillRect(a-r,b-r,2*r,2*r)}
    for(let i=0;i<6400;i++){c.fillStyle=rand()<.5?'rgba(69,62,44,.13)':'rgba(238,218,173,.27)';c.fillRect(rand()*256,rand()*256,rand()*2+.5,rand()*1.5+.5)}
    const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(w/7,d/7);
    box(0,-.43,0,w,.75,d,new T.MeshStandardMaterial({map:tex,roughness:.99}))
  }
  if(waterScene)water(0,-.65,0,230,230);
  for(let i=0;i<65;i++){const x=rand()*30-15,z=rand()*32-16;if(Math.abs(x)<6||indoor)continue;rock(x,.05,z,.15+rand()*.36,.1+rand()*.22,.28,shadow)}
  const pathColor=indoor?'#d8d0bd':'#cdbb9a';
  for(let j=0;j<16;j++)for(let i=0;i<3;i++)box((i-1)*1.14+(j%2)*.2,.004,j*1.66-13,1.1,.045,1.60,j%4===1?trim:pathColor);
  if(k==='fountain'){
    block(0,-10,16,4.8,1);for(let i=-2;i<=2;i++){arch(i*3,-9.22,.92,2,.5,trim);column(i*3-1.4,-8.3,4.45);cyl(i*3,2.2,-8.43,.065,.1,3.2,'#89d8cd')}
    box(0,5.05,-9,16.8,.45,2.7,trim);box(0,.32,-6.9,16.6,.6,3.9,stone);water(0,.64,-6.95,15.8,3.2);
    for(let i=-1;i<=1;i++)column(11,i*4,2.9+i*.5);point(-5,-4);point(1,-4);point(8,2)
  }else if(k==='stadium'||k==='theatre'){
    if(k==='stadium'){for(const side of [-1,1])for(let i=0;i<5;i++)box(side*(6+i*.82),.23+i*.28,-3,1,.46+i*.55,22,stone);box(0,.04,6,9,.06,.3,trim);mosaic(10,10,4.8);point(-2,6);point(-4,-5);point(10,10)}
    else{for(let j=0;j<5;j++)for(let i=0;i<13;i++){const a=(i-6)*.19,r=5+j*.95;let seat=box(Math.sin(a)*r,.26+j*.31,-5-Math.cos(a)*r,1.2+j*.21,.52+j*.62,1.1,stone);seat.rotation.y=-a}
      for(let i=0;i<4;i++)column(-9,i*3-2,3.2);point(-8,4);point(4,-8);point(0,-4)}
  }else if(k==='terrace'){for(let i=0;i<3;i++){block(-5+i*5,-8-i*2,6,1.3+i*.8,3);column(-6+i*6,-7-i*2,1.4+i*.8)}
    for(let i=0;i<5;i++)rock(13,0,-14+i*3,3,3+rand()*3,3,shadow);point(-6,-4);point(0,-6);point(7,-9)
  }else if(k==='aqueduct'||k==='bridge'){const rail=k==='bridge',r=rail?2.65:1.7,step=2*r+.65,h=rail?3.9:2.3;
    for(let i=-2;i<=2;i++)arch(i*step,-9,r,h,1.6,rail?'#9e907e':stone);
    const top=h+r+.62;box(0,top+.22,-9,step*5,.55,2.05,trim);
    if(rail){for(let i=-15;i<=15;i++)box(i,top+.56,-9,.22,.15,1.82,wood);for(const z of [-9.62,-8.38])box(0,top+.7,z,step*5,.18,.15,'#504942');point(-9,-5);point(0,-6);point(6,-6)}
    else{temple(10,-1,5);for(let i=0;i<3;i++)column(-7,1+i*3,3);point(-4,-6);point(-5,4);point(7,2)}
  }else if(k==='temples'){temple(-4,-7,8);temple(9,-11,5);point(-6,-3);point(-1,-3);point(7,-7)
  }else if(['lakefort','islandfort','hillfort','basaltfort'].includes(k)){
    const h=k==='basaltfort'?6.1:k==='lakefort'?3.4:4.8;
    battlement(-7,-8,10,h);battlement(7,-8,10,h);arch(0,-8,1.6,2.3,1.6);gate(0,-8);
    tower(-12,-8,k==='lakefort'?1.6:2.35,h+1.4);tower(12,-8,2,h+2);
    if(k==='islandfort'){for(const s of [-1,1])block(s*12,-13,1.4,4,10);battlement(0,-18,24,4)}
    if(!waterScene)for(let i=0;i<7;i++)house(-28+i*8,-27,i);
    point(-2,-4);point(9,-5);point(waterScene?14:-11,4)
  }else if(k==='port'){for(let i=0;i<7;i++)for(const side of [-1,1])column(side*4.8,i*3.6-14,(i+side)%4===0?2.2:4.8);
    box(0,.05,-19,12,.2,4,shadow);point(-4,6);point(4,-1);point(0,-17)
  }else if(k==='gateway'){arch(0,-8,2.3,3.3,2.6);for(const s of [-1,1]){arch(s*4.4,-8,1.05,2.2,2);block(s*10,-8,7.3,4.2,2);column(s*2.96,-6.6,5.7)}
    box(0,6.45,-8,7.2,.75,3,trim);point(0,3);point(1,-5);point(10,-5)
  }else if(k==='houses'){for(const s of [-1,1])for(let j=0;j<4;j++)house(7*s,j*6.5-14,j+(s+1));gate(-7,9);point(-3.8,7);point(3.8,2);point(-3.8,-6)
  }else if(k==='church'||k==='channel'||k==='sinkholes'){
    for(const s of [-1,1])for(let i=0;i<7;i++)rock(s*(k==='channel'?5:9)+rand()*1.3,1,-16+i*3,3.2,3+rand()*4,4,shadow);
    if(k==='church'){for(const x of [-4,0,4]){arch(x,-8,1.15,2,2);box(x,5,-8,4.05,2.8,2.1,trim);cyl(x,5,-6.91,.56,.56,.09,'#544e43',16).rotation.x=Math.PI/2}rock(0,6.8,-12,11,3,4,shadow);point(-6,4);point(4,-5);point(0,-11)}
    if(k==='channel'){rock(0,5,-6,7,2.1,5,shadow);water(-2,.075,0,1.5,35);point(1,8);point(1,-6);point(1,-14)}
    if(k==='sinkholes'){for(const x of [-5,5]){for(let i=0;i<12;i++){const a=i*Math.PI/6;rock(x+Math.cos(a)*3.5,.15,-6+Math.sin(a)*3.5,1,.35+rand(),.85,stone)}solid.push([x,-6,3.15,3.15])}rock(0,4.4,-14,7.5,2.1,3.5,shadow);point(-5,-1);point(8,-3);point(0,-11)}
  }else if(k==='mosaics'||k==='museum'){for(const s of [-1,1])block(s*13,-1,.7,k==='museum'?5:1.2,30);block(0,-15,26,k==='museum'?5:1.3,.8);
    for(const [i,x] of [-7,0,7].entries()){const z=[4,-4,-10][i];mosaic(x,z,5.7);if(k==='museum'){box(x,1.4,-14.45,4.7,2.35,.16,wood);box(x,1.4,-14.32,4.3,2,.12,trim)}point(x,z+2.8)}
    if(k==='museum'){box(0,5.5,-1,26,.45,31,'#d0c9b7');for(const x of [-8,0,8])box(x,5.23,-1,.3,.06,24,'#fff4cf')}
  }else if(k==='courtyard'){for(let i=-2;i<=2;i++)arch(i*3.4,-10,1.32,2.4,2.5);arch(-8,-3,1.65,2.9,2.7);box(0,4.6,-10,18,.55,3,trim);rock(10,2,-12,5,5,4,shadow);point(-8,0);point(0,-4);point(8,-7)
  }else if(k==='reliefs'){for(const s of [-1,1]){block(s*4,-7,3.7,4.1,2);for(let i=0;i<3;i++){const x=s*(3+i*2.6);block(x,-3,2.45,1.8,.65,'#827e6f');oval(x,1.02,-2.57,.65,.32,.14,'#a39c87');oval(x+.55,1.33,-2.57,.25,.25,.15,'#a39c87');for(const a of [-.32,.32])box(x+a,.66,-2.55,.13,.41,.15,'#a39c87')}}point(-7,-1);point(4,-1);point(0,-6)
  }

// Distant ridges use a continuous silhouette, with foothills below the skyline.
  if(!indoor){
    const rings=7,steps=90,positions=[],colors=[],indices=[];
    for(let j=0;j<rings;j++)for(let i=0;i<steps;i++){
      const a=i/steps*Math.PI*2,r=34+j*5.8;
      const ridge=(1+Math.sin(a*5+index)*.35+Math.sin(a*13)*.14+Math.sin(a*21)*.05);
      const height=(waterScene?3.7:12.5)*Math.pow(Math.sin(j/(rings-1)*Math.PI),1.3)*ridge-2;
      positions.push(Math.sin(a)*r,height,Math.cos(a)*r);const col=new T.Color().setHSL(.22+j*.009,.095,.36+j*.032+rand()*.019);colors.push(col.r,col.g,col.b);
      if(j<rings-1){const n=j*steps+i,m=j*steps+(i+1)%steps;indices.push(n,m,n+steps,m,m+steps,n+steps)}
    }
    const terrain=new T.BufferGeometry();terrain.setAttribute('position',new T.Float32BufferAttribute(positions,3));terrain.setAttribute('color',new T.Float32BufferAttribute(colors,3));terrain.setIndex(indices);terrain.computeVertexNormals();
    mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}),0,0,0);
    for(let i=0;i<33;i++){const a=rand()*Math.PI*2,r=13+rand()*7,x=Math.sin(a)*r,z=Math.cos(a)*r;if(waterScene&&Math.abs(x)>17)continue;
      for(let j=0;j<3;j++)rock(x+rand()*.42,.19+j*.06,z+rand()*.4,.42+rand()*.3,.31+rand()*.18,.55,green[(i+j)%4]);
      if(i%3===0)for(let j=0;j<4;j++)oval(x+rand()*.55,.55,z+rand()*.6,.043,.037,.045,i%2?'#ceaf6d':'#ab929c',group)
    }
  }
  if(k==='fountain'){
    for(let i=-2;i<=2;i++){
      box(i*3,2.2,-9.1,1.74,3.4,.16,'#9e8973');
      cyl(i*3,1.05,-8.84,.34,.39,.45,trim);
      if(i%2===0){const statue=oval(i*3,2.04,-8.79,.25,.68,.16,'#e0d1b4',group);oval(i*3,2.82,-8.79,.15,.20,.14,'#e0d1b4',group)}
      box(i*3,4.99,-8.3,2.65,.19,1.52,trim);const roof=cyl(i*3,5.36,-8.34,0,1.59,.61,stone,4);roof.rotation.y=Math.PI/4;roof.scale.z=.58;
      const stream=oval(i*3,1.09,-7.99,.053,.44,.07,'#b7e9dc',group);stream.rotation.x=-.28;
    }
    for(let i=0;i<3;i++)box(0,.1+i*.12,-4.85-i*.34,17.1,.19,.45,trim)
  }
  if(k==='port'||k==='gateway'||k==='houses'){
    const x=k==='houses'?3:9,z=k==='houses'?-10:4;
    for(const a of [-1.6,1.6])for(const b of [-.8,.8])cyl(x+a,1.25,z+b,.055,.065,2.5,wood,7);
    for(let i=0;i<7;i++){const fabric=box(x-1.65+i*.54,2.5,z,.54,.08,2.1,i%2?'#c6af78':'#9e7054');fabric.rotation.x=.12}
    box(x,.85,z,3.3,.14,1.3,wood);for(let i=0;i<5;i++){cyl(x-1.1+i*.52,1.1,z,.17,.22,.43,'#a87555',10);cyl(x-1.1+i*.52,1.34,z,.105,.14,.1,'#a87555',10)}
  }
  if(k==='church'||k==='courtyard'){for(const side of [-1,1])for(let i=0;i<6;i++)box(side*(5+i*.64),.16,-6.6, .59,.3,1.5,trim)}

if(!indoor){
    for(let i=0;i<(waterScene?10:24);i++){
      const x=(i%2?-1:1)*(waterScene?14+rand()*2:15+rand()*14),z=rand()*39-19,h=2.2+rand()*2;
      cyl(x,h/2,z,.15,.29,h,wood,8);const crown=new T.Group();crown.position.set(x,h-.6,z);group.add(crown);
      if(i%3===0){for(let j=0;j<3;j++)cyl(0,j*.88,0,0,1.25-j*.24,2.8-j*.24,green[j],8,crown)}
      else{for(let j=0;j<4;j++)rock(Math.cos(j*2)*.72,j*.4,Math.sin(j*2)*.7,1.55,1.15,1.5,green[(i+j)%4],crown)}
      moving.push(t=>crown.rotation.z=.027*Math.sin(t*.75+i))
    }
// Share blade geometry across the meadow; upper vertices bend while roots stay fixed.
    const verts=[],colours=[],indices=[];
    for(let i=0;i<490;i++){
      const x=(rand()-.5)*39,z=(rand()-.5)*40;
      if(Math.abs(x)<3||Math.abs(x)>16&&waterScene||Math.abs(z)>18&&waterScene||Math.abs(x)<10&&z<-4)continue;
      const c=new T.Color(green[i%4]);
      for(let n=0;n<7;n++){
        const a=rand()*Math.PI*2,bx=x+rand()*.33,bz=z+rand()*.33,h=.12+rand()*.26,w=.018+rand()*.025;
        const dx=Math.cos(a)*w,dz=Math.sin(a)*w,base=verts.length/3;
        verts.push(bx-dx,0,bz-dz,bx+dx,0,bz+dz,bx+dx*.4+.025,h*.58,bz+dz*.4,bx+.075+rand()*.03,h,bz);
        for(let j=0;j<4;j++){const shade=.62+j*.14;colours.push(c.r*shade,c.g*shade,c.b*shade)}indices.push(base,base+1,base+2,base,base+2,base+3)
      }
    }
    const meadow=new T.BufferGeometry();meadow.setAttribute('position',new T.Float32BufferAttribute(verts,3));meadow.setAttribute('color',new T.Float32BufferAttribute(colours,3));meadow.setIndex(indices);meadow.computeVertexNormals();
    const clock={value:0},blades=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});blades.onBeforeCompile=shader=>{shader.uniforms.sway=clock;shader.vertexShader='uniform float sway;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=position.y*0.14*sin(sway+position.x*.8+position.z*.4);')};
    const patch=mesh(meadow,blades,0,0,0);patch.castShadow=false;moving.push(t=>clock.value=t*1.4);

    for(let i=0;i<5;i++){const cloud=new T.Group();group.add(cloud);cloud.position.set((i-2)*23,19+rand()*6,-41-rand()*12);for(let j=0;j<5;j++){const puff=oval((j-2)*1.7,Math.sin(j*.8)*.75,j*.25,2.3+rand(),.7+rand()*.48,1.65,'#eeeadd',cloud);puff.castShadow=false}const initial=cloud.position.x;moving.push(t=>cloud.position.x=initial+Math.sin(t*.035+i)*7)}
    for(let i=0;i<5;i++){const bird=new T.Group();group.add(bird);const wing=[-1,1].map(s=>rock(s*.20,0,0,.24,.035,.09,'#495954',bird));
      moving.push(t=>{const a=t*.17+i*.5;bird.position.set(Math.sin(a)*17+i,7+i*.4+Math.cos(a*2),Math.cos(a)*9-3);bird.rotation.y=a+Math.PI/2;wing.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*7+i)*.48)})}
    for(let i=0;i<3;i++){const fly=new T.Group();group.add(fly);const wings=[-1,1].map(s=>oval(s*.065,0,0,.075,.014,.087,i%2?'#de9b3b':'#edb89e',fly));
      moving.push(t=>{const travel=(1-Math.cos((t+i)*.115))*.5;fly.position.set(pins[0].x+(-8-pins[0].x)*travel+Math.sin(t*.7+i)*.52,.95+.25*Math.sin(t*1.4+i),pins[0].z+(9-pins[0].z)*travel+Math.cos(t*.65+i)*.48);wings.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(t*16)*.8)})}
  }
  function character(role,baseX,baseZ,color,phase){
    const root=new T.Group(),body=new T.Group();root.add(body);group.add(root);
    const skin=phase?'#bd8561':'#d7a47d',hair=phase?'#51423b':'#4c3931';
    const modern=indoor||k==='bridge',coat=modern?'#556a65':color;
    const torso=cyl(0,1.05,0,.226,.177,.53,coat,12,body);torso.scale.z=.73;
    cyl(0,.80,0,.18,.23,modern?.12:.32,color,12,body).scale.z=.76;
    cyl(0,.91,0,.188,.188,.059,wood,12,body).scale.z=.78;
    cyl(0,1.36,0,.08,.094,.16,skin,10,body);
    oval(0,1.52,.006,.137,.176,.124,skin,body);oval(0,1.62,-.014,.144,.094,.13,hair,body);
    for(const s of [-1,1]){oval(s*.051,1.535,.115,.013,.009,.008,'#4e4038',body);oval(s*.128,1.52,0,.025,.041,.025,skin,body)}
    oval(0,1.51,.122,.021,.032,.018,skin,body);oval(0,1.464,.116,.031,.006,.005,'#996a57',body);
    if(!modern){const scarf=box(-.105,1.13,.141,.088,.41,.03,'#d9ba83',body);scarf.rotation.z=-.26}
    if(k==='houses'||k==='bridge'){cyl(0,1.705,0,.104,.12,.13,'#834a3e',12,body)}
    const longCoat=['houses','courtyard','lakefort','hillfort','basaltfort','islandfort'].includes(k);
    if(longCoat){cyl(0,.69,0,.178,.236,.40,color,12,body).scale.z=.81;cyl(0,1.665,0,.132,.144,.061,'#d3be92',12,body)}
    const limbs=[];
    for(const s of [-1,1]){
      const hip=new T.Group();hip.position.set(s*.098,.71,0);body.add(hip);
      oval(0,-.16,0,.085,.21,.085,modern?'#5d5148':color,hip);
      const knee=new T.Group();knee.position.y=-.32;hip.add(knee);oval(0,-.15,0,.061,.18,.066,modern?'#5d5148':skin,knee);
      oval(0,-.33,.047,.075,.055,.135,wood,knee);
      const arm=new T.Group();arm.position.set(s*.216,1.26,0);body.add(arm);
      oval(s*.023,-.09,0,.071,.135,.082,coat,arm);oval(s*.034,-.264,.012,.051,.137,.052,skin,arm);oval(s*.033,-.395,.021,.049,.066,.05,skin,arm);limbs.push({s,hip,knee,arm})
    }
    const kit=new T.Group();limbs[1].arm.add(kit);kit.position.set(.03,-.37,.036);
    if(!phase){const roll=cyl(0,-.006,.025,.03,.03,.18,'#d8be85',10,kit);roll.rotation.z=1.32}
    else if(role==='Tüccar'||role==='Yolcu'){const basket=cyl(0,-.115,0,.115,.081,.13,'#94734e',12,kit);for(let i=0;i<3;i++)oval(i*.051-.05,-.032,0,.041,.04,.041,'#b48549',kit)}
    else if(role==='Kapı görevlisi'){const token=box(0,-.024,0,.075,.092,.025,'#a37e4c',kit)}
    const npc={root,role,phase};people.push(npc);
    let distance=phase*3;
    moving.push((t,dt)=>{const clock=t+phase*5,cycle=clock%17,walk=cycle<11?Math.min(1,cycle,11-cycle):0;distance+=dt*walk*.55;
      const a=distance/2.4;root.position.set(baseX+Math.sin(a)*(k==='houses'?.8:2.4),0,baseZ+Math.cos(a)*1.1);
      root.rotation.y=Math.atan2(Math.cos(a)*2.4,-Math.sin(a)*1.1);
      const gait=distance*7;body.position.y=.012*Math.sin(gait*2)*walk+.006*Math.sin(clock*1.6);
      for(const l of limbs){const b=Math.sin(gait)*l.s*walk;l.hip.rotation.x=b*.38;l.knee.rotation.x=Math.max(0,-b)*.43;l.arm.rotation.x=-b*.30+(walk?0:.12*Math.sin(clock*1.3));l.arm.rotation.z=l.s*.08}
    });
  }
  character('Alan rehberi',-3,8,'#668979',0);
  const role=indoor?'Ziyaretçi':k==='bridge'?'Demiryolu işçisi':k.includes('fort')?'Kapı görevlisi':k==='port'||k==='houses'?'Tüccar':k==='reliefs'?'Taş ustası':'Yolcu';
  character(role,k==='houses'?2.9:4,k==='houses'?10:7,'#ab7359',1);
  const exhibit=new T.Group();group.add(exhibit);exhibit.position.set(-8,0,9);
  cyl(0,.45,0,.42,.53,.9,shadow,12,exhibit);
  const artifact=indoor||k==='reliefs'?'Desen örneği':k==='bridge'?'Ray kesiti':'Kil kap örneği';
  if(artifact==='Kil kap örneği'){const profile=[[.09,0],[.18,.05],[.24,.23],[.17,.36],[.08,.42],[.105,.49]].map(([x,y])=>new T.Vector2(x,y));mesh(new T.LatheGeometry(profile,18),'#b66e4a',0,.91,0,exhibit)}
  else if(k==='bridge'){box(0,1.02,0,.59,.08,.29,wood,exhibit);box(0,1.11,0,.56,.16,.08,wood,exhibit);box(0,1.22,0,.6,.07,.15,wood,exhibit)}
  else{for(let i=0;i<9;i++)box((i%3-1)*.17,.96,(Math.floor(i/3)-1)*.17,.16,.08,.16,i%2?trim:'#547369',exhibit)}
  const markerM=new T.MeshBasicMaterial({color:0xf0a349});for(const p of pins){
    p.mesh=mesh(geo('pin',()=>new T.OctahedronGeometry(.20)),markerM,p.x,1.45,p.z);p.mesh.castShadow=false;moving.push(t=>{p.mesh.rotation.y=t*.8;p.mesh.position.y=1.5+Math.sin(t*2+p.x)*.09})}
  // Batch stationary geometry while retaining animated objects as individual meshes.
  const groups=new Map();for(const obj of [...group.children]){
    if(!obj.isMesh||obj.geometry.type==='PlaneGeometry'||obj===pins.find(p=>p.mesh===obj)?.mesh||obj.material.color.getHexString()==='fff5df')continue;
    const key=obj.geometry.uuid+obj.material.uuid;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(obj)
  }
  for(const objects of groups.values()){if(objects.length<3)continue;const first=objects[0],batch=new T.InstancedMesh(first.geometry,first.material,objects.length);batch.castShadow=true;batch.receiveShadow=true;objects.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);group.remove(o)});group.add(batch)}
  function dispose(){const gs=new Set(),ms=new Set();group.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)ms.add(o.material);if(o.isInstancedMesh)o.dispose()});gs.forEach(g=>g.dispose());ms.forEach(m=>{m.map?.dispose();m.dispose()});scene.remove(group)}
  return {pins,people,gates,solid,artifact,indoor,waterScene,dispose,update(t,dt){for(const f of moving)f(t,dt)}};
}

(() => {
  const $=id=>document.getElementById(id),T=window.THREE;
  const canvas=$('world');let renderer;
  try{renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch{document.body.innerHTML='<main style="padding:2rem"><h1>3B görüntü açılamadı</h1><p>Tarayıcının grafik hızlandırmasını açıp sayfayı yeniden yükle. Chrome, Edge veya Firefox ile deneyebilirsin.</p></main>';return}
  T.ColorManagement.legacyMode=false;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputEncoding=T.sRGBEncoding;
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.12,170),sun=new T.DirectionalLight(0xffe0b2,1.8);
  scene.add(new T.HemisphereLight(0xffefd3,0x9d9982,1.15),sun,sun.target);
  sun.position.set(-19,28,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27,far:95});sun.shadow.normalBias=.045;sun.shadow.bias=-.0002;
  scene.fog=new T.FogExp2(0xcbd4c1,.014);scene.background=new T.Color(0xbcd2ca);
  const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color('#6da7b3')},lower:{value:new T.Color('#f0d9ac')}},vertexShader:'varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform vec3 top;uniform vec3 lower;varying vec3 direction;void main(){float v=smoothstep(-0.06,0.77,normalize(direction).y);gl_FragColor=vec4(mix(lower,top,v),1.0);\n#include <encodings_fragment>\n}'});scene.add(new T.Mesh(new T.SphereGeometry(134,32,18),skyMat));
  const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;if(touch)document.body.classList.add('touch');
  const keys=new Set(),pos=new T.Vector3(0,1.63,12),stick={x:0,y:0},velocity={x:0,z:0};
  let current=0,world,level,mode='cover',found=new Set(),target=null,yaw=0,pitch=0,alt=0,vertical=0,time=0,last=0,night=false,saved=[],artifactFound=false,questDone=false,drag=null;
  try{saved=JSON.parse(localStorage.getItem('atlas-v1-'+CITY.folder)||'[]');if(!Array.isArray(saved))saved=[]}catch{saved=[]}
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function button(text,fn,secondary=false){const b=document.createElement('button');b.textContent=text;b.className=secondary?'alt':'';b.onclick=fn;$('actions').append(b);return b}
  function show(tag,title,html){keys.clear();stick.x=stick.y=0;$('pad').firstElementChild.style.transform='';velocity.x=velocity.z=0;mode='dialog';document.body.classList.remove('playing');if(document.pointerLockElement)document.exitPointerLock();$('shade').hidden=false;$('tag').textContent=tag;$('title').textContent=title;$('body').innerHTML=html;$('actions').replaceChildren();$('prompt').hidden=true}
  function play(){mode='play';$('shade').hidden=true;document.body.classList.add('playing','coverless');$('aim').hidden=$('guide').hidden=$('mission').hidden=false;hud()}
  function home(){mode='cover';$('shade').hidden=true;document.body.classList.remove('coverless','playing');for(const id of ['aim','guide','prompt','mission'])$(id).hidden=true;select(current)}
  function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,touch?1.3:1.6));renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
  resize();addEventListener('resize',resize);
  function coverView(){if(world.indoor){cam.position.set(6,3.6,11);cam.lookAt(-2,.2,-6)}else{cam.position.set(8.7+Math.sin(time*.06)*.65,4.35,14.3);cam.lookAt(-2,2,-5)}}
  function select(i){current=i;level=CITY.levels[i];world?.dispose();world=makeWorld(scene,level,i);world.update(0,0);coverView();$('chapters').replaceChildren();CITY.levels.forEach((item,j)=>{const b=document.createElement('button');b.innerHTML='<small>'+String(j+1).padStart(2,'0')+'</small><span>'+esc(item.name)+'</span><b style="margin-left:auto">'+(saved.includes(j)?'✓':j===i?'↗':'')+'</b>';b.style.background=i===j?'#fff2':'transparent';b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>select(j);$('chapters').append(b)});$('caption').textContent=level.place+' · '+level.name}
  document.querySelector('h1').textContent=CITY.name;if(CITY.name.length>10)document.querySelector('h1').classList.add('long');$('strap').textContent=CITY.tagline;
  function start(){
    found.clear();artifactFound=false;questDone=false;world.pins.forEach(p=>p.mesh.visible=true);pos.set(0,1.63,12);yaw=pitch=alt=vertical=0;document.body.classList.add('coverless');show(level.place,level.name,'<p>'+level.intro+'</p><p><strong>Görevin</strong> · '+level.mission+'. Üç kehribar işareti yakından incele.</p><p class="fine">'+(touch?'Sol çubukla yürü. Sağ tarafta sürükleyerek bak. Yaklaşınca inceleme düğmesine dokun.':'WASD ile yürü, fareyi sürükleyerek etrafına bak. E veya tıklama ile incele. Boşluk ile zıpla.')+'</p><p class="fine">Mimari, kişiler ve eşyalar eğitim amaçlı canlandırmadır. Tarihî bilgiler keşif kartlarında yer alır.</p>');button('Yürüyüşe başla',play)}
  $('start').onclick=start;
  function hud(){$('region').textContent=CITY.name.toLocaleUpperCase('tr')+'   /   '+String(current+1).padStart(2,'0');$('location').textContent=level.name;$('objective').textContent=level.mission+' · '+found.size+'/3';$('progress').innerHTML=[0,1,2].map(i=>'<i class="'+(found.has(i)?'done':'')+'"></i>').join('')}
  function records(i){const p=level.points[i];found.add(i);world.pins[i].mesh.visible=false;hud();chime(430+i*105,.18,.045);
    show('KEŞİF DEFTERİ  ·  '+found.size+' / 3',p[0],'<p>'+p[1]+'</p><p class="fine">'+level.place+' · '+level.name+'</p>');button(found.size===3?'Saha çalışmasına geç':'Deftere kaydet',found.size===3?puzzle:play)}
function puzzle(){
    const task=level.study,answers=task.labels,kind=task.drawing;
    let stage=0;
    show('SAHA ÇALIŞMASI',level.mission,'<p id="fieldHint"></p><canvas id="sketch" width="600" height="260" style="width:100%;display:block;background:#e8dfc8;border-radius:7px" aria-label="Etkileşimli saha çizimi"></canvas><div class="choices" id="fieldKeys"></div><p class="fine" id="feedback" aria-live="polite"></p>');
    const cv=$('sketch'),g=cv.getContext('2d'),spots=task.spots;
    function line(points,color,width=4,fill=false){g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(fill){g.closePath();g.fillStyle=color;g.fill()}else{g.strokeStyle=color;g.lineWidth=width;g.lineJoin='round';g.stroke()}}
    function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
    function circ(x,y,r,color){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=color;g.fill()}
    function ring(x,y,r,color,thick=7){g.beginPath();g.arc(x,y,r,Math.PI,Math.PI*2);g.lineWidth=thick;g.strokeStyle=color;g.stroke()}
    const ink='#4e6559',rock='#a28c6d',sand='#c5ad84',pale='#d5c4a1',blue='#4d9a97',red='#ae7051';
    function diagram(){
      for(let x=0;x<600;x+=24)line([[x,0],[x,260]],'#ded4bb',1);for(let y=0;y<260;y+=24)line([[0,y],[600,y]],'#ded4bb',1);
      if(['water','tunnel','cave','cliff','isle','hill'].includes(kind)){
        const shapes={water:[[0,42],[125,45],[170,105],[290,112],[320,164],[450,172],[600,195]],tunnel:[[0,75],[100,85],[170,40],[370,42],[440,135],[600,160]],cave:[[0,46],[142,48],[190,158],[240,194],[370,194],[425,81],[600,75]],cliff:[[0,196],[155,196],[165,155],[295,155],[310,105],[430,105],[445,65],[600,65]],isle:[[0,180],[100,180],[140,126],[250,112],[410,118],[455,170],[600,171]],hill:[[0,208],[115,198],[230,122],[330,84],[460,112],[600,204]]};
        const p=shapes[kind];line([...p,[600,260],[0,260]],sand,1,true);line(p,rock,5);
        if(kind==='water')line(p.map(([x,y])=>[x,y-5]),blue,8);
        if(kind==='tunnel'){line([[0,103],[155,114],[313,120],[475,155],[600,170]],ink,31);line([[0,112],[155,123],[313,129],[475,164],[600,179]],blue,7)}
        if(kind==='cave'){ring(305,194,39,ink,16);line([[63,45],[136,45],[185,147]],red,4)}
        if(kind==='isle'||kind==='hill'){for(const [x,y] of [[210,120],[375,112]]){rect(x,y-58,30,58,rock);for(let j=0;j<3;j++)rect(x+j*11,y-67,7,12,rock)}rect(239,93,136,20,rock);if(kind==='isle')line([[0,173],[90,173],[114,161]],blue,8)}
        if(kind==='cliff')for(let i=0;i<4;i++){rect(160+i*71,142-i*16,11,20,rock);rect(155+i*71,139-i*16,21,5,ink)}
      }else if(['temple','gate','bridge','street','church','court','house'].includes(kind)){
        rect(0,210,600,8,rock);
        if(kind==='temple'){for(let i=0;i<3;i++)rect(112+i*13,199-i*10,376-i*26,10,pale);for(let i=0;i<5;i++){rect(157+i*68,98,20,82,sand);rect(152+i*68,92,30,9,rock)}line([[112,90],[299,25],[493,90]],red,1,true);rect(111,90,381,11,rock)}
        if(kind==='bridge'||kind==='court'||kind==='gate'||kind==='church'){
          const xs=kind==='gate'?[190,300,410]:[115,238,361,484];
          xs.forEach((x,i)=>{const r=kind==='gate'&&i===1?53:42;rect(x-r-8,137,15,72,rock);rect(x+r-7,137,15,72,rock);ring(x,137,r,rock,16)});
          if(kind==='bridge'){rect(42,77,516,13,ink);for(let i=0;i<28;i++)rect(50+i*18,70,10,7,red)}
          if(kind==='church'){line([[0,114],[104,59],[276,29],[429,53],[600,100]],rock,12);circ(300,75,14,ink)}
          if(kind==='court')line([[102,216],[178,240],[474,240],[507,218]],red,4)
        }
        if(kind==='street'){for(let i=0;i<5;i++)for(let s of [-1,1]){const x=300+s*(190-i*33),y=197-i*25;rect(x-7,y-53+i*5,14,53-i*5,sand);rect(x-13,y-55+i*5,26,7,rock);rect(x-13,y,26,6,rock)}line([[30,252],[277,88]],rock,3);line([[570,252],[323,88]],rock,3);line([[245,72],[358,72]],blue,7)}
        if(kind==='house'){rect(152,95,280,115,sand);rect(128,75,328,68,pale);rect(208,147,44,63,red);for(let i=0;i<5;i++)rect(155+i*59,88,31,40,ink);line([[103,73],[295,29],[474,73]],red,1,true);rect(98,72,389,7,rock)}
      }else if(kind==='mosaic'||kind==='relief'||kind==='gallery'){
        rect(72,38,456,170,rock);rect(82,48,436,150,pale);
        if(kind==='relief'){for(let j=0;j<3;j++){const x=136+j*145;g.fillStyle=ink;g.beginPath();g.ellipse(x,127,37,21,0,0,Math.PI*2);g.fill();circ(x+27,104,15,ink);rect(x-20,138,9,28,ink);rect(x+13,138,9,28,ink)}}
        else for(let i=0;i<32;i++)for(let j=0;j<10;j++){const x=i-15.5,y=j-4.5;const border=j===0||j===9||i===0||i===31;rect(92+i*13,59+j*13,12,12,border?((i+j)%2?ink:red):Math.cos(x*.6)*2>Math.abs(y)-1?ink:sand)}
        if(kind==='gallery')rect(473,218,66,18,ink)
      }else if(kind==='arena'){for(let i=0;i<4;i++){g.beginPath();g.ellipse(295,135,205-i*15,83-i*12,0,0,Math.PI*2);g.strokeStyle=i===3?red:rock;g.lineWidth=5;g.stroke()}line([[157,105],[157,161]],ink,5);rect(486,190,42,32,sand)}
      else{for(let i=0;i<4;i++){const x=135+i*92;rect(x,100,24,100,sand);rect(x-8,92,40,10,rock);rect(x-13,197,49,10,rock)}}
    }
    function render(){g.clearRect(0,0,600,260);diagram();spots.forEach(([x,y],i)=>{circ(x,y,16,i<stage?'#318067':'#fff6d8');g.strokeStyle=ink;g.lineWidth=2;g.stroke();g.fillStyle=ink;g.font='bold 16px sans-serif';g.textAlign='center';g.fillText(i<stage?'✓':String.fromCharCode(65+(i+level.kind.length)%3),x,y+5)});
      $('fieldHint').textContent=(stage+1)+'/3 · '+task.hints[stage];$('fieldKeys').replaceChildren();
      spots.map((_,i)=>i).sort((a,b)=>(a+level.kind.length)%3-(b+level.kind.length)%3).forEach(i=>{const b=document.createElement('button');b.textContent=String.fromCharCode(65+(i+level.kind.length)%3)+' · '+answers[i];b.onclick=()=>pick(i);b.disabled=i<stage;$('fieldKeys').append(b)})
    }
    function pick(i){if(i!==stage){$('feedback').textContent='Çizimdeki konuma ve verilen ipucuna tekrar bak.';return}stage++;chime(330+stage*90);if(stage===3){questDone=true;quiz();return}$('feedback').textContent='Doğru gözlem. Sıradaki izi bul.';render()}
    cv.onclick=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*260/r.height;let i=spots.findIndex(([a,b])=>Math.hypot(a-x,b-y)<30);if(i>=0)pick(i)};
    render();button('Araziye dön',play,true)
  }

  function quiz(){show('DEFTER SORUSU',level.question,'<p id="feedback" aria-live="polite">Keşiflerinden yararlanarak bir cevap seç.</p>');const order=[0,1,2].sort((a,b)=>((a+current+level.kind.length)%3)-((b+current+level.kind.length)%3));order.forEach(i=>{button(level.answers[i],()=>{if(i===0)finish();else $('feedback').textContent='Bir ipucu: '+level.points[(current+1)%3][1]+' Yeniden deneyebilirsin.'},true)})}
  function finish(){if(!saved.includes(current))saved.push(current);try{localStorage.setItem('atlas-v1-'+CITY.folder,JSON.stringify(saved))}catch{}chime(640,.32,.05);
    show('BÖLÜM TAMAMLANDI  ·  '+saved.length+' / 3',level.name,'<p>'+level.points[2][1]+'</p><p>Üç gözlemin ve tamamladığın kroki şehir defterine işlendi.</p>'+(level.source?'<p class="fine"><a target="_blank" rel="noopener" href="'+level.source+'">Tarihî kaynağı incele ↗</a></p>':''));if(current<2)button('Sonraki bölüme geç',()=>{select(current+1);start()});button('Şehir atlasına dön',home,true)}
function journal(){
    let notes='<p class="fine">'+level.place+' · '+level.name+'</p>';
    if(!found.size)notes+='<p>Kehribar renkli bir işarete yaklaş ve incele. İlk gözlemin burada görünecek.</p>';
    for(const i of found){const [title,detail]=level.points[i];notes+='<p><strong>'+title+'</strong><br>'+detail+'</p>'}
    if(artifactFound)notes+='<p><strong>Ek buluntu</strong><br>'+world.artifact+' · Oyun için tasarlanmış inceleme örneği.</p>';
    if(level.source)notes+='<p class="fine"><a target="_blank" rel="noopener" href="'+level.source+'">Yer hakkında tarihî kaynak ↗</a></p>';
    show('SAHA NOTLARI',level.name,notes);button('Keşfe dön',play)
  }

  // pause(): ortak ≡ menü (aşağıda, miras-ui bloğunda)
  $('menu').onclick=()=>mode==='play'?pause():null;
  let nextMusic=0,noteIndex=0;
  let ctx,master,wind,enabled=false,volume=45,nextCall=0,step=0;
  function chime(hz,length=.14,amp=.024,type='sine',end=hz){if(!ctx||!enabled)return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,end),t+length);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+length);o.connect(g).connect(master);o.start();o.stop(t+length+.01)}
  function setAudio(val){try{if(val&&!ctx){ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination);const buff=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),data=buff.getChannelData(0);let acc=0;for(let i=0;i<data.length;i++){acc=.97*acc+.03*(Math.random()*2-1);data[i]=acc}const src=ctx.createBufferSource();src.buffer=buff;src.loop=true;wind=ctx.createBiquadFilter();wind.type='lowpass';src.connect(wind).connect(master);src.start()}enabled=val;if(ctx){ctx.resume().catch(()=>{});master.gain.setTargetAtTime(val?volume/100:0,ctx.currentTime,.06)}$('audio').textContent=val?'Ses açık':'Ses kapalı'}catch{$('audio').textContent='Ses kullanılamıyor'}}
  $('audio').onclick=()=>setAudio(!enabled);
  function nearby(){
    const options=[];function add(x,z,range,label,fn){const dx=x-pos.x,dz=z-pos.z,d=Math.hypot(dx,dz),f=d?(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/d:1;if(d<range&&(f>.15||d<1.3))options.push({d,label,fn})}
    world.pins.forEach((p,i)=>add(p.x,p.z,3.5,level.points[i][0],()=>records(i)));
    world.people.forEach(n=>add(n.root.position.x,n.root.position.z,2.9,n.role,()=>{const i=world.pins.findIndex((p,i)=>!found.has(i));show('KONUŞMA  ·  CANLANDIRMA',n.role,'<p>“'+(n.phase?'Şuna dikkat ettin mi? '+level.points[1][1]:i<0?'Bütün izleri buldun. Şimdi krokini tamamlayabilirsin.':level.intro+' Önce '+level.points[i][0].toLocaleLowerCase('tr')+' işaretini inceleyebilirsin.')+'”</p>');button('Görüşürüz',play)}));
    world.gates.forEach(g=>add(g.x,g.z,3.3,g.open?'Kapıyı kapat':'Kapıyı aç',()=>{g.open=!g.open;chime(104,.26,.035,'triangle',70)}));
    add(-8,9,2.9,world.artifact,()=>{artifactFound=true;show('EK BULUNTU  ·  CANLANDIRMA',world.artifact,'<p>'+({'Kil kap örneği':'Kabın dar boynunu ve geniş gövdesini incele. Bir çömlekçi bu iki biçimi nasıl birleştirmiş olabilir?','Desen örneği':'Koyu ve açık parçaları gözünle takip et. Renk değiştikçe motifin sınırı ortaya çıkıyor.','Ray kesiti':'Rayın üstü, ince gövdesi ve tabanı farklı genişliklerde. Yukarıdan ve yandan bakarak karşılaştır.'}[world.artifact])+'</p><p class="fine">Bu nesne oyun için üretilmiş bir örnektir.</p>');button('Deftere kaydet',play)});
    options.sort((a,b)=>a.d-b.d);target=options[0];$('prompt').hidden=!target;if(target)$('prompt').textContent=(touch?'':'E  ·  ')+target.label;
    const remaining=world.pins.map((p,i)=>({...p,i,d:Math.hypot(p.x-pos.x,p.z-pos.z)})).filter(p=>!found.has(p.i)).sort((a,b)=>a.d-b.d);
    if(remaining.length){const p=remaining[0],angle=Math.atan2(p.x-pos.x,-(p.z-pos.z))+yaw;const arrows=['↑','↗','→','↘','↓','↙','←','↖'];$('guide').textContent=arrows[(Math.round(angle/(Math.PI/4))+80)%8]+'  '+level.points[p.i][0]+' · '+Math.ceil(p.d)+' m'}else $('guide').textContent=questDone?'Defter sorusunu aç':'Saha çalışmasını aç';
    if(!world.indoor&&!artifactFound&&time%55>17&&time%55<24)$('objective').textContent='Kelebekleri izle. Bir nesnenin çevresinde toplanıyorlar.';else $('objective').textContent=level.mission+' · '+found.size+'/3';
    return remaining[0]
  }
  function interact(){if(mode==='play'){nearby();target?.fn()}}
  $('prompt').onclick=interact;$('guide').onclick=()=>{if(mode!=='play')return;const p=nearby();if(!p){questDone?quiz():puzzle();return}yaw=Math.atan2(pos.x-p.x,pos.z-p.z);pitch=0};
  function jump(){if(mode==='play'&&alt<=0)vertical=3.7}$('jump').onclick=jump;
  addEventListener('keydown',e=>{if(mode!=='play'){if(e.code==='Escape'&&!$('shade').hidden&&$('tag').textContent==='KEŞFE ARA VERİLDİ')play();return}if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();keys.add(e.code);if(e.repeat)return;if(e.code==='KeyE')interact();if(e.code==='Space')jump();if(e.code==='Escape')pause()});
  addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>{keys.clear();if(mode==='play')pause()});
  canvas.onpointerdown=e=>{if(mode!=='play')return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,dist:0};canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(!drag||e.pointerId!==drag.id||mode!=='play')return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.dist+=Math.abs(dx)+Math.abs(dy);const sk=MirasUI.settings.get().sensitivity;yaw-=dx*.004*sk;pitch=Math.max(-1.25,Math.min(1.25,pitch-dy*.004*sk));drag.x=e.clientX;drag.y=e.clientY};
  canvas.onpointerup=e=>{if(drag?.id===e.pointerId&&drag.dist<7)interact();drag=null};canvas.onpointercancel=()=>drag=null;
  const pad=$('pad');const movePad=e=>{const r=pad.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/35,y=(e.clientY-r.top-r.height/2)/35,l=Math.max(1,Math.hypot(x,y));stick.x=x/l;stick.y=y/l;pad.firstElementChild.style.transform='translate('+stick.x*25+'px,'+stick.y*25+'px)'};
  pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);movePad(e)};pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))movePad(e)};pad.onpointerup=pad.onpointercancel=()=>{stick.x=stick.y=0;pad.firstElementChild.style.transform=''};
  function free(x,z){return Math.abs(x)<(world.indoor?12.4:16.8)&&z<14&&z>(world.indoor?-14.4:-19.8)&&!world.solid.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)}
  function walk(dt){const f=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-stick.y,s=(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0)+stick.x,l=Math.max(1,Math.hypot(f,s));
    yaw+=((keys.has('ArrowLeft')?1:0)-(keys.has('ArrowRight')?1:0))*dt*1.8;
    const gain=1-Math.exp(-12*dt);velocity.x+=((s*Math.cos(yaw)-f*Math.sin(yaw))*4/l-velocity.x)*gain;velocity.z+=((-f*Math.cos(yaw)-s*Math.sin(yaw))*4/l-velocity.z)*gain;
    const x=pos.x+velocity.x*dt,z=pos.z+velocity.z*dt;if(free(x,pos.z))pos.x=x;if(free(pos.x,z))pos.z=z;
    vertical-=dt*9.8;alt=Math.max(0,alt+vertical*dt);if(!alt)vertical=0;const speed=Math.hypot(velocity.x,velocity.z);step+=speed*dt;if(step>1.6&&!alt){step=0;chime(104,.07,.052,'triangle',44)}
    cam.position.set(pos.x,1.63+alt+.016*Math.sin(time*9)*Math.min(1,speed),pos.z);cam.rotation.order='YXZ';cam.rotation.set(pitch,yaw,0);nearby()
  }
  // ---- Miras. Haritası ortak arayüzü (public/miras-ui): ≡ menü, görev rozeti, etkileşim istemi, ortak ayarlar ----
  MirasUI.init({accent:CITY.color});
  let gestured=false;
  function applySound(st){volume=Math.round(st.volume*56);if(gestured)setAudio(!st.muted&&volume>0)}
  MirasUI.settings.on(applySound);
  const firstGesture=()=>{gestured=true;applySound(MirasUI.settings.get())};addEventListener('pointerdown',firstGesture,{once:true});addEventListener('keydown',firstGesture,{once:true});
  function enterPause(){keys.clear();stick.x=stick.y=0;$('pad').firstElementChild.style.transform='';velocity.x=velocity.z=0;mode='paused';document.body.classList.remove('playing');if(document.pointerLockElement)document.exitPointerLock();$('prompt').hidden=true}
  MirasUI.menu.configure({help:[{icon:'walk',text:touch?'Sol çubukla yürü':'WASD ile yürü'},{icon:'mouse',text:touch?'Ekranı sürükle: bak':'Fareyi basılı tutup sürükle: bak'},{icon:'search',text:'Kehribar işarete yaklaş: E ile incele'},{icon:'map',text:'Alttaki ipucu en yakın işareti gösterir'}],onClose:()=>play(),onRestart:()=>start()});
  function pause(){if(mode!=='play')return;enterPause();MirasUI.menu.configure({extra:[{label:'Keşif defteri',icon:'search',run:journal},{label:night?'Gündüz ışığı':'Akşam ışığı',icon:'settings',run:()=>{night=!night;play()}},{label:'Şehir atlası (bölümler)',icon:'map',run:home}]});MirasUI.menu.open()}
  function syncUI(){const m=$('mission');MirasUI.objective(m.hidden?null:{label:$('location').textContent,sub:$('objective').textContent.replace(/\s*·\s*\d\/3$/,''),done:found.size,total:3});
    const p=$('prompt');if(mode==='play'&&!p.hidden&&p.textContent)MirasUI.prompt(p.textContent.replace(/^E\s*·\s*/,''),interact);else MirasUI.prompt(null)}
  for(const id of ['mission','prompt'])new MutationObserver(syncUI).observe($(id),{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden']});
  // Miras. Haritası: haritadaki her nokta kendi bölümünü doğrudan açar (?mekan=germanicia|kahramanmaras-kalesi|eshab-i-kehf).
  {const qi={"germanicia": 0, "kahramanmaras-kalesi": 1, "eshab-i-kehf": 2}[new URLSearchParams(location.search).get('mekan')];if(qi!==undefined){select(qi);start();}else select(0);}
  function loop(ms){requestAnimationFrame(loop);const dt=Math.min(.06,(ms-last)/1000||.016);last=ms;
    if(mode!=='dialog'){time+=dt;world.update(time,dt);if(mode==='play')walk(dt);else coverView()}
    skyMat.uniforms.top.value.set(night?'#827c9b':'#75abb7');skyMat.uniforms.lower.value.set(night?'#e5ac88':'#e6d9bd');sun.position.y=(night?9:29)+Math.sin(time*.09)*2;sun.position.x=-19+Math.sin(time*.047)*5;sun.color.set(night?0xffab79:0xffe0b2);scene.background.set(night?0xc8a899:0xb8d4d3);scene.fog.color.copy(scene.background);sun.intensity=night?1.08:1.65;
    if(enabled&&mode==='play'){if(time>nextMusic){const root=98*Math.pow(2,(Number(CITY.folder.slice(0,2))+current*2)/12),phrase=[0,7,12,5,9,7];chime(root*Math.pow(2,phrase[noteIndex++%6]/12),1.65,.013,'sine');nextMusic=time+2.8+(level.kind.length%4)*.37}wind.frequency.value=(world.indoor?190:world.waterScene?1150:580)+60*Math.sin(time*.6);if(time>nextCall){nextCall=time+3.2+current*.7;if(!world.indoor)chime(1500+current*240,.19,.032,'sine',2300);else chime(240,.40,.012,'sine',210);if(world.people.some(n=>Math.hypot(n.root.position.x-pos.x,n.root.position.z-pos.z)<6))chime(138,.29,.018,'triangle',101)}}
    $('menu').hidden=mode!=='play';renderer.render(scene,cam)
  }
  requestAnimationFrame(loop)
})();
