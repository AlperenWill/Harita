// Pure range/cone/line-of-sight tests; no dependency on Three.js or the UI.
export function segmentHitsBox(from,to,box){let low=0,high=1;for(const [axis,min,max] of [['x','minX','maxX'],['z','minZ','maxZ'],['y','minY','maxY']]){const lo=box[min]??-Infinity,hi=box[max]??Infinity,delta=to[axis]-from[axis];if(Math.abs(delta)<1e-8){if(from[axis]<lo||from[axis]>hi)return false;continue;}let a=(lo-from[axis])/delta,b=(hi-from[axis])/delta;if(a>b)[a,b]=[b,a];low=Math.max(low,a);high=Math.min(high,b);if(low>high)return false;}return high>.015&&low<.985;}
export function selectTarget(eye,direction,targets,boxes){let best=null,score=Infinity;for(const target of targets){const p=target.position,dx=p.x-eye.x,dy=p.y-eye.y,dz=p.z-eye.z,distance=Math.hypot(dx,dy,dz);if(distance>target.range||distance<.05)continue;const dot=(dx*direction.x+dy*direction.y+dz*direction.z)/distance;if(dot<(target.minDot??.84))continue;if(boxes.some(box=>!target.ignore?.includes(box.id)&&segmentHitsBox(eye,p,box)))continue;const candidate=distance*.2+(1-dot)*12;if(candidate<score){score=candidate;best=target;}}return best;}
export class InspectionState{
 constructor(input){this.input=input;this.target=null;}
 open(target){if(!target)return false;this.target=target;this.input.active=false;this.input.reset();return true;}
 close(){this.target=null;this.input.reset();this.input.active=true;}
}

