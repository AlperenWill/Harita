export const fountain={id:'P01-fountain',x:0,z:0,radius:2.6,sourceIds:['water-history','water-social']};
export const benchRecords=[
 {id:'P02-square-nw',x:-8,z:-8,rotation:Math.PI/4,area:'square'},
 {id:'P02-square-ne',x:8,z:-8,rotation:-Math.PI/4,area:'square'},
 {id:'P02-square-sw',x:-8,z:8,rotation:Math.PI*3/4,area:'square'},
 {id:'P02-square-se',x:8,z:8,rotation:-Math.PI*3/4,area:'square'},
 {id:'P02-square-south',x:0,z:10.6,rotation:Math.PI,area:'square'},
 {id:'P02-rest',x:44,z:44,rotation:-Math.PI/2,area:'quiet',sittable:true},
 {id:'P02-resident-seat',x:44,z:38,rotation:-Math.PI/2,area:'quiet'}
];
export const restArea={id:'P04-rest-area',street:'D',x:44,z:42,w:11,d:12,benchId:'P02-rest'};
export const photoSpot={id:'P03-photo',street:'A',buildingId:'B01',x:1,z:67,yaw:.68,pitch:.13,eyeHeight:1.7,maxOffset:.6};
export const cafeSquareEntrance={id:'B03-square-entrance',buildingId:'B03',x:-17.15,z:26,yaw:Math.PI};
export const visitorRoute=[[-7,0],[-36,0],[-36,-36],[3,-36],[36,-36],[36,0],[7,0],[7,5],[-7,5]];
export function benchStandCandidates(bench){const normal={x:Math.sin(bench.rotation),z:Math.cos(bench.rotation)},side={x:Math.cos(bench.rotation),z:-Math.sin(bench.rotation)};return [1.3,1.8,2.2].flatMap(distance=>[0,-.8,.8].map(offset=>({x:bench.x+normal.x*distance+side.x*offset,z:bench.z+normal.z*distance+side.z*offset})));}
