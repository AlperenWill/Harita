/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/efes/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'odeon': { file: 'efes/odeon.jpg', alt: 'Odeon — gerçek fotoğraf', author: 'Bernard Gagnon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Ephesus_-_Odeon.jpg' },
  'trajan': { file: 'efes/trajan.jpg', alt: 'Trajan Çeşmesi — gerçek fotoğraf', author: 'Benh LIEU SONG from Torcy, France', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Ephesus_Fountain_of_Trajan_(7144854389).jpg' },
  'hadrian': { file: 'efes/hadrian.jpg', alt: 'Hadrian Tapınağı — gerçek fotoğraf', author: 'Simon Kozhin', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Efes.ruins.jpg' },
  'yamac': { file: 'efes/yamac.jpg', alt: 'Yamaç Evler — gerçek fotoğraf', author: 'Satirdan kahraman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Terrace_Houses_in_Ephesus_2024_5.jpg' },
  'celsus': { file: 'efes/celsus.jpg', alt: 'Celsus Kütüphanesi — gerçek fotoğraf', author: 'Roy Egloff', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:TR.IZ.Selcuk_Ephesus_Celsus-Library_32_3x2-R_5K.jpg' },
  'tiyatro': { file: 'efes/tiyatro.jpg', alt: 'Büyük Tiyatro — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ephesus_Great_Theatre_theatre_building_view_in_1992_031.jpg' },
  'arkadiane': { file: 'efes/arkadiane.jpg', alt: 'Arkadiane ve liman — gerçek fotoğraf', author: 'Warren LeMay from Chicago, IL, United States', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Ephesus_Arcadian_Street,_Ephesus_Archaeological_Site,_Selcuk,_Turkiye_(53525196707).jpg' },
};
