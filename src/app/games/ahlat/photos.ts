/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/ahlat/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'mezarlik': { file: 'ahlat/mezarlik.jpg', alt: 'Meydan Mezarlığı — gerçek fotoğraf', author: 'Zorka Sojka', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Turkey_Seljuk_Cemetery_Ahlat_(10).jpg' },
  'sahide': { file: 'ahlat/sahide.jpg', alt: 'Şahide ve sanduka — gerçek fotoğraf', author: 'Mehmetkrckrc', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ancient_tombstones_in_the_historical_cemetery_of_Selcuk_Turks_from_12th_century,_in_the_town_of_Ahlat,_Turkey.jpg' },
  'donemler': { file: 'ahlat/donemler.jpg', alt: 'Beş yüz yıl, birçok devlet — gerçek fotoğraf', author: 'Zorka Sojka', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Turkey_Seljuk_Cemetery_Ahlat_(06).jpg' },
  'kazi': { file: 'ahlat/kazi.jpg', alt: 'Kazı sürüyor — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ahlat_Excavations_in_2006_03.jpg' },
  'ulu': { file: 'ahlat/ulu.jpg', alt: 'Ulu Kümbet — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ahlat_Ulu_K%C3%BCmbet_exterior_whole_in_2006_06.jpg' },
  'bayindir': { file: 'ahlat/bayindir.jpg', alt: 'Bayındır Kümbeti — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ahlat_Bayindir_k%C3%BCmbet_and_mosque.jpg' },
  'geometrik': { file: 'ahlat/geometrik.jpg', alt: 'Geometrik geçme — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ahlat_Gravestone_Coffin_style_in_2006_09b.jpg' },
  'palmet': { file: 'ahlat/palmet.jpg', alt: 'Palmet — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ahlat_Gravestone_Individual_in_2006_17.jpg' },
  'usta': { file: 'ahlat/usta.jpg', alt: 'Ustanın imzası — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ahlat_Gravestone_Individual_in_2006_29.jpg' },
};
