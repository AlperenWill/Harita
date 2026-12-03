/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/topkapi/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'babihumayun': { file: 'topkapi/babihumayun.jpg', alt: 'Bâb-ı Hümâyun — gerçek fotoğraf', author: 'Canercangul', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Bab-%C4%B1_H%C3%BCmayun_(2).jpg' },
  'adalet': { file: 'topkapi/adalet.jpg', alt: 'Adalet Kulesi — gerçek fotoğraf', author: 'Joseolgon', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Tower_of_Justice_Topkap%C4%B1.jpg' },
  'mutfak': { file: 'topkapi/mutfak.jpg', alt: 'Saray mutfakları — gerçek fotoğraf', author: 'Gryffindor', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Palace_kitchens_Topkapi_2007_022.jpg' },
  'arz': { file: 'topkapi/arz.jpg', alt: 'Arz Odası — gerçek fotoğraf', author: 'Osama Shukir Muhammed Amin FRCP(Glasg)', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:The_exterior_of_the_Audience_Chamber_(the_Chamber_of_Petitions;_Arz_Odas%C4%B1)._Topkapi_Palace,_Istanbul,_Turkey.jpg' },
  'kasikci': { file: 'topkapi/kasikci.jpg', alt: 'Kaşıkçı Elması — gerçek fotoğraf', author: 'Karakalem', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Spoonmaker%27s_Diamond4,_Topkapi_Palace,_Istanbul_2023.jpg' },
  'hancer': { file: 'topkapi/hancer.jpg', alt: 'Topkapı Hançeri — gerçek fotoğraf', author: 'Joseolgon', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Topkap%C4%B1_Dagger.jpg' },
  'kafes': { file: 'topkapi/kafes.jpg', alt: 'Kafesli pencere — gerçek fotoğraf', author: 'Gryffindor', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Imperial_Council_Hall_Topkapi_2007_005.jpg' },
  'cini': { file: 'topkapi/cini.jpg', alt: 'İznik çinileri — gerçek fotoğraf', author: 'Derzsi Elekes Andor', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Harem_(Topkapi_Palace)_-_2014.10.23_(45).JPG' },
  'kurna': { file: 'topkapi/kurna.jpg', alt: 'Mermer kurna — gerçek fotoğraf', author: 'Gryffindor', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Hunkar_ve_Valide_Hamamlari_Harem_Topkapi_2007_08.JPG' },
};
