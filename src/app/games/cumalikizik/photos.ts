/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/cumalikizik/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'sokak': { file: 'cumalikizik/sokak.jpg', alt: 'Taş döşeli dar sokaklar — gerçek fotoğraf', author: 'Hamdigumus', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Cumal%C4%B1k%C4%B1z%C4%B1k_Sokaklar%C4%B1.jpg' },
  'cami': { file: 'cumalikizik/cami.jpg', alt: 'Cuma Camii — gerçek fotoğraf', author: 'Dennis G. Jarvis', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Turkey-1404_(2215837849).jpg' },
  'uludag': { file: 'cumalikizik/uludag.jpg', alt: 'Uludağ eteğinde — gerçek fotoğraf', author: 'Hamdigumus', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Cumal%C4%B1k%C4%B1z%C4%B1k_Evleri.jpg' },
};
