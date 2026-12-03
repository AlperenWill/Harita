/* Bilgi kartlarındaki gerçek fotoğraflar (Wikimedia Commons). Dosyalar public/foto/nemrut/ altında.
   Kart türüne (taht, baş, stel…) ve teras/tanrıya göre eşlenir. */
import type { Photo } from '../shared/photo';
import type { Thing } from './site';
import { PHOTOS } from './photos.data';

export function photoFor(th: Thing): Photo | undefined {
  if (th.kind === 'bas') return PHOTOS[`bas-${th.god}`] ?? PHOTOS[th.terrace === 'bati' ? 'bati-teras' : 'dogu-teras'];
  if (th.kind === 'taht') return PHOTOS[th.terrace === 'bati' ? 'bati-teras' : 'dogu-teras'];
  if (th.kind === 'koruyucu') return PHOTOS.koruyucu;
  if (th.kind === 'stel') return PHOTOS.dexiosis;
  if (th.kind === 'aslan') return PHOTOS.aslan;
  if (th.kind === 'sunak') return PHOTOS.sunak;
  if (th.kind === 'ata') return PHOTOS.atalar;
  if (th.kind === 'tumulus') return PHOTOS.tumulus;
  return PHOTOS.genel;
}
