# Germiyan Sokağı (zip ile gelen oyun) — Kütahya

Klasör: `public/germiyan-sokagi/` · harita kaydı: `germiyan-sokagi` (`src/data/heritage/ege.ts`, `src/data/playables.ts`) · kaynaklar: `public/germiyan-sokagi/KAYNAKLAR.md`.

## Zip hakkında
- Zip adında "afyon karahisar" yazıyor, ama oyunun bütün içeriği (README, kaynaklar, metinler) **Kütahya**: Germiyan Sokağı konakları, Kent Tarihi Müzesi, çini atölyesi. Bu yüzden haritada **Kütahya**'ya eklendi. Afyonkarahisar için ayrı bir oyun değil.
- Zip bir Vite **kaynak projesiydi**, hazır oyun değil. `npm ci` + `VITE_RETURN_URL=../harita npx vite build` ile derlenip `dist/` çıktısı klasöre kopyalandı (≈870 KB; three 0.180, DM Sans ve Playfair Display yazı tipleri paketin içinde, ağ çağrısı yok).

## Oyuna yapılan değişiklikler (yalnızca bunlar)
- `src/player.js`: tıklamada kendiliğinden imleç kilidi kaldırıldı; fareyi basılı tutup sürükleyerek bakılır, kilit Ayarlar'da açılırsa (ortak `miras-oyun-ayarlari` › `pointerLock`) istenir.
- `src/ui.js`: duraklatma menüsündeki "Ana uygulamaya dön" düğmesi "← Haritaya dön" oldu ve `../harita`ya gider (`VITE_RETURN_URL`).
- Kaynak değişiklikleri zip'in kendi yapısında yapılıp yeniden derlendi; zip'in kaynak dosyaları depoya konmadı (yalnız derlenmiş çıktı).

## Yapılmayanlar / doğrulanmayanlar
- Oyunun kendi koyu arayüzü korundu: ortak Miras arayüzü (`public/miras-ui`) bu oyuna **bağlanmadı**. İstenirse diğer zip oyunları gibi bağlanır.
- Oyunun üstündeki "+ Harita" düğmesi oyunun kendi sokak/müze krokisidir, site haritası değil.
- Haritadaki nokta **yaklaşık** (Kütahya kent merkezi civarı); sokağın tam koordinatını kaynaklarda bulamadım.
- Oyun içi anlatımı ve kaynakları zip'ten olduğu gibi alındı, ayrıca doğrulanmadı. Kare hızı gerçek telefonda ölçülmedi.
