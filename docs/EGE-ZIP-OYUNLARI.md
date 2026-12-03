# Ege zip oyunları (10 oyun + Germiyan)

Zip ile gelen Vite/Node projeleri derlenip `public/<klasör>/` altına konuldu. Hepsinin kendi arayüzü (başlangıç, duraklatma, HUD, bilgi kartı düğmeleri) kaldırıldı; yerine `public/miras-ui/` ortak arayüzü bağlandı (≡ menü, görev rozeti, E istemi, ortak ayarlar, menüde "Haritaya dön").

| Klasör | Yer | İl | Not |
|---|---|---|---|
| `afrodisias` | Afrodisias | Aydın | Vite 8, three 0.187 |
| `didyma` | Didyma Apollon Tapınağı | Aydın | zip adı "apollon tapınak" |
| `kusadasi` | Güvercinada ve Kuşadası Kıyısı | Aydın | zip adı "ddidim" ama içerik Kuşadası; Didim'in Apollon oyunuyla aynı yer değil |
| `bergama` | Bergama (Pergamon) | İzmir | |
| `smyrna` | İzmir Agorası (Smyrna) | İzmir | heritage kaydı `izmir-agora` |
| `alacati` | Alaçatı | İzmir | özel derleme (`scripts/build.js`), yerel three |
| `aigai` | Aigai Antik Kenti | Manisa | |
| `bodrum` | Bodrum Kalesi ve çevresi | Muğla | heritage kaydı `bodrum-kalesi` |
| `myndos` | Myndos (Gümüşlük) | Muğla | |
| `usak-ataturk-evi` | Uşak Atatürk ve Etnografya Müzesi | Uşak | özel derleme (`project.mjs`) |
| `afyon-kalesi` | Afyonkarahisar Kalesi | Afyon | Vite + three 0.180; rehber fotoğrafları yerel kopya (`foto/`); masaüstüne sürükleyerek bakış eklendi |
| `germiyan-sokagi` | Germiyan Sokağı | Kütahya | önceki sürüm kendi koyu arayüzündeydi; ortak arayüze geçirildi |

## Arayüz bağlama deseni
- `index.html`: `../miras-ui/miras-ui.css` ve `miras-ui.js` eklenir.
- `src/miras-bridge.js` (her oyunda): `MirasUI.init`, başlangıç kartı (`MirasUI.start`), duraklatma menüsü (`MirasUI.menu`), görev rozeti (`objective`), E istemi (`prompt`), bildirimler (`toast`). Oyunun defter/harita/kart panelleri `.mu-pnl` sınıfıyla ortak açık görünüme alınır; menüde satır olarak açılır.
- Oyunun kendi üst çubuğu, duraklatma düğmesi, ayar ve başlangıç ekranları CSS ile gizlenir (kodları kaldırılmadı, bağlantılar çalışmaya devam eder).
- Ortak ayarlar (`miras-oyun-ayarlari`): ses, ses seviyesi, bakış hassasiyeti ve imleç kilidi oyunun kendi alanlarına aktarılır.

## Kamera
İmleç kilidi varsayılan olarak istenmez (fareyle basılı sürükleyerek bakılır); ayarlardan açılabilir. Sabit görev sırası ya da zorunlu rota eklenmedi.

## Doğrulanmamış
- Kuşadası, Alaçatı ve Uşak noktalarının koordinatları yaklaşıktır (haritadaki nokta ilçe/merkez düzeyinde).
- Oyun içi tarihî içerik zip yazarlarına aittir; bu çalışmada yeniden doğrulanmadı.
- Kare hızı ve gerçek cihaz davranışı ölçülmedi; yalnızca derleme ve veri testleri çalıştırıldı. Aigai, Bodrum, Myndos, Uşak, Alaçatı ve Germiyan köprüleri tarayıcıda uçtan uca denenmedi.

## Panel düzeltmeleri (2. tur)
- `miras-ui.css`: `.mu-pnl` içindeki koyu kartlar ve açık renkli yazılar açık temaya çekildi (Bodrum "Yerler", "Mekân hakkında", defter). Panel açılınca başlıkta çıkan odak çerçevesi kaldırıldı. Telefonda E istemi joystick'in üstüne alındı.
- `miras-ui.js`: bir oyun paneli ya da menü açıkken ≡ ve görev rozeti gizlenir; ≡ artık panellerin "Kapat" düğmesinin üstüne binmez.
- Smyrna: günlük penceresi sonradan oluşturulduğu için ortak görünüm her an yeniden uygulanıyor.
- Alaçatı: gezi atlası açılınca duraklatma menüsü üstüne açılmıyor; konuşma seçenekleri tam genişlikte ve sola hizalı.
