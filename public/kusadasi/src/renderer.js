const vertex = `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;
attribute float aWater;
uniform mediump vec3 uEye;
uniform vec3 uRight, uUp, uForward;
uniform vec2 uProjection;
uniform mediump float uTime;
varying mediump vec3 vPosition, vNormal, vColor;
varying mediump float vWater, vDepth;
void main() {
  vec3 position = aPosition;
  if (aWater > 2.5 && aWater < 3.5) {
    position.y += .046 * sin(uTime * 1.45 + floor(position.z / 12.) * 1.51);
  }
  vec3 relative = position - uEye;
  float depth = dot(relative, uForward);
  gl_Position = vec4(dot(relative, uRight) * uProjection.x,
    dot(relative, uUp) * uProjection.y, depth * 1.00007 - .12, depth);
  vPosition = position;
  vNormal = aNormal;
  vColor = aColor;
  vWater = aWater;
  vDepth = depth;
}
`;

const fragment = `
precision mediump float;
uniform float uTime;
uniform vec3 uEye;
uniform vec3 uSun, uHaze;
uniform float uEvening, uShadows, uQuality;
uniform sampler2D uAtlas, uShade;
varying vec3 vPosition, vNormal, vColor;
varying float vWater, vDepth;
void main() {
  vec3 sun = uSun;
  vec3 haze = uHaze;
  vec3 color;
  if (vWater > .5 && vWater < 1.5) {
    vec2 p = vPosition.xz;
    float phase = sin(dot(p, vec2(.15, .22)) + uTime * .31);
    float a = sin(dot(p, vec2(.9, 1.7)) + uTime * 1.2 + phase);
    float b = sin(dot(p, vec2(2.1, -.6)) - uTime * 1.55 + 1.9 * phase);
    float c = sin(dot(p, vec2(-1.03, 3.8)) + uTime * 1.82) * uQuality;
    vec3 normal = normalize(vec3(.07 * a + .04 * c, 1., .11 * b - .045 * c));
    vec3 eye = normalize(uEye - vPosition);
    float sky = pow(1. - max(0., dot(normal, eye)), 4.);
    float glint = pow(max(0., dot(reflect(-sun, normal), eye)), 38.);
    color = mix(vec3(.075,.27,.33), vec3(.25,.46,.45), vColor.r * 1.7);
    float gravel = sin(p.x * 11.7 + sin(p.y * 9.6)) * sin(p.y * 12.8);
    color += gravel * vColor.r * .082 * (1. - smoothstep(7., 28., vDepth)) * uQuality;
    color = mix(color, haze, sky * .45);
    color += (.018 * a + .011 * b + vec3(1.,.68,.35) * glint * .36)
      * (1. - smoothstep(28., 210., vDepth));
    float foam = smoothstep(.60,.94,a*.62 + b*.48) * vColor.g;
    color = mix(color, vec3(.81,.84,.75), foam * .27);
    color *= 1. - uEvening * .48;
  } else if (vWater > 1.5 && vWater < 2.5) {
    color = texture2D(uAtlas, vColor.rg).rgb * (1. - .38 * uEvening);
  } else {
    vec3 normal = normalize(vNormal);
    float light = .57 + .46 * max(0., dot(normal, sun));
    vec3 grain = floor(vPosition * 46.);
    float variation = fract(sin(dot(mod(grain, 97.), vec3(.172, .673, .417))) * 79.);
    vec2 shadowUV = (vPosition.xz + vec2(230.,150.)) / vec2(350.,270.);
    float shadow = texture2D(uShade, shadowUV).a;
    float receiving = step(.17, normal.y) * (1. - smoothstep(.55, 1.95, vPosition.y));
    light *= 1. - shadow * receiving * .31 * uShadows;
    float ambient = .57 + .43 * (1. - uEvening);
    color = vColor * light * (.94 + .12 * variation) * ambient;
    if (vWater > 3.5 && vWater < 4.5) color = vColor * (.78 + .17 * variation) * ambient;
    if (vWater > 4.5 && vWater < 5.5) color = mix(color, vColor * 1.28, uEvening);
    if (vWater > 5.5 && vWater < 6.5) {
      float grain = sin(vPosition.y * 43. + 3. * sin(dot(vPosition.xz, vec2(2.,1.4))));
      color *= .96 + .095 * grain;
    }
    if (vWater > 6.5 && vWater < 8.5) {
      vec3 eye = normalize(uEye - vPosition);
      float gloss = pow(max(0., dot(normal, normalize(eye + sun))), vWater > 7.5 ? 24. : 11.);
      color += gloss * (vWater > 7.5 ? vec3(.32,.52,.54) : vec3(.21,.18,.13)) * ambient;
    }
    float indoors = step(20.,vPosition.x) * step(vPosition.x,75.)
      * step(-26.7,vPosition.z) * step(vPosition.z,-17.1) * step(vPosition.y,2.84);
    float warm = indoors * max(0., 1. - abs(vPosition.z + 22.) * .095);
    color += vColor * vec3(.20,.13,.065) * warm * (1. + uEvening * .5);
  }
  float fog = 1. - exp(-max(vDepth, 0.) * .00235);
  gl_FragColor = vec4(mix(color, haze, fog * .90), 1.);
}
`;

