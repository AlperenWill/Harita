/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/sagalassos/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'dag': { file: 'sagalassos/dag.jpg', alt: 'Dağdaki kent — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sagalassos_City_Mansions_in_2012_2504.jpg' },
  'hadrian': { file: 'sagalassos/hadrian.jpg', alt: 'Hadrian Çeşmesi — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sagalassos_Hadrianic_Nymphaeum_in_2012_2761.jpg' },
  'antonin': { file: 'sagalassos/antonin.jpg', alt: 'Antoninler Çeşmesi — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sagalassos_Antonine_Fountain_in_2012_2684.jpg' },
  'heroon': { file: 'sagalassos/heroon.jpg', alt: 'Kuzeybatı Heroonu — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sagalassos_Northwestern_heroon_complete_in_2012_2658.jpg' },
  'dansci': { file: 'sagalassos/dansci.jpg', alt: 'Dans eden kızlar — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Burdur_Museum_Sagalassos_Dancing_girls_3072.jpg' },
  'boule': { file: 'sagalassos/boule.jpg', alt: 'Bouleuterion — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sagalassos_Bouleuterion_in_2012_2666.jpg' },
  'kazi': { file: 'sagalassos/kazi.jpg', alt: 'Kazı ve koruma — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sagalassos_City_Mansions_in_2012_2487.jpg' },
};
