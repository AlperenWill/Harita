/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/troya/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'at': { file: 'troya/at.jpg', alt: 'Tahta at (kopya) — gerçek fotoğraf', author: 'Assassin3577', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Trojan_horse_replica,_Hissarlik_(Troy),_Dec_2011.jpg' },
  'surlar': { file: 'troya/surlar.jpg', alt: 'Doğu surları ve kule — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Troy_east_wall_right_of_east_tower_2613.jpg' },
  'yarma': { file: 'troya/yarma.jpg', alt: 'Schliemann yarması — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Troy_Schliemann_trench_7757.jpg' },
  'odeon': { file: 'troya/odeon.jpg', alt: 'Odeon ve Meclis Binası — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Troy_Odeion_2716.jpg' },
};
