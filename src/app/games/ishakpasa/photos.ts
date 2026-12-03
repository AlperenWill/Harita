/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/ishakpasa/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'selamlik': { file: 'ishakpasa/selamlik.jpg', alt: 'Selamlık — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Do%C4%9Fubayaz%C4%B1t_Ishak_Pasha_Palace_Large_room_in_selaml%C4%B1k_in_2012_5236.jpg' },
  'cami': { file: 'ishakpasa/cami.jpg', alt: 'Cami ve minare — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Do%C4%9Fubayaz%C4%B1t_Ishak_Pasha_Palace_upper_exterior_of_mosque_in_1998_108b.jpg' },
  'teras': { file: 'ishakpasa/teras.jpg', alt: 'Teras: Ağrı Dağı’na bakış — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Do%C4%9Fubayaz%C4%B1t_Hill_east_of_Ishak_Pasha_Palace_View_of_palace_and_town_in_1998_rescan_304.jpg' },
  'harem': { file: 'ishakpasa/harem.jpg', alt: 'Harem ve Tören Salonu — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Do%C4%9Fubayaz%C4%B1t_Ishak_Pasha_Palace_Harem_salon_(muayede_salonu)_West_entrance_in_1998_173.jpg' },
  'turbe': { file: 'ishakpasa/turbe.jpg', alt: 'Türbe — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Do%C4%9Fubayaz%C4%B1t_Ishak_Pasha_Inside_the_mausoleum_1998_187.jpg' },
};
