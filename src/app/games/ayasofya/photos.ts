/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/ayasofya/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'kubbe': { file: 'ayasofya/kubbe.jpg', alt: 'Ana kubbe — gerçek fotoğraf', author: 'Sonse', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Dome_Interior_Hagia_Sophia,_Ayasofya_Camii_(52366542100).jpg' },
  'pandantif': { file: 'ayasofya/pandantif.jpg', alt: 'Pandantifler — gerçek fotoğraf', author: 'Osama Shukir Muhammed Amin FRCP(Glasg)', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:9._Seraph_angel._13th_century_CE._Ceiling_mosaics,_Hagia_Sophia,_Istanbul,_Turkey.jpg' },
  'yesil-sutun': { file: 'ayasofya/yesil-sutun.jpg', alt: 'Yeşil Tesalya sütunları — gerçek fotoğraf', author: 'Georges Jansoone JoJan', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Istanbul.Hagia_Sophia048.jpg' },
  'omphalion': { file: 'ayasofya/omphalion.jpg', alt: 'Omphalion — gerçek fotoğraf', author: 'fusion-of-horizons', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Hagia_Sophia_-_Omphalion_-_Ayasofya_-_%CE%91%CE%B3%CE%AF%CE%B1_%CE%A3%CE%BF%CF%86%CE%AF%CE%B1_-_47856233651.jpg' },
  'hat-levha': { file: 'ayasofya/hat-levha.jpg', alt: 'Hat levhaları — gerçek fotoğraf', author: 'The original uploader was Ogodej at Hungarian Wikipedia.', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Kalligr%C3%A1fia_Hagia_Sophia.jpg' },
  'apsis-mozaigi': { file: 'ayasofya/apsis-mozaigi.jpg', alt: 'Apsis mozaiği: Meryem ve Çocuk İsa — gerçek fotoğraf', author: 'Myrabella', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Apse_mosaic_Hagia_Sophia_Virgin_and_Child.jpg' },
  'mihrap': { file: 'ayasofya/mihrap.jpg', alt: 'Mihrap — gerçek fotoğraf', author: 'Alexxx1979', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Istanbul_Hagia_Sophia_IMG_7977_1920.jpg' },
  'minber': { file: 'ayasofya/minber.jpg', alt: 'Minber — gerçek fotoğraf', author: 'Enrique Freire from Cartagena, Murcia, España', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Minber_-_Aya_Sofya,_Istanbul_Minbar_-_Santa_Sof%C3%ADa,_Estambul_Minbar_-_Hagia_Sophia,_Istanbul_(6144967018).jpg' },
  'deisis': { file: 'ayasofya/deisis.jpg', alt: 'Deisis mozaiği — gerçek fotoğraf', author: 'Myrabella', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Deesis_mosaic_Hagia_Sophia.jpg' },
  'zoe': { file: 'ayasofya/zoe.jpg', alt: 'İmparatoriçe Zoe mozaiği — gerçek fotoğraf', author: 'Joseolgon', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Empress_Zoe_mosaic.jpg' },
  'komnenos': { file: 'ayasofya/komnenos.jpg', alt: 'Komnenos mozaiği — gerçek fotoğraf', author: 'Bilinmeyen fotoğrafçı', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Comnenus_mosaics_Hagia_Sophia.jpg' },
  'imparator-kapisi': { file: 'ayasofya/imparator-kapisi.jpg', alt: 'İmparator Kapısı — gerçek fotoğraf', author: 'Gryffindor  This  panoramic image was created with Autostitc', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Imperial_Gate_Hagia_Sophia_2007a.jpg' },
};
