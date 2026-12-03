/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/pamukkale/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'traverten': { file: 'pamukkale/traverten.jpg', alt: 'Travertenler — gerçek fotoğraf', author: 'Slyronit', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:The_travertine_terraces_of_Pamukkale_4.jpg' },
  'antik-havuz': { file: 'pamukkale/antik-havuz.jpg', alt: 'Antik Havuz — gerçek fotoğraf', author: 'shankar s. from Dubai, united arab emirates', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Cleopatra_Antique_pool_(15688240214).jpg' },
  'tiyatro': { file: 'pamukkale/tiyatro.jpg', alt: 'Hierapolis Tiyatrosu — gerçek fotoğraf', author: 'Carole Raddato', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:The_Roman_theatre,_built_in_the_2nd_century_AD_under_Hadrian_on_the_ruins_of_an_earlier_theatre,_later_renovated_under_Septimius_Severus,_Hierapolis,_Turkey_-_17033619498.jpg' },
  'nekropol': { file: 'pamukkale/nekropol.jpg', alt: 'Nekropol — gerçek fotoğraf', author: 'Bernard Gagnon', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Necropolis_of_Hierapolis_03.jpg' },
};