const skyVertex = `
attribute vec2 aPoint;
varying mediump vec2 vPoint;
void main() { vPoint = aPoint; gl_Position = vec4(aPoint, 0., 1.); }
`;

const skyFragment = `
precision mediump float;
uniform vec3 uRight, uUp, uForward;
uniform vec2 uProjection;
uniform vec3 uSun, uHaze, uZenith;
varying vec2 vPoint;
void main() {
  vec3 ray = normalize(uForward + uRight * vPoint.x / uProjection.x + uUp * vPoint.y / uProjection.y);
  vec3 color = mix(uHaze, uZenith, smoothstep(-.025,.64,ray.y));
  float alignment = max(dot(ray, uSun), 0.);
  float glow = smoothstep(-.10,.04,uSun.y);
  color += vec3(.30,.15,.043) * pow(alignment, 18.) * glow;
  color = mix(color, vec3(1.,.91,.69), smoothstep(.99962,.99982,alignment) * glow);
  gl_FragColor = vec4(color,1.);
}
`;

function program(gl, vs, fs) {
  const result = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(result, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(result);
  if (!gl.getProgramParameter(result, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(result));
  return result;
}

const lights = {
  golden: {sun:[-.82,.38,-.42], haze:[.89,.76,.62], zenith:[.30,.50,.63], evening:0, shadow:1},
  day: {sun:[-.57,.74,-.36], haze:[.72,.80,.81], zenith:[.25,.52,.76], evening:0, shadow:.55},
  dusk: {sun:[-.85,-.13,-.51], haze:[.38,.36,.44], zenith:[.10,.16,.30], evening:1, shadow:.22},
};

function textures(world) {
  const atlas=document.createElement('canvas');
  atlas.width=512;
  atlas.height=1024;
  const text=atlas.getContext('2d');
  text.font='36px Georgia';
  text.textAlign='center';
  text.textBaseline='middle';
  for(const [i,{name,color}] of world.signs.entries()){
    const y=i*64;
    const rgb=color.map(n=>Math.round(n*226));
    text.fillStyle=`rgb(${rgb.join(',')})`;
    text.fillRect(0,y,512,64);
    text.strokeStyle='#e6cc9d';
    text.strokeRect(5,y+5,502,54);
    text.fillStyle='#fff2d6';
    text.fillText(name,256,y+32,486);
  }
  const shade=document.createElement('canvas');
  shade.width=1024;
  shade.height=1024;
  const ctx=shade.getContext('2d');
  ctx.scale(1024/350,1024/270);
  ctx.translate(230,150);
  ctx.fillStyle='black';
  for(const {points,top,bottom} of world.solids){
    if(top-bottom<1.1 || bottom>1.5) continue;
    const extrude=[Math.min(15,top*1.73),Math.min(7,top*.84)];
    for(let i=0;i<points.length;i++){
      const [x,z]=points[i],[a,b]=points[(i+1)%points.length];
      ctx.beginPath();
      ctx.moveTo(x,z);
      ctx.lineTo(a,b);
      ctx.lineTo(a+extrude[0],b+extrude[1]);
      ctx.lineTo(x+extrude[0],z+extrude[1]);
      ctx.closePath();
      ctx.fill();
    }
  }
  return [atlas,shade];
}

function batchScene(vertices) {
  const groups=new Map();
  for(let i=0;i<vertices.length;i+=30){
    const x0=vertices[i], z0=vertices[i+2], x1=vertices[i+10], z1=vertices[i+12];
    const x2=vertices[i+20], z2=vertices[i+22];
    const x=Math.floor((x0+x1+x2)/126),z=Math.floor((z0+z1+z2)/126);
    const permanent=Math.max(Math.abs(x0-x1),Math.abs(x1-x2),Math.abs(z0-z1),Math.abs(z1-z2))>38 || x>2;
    const details=vertices[i+9]===9;
    const key=permanent?'distance':`${x},${z},${details}`;
    if(!groups.has(key)) groups.set(key,{x:x*42+21,z:z*42+21,permanent,details,triangles:[]});
    groups.get(key).triangles.push(i);
  }
  const packed=new Float32Array(vertices.length);
  const chunks=[];
  let offset=0;
  for(const {x,z,permanent,details,triangles} of groups.values()){
    chunks.push({x,z,permanent,details,start:offset/10,count:triangles.length*3});
    for(const start of triangles){
      packed.set(vertices.subarray(start,start+30),offset);
      offset+=30;
    }
  }
  return {packed,chunks};
}

export function createRenderer(canvas, world) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: true });
  if (!gl) throw new Error('WebGL kullanılamıyor.');
  const land = program(gl, vertex, fragment);
  const sky = program(gl, skyVertex, skyFragment);
  const {packed,chunks}=batchScene(world.vertices);
  for(const [i,source] of textures(world).entries()){
    gl.activeTexture(gl.TEXTURE0+i);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  function buffer(data) {
    const result = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, result);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return result;
  }
  const skyBuffer = buffer(new Float32Array([-1, -1, 3, -1, -1, 3]));
  const landBuffer = buffer(packed);
  const peopleBuffer=gl.createBuffer();
  let currentPeople=null;
  const uniforms = new Map([sky, land].map(shader => [
    shader, Object.fromEntries(['Eye', 'Right', 'Up', 'Forward', 'Projection', 'Time',
      'Sun','Haze','Zenith','Evening','Shadows','Quality','Atlas','Shade']
      .map(key => [key, gl.getUniformLocation(shader, 'u' + key)])),
  ]));
  const skyPoint = gl.getAttribLocation(sky, 'aPoint');
  const landAttributes = ['Position', 'Normal', 'Color', 'Water'].map(
    name => gl.getAttribLocation(land, 'a' + name),
  );

  return (player, time, settings, people, capture=false) => {
    const quality={low:.72,medium:1,high:1.55}[settings.quality] ?? 1;
    const density = Math.min(devicePixelRatio || 1, quality);
    const width = Math.max(1, Math.round(canvas.clientWidth * density));
    const height = Math.max(1, Math.round(canvas.clientHeight * density));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    const { yaw, pitch, x, z } = player;
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    const tilt = Math.sin(pitch);
    const vertical = Math.cos(pitch);
    const scale = Math.min(1.65, width / height * 1.9) * (player.photoZoom??1);
    const light=lights[settings.light]??lights.golden;
    const result={calls:1,vertices:3};
    for (const shader of [sky, land]) {
      const u = uniforms.get(shader);
      gl.useProgram(shader);
      gl.uniform3f(u.Eye, x, player.y + (player.eye ?? 1.68), z);
      gl.uniform3f(u.Right, cos, 0, sin);
      gl.uniform3f(u.Up, -sin * tilt, vertical, cos * tilt);
      gl.uniform3f(u.Forward, sin * vertical, tilt, -cos * vertical);
      gl.uniform2f(u.Projection, scale * height / width, scale);
      gl.uniform1f(u.Time, settings.reduceMotion ? 0 : time % 300);
      gl.uniform3fv(u.Sun,light.sun);
      gl.uniform3fv(u.Haze,light.haze);
      gl.uniform3fv(u.Zenith,light.zenith);
      gl.uniform1f(u.Evening,light.evening);
      gl.uniform1f(u.Shadows,light.shadow);
      gl.uniform1f(u.Quality,settings.quality==='low'?0:1);
      gl.uniform1i(u.Atlas,0);
      gl.uniform1i(u.Shade,1);
      if (shader === sky) {
        gl.disable(gl.DEPTH_TEST);
        gl.bindBuffer(gl.ARRAY_BUFFER, skyBuffer);
        gl.enableVertexAttribArray(skyPoint);
        gl.vertexAttribPointer(skyPoint, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disableVertexAttribArray(skyPoint);
      } else {
        gl.enable(gl.DEPTH_TEST);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        function attributes(buffer) {
          gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
          landAttributes.forEach((index,i)=>{
            gl.enableVertexAttribArray(index);
            gl.vertexAttribPointer(index,i===3?1:3,gl.FLOAT,false,40,i*12);
          });
        }
        attributes(landBuffer);
        const detailRange={low:69,medium:123,high:171}[settings.quality]??123;
        for(const chunk of chunks){
          const dx=chunk.x-x,dz=chunk.z-z;
          const forward=dx*sin-dz*cos, side=dx*cos+dz*sin;
          const horizontal=width/(height*scale);
          if(!chunk.permanent && (Math.hypot(dx,dz)>(chunk.details?detailRange:420) || forward < -39
            || Math.abs(side)>Math.max(0,forward)*horizontal+39*(1+horizontal))) continue;
          gl.drawArrays(gl.TRIANGLES,chunk.start,chunk.count);
          result.calls++;
          result.vertices+=chunk.count;
        }
        if(people?.length){
          attributes(peopleBuffer);
          if(currentPeople!==people){
            gl.bufferData(gl.ARRAY_BUFFER,people,gl.DYNAMIC_DRAW);
            currentPeople=people;
          }
          gl.drawArrays(gl.TRIANGLES,0,people.length/10);
          result.calls++;
          result.vertices+=people.length/10;
        }
        landAttributes.forEach(index => gl.disableVertexAttribArray(index));
      }
    }
    if(capture) result.image=canvas.toDataURL('image/png');
    return result;
  };
}
