const SITE = {
  "folder": "01-Cankiri",
  "city": "Çankırı",
  "name": "Tuz Mağarası",
  "story": "Bir galeri boyunca birbirine benzeyen açık renkli yüzeyler var. Üç örneği tara ve hangisinin doğal, hangisinin insan eliyle şekillendiğini çöz.",
  "verb": "Tara",
  "tool": "Saha tarayıcısı",
  "cave": true,
  "rock": [
    "#8c8192",
    "#b7a6ab",
    "#9d909b",
    "#cec1c3"
  ],
  "floor": "#b3a6a0",
  "sky": "#524b59",
  "end": "Tuzun izini sürdün",
  "quiz": [
    "Hangi gözlem insan emeğine işaret eder?",
    "Kübik kristaller",
    "Üst üste mineral bantları",
    "Düzenli kesilmiş tuz blokları",
    3
  ],
  "hint": "Doğal birikimle düzenli kesim izlerini karşılaştır.",
  "stops": [
    {
      "name": "Kristal cebi",
      "x": -1,
      "z": 4,
      "task": "Küçük küplerin kenarlarını ayırt etmek için tarama gücünü ilk çeyreğe getir.",
      "scale": [
        "Kristal taraması",
        25
      ],
      "fact": "Kaya tuzunun ana minerali halittir. Kristalleri kübik biçim alabilir."
    },
    {
      "name": "Bantlı kesit",
      "x": 2,
      "z": -3,
      "task": "Koyu ve açık bantları ayır. Tarama gücünü orta çizgiye getir.",
      "scale": [
        "Tabaka taraması",
        50
      ],
      "fact": "Açık ve koyu bantlar, tuzla birlikte biriken malzemelerde değişim olduğunu gösterebilir."
    },
    {
      "name": "Kesim alanı",
      "x": -2,
      "z": -11,
      "task": "Düz yüzeydeki kesim izlerini belirginleştirmek için taramayı dörtte üç güce getir.",
      "scale": [
        "Yüzey taraması",
        75
      ],
      "fact": "Çankırı’da yer altındaki kaya tuzu çıkarılır. Düzenli kesilmiş bloklar, doğal kristallerden farklı bir üretim izi taşır."
    }
  ]
};