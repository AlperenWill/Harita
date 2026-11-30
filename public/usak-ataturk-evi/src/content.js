export const architecture = 'https://usak.ktb.gov.tr/TR-347919/ataturk-ve-etnografya-muzesi.html';
export const museum = 'https://muze.gov.tr/muze-detay?DistId=MRK&SectionId=USA01';
export const brochure = 'https://www.turkishmuseums.com/Uploads/M%C3%BCze/Dosya/5edb79b4-6f8f-4e3f-ab74-42ee95e42feb.pdf';
export const exhibits = [
  ['museum','Uşak Atatürk ve Etnografya Müzesi','Müzenin tarihi','19. yüzyıldan kalma konut, Millî Mücadele sırasında karargâh olarak kullanıldı. 1 Eylül 1978’de müze olarak açıldı. Giriş katı yöresel kültüre, üst kat Atatürk’e ayrılmıştır.',museum,0,1.5,4.65],
  ['house','Hayat ve sofa','Geleneksel konut mimarisi','Girişteki ortak dolaşım alanına hayat denir. Odalar bu alana açılır. Merdiven, üst kattaki sofaya ulaşır. Müze binası 1978 ve 1998’de restorasyon geçirdi.',architecture,0,1.35,.5],
  ['wood','Giriş doğraması','Ahşap işçiliği','Ahşap, yapının pencere ve kapı doğramalarında ve taş subasman üzerindeki karkasında kullanılmıştır. Oyundaki kemerli giriş, müze broşürünün cephe fotoğrafından yorumlanmıştır.',brochure,0,-1.12,5.28],
  ['carpet','Uşak halıları','Etnografik eserler','Halı, düğümlenmiş havıyla kalın bir yüzey oluşturur. Müzenin giriş katında tarihî Uşak halıları sergilenir. Buradaki desen bir eğitim çizimidir.',museum,0,-4.7,3.7],
  ['kilim','Eşme kilimleri','Etnografik eserler','Kilim düz dokumadır. Desen, renkli ipliklerin dokuma sırasında bir araya gelmesiyle oluşur. Eşme kilimleri müzenin koleksiyonunda yer alır. Buradaki desen bir eğitim çizimidir.',museum,0,-5.8,1.4],
  ['clothes','Yöresel giysiler','Etnografik eserler','Geleneksel giysiler bir yörenin kumaş, renk ve süsleme tercihlerini gösterir. Müze giriş katında yöresel giysi örnekleri sunar.',museum,0,4.5,3.35],
  ['ewer','İbrik','Etnografik eserler','İbrik, kulplu ve emzikli bir su kabıdır. Müze broşüründe yayımlanan geleneksel yaşam canlandırmasında metal ibrikler görülür. Oyundaki biçim temsili bir 3B modeldir.',brochure,0,4.45,.8],
  ['tray','Sini ve sofra','Etnografik eserler','Geniş ve yuvarlak bir tepsi olan sini, yere yakın sofralarda kullanılırdı. Müzenin broşüründeki ev yaşamı sahnesinde alçak sofralar ve tepsiler görülür.',brochure,0,5,-2.65],
  ['ataturk','Atatürk’ün Uşak ziyareti','Atatürk ve müzeyle ilişkisi','Mustafa Kemal Paşa 2 Eylül 1922’de bu evde misafir edildi. Karargâh olarak kullanılan binada tutsak Yunan komutanı Trikopis ile görüştü.',museum,1,-4.6,1.6],
  ['upper','Üst kat sergisi','Atatürk ve müzeyle ilişkisi','Bakanlığın müze sayfası üst katta Atatürk’le ilgili giysiler, fotoğraflar ve döneme ait mobilyaların sergilendiğini bildirir. Bu odada sergi türleri kaynaklı metinlerle tanıtılır.',museum,1,4.6,1.6],
].map(([id,title,section,body,url,floor,x,z])=>({id,title,section,body,url,floor,x,z}));
export const guides = [
  {id:'entryGuide',title:'Rehber Deniz',floor:0,x:-1.34,z:4.32,links:['museum','house','wood']},
  {id:'textileGuide',title:'Rehber Ece',floor:0,x:-4.6,z:.2,links:['carpet','kilim','clothes']},
  {id:'historyGuide',title:'Rehber Selin',floor:1,x:-1.6,z:2.8,links:['ataturk','upper']},
];
export const quests = [
  {id:'intro',title:'Müzeyi Tanı',goal:'Binanın ne amaçla kullanıldığını öğren.',ids:['museum']},
  {id:'history',title:'Atatürk’ün İzinde',goal:'Atatürk’ün Uşak ziyaretini araştır.',ids:['ataturk']},
  {id:'daily',title:'Geçmişin Günlük Yaşamı',goal:'Gündelik hayatta kullanılan iki kabı incele.',ids:['ewer','tray']},
  {id:'woodwork',title:'Ahşap İşçiliği',goal:'Girişteki doğramayı yakından incele.',ids:['wood']},
  {id:'object',title:'Bir Eşyanın Hikâyesi',goal:'Eşme kiliminin dokuma tekniğini öğren.',ids:['kilim']},
  {id:'notebook',title:'Müze Defteri',goal:'Müze tarihi, konut mimarisi ve etnografya kayıtlarını aç.',ids:['museum','house'],any:['carpet','kilim','clothes','ewer','tray']},
];
export function complete(quest, seen) {
  return quest.ids.every(id=>seen.includes(id)) && (!quest.any || quest.any.some(id=>seen.includes(id)));
}

