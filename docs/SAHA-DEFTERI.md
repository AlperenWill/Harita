# Saha Defteri (zip ile gelen 7 oyun) — İç Anadolu

Zip: `Ic-Anadolu-Sadece-Oyunlar.zip`. Yedi il için yedi bağımsız oyun; her biri tek bir yer ve üç duraklı saha defteri görevi. Hepsi aynı oyun motoru (`game.js`, `style.css`, three.js) ve ilin `assets/site.js` + `assets/world.js` verisidir.
Klasörler: `public/saha-defteri-<il>/` (cankiri, kirikkale, aksaray, karaman, nigde, kayseri, sivas).

| İl | Yer | Harita kaydı |
|---|---|---|
| Çankırı | Tuz Mağarası | `cankiri-tuz-magarasi` (yeni) |
| Kırıkkale | Çeşnigir Köprüsü | `cesnigir` |
| Aksaray | Ihlara Vadisi | `ihlara` |
| Karaman | Manazan Mağaraları | `manazan` (yeni) |
| Niğde | Gümüşler Manastırı | `gumusler` |
| Kayseri | Kültepe Kaniş-Karum | `kultepe` |
| Sivas | Divriği Ulu Camii ve Darüşşifası | `divrigi` |

## Oyuna yapılan eklemeler (yalnızca bunlar)
- **Kamera:** imleç kilidi varsayılan değil; fareyi basılı tutup sürükleyince bakılır (yürümek WASD, telefonda joystick). Kilit, Menü › Ayarlar › İmleç kilidi ile isteğe bağlı açılır (`localStorage` anahtarı `miras-oyun-ayarlari`, alan `pointerLock`). Önceden fare hareketi kamerayı kilitsiz de çeviriyordu; artık yalnızca basılıyken çeviriyor.
- Giriş ekranına ve duraklatma menüsüne "← Haritaya dön" (`../harita`).

## Miras verisi
`cankiri-tuz-magarasi` ve `manazan` `src/data/heritage/icanadolu.ts` sonuna eklendi.

## Doğrulanmayanlar
- Çankırı Tuz Mağarası koordinatı tek bir kaynaktan ([showcaves.com](https://showcaves.com/english/tr/mines/Cankiri.html)); Balıbağı köyü yakınında. Kaynaklar yönü "güney" ve "doğu" diye farklı veriyor.
- Manazan koordinatı [Atlas Obscura](https://atlasobscura.com/places/taskale-village) (Taşkale köyü) kaynaklı; mağaralar köyün içinden kanyon boyunca yaklaşık 3 km uzanıyor, nokta tek bir yer.
- Oyun içi anlatım ve kaynaklar zip'ten olduğu gibi alındı, ayrıca doğrulanmadı. Dönem bilgileri (Manazan: Bizans, Tuz Mağarası: antik) yaklaşık.
- Kare hızı gerçek telefonda ölçülmedi.
