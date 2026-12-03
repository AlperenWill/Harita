/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/safranbolu/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'unesco': { file: 'safranbolu/unesco.jpg', alt: 'Kervan yolu kenti — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Safranbolu_walk_about_town_8288.jpg' },
  'cinci': { file: 'safranbolu/cinci.jpg', alt: 'Cinci Hanı — gerçek fotoğraf', author: 'Hamdigumus', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Cinci_Han,_Safranbolu_2014.jpg' },
  'evler': { file: 'safranbolu/evler.jpg', alt: 'Çıkmalı evler — gerçek fotoğraf', author: 'Uğur Başak', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Safranbolu_traditional_house_1.jpg' },
  'kaymakamlar': { file: 'safranbolu/kaymakamlar.jpg', alt: 'Kaymakamlar Evi — gerçek fotoğraf', author: 'rheins', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Kaymakamlar_Museum_-_2014.10_-_panoramio.jpg' },
  'tavan': { file: 'safranbolu/tavan.jpg', alt: 'Sedir ve tavan göbeği — gerçek fotoğraf', author: 'Hamdigumus', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Y%C3%B6r%C3%BCk_Evi_Tavan%C4%B1,_Safranbolu_2014.jpg' },
};
