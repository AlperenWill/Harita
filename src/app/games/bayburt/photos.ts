/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/bayburt/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'cini': { file: 'bayburt/cini.jpg', alt: '"Çinimaçin" kalesi — gerçek fotoğraf', author: 'Sinan Şahin', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Bayburt_Kalesi..._-_panoramio.jpg' },
  'burc': { file: 'bayburt/burc.jpg', alt: 'Burçlar — gerçek fotoğraf', author: 'Murat Sancak', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:(26.08.2012)_-_(BAYBURT_-_MERKEZ_-_Halfikale_Mahallesi_-_Bayburt_Kalesi)_-_panoramio_(2).jpg' },
  'ipekyolu': { file: 'bayburt/ipekyolu.jpg', alt: 'İpek Yolu üzerinde — gerçek fotoğraf', author: 'Scott Dexter', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:View_from_Bayburt_Castle.jpg' },
  'coruh': { file: 'bayburt/coruh.jpg', alt: 'Çoruh\'a bakış — gerçek fotoğraf', author: 'Özgür Esen (Surdurulebiliryasam)', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Coruh_nehri_bayburt_2_2022.jpg' },
};
