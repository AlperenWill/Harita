/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/hattusa/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'kral': { file: 'hattusa/kral.jpg', alt: 'Kral Kapısı’ndaki savaşçı tanrı — gerçek fotoğraf', author: 'Bernard Gagnon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:King%27s_Gate,_Hattusa.jpg' },
  'alay': { file: 'hattusa/alay.jpg', alt: 'Yazılıkaya: tanrılar alayı — gerçek fotoğraf', author: 'User:China Crisis', license: 'CC BY-SA 2.5', page: 'https://commons.wikimedia.org/wiki/File:Yazilikaya.12gods.jpg' },
};
