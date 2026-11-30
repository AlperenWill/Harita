export const rectangle = (left, right, front, back) =>
  [[left, front], [right, front], [right, back], [left, back]];

export function inside(x, z, points) {
  let result = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [a, b] = points[i];
    const [c, d] = points[j];
    if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) result = !result;
  }
  return result;
}

function distanceSquared(x, z, [a, b], [c, d]) {
  const dx = c - a, dz = d - b;
  const t = Math.max(0, Math.min(1, ((x-a)*dx + (z-b)*dz) / (dx*dx + dz*dz || 1)));
  return (x-a-t*dx)**2 + (z-b-t*dz)**2;
}

export function createCollision(playable, solids, surfaces = []) {
  const radius = .28;
  const offsets = Array.from({ length: 8 }, (_, i) => {
    const angle = i * Math.PI / 4;
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
  // Cache bounds so only nearby blockers need polygon tests.
  const blockers = solids.map(({ points, bottom, top }) => ({
    points, bottom, top,
    left: Math.min(...points.map(p => p[0])) - radius,
    right: Math.max(...points.map(p => p[0])) + radius,
    front: Math.min(...points.map(p => p[1])) - radius,
    back: Math.max(...points.map(p => p[1])) + radius,
  }));
  return {
    visible(from, to, targetY) {
      const dx=to.x-from.x, dz=to.z-from.z;
      const eye=from.y+(from.eye??1.68), rise=targetY-eye;
      return !blockers.some(b=>{
        if(Math.max(from.x,to.x)<b.left || Math.min(from.x,to.x)>b.right
          || Math.max(from.z,to.z)<b.front || Math.min(from.z,to.z)>b.back) return false;
        const heightInside=t=>eye+rise*t>b.bottom && eye+rise*t<b.top;
        if(heightInside(0)&&inside(from.x,from.z,b.points)
          || heightInside(1)&&inside(to.x,to.z,b.points)) return true;
        if(rise!==0 && [b.bottom,b.top].some(y=>{
          const t=(y-eye)/rise;
          return t>0 && t<1 && inside(from.x+dx*t,from.z+dz*t,b.points);
        })) return true;
        return b.points.some(([x,z],i)=>{
          const [a,c]=b.points[(i+1)%b.points.length];
          const vx=a-x,vz=c-z, determinant=dx*vz-dz*vx;
          if(determinant===0) return false;
          const ox=x-from.x,oz=z-from.z;
          const t=(ox*vz-oz*vx)/determinant, u=(ox*dz-oz*dx)/determinant;
          return t>0 && t<1 && u>=0 && u<=1 && heightInside(t);
        });
      });
    },
    ground(x, z) {
      return surfaces.reduce((height, surface) => inside(x, z, surface.points)
        ? Math.max(height, surface.height(x, z)) : height, 0);
    },
    occupiable(x, z, y) {
      if (!playable(x, z) || !offsets.every(([dx, dz]) => playable(x + dx, z + dz))) return false;
      return !blockers.some(({points, bottom, top, left, right, front, back}) =>
        y < top - .001 && y + 1.78 > bottom
        && x > left && x < right && z > front && z < back
        && (inside(x, z, points) || points.some((point, i) =>
          distanceSquared(x, z, point, points[(i+1) % points.length]) < radius*radius)));
    },
  };
}
