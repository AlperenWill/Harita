/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/ani/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'surlar': { file: 'ani/surlar.jpg', alt: 'Surlar ve Aslanlı Kapı — gerçek fotoğraf', author: 'tobeytravels', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:City_Walls,_North_Ramparts,_Main_Gate,_Lion_Relief,_Ani,_Turkey.jpg' },
  'katedral': { file: 'ani/katedral.jpg', alt: 'Ani Katedrali — gerçek fotoğraf', author: 'Antonio', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:The_Cathedral_of_Ani.jpg' },
  'menucehr': { file: 'ani/menucehr.jpg', alt: 'Ebul Menuçehr Camii — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ani_Mosque_of_Manuchihr_from_northeast_3570.jpg' },
  'tigran': { file: 'ani/tigran.jpg', alt: 'Tigran Honents Kilisesi — gerçek fotoğraf', author: 'Ggia', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:20110419_Saint_Gregory_(Tigran_Honents)_Ani_Turkey.jpg' },
  'kopru': { file: 'ani/kopru.jpg', alt: 'Arpaçay Köprüsü kalıntısı — gerçek fotoğraf', author: 'Ggia', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:20110419_bridge_Akhurian_River_East_view_Ani_Turkey.jpg' },
};
