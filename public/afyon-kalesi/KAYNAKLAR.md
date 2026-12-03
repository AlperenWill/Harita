# Afyonkarahisar Kalesi — Zirveye Yolculuk

Türkçe, birinci şahıs tarayıcı keşif oyunu için erken prototip. Kayadan zirveye çıkan rota, temsilî surlar ve sarnıç, şehir görünümü, bilgi noktaları ve altı isteğe bağlı keşif hedefi içerir.

## Kurulum ve çalıştırma

Node.js kurulu bir bilgisayarda proje klasöründe:

```bash
npm install
npm run dev
```

Terminalde yazan yerel adresi tarayıcıda açın. Üretim derlemesi: `npm run build`; derlemeyi önizleme: `npm run preview`.

## Kontroller

Bilgisayarda WASD ile yürü, görünüm için sahneye tıklayıp fareyi hareket ettir, Shift ile koş, E ile incele, Escape ile duraklat. Telefon ve tablette solda joystick, sağda sürükleyerek bakış ve koşma/inceleme düğmeleri kullanılır. Menüde harita, keşif defteri ve ekran görüntüsü bulunur. Kaydedilen ilerleme aynı tarayıcıda tutulur.

Önerilen gezi: başlangıçtaki bilgi levhası → merdivenlerde kaya ve tarih levhaları → zirve girişi → sarnıç → manzara. Defterde altı hedefin durumu görülür.

## Kaynaklar ve tasarım notları

- [Afyonkarahisar Valiliği, Afyonkarahisar Kalesi](https://afyonkarahisar.gov.tr/afyonkarahisar-kalesi), 1 Ağustos 2020: volkanik kaya, tarihî dönemler ve dört sarnıç. Kaya yüksekliği 226 m olarak belirtilir.
- [İl Kültür ve Turizm Müdürlüğü, Kaleler](https://afyon.ktb.gov.tr/TR-63490/kaleler.html): tarih, onarımlar ve merdivenlerin yenilenmesi.
- [Kültür Portalı, Afyonkarahisar Kalesi](https://kulturportali.gov.tr/turkiye/afyonkarahisar/gezilecekyer/afyonkarahisar-kalesi): merdivenler ve manzara.
- [Afyonkarahisar Belediyesi, Tarih ve Kültür Turizmi](https://www.afyon.bel.tr/afyonkarahisar/turizm/tarih-ve-kultur-turizmi): 550 basamak ifadesi; farklı yayınlar farklı sayılar bildirdiğinden oyun rotası gerçek basamak sayısı olarak sunulmaz.

Kaynaklar gerçek yerin volkanik kaya, sur ve sarnıç özelliklerini destekler. Bu prototipte 96 m yüksekliğindeki kaya, merdivenin şekli ve sayısı, surlar, sarnıcın konumu, şehir ve diğer ölçüler oyun için kısaltılmış veya hayalîdir; birebir plan ya da güncel erişim durumu olarak değerlendirilmemelidir. Tarihî saray ve mescitlerden kaynaklarda geçmiş yapı olarak söz edilir; burada ayakta gösterilmezler. Fotoğraflardan ayrıntılı karşılaştırma veya ölçülü arazi çalışması yapılmamıştır.

## Varlıklar ve bilinen eksikler

Geometri ve malzemeler kodla üretilmiştir; harici 3D model, doku veya ses dosyası kullanılmamıştır. Three.js ve Vite üçüncü taraf bağımlılıklardır; lisansları kurulumdan sonra `node_modules` içindeki ilgili paketlerde bulunur.

Bu sürüm gerçekçi bir kale rekonstrüksiyonu değildir. Karakter animasyonları, sesler, fotoğraf modu için ayrı görünüm ayarları, detaylı kaynaklı defter, yön göstergeli harita ve PBR doku ayrıntıları henüz yoktur. Kurgusal rehberler Deniz ve Ece ile tıklayarak, E veya Konuş düğmesiyle konuşulur. Kalite seçimi yalnızca piksel oranını değiştirir. Çarpışma rota sınırlarıyla basitleştirilmiştir; fizik motoru kullanılmaz. Cihazlarda performans veya uçtan uca oynanış doğrulanmamıştır.

Rehber fotoğrafları çevrimiçi yüklenir. [OkanKeskin](https://commons.wikimedia.org/wiki/File:Karahisar_Kalesi.jpg) ve [Nabbegat](https://commons.wikimedia.org/wiki/File:Afyonkarahisar_Kalesi_havadan.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
