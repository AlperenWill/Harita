/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/sumela/ altında, 800 px'e küçültülmüş kopyalar.
   Yazar ve lisans kartta gösterilir; ayrıntı için dosya sayfasına bağlantı verilir. */
import type { Photo } from '../shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'vadi': { file: 'sumela/vadi.jpg', alt: 'Altındere Vadisi — gerçek fotoğraf', author: 'Frhtmst', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Alt%C4%B1ndere_Valley_Park_%26_S%C3%BCmela_Monestry.jpg' },
  'kemer': { file: 'sumela/kemer.jpg', alt: 'Su kemeri — gerçek fotoğraf', author: 'Jaba1977', license: 'Attribution', page: 'https://commons.wikimedia.org/wiki/File:Aqueduct_of_Sumela.JPG' },
  'kurulus': { file: 'sumela/kurulus.jpg', alt: 'Kuruluş rivayeti — gerçek fotoğraf', author: 'Bjørn Christian Tørrissen', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Sumela_Showing_Location.JPG' },
  'kilise': { file: 'sumela/kilise.jpg', alt: 'Kaya kilisesi — gerçek fotoğraf', author: 'Alaexis', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Rock_Church,_Sumela.JPG' },
  'fresk': { file: 'sumela/fresk.jpg', alt: 'Freskler — gerçek fotoğraf', author: 'Jaba1977', license: 'Attribution', page: 'https://commons.wikimedia.org/wiki/File:Fresco_of_Sumela-3.JPG' },
  'terk': { file: 'sumela/terk.jpg', alt: 'Sessiz yıllar — gerçek fotoğraf', author: 'Carl Campbell from Querétaro, Mexico', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Sumela_(22_August_1993)_6_(39904585963).jpg' },
  'restorasyon': { file: 'sumela/restorasyon.jpg', alt: 'Kayalar ve restorasyon — gerçek fotoğraf', author: 'BSRF', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sumela_Monastery_04.jpg' },
};
