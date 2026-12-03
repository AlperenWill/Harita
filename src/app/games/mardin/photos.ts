/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/mardin/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'tackapi': { file: 'mardin/tackapi.jpg', alt: 'Taç kapı — gerçek fotoğraf', author: 'R Prazeres', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sultan_Isa_Medrese_DSCF9768.jpg' },
  'yildiz': { file: 'mardin/yildiz.jpg', alt: 'Yıldız tonozlu hol — gerçek fotoğraf', author: 'R Prazeres', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sultan_Isa_Medrese_DSCF9672.jpg' },
  'kubbe': { file: 'mardin/kubbe.jpg', alt: 'Dilimli kubbeler — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mardin_Sultan_Isa_Medresesi_Both_domes_in_2025_0915.jpg' },
  'ova': { file: 'mardin/ova.jpg', alt: 'Mezopotamya ovası — gerçek fotoğraf', author: 'Florian Koch French translation by Yolan Chériaux', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:View_from_Mardin_to_the_Mesopotamian_plains.jpg' },
  'eyvan': { file: 'mardin/eyvan.jpg', alt: 'Eyvan ve teras — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mardin_Courtyard_Sultan_Isa_Medresesi_2439.jpg' },
  'mescit': { file: 'mardin/mescit.jpg', alt: 'Mescit ve Sultan İsa\'nın türbesi — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mardin_Sultan_Isa_Sultan_Isa_Medresesi_cenotaph_2438.jpg' },
  'taseve': { file: 'mardin/taseve.jpg', alt: 'Kademe kademe taş evler — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Mardin_View_from_Olgunla%C5%9Fma_Enstit%C3%BCleri_to_Castle_and_Zinciriye_Medresesi_in_2025_8894.jpg' },
};
