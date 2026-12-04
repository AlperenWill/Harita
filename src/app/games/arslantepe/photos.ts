/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/arslantepe/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'aslan': { file: 'arslantepe/aslan.jpg', alt: 'Aslanlı kapı — gerçek fotoğraf', author: 'Ingeborg Simon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Orthostat_Malatya_A-9a_01.jpg' },
  'saray': { file: 'arslantepe/saray.jpg', alt: 'Kerpiç saray — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Malatya_museum_Arslantepe_wall_paintings_2023.jpg' },
  'unesco': { file: 'arslantepe/unesco.jpg', alt: 'Devletin doğuşu — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Malatya_museum_ancient_swords_and_daggers_2017.jpg' },
};
