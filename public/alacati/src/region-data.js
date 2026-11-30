export const ENV={bounds:330,waterLevel:-.18,wind:{x:.22,z:1,speed:4.5},description:'Merkez ile güneydeki kıyı ilişkisi korunmuş, mesafeler keşif için kısaltılmış coğrafi yorum.'};
export const coastRoute=[[6,0],[36,0],[36,48],[36,85],[58,108],[70,145],[64,180],[35,218],[25,260]];
export const millRoute=[[-36,-36],[-36,-65],[-55,-85],[-65,-103]];
export const coastWalk=[[25,260],[55,259],[90,258],[125,265],[170,268],[205,272]];
export const docks=[{id:'D01',minX:139,maxX:143,minZ:265,maxZ:315,height:.72},{id:'D02',minX:179,maxX:183,minZ:268,maxZ:320,height:.72},{id:'D03',minX:139,maxX:183,minZ:299,maxZ:303,height:.72}];
export const dockRamps=docks.slice(0,2).map(d=>({id:d.id+'-ramp',minX:d.minX,maxX:d.maxX,minZ:d.minZ-3,maxZ:d.minZ,height:(x,z)=>.065+Math.max(0,Math.min(1,(z-d.minZ+3)/3))*.655}));
export const boatMoorings=Array.from({length:6},(_,i)=>({id:'BOAT-'+(i+1),x:i<3?146.8:175.2,z:[282,292.5,312][i%3]}));
export const mills=[{id:'W01',x:-65,z:-110},{id:'W02',x:-80,z:-118},{id:'W03',x:-92,z:-103}];
export const shore=x=>270+10*Math.sin(x/65)+.00015*x*x;
export function terrainHeight(x,z){if(z>shore(x)-12)return .065-Math.max(0,z-shore(x)+1)*.085;const ridge=z>85?6.5*Math.exp(-Math.pow((z-146)/31,2))*Math.exp(-Math.pow((x-30)/140,2)):0;const hill=z<-70?5.5*Math.exp(-Math.pow((x+75)/35,2)-Math.pow((z+110)/35,2)):0;return .065+ridge+hill;}
export function waterBlocked(x,z){return z>shore(x)+4&&!docks.some(d=>x>=d.minX+.3&&x<=d.maxX-.3&&z>=d.minZ-.7&&z<=d.maxZ-.3);}
export const regions=[{id:'R01',name:'Taş Merkez',x:0,z:0},{id:'R02',name:'Değirmen Seyri',x:-75,z:-110},{id:'R03',name:'Zeytinli Yol',x:65,z:145},{id:'R04',name:'İlk Deniz Manzarası',x:64,z:180},{id:'R05',name:'Kumluk Plajı',x:25,z:260},{id:'R06',name:'Poyraz Sörf Okulu',x:85,z:253},{id:'R07',name:'Sakin Liman',x:165,z:278}];
export function regionName(x,z){if(z>245)return x>125?'Sakin Liman · Marina':x>62?'Poyraz Sörf Okulu':'Kumluk Plajı';if(z>95)return z>170?'Denize Açılan Yol':'Zeytinli Yol';if(z<-72&&x<-38)return 'Değirmen Seyri';return null;}
export const routeLength=points=>points.slice(1).reduce((n,p,i)=>n+Math.hypot(p[0]-points[i][0],p[1]-points[i][1]),0);



