/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/zeugma/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'mozaik': { file: 'zeugma/mozaik.jpg', alt: 'Mozaik zemin — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Gaziantep_Zeugma_Museum_Achilles_mosaic_7012.jpg' },
  'bina': { file: 'zeugma/bina.jpg', alt: 'Müze binası — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Gaziantep_Zeugma_museum_Exterior_in_2019_4154.jpg' },
  'cingene': { file: 'zeugma/cingene.jpg', alt: '"Çingene Kız" mozaiği — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Gaziantep_Zeugma_Museum_Gypsy_mosaic_7066.jpg' },
};
