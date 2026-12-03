# Oyun arayüzü (HUD)

Bütün oyunlar aynı arayüzü kullanır: `src/app/games/shared/hud/Hud.tsx`. İlk örnek: Kapadokya (`src/app/games/kapadokya/BalloonGame.tsx`).

Geçirilen oyunlar: Kapadokya, Ani, İshak Paşa, Akdamar, Troya, Efes, Pamukkale, Zil Kale, Ayasofya, Topkapı, Dolmabahçe, Nemrut, Hattuşa,
Kapalıçarşı, Kız Kulesi, Galata, Yerebatan, Cumalıkızık, Bayburt Kalesi, Şeytan Kalesi, Munzur Vadisi, Yüzen Adalar, Sümela Manastırı, Trabzon Ayasofya, Sagalassos, Cacabey Medresesi, Mahmut Bey Camii, Sinop Tarihi Cezaevi, Zeugma Mozaik Müzesi, Kerkenes Dağı, Odunpazarı Evleri, Giresun Adası, Meydan Medresesi, Adada Antik Kenti, Gaziantep Kalesi, Kyzikos, SEKA Kâğıt Müzesi, Justinianus Köprüsü, Ertuğrul Gazi Türbesi, Selimiye Camii, Vize Ayasofyası, Rákóczi Müzesi, Yalova Atatürk Köşkü, Diyarbakır Surları, Mardin (Zinciriye), Hasankeyf, Tillo, Cizre Kırmızı Medrese, Oylum Höyük, Arslantepe, Ahlat, Çifte Minareli Medrese, Mama Hatun Kümbeti, Harput Kalesi, Malazgirt, Tuzluca Tuz Mağaraları, Amasya Kral Kaya Mezarları, Safranbolu, Tokat Yazmacılığı, Amasra Kalesi, Bandırma Vapuru, İşhan Manastırı, Yason Burnu Kilisesi, Santa Harabeleri, Mudurnu Çarşısı, Prusias ad Hypium, Tios, Anıtkabir (anıt sayfası). Bağımsız Şanlıurfa oyununa aynı görünümde ≡ menü
Zip oyunları (Konya, Antalya, Şanlıurfa, İzmir-Efes, Şehir Atlası, Saha Defteri) aşağıdaki "Zip ile gelen oyunlar" bölümündeki ortak kit ile bu arayüze geçirildi.
Oyuna özel paneller (konuşma kutuları, defter, kroki, ışık paneli…) aynı açık temaya boyandı; oyuna özel düğmeler sağ üstte ≡'in soluna konur.

## Zip ile gelen oyunlar: `public/miras-ui/`
Zip'ten gelen bağımsız oyunlar (React dışında) aynı arayüzü saf CSS/JS sürümüyle kullanır: `public/miras-ui/miras-ui.css` ve `miras-ui.js` (`window.MirasUI`). Görünüm ve akış `Hud.tsx` ile aynıdır: sağ üstte yuvarlak ≡, üst ortada görev rozeti, ≡ menüsü (Devam et, Nasıl oynanır, Ayarlar, Baştan başla, Haritaya dön), alttan bilgi kartı, etkileşim istemi (E), kısa bildirim.
- **Ayarlar ortaktır:** uygulamayla aynı `localStorage` anahtarı (`miras-oyun-ayarlari`): ses, ses seviyesi, bakış hassasiyeti, imleç kilidi. Bir oyunda değişen ayar öbürlerinde de geçerlidir.
- Kullanan oyunlar: Konya, Antalya, Şanlıurfa, İzmir-Efes, Şehir Atlası (7 il), Saha Defteri (7 il).
- Her oyunun kendi stil dosyasının sonunda "Miras. Haritası ortak arayüz kaplaması" bloğu vardır: oyunun kendi koyu/renkli panelleri, düğmeleri ve joystick'i açık temaya boyanır; oyunun kendi üst çubuğu (Duraklat, Menü, Ses, Harita düğmeleri, görev paneli) gizlenir ve yerini ortak ≡ ile görev rozeti alır.
- Oyunun kendi kodu ile köprü: oyun kendi görev metnini DOM'a yazmaya devam eder; küçük bir `MutationObserver` bunu `MirasUI.objective()` ve `MirasUI.prompt()` çağrılarına çevirir. Duraklatma da oyunun kendi `pause()` işlevi yerine `MirasUI.menu.open()` çağırır.
- Yeni bir zip oyunu eklerken: `index.html`'e `../miras-ui/miras-ui.css` ve `miras-ui.js` ekle, oyunun kendi üst çubuğunu gizle, duraklatmayı `MirasUI.menu`'ya bağla, görevi `MirasUI.objective()`'a ver. Örnekler: `public/saha-defteri-*/game.js` (en küçük), `public/konya-kayip-miras/game.js`.

