import {terrainHeight,waterBlocked} from './region-data.js';
import {CONFIG} from './config.js';
export function blocked(x,z,boxes){const r=CONFIG.radius;return waterBlocked(x,z)||Math.abs(x)>CONFIG.bounds||Math.abs(z)>CONFIG.bounds||boxes.some(b=>x>b.minX-r&&x<b.maxX+r&&z>b.minZ-r&&z<b.maxZ+r);}
export function move(position,dx,dz,boxes){const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));for(let i=0;i<steps;i++){if(!blocked(position.x+dx/steps,position.z,boxes))position.x+=dx/steps;if(!blocked(position.x,position.z+dz/steps,boxes))position.z+=dz/steps;}}
export function groundHeight(x,z,surfaces=[]){let height=terrainHeight(x,z);for(const s of surfaces)if(x>=s.minX&&x<=s.maxX&&z>=s.minZ&&z<=s.maxZ)height=Math.max(height,typeof s.height==="function"?s.height(x,z):s.height);return height;}


