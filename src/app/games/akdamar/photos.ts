/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/akdamar/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'gagik': { file: 'akdamar/gagik.jpg', alt: 'Kral Gagik kilisenin maketini sunuyor — gerçek fotoğraf', author: 'Francesco Bini', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:King_Gagik_I_Artsruni_of_Vaspurakan,_holding_a_model_of_the_Cathedral_of_the_Holy_Cross,_%D0%90ghtamar,_facade_relief,_Armenia,_915%E2%80%93921.jpg' },
  'yunus': { file: 'akdamar/yunus.jpg', alt: 'Yunus ve büyük balık — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Akdamar_Jonah_and_the_whale_relief_4294.jpg' },
  'davut': { file: 'akdamar/davut.jpg', alt: 'Davut ile Golyat — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Akdamar_David_and_Goliath_relief_035.jpg' },
  'daniel': { file: 'akdamar/daniel.jpg', alt: 'Aslanlar arasında Daniel — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Akdamar_Daniel_in_the_lion%27s_den_relief_4435.jpg' },
  'ibrahim': { file: 'akdamar/ibrahim.jpg', alt: 'İbrahim ve koç — gerçek fotoğraf', author: 'Thomas Rolle', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Abraham_und_Isaak.JPG' },
  'hayvan': { file: 'akdamar/hayvan.jpg', alt: 'Hayvan figürleri — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Akdamar_Isolated_animals_relief_052.jpg' },
};
