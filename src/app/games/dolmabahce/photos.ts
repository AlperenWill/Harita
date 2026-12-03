/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/dolmabahce/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'muayede-avize': { file: 'dolmabahce/muayede-avize.jpg', alt: 'Muayede Salonu avizesi — gerçek fotoğraf', author: 'Dan from Brussels, Europe', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Dolmabah%C3%A7e_Palace_-_The_Giant_Chandelier_in_the_Ceremonial_Hall,_Istanbul_(2275183315).jpg' },
  'kubbe': { file: 'dolmabahce/kubbe.jpg', alt: 'Muayede kubbesi ve sütunlar — gerçek fotoğraf', author: 'KLMircea', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Dolmabahce_Palace_(3220479960).jpg' },
  'kristal-korkuluk': { file: 'dolmabahce/kristal-korkuluk.jpg', alt: 'Kristal Merdiven korkulukları — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Dolmabah%C3%A7e_palace_Crystal_Staircase_in_1993_016.jpg' },
  'cam-tavan': { file: 'dolmabahce/cam-tavan.jpg', alt: 'Kristal Merdiven’in cam tavanı — gerçek fotoğraf', author: 'Julian Lupyan', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Atrium_of_the_Crystal_Staircase,_Dolmabah%C3%A7e_Palace,_Istanbul.jpg' },
  'yaldiz-tavan': { file: 'dolmabahce/yaldiz-tavan.jpg', alt: 'Altın yaldızlı tavan — gerçek fotoğraf', author: 'Allie_Caulfield', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:2007-03-11_03-17_Istanbul_111_Dolmabahce_Palast_(2719243980).jpg' },
  'sufera-avize': { file: 'dolmabahce/sufera-avize.jpg', alt: 'Süfera Salonu avizesi — gerçek fotoğraf', author: 'Nérostrateur', license: 'CC BY 2.5', page: 'https://commons.wikimedia.org/wiki/File:S%C3%BCfera_Salonu_Dolmabahce.jpg' },
  'aynali-konsol': { file: 'dolmabahce/aynali-konsol.jpg', alt: 'Yaldızlı ayna ve konsol — gerçek fotoğraf', author: 'Mircea Ostoia', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Dolmabahce_Palace_54.jpg' },
};