## Yerleşim (önce telefon, dikey ekran)
| Yer | Bileşen | Ne |
|---|---|---|
| — | (sol üstte geri düğmesi yok) | Haritaya dönüş yalnızca ≡ menüde ("Haritaya dön"); başlangıç kartında da "Haritaya dön" bağlantısı var |
| Sağ üst | `GameMenu` | Tek "≡" düğmesi (Konya/Antalya oyunlarındaki gibi). Açılınca oyun durur: Devam et, Nasıl oynanır, Ayarlar, Baştan başla, Haritaya dön |
| Üst orta (telefonda ikinci satır) | `Objective` | Sıradaki hedef + ilerleme çubukları + sayı |
| Sol | `ToolPanel` | Oyuna özel gösterge (ör. rüzgâr katmanları); başlığa dokununca daralır |
| Sağ alt | `ActionDock` + `RoundAction` | Ana kontrol (vurgu renginde) ve ikincil kontrol |
| Alt orta | `Hint` | Kısa ipucu; birkaç saniye sonra kendiliğinden solar |
| Alt orta (ipucunun üstü) | `InteractPrompt` | "İncele: …  [E]" istemi: oyuncu bir şeyin yanındayken / ona bakarken çıkar |
| Üst orta | `Toast` | Doğru / yanlış gibi kısa bildirim |
| Alt (masaüstünde sağ alt) | `InfoSheet` | Bilgi kartı: etiket, başlık, metin, "Dinle", kaynak |
| Ortada | `StartSheet`, `EndSheet`, `Modal` | Başlangıç, bitiş, menü ve yardım pencereleri |

## Tema
- Sitenin açık dili: sıcak beyaz cam (beyaz + bulanıklık), koyu mürekkep yazı (`#1f1b17`), ince çizgi.
- Oyuna özgü tek şey **vurgu rengi**: `<Hud theme={{ accent: '#e8702a' }}>`. Ana düğme, ilerleme ve etiketler bu rengi alır.
- Dokunma hedefleri en az 44 px. Çentik ve ev çubuğu için güvenli alan payı otomatik.
- HUD sahneye dokunuşu engellemez; yalnız düğme ve paneller tıklanır.

## Ayarlar (ortak, tarayıcıda saklanır)
`src/app/games/shared/hud/settings.ts` → `useSettings()`. Bir oyunda değiştirilen ayar bütün oyunlarda geçerlidir.
- **Görüntü:** grafik kalitesi (Otomatik / Düşük / Orta / Yüksek), pil tasarrufu (düşük kaliteye kilitler). Otomatikte kare hızı düşünce kalite kendiliğinden iner. Adresteki `?q=` her zaman önceliklidir.
- **Ses:** ses aç/kapa, ses seviyesi, sesli anlatım.
- **Kontrol:** bakış hassasiyeti (0,4×–2×).

Oyunda kullanımı: `const G = useSettings()`; kademe `initialTier(G)`, otomatik düşürme `adaptive(G) && <PerformanceMonitor …>`, ses `audio.setMuted(G.muted)`, `audio.setVolume(G.volume)`, anlatım `useSettings.getState().tts`, sürükleme hızı `× sensitivity`.

## Etkileşim: kendiliğinden hiçbir şey açılmaz
- Bilgi kartı, bulmaca, vizör, zaman penceresi, rehber konuşması ve inceleme yakınlaşması **asla kendiliğinden açılmaz**. Oyuncu yaklaşınca
  ya da baktığında yalnızca `InteractPrompt` çıkar; kart oyuncu **E**'ye (dokunmatikte düğmeye) basınca açılır.
- Rehberli oyunlarda (Ayasofya, Topkapı) rehber durakta bekler; "Konuş: … E" ile anlatır. Kız Kulesi'nde Can "anlatmak istiyor" der, E ile konuşur.
- Kamera kendiliğinden hedefe dönmez ve yakınlaşmaz (yalnızca oyuncunun açtığı inceleme kipinde, ör. Yerebatan Medusa).

