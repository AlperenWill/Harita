/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/hasankeyf/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'turbe': { file: 'hasankeyf/turbe.jpg', alt: 'Zeynel Bey Türbesi — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hasankeyf_Zeynel_Bey_T%C3%BCrbesi_1926b.jpg' },
  'kopru': { file: 'hasankeyf/kopru.jpg', alt: 'Eski Köprü — gerçek fotoğraf', author: 'Tugrul Kagan Ates', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Tigris,_Hasankeyf,_Turkey,_2010.jpg' },
  'minare': { file: 'hasankeyf/minare.jpg', alt: 'El Rızk Camii minaresi — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Hasankeyf_El_Rizk_Mosque_1721.jpg' },
};
