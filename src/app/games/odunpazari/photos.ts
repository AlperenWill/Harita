/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/odunpazari/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'sokak': { file: 'odunpazari/sokak.jpg', alt: 'Dar sokak — gerçek fotoğraf', author: 'Murat Özsoy 1958', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Odunpazar%C4%B1,_Eski%C5%9Fehir,_Turkey_13.jpg' },
  'restorasyon': { file: 'odunpazari/restorasyon.jpg', alt: 'Restorasyon — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Eskisehir_Odunpazar%C4%B1_tour_in_2018_8493.jpg' },
  'cumba': { file: 'odunpazari/cumba.jpg', alt: 'Cumba — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Eskisehir_Odunpazar%C4%B1_tour_in_2018_8597.jpg' },
  'hatil': { file: 'odunpazari/hatil.jpg', alt: 'Ahşap ve kerpiç — gerçek fotoğraf', author: 'Serragok', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Traditional_Odunpazar%C4%B1_houses,_Eski%C5%9Fehir.jpg' },
  'unesco': { file: 'odunpazari/unesco.jpg', alt: 'Geçici liste — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Eskisehir_Odunpazar%C4%B1_tour_in_2018_8602.jpg' },
};
