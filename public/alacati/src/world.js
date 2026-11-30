import * as T from 'three';
import {createRegions} from './regions.js';
import {buildings,streets,benches} from './data.js';
import {architecture,localToWorld} from './architecture.js';
import {createBuilding} from './buildings.js';
import {box,cylinder,mesh,leafGeometry,flowerGeometry,batch} from './geometry.js';
import {pot} from './plants.js';
import {createShops} from './shops.js';
import {createEnvironment} from './environment.js';
export function world(scene,m){const common=new T.Group();common.name='Sokaklar, meydan ve peyzaj';scene.add(common);const boxes=[],surfaces=[],models=[];
 box(common,m.sand,0,-.2,0,180,.4,180);box(common,m.road,0,.015,0,25,.08,25);
 for(const s of streets)for(let i=1;i<s.points.length;i++){const [a,b]=[s.points[i-1],s.points[i]];box(common,m.road,(a[0]+b[0])/2,.025,(a[1]+b[1])/2,Math.abs(a[0]-b[0])+s.width,.09,Math.abs(a[1]-b[1])+s.width);}
 for(const b of buildings){const model=createBuilding(scene,m,b);models.push(model);boxes.push(...model.boxes);surfaces.push(...model.surfaces);
 // A paved forecourt connects each accessible entrance to its assigned street.
 const e=b.entrance;let closest=null;for(const s of streets.filter(s=>s.id===b.street))for(let i=1;i<s.points.length;i++){const p=s.points[i-1],q=s.points[i],dx=q[0]-p[0],dz=q[1]-p[1],t=Math.max(0,Math.min(1,((e.x-p[0])*dx+(e.z-p[1])*dz)/(dx*dx+dz*dz))),x=p[0]+dx*t,z=p[1]+dz*t,dist=Math.hypot(x-e.x,z-e.z);if(!closest||dist<closest.dist)closest={x,z,dist};}if(closest){const width=b.business?3.4:b.type==='avlu'?3.2:2.2;box(common,m.road,(e.x+closest.x)/2,.02,(e.z+closest.z)/2,Math.abs(e.x-closest.x)+width,.07,Math.abs(e.z-closest.z)+width);}}
 for(let i=0;i<48;i++){const a=i*Math.PI*2/48,x=Math.sin(a)*82,z=Math.cos(a)*82;cylinder(common,m.wood,x,1.4,z,.17,2.8);const tree=mesh(common,leafGeometry,m.leaf,x,3.6,z);tree.scale.set(2.4,2.1,2.4);}
 batch(common);
 const commerce=createShops(scene,m),environment=createEnvironment(scene,m),regions=createRegions(scene,m);surfaces.push(...regions.surfaces);boxes.push(...regions.boxes);boxes.push(...commerce.boxes,...environment.boxes);for(const c of boxes){if(c.tag==='planter')c.maxY??=1.3;if(c.tag==='bench')c.maxY??=1.2;}
 return {boxes,surfaces,models,commerce,environment,targets:[...commerce.targets,...environment.targets,...regions.targets],update(position,quality='high',time=0){for(const model of models){const distance=Math.hypot(model.root.position.x-position.x,model.root.position.z-position.z);model.details.visible=distance<(quality==='high'?42:23);}commerce.update(position,quality);environment.update(time);regions.update(position,quality,time);},dispose:()=>regions.dispose(),audit:models.map(model=>model.audit)};
}



