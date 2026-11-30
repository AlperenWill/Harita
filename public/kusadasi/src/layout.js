// World coordinates in metres, +X east and -Z north.
export const spawn = { x: 11, z: 28, yaw: -.94, pitch: -.035 };
export const shore = [[-106,19],[-80,12],[-48,7],[-22,2],[-5,0],[17,3],[41,10],[66,14],[92,11],[112,16]];
export const island = [[-210,-71],[-201,-101],[-174,-120],[-137,-129],[-108,-117],[-87,-97],[-69,-65],[-70,-36],[-66,-26],[-81,-17],[-103,-14],[-147,-25],[-180,-39],[-202,-52]];
export const causeway = [[-85,-22],[-82,-28],[10,10],[6,16]];
export const inn = { x:47, z:25, width:43.63, depth:51 };
export const keep = { x:-137,z:-78, width:15.7,depth:17.35 };
export const plaza = [[-3,-7],[12,-7],[12,5],[-2,5]].map(([x,z])=>[x+82,z+62]);
export const shops = [
  {id:'kahve',name:'Kıyı Kahvesi',type:'Kahveci',menu:'Türk kahvesi · Filtre kahve · Limonata', accents:[.31,.41,.34]},
  {id:'lokanta',name:'İskele Sofrası',type:'Küçük restoran',menu:'Zeytinyağlı tabağı · Balık · Mevsim salatası',accents:[.50,.27,.22]},
  {id:'dondurma',name:'Sakız & Limon',type:'Dondurmacı',menu:'Sakız · Limon · Böğürtlen',accents:[.51,.43,.56]},
  {id:'hediyelik',name:'Ada Hatırası',type:'Hediyelik eşya',menu:'Seramikler · Kartpostallar · Küçük dokumalar',accents:[.27,.39,.50]},
  {id:'butik',name:'Keten Rüzgârı',type:'Butik',menu:'Keten gömlekler · Dokuma çantalar',accents:[.45,.32,.27]},
  {id:'kitap',name:'Kıyı Defteri',type:'Kitap ve tasarım',menu:'Gezi defterleri · Baskılar · Öyküler',accents:[.30,.39,.28]},
];

const definitions = [
  [24,-21,7,8,8,'S',0],[33,-22,8,10,10,'S',1],[43,-22,8,10,8,'S',2],
  [53,-21,8,8,7,'S',3],[63,-22,8,10,9,'S',4],[72,-21,7,8,8,'S',5],
  [23,-6,8,8,7,'N'],[34,-7,9,8,9,'N'],[58,-7,8,8,7,'N'],[68,-7,9,8,9,'N'],
  [24,8,3.6,10,6,'W'],[23.8,21,4,11,8,'W'],[23,34,5,11,7,'W'],[23,46,5,10,9,'W'],
  [70,8,2.1,10,6,'E'],[70,21,2.1,11,7,'E'],[70,34,2.1,11,6,'E'],[70,46,2.1,10,8,'E'],
  [27,65,8,8,7,'N'],[38,66,10,10,10,'N'],[51,66,11,10,8,'N'],[64,65,11,8,7,'N'],
];
const directions = {N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
export const buildings = definitions.map(([x,z,width,depth,height,facing,shop],i) => {
  const [dx,dz] = directions[facing];
  return {
    id: `merkez-${i+1}`, x,z,width,depth,height,facing,
    footprint:[[x-width/2,z-depth/2],[x+width/2,z-depth/2],[x+width/2,z+depth/2],[x-width/2,z+depth/2]],
    entrance:[x+dx*(width/2+.35),z+dz*(depth/2+.35)],
    roof:i%5===3?'teras':'kiremit', windows:i%3, shop:shops[shop] ?? null,
  };
});

export const streets = [
  { id:'ticaret', name:'Çarşı geçişi',width:6, points:[[15,-14],[46,-14],[74,-13],[77,-13]] },
  { id:'cephe', name:'Sakin sokak',width:4, points:[[77,-13],[76,18],[76,55]] },
  { id:'avlu', name:'Han yaklaşımı',width:5.6, points:[[47,54],[47,40],[47,25],[47,9],[47,-14]], court:true },
  { id:'sahil-gecis', name:'Sahil geçişi',width:6, points:[[17,59],[33,57],[62,56],[76,55],[87,60]] },
];
export const loops = [
  [[11,28],[11,13],[10,-14],[20,-14],[47,-14],[76,-13],[76,55],[33,57],[18,59],[15,48],[11,28]],
  [[17,-14],[47,-14],[76,-13],[76,55],[47,56],[19,57],[16,44],[15,27],[14,-11],[17,-14]],
];
export const crossing = [[11,28],[11,13],[8,13],[-69,-18.5],[-74,-19.5],[-77,-21],[-82,-25]];
export const islandTour = [[-82,-25],[-104,-42],[-113,-66],[-137,-65],[-137,-77],[-137,-65],
  [-152,-66],[-160,-60],[-187,-55],[-178,-65],[-178,-75],[-205,-75],[-178,-75],
  [-183,-93],[-178,-101],[-159,-93],[-154,-84],[-154,-66],[-137,-65]];
export const tour = [
  ...loops[0].slice(0,5),[47,25],[47,-14],...loops[0].slice(5),
  ...[41,66,89,66,41,28].map(z=>[coastAt(z)+3.8,z]),
  [15,27],[14,-11],...loops[1],
  [10,-14],...[-22,-48,-80,-88,-80,-48,-22,-5].map(z=>[coastAt(z)+3.8,z]),
  [7.1,9],[8,13],...crossing.slice(3),...islandTour.slice(1),
];
export const photoSpots = [
  { id:'foto-sahil', title:'Kıyı panoraması', x:11,z:28 },
  { id:'foto-ada', title:'Açık deniz', x:-205,z:-75 },
  { id:'foto-han', title:'Avlu galerileri',x:47,z:25 },
];
export function coastAt(z) {
  for (let i=1;i<shore.length;i++) {
    const [az,ax]=shore[i-1], [bz,bx]=shore[i];
    if (z <= bz) return ax + (bx-ax)*(z-az)/(bz-az);
  }
  return shore.at(-1)[1];
}
