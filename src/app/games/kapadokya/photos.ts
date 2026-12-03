/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/kapadokya/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'goreme': { file: 'kapadokya/goreme.jpg', alt: 'Göreme Açık Hava Müzesi — gerçek fotoğraf', author: 'Sonse', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Goreme_Open_Air_Museum,_G%C3%B6reme_A%C3%A7%C4%B1k_Hava_M%C3%BCzesi_(52399381225).jpg' },
  'guvercinlik': { file: 'kapadokya/guvercinlik.jpg', alt: 'Güvercinlik Vadisi — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:U%C3%A7hisar_Pigeon_Valley_U%C3%A7hisar_west_to_U%C3%A7hisar_east_0236.jpg' },
  'uchisar': { file: 'kapadokya/uchisar.jpg', alt: 'Uçhisar Kalesi — gerçek fotoğraf', author: 'Bernard Gagnon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:U%C3%A7hisar_Castle_05.jpg' },
  'pasabag': { file: 'kapadokya/pasabag.jpg', alt: 'Paşabağı — gerçek fotoğraf', author: 'Noumenon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Pasabagi.jpg' },
};
