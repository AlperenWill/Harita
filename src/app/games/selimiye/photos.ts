/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/selimiye/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'sinan': { file: 'selimiye/sinan.jpg', alt: 'Sinan\'ın ustalık eseri — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Edirne_Selimiye_Mosque_Exterior_NW_corner_in_2006_2406.jpg' },
  'minare': { file: 'selimiye/minare.jpg', alt: 'Dört minare — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Edirne_Selimiye_Mosque_Exterior_South_side_037.jpg' },
  'avlu': { file: 'selimiye/avlu.jpg', alt: 'Avlu — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Courtyard_of_the_Selimiye_Mosque_02.jpg' },
  'mekan': { file: 'selimiye/mekan.jpg', alt: 'Tek bir büyük mekân — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Selimiye_Mosque_Mosque_0175.jpg' },
  'kubbe': { file: 'selimiye/kubbe.jpg', alt: 'Sekiz ayaklı kubbe — gerçek fotoğraf', author: 'Tarikkaanmuslu', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Interior_of_dome,_Selimiye_Mosque,_Edirne_-_Tarik_Kaan_Muslu.jpg' },
  'cini': { file: 'selimiye/cini.jpg', alt: 'İznik çinileri — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Iznik_tiles_in_in_Selimiye_mosque_in_Edirne_6271.jpg' },
};
