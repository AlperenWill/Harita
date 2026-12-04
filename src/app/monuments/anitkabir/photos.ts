/* Anıtkabir kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/anitkabir/ altında, 800 px'e küçültülmüş. */
import type { Photo } from '../../games/shared/photo';

export const PHOTOS: Record<string, Photo | undefined> = {
  'mozole': { file: 'anitkabir/mozole.jpg', alt: 'mozole — gerçek fotoğraf', author: 'William Neuheisel from DC, US', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Ataturk%27s_Mausoleum_(6225341313).jpg' },
  'aslanli-yol': { file: 'anitkabir/aslanli-yol.jpg', alt: 'aslanli-yol — gerçek fotoğraf', author: 'Diego Delso', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:An%C4%B1tkabir,_Ankara,_Turqu%C3%ADa,_2024-10-03,_DD_28.jpg' },
  'toren-meydani': { file: 'anitkabir/toren-meydani.jpg', alt: 'toren-meydani — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ankara_An%C4%B1tkabir_Ceremonial_square_in_2004_05.jpg' },
  'kuleler': { file: 'anitkabir/kuleler.jpg', alt: 'kuleler — gerçek fotoğraf', author: 'Dosseman', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ankara_An%C4%B1tkabir_Freedom_Tower_to_left_Independence_Tower_to_right_in_2017_04.jpg' },
  'bayrak': { file: 'anitkabir/bayrak.jpg', alt: 'bayrak — gerçek fotoğraf', author: 'Giorgio Galeotti', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Flagpole_-_An%C4%B1tkabir,_%C3%87ankaya,_Ankara,_Turkey_-_October_3,_2025.jpg' },
};