## Kamera ve kontroller (masaüstü)
- **Bütün yürüyüş oyunları birinci şahıstır** (göz hizası ~1,62 m); oyuncunun kendi modeli çizilmez. Kapadokya'da sepetin içinden bakılır.
- Kamera klavyeyle (A/D, sol/sağ oklar) **çevrilmez**.
- **İmleç kilitlenmez:** farenin sol tuşunu basılı tutup sürükle → bak; bırakınca imleç serbest. İsteyen Menü › Ayarlar › İmleç kilidi'ni açar
  (o zaman tıkla → imleç kilitlenir, Esc bırakır; kart, bulmaca ya da menü açılınca kilit kendiliğinden bırakılır).
  Ortak kod: `src/app/games/shared/mouseLook.tsx` (`useMouseLook`, `LookCrosshair`) ve `src/app/games/shared/fpLook.tsx`
  (`useFpLook`: fare kilidi + dokunmatik sürükleme, `applyFp`: kamerayı göz hizasına koyar).
- W/S (ve oklar yukarı/aşağı) yürür; A/D serbest yürünen oyunlarda yana adımdır, Akdamar'da teknede dümendir.
  Eski rotalı oyunlarda (Ani, İshak Paşa, Efes, Pamukkale, Troya, Zil Kale, Dolmabahçe, Hattuşa) da oyuncu raya bağlı değildir: WASD
  bakılan yöne yürütür, yolun çevresindeki koridorda serbestçe dolaşılır (`shared/route.ts`: `walkFree`, `freeStep`, `freePos`; genişlik
  oyuna göre 1,2–5 m). Kamera rotayı kendiliğinden izlemez. Galata'da kapılar hep açıktır, menüden istenen kata geçilir.
- Dokunmatik: sol alttaki joystick yürür (rotalı eski oyunlarda dikey sürükleme), ekranın geri kalanında sürükleme bakar.
- Zip ile gelen oyunlar (Konya, Antalya, Şanlıurfa, İzmir-Efes, Şehir Atlası, Saha Defteri) aynı kuralı izler: imleç kilitlenmez, basılı tutup sürükleyerek bakılır; kilit Ayarlar'da isteğe bağlıdır (`localStorage` `miras-oyun-ayarlari` › `pointerLock`). Bölümler baştan açıktır; Konya'da görevler sırasızdır.
- Akdamar adası yörünge kamerasıdır (yürüyüş değil): sürükleyerek döndür, tekerlek yaklaştırır.

## Bir oyunu geçirmek
1. Eski üst sıra, kart, başlık ve bitiş bileşenlerini kaldır.
2. `<Hud theme>` içine `TopBar` (`objective`, `right={<GameMenu onPause …/>}`), ana kontroller için `ActionDock`, kartlar için `InfoSheet`, `StartSheet` ve `EndSheet` koy.
3. Kontrol listesini (`CONTROLS`) bir kez yaz: hem başlangıç ekranında hem menüdeki "Nasıl oynanır"da kullanılır.
4. Baştan başla için bir `restart` işlevi ver.

## Görüntü: kabartma dokusu ve siyah kareler
- three'nin kabartma (`bumpMap`) gölgelendiricisi, ufka yatık bakılan uzak yüzeylerde ekran türevleri sıfıra inince NaN üretebiliyor. Son işlem (Polish: bloom/AO) tek bir NaN pikseli bütün kareye yayar ve ekran **tamamen siyah** görünür.
- Kök düzeltme `src/app/games/shared/safeBump.ts`: gölgelendirici parçasını, türev ya da sonuç sıfıra yakınsa yüzey normaline dönecek biçimde değiştirir. `scenery.tsx` ve `Polish.tsx` bu modülü yükler; kabartma kullanan her oyun bu ikisinden birini içe aktarır. Test: `tests/safeBump.test.ts`.
- three sürümü yükseltilirse test, özgün parçanın beklenen imzayı taşıyıp taşımadığını denetler; taşımıyorsa yama uygulanmaz ve test kırılır.
- Hata swiftshader (başsız Chromium) ile yakalandı; gerçek ekran kartlarında görülüp görülmediği doğrulanmadı.

### Ege zip oyunları
`afrodisias`, `didyma`, `kusadasi`, `bergama`, `smyrna`, `alacati`, `aigai`, `bodrum`, `myndos`, `usak-ataturk-evi`, `afyon-kalesi` ve `germiyan-sokagi` ortak `miras-ui` ile çalışır. Ayrıntı: `docs/EGE-ZIP-OYUNLARI.md`.
