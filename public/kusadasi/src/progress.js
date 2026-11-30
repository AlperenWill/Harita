const key='kusadasi-kiyida-v1';
export const defaults = {
  sensitivity:100, quality:'medium', light:'golden', volume:65, ambient:65, muted:false, reduceMotion:false,
};
const lights = ['golden','day','dusk'], qualities=['low','medium','high'];
export const quests = [
  {id:'ilkbakis',title:'Kuşadası’na İlk Bakış',steps:['sahil','baglanti','mendirek'], reward:'Kıyı, çarşı ve ada bağlantısının ilişkisi.'},
  {id:'kaledeniz',title:'Kale ve Deniz',steps:['ada','savunma','foto-ada'],reward:'Giriş, çevre suru ve denize bakan savunma hattı.'},
  {id:'han',title:'Kervansarayda Bir Gezi',steps:['han','avlu'],reward:'Kuzey girişi, avlu ve revakların kullanımı.'},
  {id:'sokaklar',title:'Sokakların Ayrıntıları',steps:['cephe'],reward:'Taş söve ve doğrama çeşitliliği.'},
  {id:'mola',title:'Kıyıda Mola',steps:['kahve-otur','kahve-siparis'],reward:'Kahvecinin oturma ve servis düzeni.'},
  {id:'album',title:'Kuşadası Albümü',steps:['foto-sahil','foto-ada-cekim','foto-han-cekim'],reward:'Üç bölgede farklı manzara ve ışık yönleri.'},
];
export const actionTitles = {
  'kahve-otur':'Kıyı Kahvesi’nde otur','kahve-siparis':'Kıyı Kahvesi’nde sipariş ver',
  'foto-sahil':'Sahil fotoğrafı','foto-ada-cekim':'Güvercinada fotoğrafı','foto-han-cekim':'Kervansaray fotoğrafı',
};
export const photoProgress = {sahil:'foto-sahil','foto-ada':'foto-ada-cekim','foto-han':'foto-han-cekim'};

export function recordPhoto(save, spot, area, date=new Date().toISOString()) {
  save.photos=[...save.photos,{title:spot?.title??area,date}].slice(-24);
  return spot ? photoProgress[spot.id] : undefined;
}

function validSettings(raw={}) {
  const settings={...defaults};
  for(const key of ['sensitivity','volume','ambient']){
    const min=key==='sensitivity'?50:0,max=key==='sensitivity'?200:100;
    if(Number.isFinite(raw?.[key])) settings[key]=Math.max(min,Math.min(max,raw[key]));
  }
  for(const key of ['muted','reduceMotion']) if(typeof raw?.[key]==='boolean') settings[key]=raw[key];
  if(lights.includes(raw?.light)) settings.light=raw.light;
  if(qualities.includes(raw?.quality)) settings.quality=raw.quality;
  return settings;
}

export function loadProgress(storage, world) {
  let raw;
  try { raw=JSON.parse(storage.getItem(key)); } catch { /* An unavailable store still allows play. */ }
  if(raw?.version!==1) raw={};
  const known=new Set([...world.points.map(p=>p.id),...Object.keys(actionTitles), ...world.npcs.map(n=>n.id)]);
  const marks=new Set(Array.isArray(raw.marks)?raw.marks.filter(id=>known.has(id)):[]);
  const position=raw.position;
  const save={
    marks,
    settings:validSettings(raw.settings),
    active:quests.some(q=>q.id===raw.active)?raw.active:null,
    photos:Array.isArray(raw.photos)?raw.photos.filter(p=>p && typeof p.date==='string'
      && typeof p.title==='string').slice(-24):[],
    position:position && ['x','z','yaw','pitch'].every(k=>Number.isFinite(position[k]))
      && Math.abs(position.pitch)<=1.35 && world.canStand(position.x,position.z)
      ? {x:position.x,z:position.z,yaw:position.yaw,pitch:position.pitch} : null,
  };
  return save;
}

export function saveProgress(storage, save) {
  try{
    storage.setItem(key,JSON.stringify({...save,version:1,marks:[...save.marks]}));
    return true;
  }catch{ return false; }
}

export function clearExploration(save) {
  save.marks.clear();
  save.active=null;
  save.photos=[];
  save.position=null;
}

export const completed = (quest, save) => quest.steps.every(id=>save.marks.has(id));
