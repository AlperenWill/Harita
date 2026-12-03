/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/nemrut/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'dogu-teras': { file: 'nemrut/dogu-teras.jpg', alt: 'dogu-teras — gerçek fotoğraf', author: 'reibai', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Nemrut_Dagi_(2673990602).jpg' },
  'bati-teras': { file: 'nemrut/bati-teras.jpg', alt: 'bati-teras — gerçek fotoğraf', author: 'Carole Raddato from FRANKFURT, Germany', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Heads_of_Antiochus_I_Theos_of_Commagene_(left)_and_Zeus_Oromasdes_(right)_on_the_West_terrace_of_Nemrut_Dag%C4%B1,_the_tomb_of_king_Antiochus_I_Theos_of_Commagene_(ruled_70-31_BCE),_Turkey_(35658960880).jpg' },
  'bas-antiochos': { file: 'nemrut/bas-antiochos.jpg', alt: 'bas-antiochos — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nemrut_Head_of_Antiochus_I_in_2006_1573.jpg' },
  'bas-zeus': { file: 'nemrut/bas-zeus.jpg', alt: 'bas-zeus — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nemrut_Head_of_Zeus_Oromasdes_in_2006_1565.jpg' },
  'bas-apollon': { file: 'nemrut/bas-apollon.jpg', alt: 'bas-apollon — gerçek fotoğraf', author: 'Mkrc85', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:APOLLON_NEMRUT_MOUNTAIN.jpg' },
  'bas-herakles': { file: 'nemrut/bas-herakles.jpg', alt: 'bas-herakles — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nemrut_Head_of_Herakles_in_2006_1533b.jpg' },
  'bas-kommagene': { file: 'nemrut/bas-kommagene.jpg', alt: 'bas-kommagene — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nemrut_Head_of_Comagene_goddess_Tyche_in_2006_1542.jpg' },
  'koruyucu': { file: 'nemrut/koruyucu.jpg', alt: 'koruyucu — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nemrut_Lion%27s_and_eagle%27s_head_on_east_terrace_in_2006_1427.jpg' },
  'dexiosis': { file: 'nemrut/dexiosis.jpg', alt: 'dexiosis — gerçek fotoğraf', author: 'Ziegler175', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:OTNemrutDagiWestterrasseDexiosis.jpg' },
  'sunak': { file: 'nemrut/sunak.jpg', alt: 'Büyük sunak — gerçek fotoğraf', author: 'Klaus-Peter Simon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:NemrudOstAltar.jpg' },
  'tumulus': { file: 'nemrut/tumulus.jpg', alt: 'Tümülüs — gerçek fotoğraf', author: 'Klaus-Peter Simon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:NemrutTumulusundAufstieg.jpg' },
  'genel': { file: 'nemrut/genel.jpg', alt: 'genel — gerçek fotoğraf', author: 'Liselottediehl', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mount_Nemrut_sunrise.jpg' },
  'atalar': { file: 'nemrut/atalar.jpg', alt: 'Ata stelleri — gerçek fotoğraf', author: 'Klearchos Kapoutsis from Santorini, Greece', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Persian_ancestors..._(4961469503).jpg' },
};
