# Şehir Atlası (zip ile gelen 7 oyun) — Akdeniz

Zip: `Sehir-Atlasi-7-Oyun.zip`. Yedi il için yedi bağımsız oyun; her biri üç tarihî yer (bölüm). Hepsi aynı oyun motoru (`game.js`, `style.css`, three.js) ve ilin `assets/yerler.js` verisidir.
Klasörler: `public/sehir-atlasi-<il>/` (burdur, isparta, mersin, adana, kahramanmaras, osmaniye, hatay).

## Akdeniz Bölgesi kapsamı
Bölgenin sekiz ili: Antalya (daha önce eklenen `antalya-kayip-kayitlar`: Perge, Side, Aspendos) ve bu zip'teki yedi il. Sekiz ilin hepsinde oyun var.

## Haritada
Her bölüm haritada ayrı nokta ve `?mekan=<id>` ile kendi bölümünü doğrudan açar (giriş penceresi çıkar, "Yürüyüşe başla" ile oynanır).

| İl | Haritadaki noktalar |
|---|---|
| Burdur | Kibyra, Kremna (Sagalassos: uygulama içi oyun var, ayrı nokta açılmadı) |
| Isparta | Pisidia Antiokheiası, Eğirdir Kalesi (Adada: uygulama içi oyun var, ayrı nokta açılmadı) |
| Mersin | Cennet ve Cehennem Obrukları, Kızkalesi, Soli Pompeipolis |
| Adana | Anavarza, Tepebağ, Varda Köprüsü |
| Kahramanmaraş | Germanicia Mozaikleri, Kahramanmaraş Kalesi, Eshab-ı Kehf Külliyesi |
| Osmaniye | Karatepe-Aslantaş, Kastabala, Toprakkale |
| Hatay | St. Pierre Kilisesi, Titus Tüneli, Hatay Arkeoloji Müzesi |

Sagalassos ve Adada bölümleri zip'te durur; oyunun bölüm listesinden ("Şehir atlası") seçilir.

## Oyuna yapılan eklemeler (yalnızca bunlar)
- `game.js`: açılışta `?mekan=` okunur (bölüm seçilir ve giriş penceresi açılır); duraklatma menüsüne "← Haritaya dön" (`../harita`).
- `index.html` + `style.css`: kapakta "← Haritaya dön" bağlantısı.
- Başka bir şeye dokunulmadı. Oyun imleci kilitlemez; sürükleyerek bakılır, rotaya bağlı değildir.

## Miras verisi
13 yeni nokta `src/data/heritage/akdeniz.ts` sonuna eklendi (kibyra, kremna, pisidia-antiokheia, egirdir-kalesi, cennet-cehennem, soli-pompeipolis, anavarza, tepebag, varda-koprusu, kahramanmaras-kalesi, eshab-i-kehf, kastabala, toprakkale). Öteki altısı (kizkalesi, germanicia, karatepe, st-pierre, titus, hatay-muze) zaten vardı.

## Kaynaklar
- Oyunların kendi kaynak bağlantıları: her bölümün sonunda gösterilir ve `assets/yerler.js` içindedir (Kültür Portalı, Kültür ve Turizm Bakanlığı il müdürlükleri).
- Koordinatlar: Wikipedia, [Pleiades](https://pleiades.stoa.org/), [ToposText](https://topostext.org/), Turkish Archaeo News.

## Doğrulanmayanlar ve sınırlar
- **Tepebağ** ve **Toprakkale** koordinatı yerin kendisi değil; ilçe/mahalle merkezidir (Tepebağ mahallesi, Toprakkale ilçesi). Birkaç yüz metre ile birkaç km arası sapabilir.
- **Anavarza** işareti gerçek yerden yaklaşık 2 km batıya kaydırıldı: veri setindeki kaba il sınırı antik kenti Osmaniye'ye koyduğu için (gerçekte Kozan, Adana). Test bunu zorunlu kılıyor.
- Miras kaydındaki dönem (`period`) ve kategori Eğirdir Kalesi, Kahramanmaraş Kalesi, Eshab-ı Kehf ve Toprakkale için yaklaşıktır; kalelerin yapım evreleri doğrulanmadı. "Biliyor muydun" cümleleri kısa ve genel tutuldu; Varda Köprüsü'nün 1912'de tamamlandığı bilgisi belleğimden, kaynakla doğrulanmadı.
- Fotoğraf için `wiki` başlıkları (tr.wikipedia) tahminîdir; bulunamazsa kartta fotoğraf çıkmayabilir.
- Oyunların içeriği (anlatım ve kaynaklar) zip'ten olduğu gibi alındı, ayrıca doğrulanmadı. Kare hızı gerçek telefonda ölçülmedi.
