/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/ciftemin/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'medrese': { file: 'ciftemin/medrese.jpg', alt: 'Çifte Minareli Medrese — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:%C3%87ifte_Minareli_Medrese_(Erzurum)_Exterior_front_side_in_2006_3278_straightened.jpg' },
  'minare': { file: 'ciftemin/minare.jpg', alt: 'Oluklu minareler — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:%C3%87ifte_Minareli_Medrese_(Erzurum)_Minaret_3194.jpg' },
  'avlu': { file: 'ciftemin/avlu.jpg', alt: 'İki katlı, dört eyvanlı — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:%C3%87ifte_Minareli_Medrese_(Erzurum)_Courtyard_021.jpg' },
  'ulu': { file: 'ciftemin/ulu.jpg', alt: 'Ulu Camii — gerçek fotoğraf', author: 'Eğitmen Mahmut', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Erzurum_Ulu_Camii_d%C4%B1%C5%9F_g%C3%B6r%C3%BCn%C3%BCm.jpg' },
  'pano': { file: 'ciftemin/pano.jpg', alt: 'Kitabesiz kapının sırrı — gerçek fotoğraf', author: 'Furkan Akkurt', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Cifte_Minareli_Medrese_portal_Erzurum_2025.jpeg' },
};
