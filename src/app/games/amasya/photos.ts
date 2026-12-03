/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/amasya/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'pontus': { file: 'amasya/pontus.jpg', alt: 'Pontus kralları — gerçek fotoğraf', author: 'Zeynel Cebeci', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Kral_Kaya_Mezarlar%C4%B1,_Amasya.jpg' },
  'tunel': { file: 'amasya/tunel.jpg', alt: 'Kaya tüneli — gerçek fotoğraf', author: 'Mark Landon', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Amasya_passage_between_central_terrace_and_tomb_D_(1993).jpg' },
  'oyma': { file: 'amasya/oyma.jpg', alt: 'Kayadan ayrılan blok — gerçek fotoğraf', author: 'Mark Landon', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Amasya_tomb_at_base_of_cliff_east_of_palace_terrace_from_SW_(1993).jpg' },
  'yaliboyu': { file: 'amasya/yaliboyu.jpg', alt: 'Yalıboyu evleri — gerçek fotoğraf', author: 'E4024', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Amasya_-_The_riverside.jpg' },
  'hazeranlar': { file: 'amasya/hazeranlar.jpg', alt: 'Hazeranlar Konağı — gerçek fotoğraf', author: 'Canercangul', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hazeranlar_Kona%C4%9F%C4%B1_2015-09-29_07.55.19_1792515899.JPG' },
  'harsena': { file: 'amasya/harsena.jpg', alt: 'Harşena Dağı — gerçek fotoğraf', author: 'Zeynel Cebeci', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Amasya_Kalesi_01.jpg' },
  'buyuk': { file: 'amasya/buyuk.jpg', alt: 'Büyük Kral Mezarı — gerçek fotoğraf', author: 'Talha Armağan', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Kral_Kaya_Mezarl%C4%B1klar%C4%B1_%26_Amasya_Kalesi.jpg' },
};
