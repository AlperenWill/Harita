/** Bilgi kartlarında gösterilen gerçek fotoğraf (Wikimedia Commons; yerel kopya public/foto/ altında).
 *  Oyun modeli birebir olmasa da oyuncu gerçekte neye baktığını görür. Yazar ve lisans kartta gösterilir. */
export interface Photo {
  /** public/foto/ altındaki dosya, ör. 'ayasofya/kubbe.jpg' */
  file: string;
  alt: string;
  author: string;
  license: string;
  /** Commons dosya sayfası */
  page: string;
}
export const photoSrc = (p: Photo) => `${import.meta.env.BASE_URL}foto/${p.file}`;
