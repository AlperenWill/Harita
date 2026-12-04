/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/trabzonayasofya/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'komnenos': { file: 'trabzonayasofya/komnenos.jpg', alt: 'Komnenosların kilisesi — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Trabzon_Hagia_Sophia_Exterior_4885.jpg' },
  'kule': { file: 'trabzonayasofya/kule.jpg', alt: 'Çan kulesi — gerçek fotoğraf', author: 'HanX1242', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Bell_Tower_of_Hagia_Sophia,_Trabzon.jpg' },
  'fresk': { file: 'trabzonayasofya/fresk.jpg', alt: 'Kubbenin altında — gerçek fotoğraf', author: 'Alaexis', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Dome_frescoes,_Hagia_Sophia,_Trabzon.JPG' },
  'donusum': { file: 'trabzonayasofya/donusum.jpg', alt: 'Kilise, cami, müze — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Trabzon_Hagia_Sophia_Interior_4881.jpg' },
  'deniz': { file: 'trabzonayasofya/deniz.jpg', alt: 'Karadeniz\'e bakan tepe — gerçek fotoğraf', author: 'Sasha India', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Hagia_Sophia_(Trabzon,_Turkey)_(28325052902).jpg' },
};
