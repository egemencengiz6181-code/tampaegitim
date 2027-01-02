// Dil okulları fiyat listeleri: İngiltere (şehir şehir), Malta ve Dublin.
// Rakamlar okulların kendi yayımladığı resmi fiyat listelerinden alınmıştır (kaynak: her okulun `source` alanı;
// sayfada gösterilmez). Haftalık ücret kademeleri (`rates`) girilir, süre toplamları otomatik hesaplanır.
// Güncelleme: listeyi kaynaktan kontrol edin, `rates`/`totals` ve `priceListChecked` alanlarını değiştirin.
// Tampa farklı (anlaşmalı) fiyat iletirse ilgili satırı o rakamla değiştirin.

export type PriceCourse = {
  /** Program adı, ör. "Genel İngilizce" */
  name: string
  /** Haftalık ders, ör. "20 ders" */
  hours: string
  /** [bu haftadan itibaren, haftalık ücret]; tüm süreye uygulanan okul indirim kademeleri */
  rates?: [from: number, weekly: number][]
  /** Okul toplam fiyat yayımlıyorsa: süre → toplam (rates yerine ya da onun üzerine) */
  totals?: Record<number, number>
  /** Kampanya/paket gibi bu programa özel not */
  note?: string
}

export type SchoolPrice = {
  school: string
  /** Fiyatların ait olduğu yıl */
  year: number
  courses: PriceCourse[]
  /** Haftalık aile yanı, tek kişilik oda */
  homestay?: number
  /** Aile yanına dahil öğünler (varsayılan: yarım pansiyon) */
  homestayMeals?: string
  /** Haftalık öğrenci yurdu, tek kişilik */
  residence?: number
  /** Tek seferlik ücretler */
  registration?: number
  accommodationFee?: number
  /** Yaz dönemi ek ücreti, kitap ücreti gibi koşullar */
  notes: string[]
  source: string
}

export type PriceCity = {
  slug: string
  path: string
  name: string
  /** "Londra’da" */
  loc: string
  code: string
  country: 'ingiltere' | 'malta' | 'irlanda'
  currency: '£' | '€'
  weeks: number[]
  image: string
  intro: string
  /** Sayfa başındaki değerlendirme paragrafları */
  about: string[]
  schools: SchoolPrice[]
  faqs: { q: string; a: string }[]
}

export const priceListYear = 2027
/** Listelerin okul sitelerinden son kontrol tarihi */
export const priceListChecked = '2026-12-16'

const UK_WEEKS = [2, 4, 8, 12, 24, 36]
/** İngiltere tabloları şehir sayfalarında gösterilir (LanguageCity.tsx) */
const ukBase = '/yurtdisi-dil-okullari/ingiltere'
const kings = 'https://www.kingseducation.com/learn-english/fees/'
const ces = 'CES 2027 fiyat listesi (ces-schools.com)'

/** Bir programın verilen süredeki toplam eğitim ücreti. Okul o süre için fiyat yayımlamadıysa null. */
export function courseTotal(c: PriceCourse, weeks: number): number | null {
  if (c.totals?.[weeks]) return c.totals[weeks]
  const band = c.rates?.filter(([from]) => weeks >= from).at(-1)
  return band ? Math.round(band[1] * weeks) : null
}

export const ukPriceCities: PriceCity[] = [
  {
    slug: 'londra', path: `${ukBase}/londra-dil-okullari`, name: 'Londra', loc: 'Londra’da', code: 'LHR', country: 'ingiltere', currency: '£', weeks: UK_WEEKS,
    image: '/img/dest/ingiltere.jpg',
    intro: 'Londra dil okullarının eğitim, aile yanı, yurt ve kayıt ücretleri tek sayfada. Genel İngilizce ve yoğun programları 2 haftadan 36 haftaya kadar karşılaştırın.',
    about: [
      'Londra, İngiltere’nin hem en çok okul seçeneği sunan hem de fiyat farkının en geniş olduğu şehridir. Merkezden uzak, küçük ölçekli bir okulda haftada 15 saatlik kurs ile merkezdeki butik bir okulun 24 saatlik programı arasında üç kattan fazla fark olabilir.',
      'Bütçeyi yalnızca ders ücreti belirlemez. Londra’da konaklama çoğu zaman kurs kadar tutar; aile yanında 4–5. bölgede kalmak, merkezde stüdyo kiralamaya göre belirgin biçimde uygundur.',
    ],
    schools: [
      {
        school: 'Lexis School of English', year: 2027,
        courses: [
          { name: 'Genel İngilizce (sabah)', hours: '15 saat', rates: [[1, 200], [6, 175], [12, 158], [24, 141]] },
          { name: 'Yoğun İngilizce', hours: '24 saat', rates: [[1, 296], [6, 262], [12, 238], [24, 213]] },
        ],
        homestay: 230, residence: 235, accommodationFee: 70,
        notes: ['Öğleden sonra grubu daha uygundur: haftada 15 saat için 1–5 hafta arası haftalık 160 £.', 'Yurt fiyatı paylaşımlı öğrenci evinde tek oda içindir. Yazın aile yanı haftalık 270 £.'],
        source: 'Lexis School of English Price List 2027 (PDF)',
      },
      {
        school: 'CES London', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[1, 290], [5, 280], [12, 275], [24, 270], [36, 260]] },
          { name: 'Yoğun İngilizce / IELTS', hours: '30 ders (22 saat)', rates: [[1, 410], [5, 390], [12, 385], [24, 375], [36, 365]] },
        ],
        homestay: 294, residence: 290, registration: 75, accommodationFee: 75,
        notes: ['Temmuz–Ağustos’ta aile yanına haftalık 35 £ eklenir.', 'Yurt fiyatı özel banyolu tek oda içindir; nevresim seti 80 £.'],
        source: ces,
      },
      {
        school: 'Kings Central London', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[2, 385], [12, 340], [24, 305], [32, 300], [40, 295]] },
          { name: 'Yoğun İngilizce', hours: 'Yoğun', rates: [[2, 475], [12, 420], [24, 365], [32, 360], [40, 355]] },
        ],
        homestay: 285, residence: 565, registration: 85,
        notes: ['Aile yanı fiyatı 4–5. bölge içindir; 2–3. bölgede haftalık 375 £. Yüksek sezonda haftalık 40 £ eklenir.', 'Yurt fiyatı Camden’daki tek kişilik stüdyo içindir.'],
        source: kings,
      },
      {
        school: 'Frances King School of English', year: 2027,
        courses: [
          { name: 'Genel İngilizce (sabah)', hours: '20 ders', rates: [[1, 460], [4, 414], [12, 390], [24, 345]] },
          { name: 'Yoğun İngilizce', hours: '30 ders', rates: [[1, 572], [4, 515], [12, 486], [24, 428]] },
        ],
        homestay: 303, residence: 348, registration: 95, accommodationFee: 50,
        notes: ['21 Haziran–27 Ağustos arasında aile yanına haftalık 32 £ eklenir.', 'Yurtlarda bir defaya mahsus 200 £ hizmet bedeli alınır.'],
        source: 'Frances King Price List 2027 (PDF)',
      },
      {
        school: 'International House London', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '15 ders', rates: [[1, 396], [6, 376], [12, 348], [20, 330]] },
          { name: 'Genel İngilizce', hours: '20 ders', rates: [[1, 463], [6, 444], [12, 382], [20, 359]] },
        ],
        homestay: 343, residence: 448, registration: 100, accommodationFee: 59,
        notes: ['14 Haziran–27 Ağustos arasında kursa haftalık 15 £, aile yanına haftalık 37 £ eklenir.', 'Dersler 55 dakikadır.'],
        source: 'IH London 2026/2027 fees (PDF, ihlondon.com)',
      },
      {
        school: 'The London School of English', year: 2027,
        courses: [
          { name: 'Genel İngilizce (sabah)', hours: '12 saat', rates: [[1, 495], [5, 455], [13, 430]] },
          { name: 'Genel İngilizce (tam gün)', hours: '24 saat', rates: [[1, 720], [5, 685], [13, 649], [26, 595]] },
        ],
        homestay: 335, homestayMeals: 'kahvaltı ve haftada 3 akşam yemeği', residence: 485, registration: 95, accommodationFee: 80,
        notes: ['13 Haziran–21 Ağustos arasında konaklamaya haftalık 30 £ eklenir.', 'Kayıt ücreti online kayıtta 95 £, e-postayla kayıtta 125 £’dur.'],
        source: 'londonschool.com fees 2027',
      },
    ],
    faqs: [
      { q: 'Londra’da en uygun fiyatlı dil okulu hangisi?', a: 'İncelediğimiz 2027 listelerinde en düşük sabah kursu fiyatı Lexis School of English’te: haftada 15 saat için 4 hafta 800 £. Diğer okullarda 4 haftalık genel İngilizce 1.160 £ ile 2.880 £ arasında değişir. Okul seçerken konum, sınıf mevcudu ve konaklama mesafesini de hesaba katın.' },
      { q: 'Londra’da 6 ay dil okulu ne kadar tutar?', a: '24 haftalık genel İngilizce eğitimi, tablodaki okullarda 3.384 £’dan başlar; diğer okulların çoğunda 6.480–8.616 £ aralığındadır. Konaklama, kayıt, vize ve sigorta ayrıca eklenir.' },
    ],
  },
  {
    slug: 'brighton', path: `${ukBase}/brighton-dil-okullari`, name: 'Brighton', loc: 'Brighton’da', code: 'BSH', country: 'ingiltere', currency: '£', weeks: UK_WEEKS,
    image: '/img/konaklama/brighton-residence-1.jpg',
    intro: 'Londra’ya trenle bir saat uzaklıktaki sahil şehri Brighton’da dil okullarının eğitim, konaklama ve kayıt ücretlerini süre süre karşılaştırın.',
    about: [
      'Brighton’da kurs ücretleri Londra’nın orta segmentine yakındır; asıl fark konaklamada ortaya çıkar. Yarım pansiyon aile yanı haftalık 192 £’dan başlar ve okula çoğu zaman yürüyerek ya da tek otobüsle gidilir.',
      'Şehir küçük, deniz kenarında ve öğrenci nüfusu yüksektir. Yazın talep arttığı için temmuz ve ağustos kayıtlarında konaklamayı erkenden ayırtmak gerekir.',
    ],
    schools: [
      {
        school: 'Loxdale English Centre', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', totals: { 2: 520, 4: 1040 } },
          { name: 'Yoğun İngilizce', hours: '25 ders (18,75 saat)', totals: { 2: 700, 4: 1400 } },
        ],
        homestay: 192, residence: 260, registration: 100,
        notes: ['Uzun süreli kayıtlarda haftalık ücret genel İngilizcede 185 £’a, yoğun programda 250 £’a kadar iner; 11. hafta ücretsizdir.', 'Yazın (6 Haziran–14 Ağustos) genel İngilizce haftalık 325 £, yoğun program 400 £’dur.', 'Okulun kendi yurdu yaz dönemi dışında açıktır. Kitap ücreti 10 hafta için 37 £.'],
        source: 'https://www.loxdale.com 2027 prices',
      },
      {
        school: 'Kings Brighton', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[2, 375], [12, 340], [24, 305], [32, 300], [40, 295]] },
          { name: 'Yoğun İngilizce', hours: 'Yoğun', rates: [[2, 470], [12, 410], [24, 360], [32, 350], [40, 345]] },
        ],
        homestay: 270, residence: 410, registration: 85,
        notes: ['13 Haziran–8 Ağustos arasında tek kişilik aile yanı haftalık 305 £’dur.', 'Yurt fiyatı kampüsteki özel banyolu, mutfak erişimli oda içindir; yarım pansiyonla 475 £.'],
        source: kings,
      },
      {
        school: 'ELC Brighton', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '25 ders (18,75 saat)', rates: [[1, 400], [5, 390], [8, 375], [12, 365], [20, 330], [24, 290], [34, 275]] },
          { name: 'Genel İngilizce', hours: '30 ders (22,5 saat)', rates: [[1, 485], [5, 475], [8, 450], [12, 440], [20, 395], [24, 335], [34, 315]] },
        ],
        homestay: 215, residence: 300, registration: 100,
        notes: ['24 hafta ve üzeri fiyatlar Study Year programına aittir; geliş transferi pakete dahildir.', '6 Haziran–15 Ağustos arasında aile yanına haftalık 35 £ eklenir.'],
        source: 'ELC Dates and Prices 2027 (PDF, elc-schools.com)',
      },
    ],
    faqs: [
      { q: 'Brighton dil okulları Londra’dan ucuz mu?', a: 'Ders ücretleri birbirine yakın, konaklama ise Brighton’da daha uygundur. Yarım pansiyon aile yanı Brighton’da haftalık 192–270 £, Londra’da 230–343 £ aralığındadır. Şehir içi ulaşım gideri de daha düşüktür.' },
      { q: 'Brighton’da 4 hafta dil okulu kaç para?', a: 'Eğitim ücreti 2027 listelerine göre 1.040 £’dan başlar. Yarım pansiyon aile yanı ve kayıt ücretiyle birlikte 4 haftalık toplam yaklaşık 1.910 £’dan itibaren planlanabilir.' },
    ],
  },
  {
    slug: 'oxford', path: `${ukBase}/oxford-dil-okullari`, name: 'Oxford', loc: 'Oxford’da', code: 'OXF', country: 'ingiltere', currency: '£', weeks: UK_WEEKS,
    image: '/img/cities/oxford.jpg',
    intro: 'Üniversite şehri Oxford’da dil okullarının genel İngilizce, yoğun program ve IELTS ücretleri; aile yanı ve yurt fiyatlarıyla birlikte.',
    about: [
      'Oxford’da 4 haftalık genel İngilizce eğitimi 1.160 £ ile 1.520 £ arasındadır. Okullar birbirine yakın fiyatlı olduğu için seçimde sınıf mevcudu, sınav programları ve okulun merkeze uzaklığı belirleyici olur.',
      'Şehir küçük ve öğrenci odaklıdır, ancak konaklama talebi yüksektir. Aile yanı, yurtlara göre hem daha uygun hem de daha kolay bulunur.',
    ],
    schools: [
      {
        school: 'CIE Oxford', year: 2027,
        courses: [
          { name: 'Genel İngilizce veya IELTS', hours: '15 saat', totals: { 2: 580, 4: 1160, 8: 2160, 12: 3240 }, note: '26 hafta 5.980 £, 48 hafta 10.080 £' },
          { name: 'Genel İngilizce + IELTS', hours: '25 saat', totals: { 2: 820, 4: 1640, 8: 3120, 12: 4680 }, note: '26 hafta 9.100 £, 48 hafta 15.840 £' },
        ],
        homestay: 290, registration: 90, accommodationFee: 90,
        notes: ['Akademik yıl fiyatlarıdır (Ocak–Haziran, Eylül–Aralık). 5 Temmuz–27 Ağustos yaz programında 15 saat haftalık 320 £’dur.', 'Yurt dışından ödemelerde 12 £ banka masrafı alınır.'],
        source: 'CIE Price Academic Year 2027 (PDF, cie-oxford.com)',
      },
      {
        school: 'CES Oxford', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[1, 290], [5, 280], [12, 275], [24, 270], [36, 260]] },
          { name: 'Yoğun İngilizce / IELTS', hours: '30 ders (22 saat)', rates: [[1, 410], [5, 390], [12, 385], [24, 375], [36, 365]] },
        ],
        homestay: 294, residence: 360, registration: 75, accommodationFee: 75,
        notes: ['Temmuz–Ağustos’ta aile yanına haftalık 35 £ eklenir.', 'Yetişkin yurdu yalnızca 27 Haziran–29 Ağustos arasında açıktır.'],
        source: ces,
      },
      {
        school: 'Kings Oxford', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[2, 365], [12, 335], [24, 295], [32, 290], [40, 285]] },
          { name: 'Yoğun İngilizce', hours: 'Yoğun', rates: [[2, 465], [12, 405], [24, 340], [32, 335], [40, 330]] },
        ],
        homestay: 280, residence: 475, registration: 85,
        notes: ['13 Haziran–8 Ağustos arasında tek kişilik aile yanı haftalık 325 £’dur.'],
        source: kings,
      },
      {
        school: 'The Oxford English Centre', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[1, 380], [8, 360], [20, 340]] },
          { name: 'Yoğun İngilizce', hours: '30 ders (22,5 saat)', rates: [[1, 450], [8, 410], [20, 385]] },
        ],
        homestay: 275, homestayMeals: 'öğün kapsamını okulla teyit edin', registration: 130,
        notes: ['14 Haziran–22 Ağustos arasında aile yanına haftalık 25 £ eklenir.', 'Kitap ücreti 10 haftaya kadar 50 £, 11–20 hafta 85 £’dur.'],
        source: 'OEC 2027 Course Dates and Fees',
      },
    ],
    faqs: [
      { q: 'Oxford dil okulu Oxford Üniversitesi’ne mi bağlı?', a: 'Hayır. Tablodaki okullar Oxford şehrinde bulunan bağımsız dil okullarıdır ve Oxford Üniversitesi’nin parçası değildir. Şehrin akademik ortamından yararlanırsınız, ancak sertifikayı dil okulu verir.' },
      { q: 'Oxford’da 4 haftalık dil eğitimi toplam ne kadar?', a: '4 haftalık genel İngilizce, aile yanı konaklama ve kayıt ücretleriyle birlikte 2027 listelerine göre yaklaşık 2.490 £’dan başlar. Uçak bileti, vize ve kişisel harcamalar ayrıca hesaplanır.' },
    ],
  },
  {
    slug: 'cambridge', path: `${ukBase}/cambridge-dil-okullari`, name: 'Cambridge', loc: 'Cambridge’de', code: 'CBG', country: 'ingiltere', currency: '£', weeks: UK_WEEKS,
    image: '/img/cities/cambridge.jpg',
    intro: 'Cambridge dil okullarının haftalık ders saatine ve süreye göre ücretleri, aile yanı ve yurt fiyatları. Sınav hazırlığı düşünenler için de iyi bir başlangıç noktası.',
    about: [
      'Cambridge’de fiyat aralığı geniştir: küçük ölçekli bir merkez okulunda 4 haftalık genel İngilizce 904 £ iken, kendi yurdu olan köklü bir okulda 1.740 £’a çıkar. Aradaki fark konaklama olanakları, tesisler ve destek hizmetlerinden gelir.',
      'Bell ve Stafford House’un incelediğimiz güncel listeleri 2026 yılına aittir; bu satırlar tabloda ayrıca işaretlidir. 2027 listesi yayımlandığında rakamları yenileyeceğiz.',
    ],
    schools: [
      {
        school: 'Central Language School', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '15 saat', rates: [[1, 238], [4, 226.1], [10, 214.2], [16, 202.3], [24, 190.4]] },
          { name: 'Yoğun İngilizce', hours: '21 saat', rates: [[1, 304], [4, 288.8], [10, 273.6], [16, 258.4], [24, 243.2]] },
        ],
        homestay: 222, accommodationFee: 60,
        notes: ['Okulun süre indirimi (4 haftadan itibaren %5, 24 haftadan itibaren %20) fiyatlara yansıtılmıştır.', 'Ders materyalleri kurs ücretine dahildir. Yalnızca kahvaltılı aile yanı haftalık 180 £.'],
        source: 'Central Language School Cambridge, Fees 2027',
      },
      {
        school: 'Stafford House Cambridge', year: 2026,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[1, 345], [4, 325], [12, 305], [24, 265]] },
          { name: 'Yoğun İngilizce', hours: '25 ders (19 saat)', rates: [[1, 400], [4, 385], [12, 345], [24, 300]] },
        ],
        homestay: 245, residence: 260, registration: 80, accommodationFee: 70,
        notes: ['Yaz döneminde konaklamaya haftalık 25 £ eklenir.', 'Kitap ücreti 5–12 hafta için 50 £, 13–24 hafta için 100 £’dur.'],
        source: 'Stafford House Price List 2026 (PDF)',
      },
      {
        school: 'Bell Cambridge', year: 2026,
        courses: [
          { name: 'Genel İngilizce', hours: '15 saat', rates: [[1, 435], [5, 400], [12, 365], [24, 335]] },
          { name: 'Genel İngilizce + beceri dersleri', hours: '20 saat', rates: [[1, 495], [5, 460], [12, 430], [24, 400]] },
        ],
        homestay: 280, residence: 360, registration: 95,
        notes: ['Yurt fiyatı kampüsteki ortak banyolu oda içindir; özel banyolu oda 380 £’dan başlar.'],
        source: 'Bell 2026 price list (PDF)',
      },
    ],
    faqs: [
      { q: 'Cambridge’de dil okulu fiyatları ne kadar?', a: '4 haftalık genel İngilizce eğitimi, incelediğimiz okul listelerine göre 904 £ ile 1.740 £ arasındadır. Yarım pansiyon aile yanı haftalık 222–280 £ tutar.' },
      { q: 'Cambridge sınavına hazırlanmak için Cambridge’e gitmek şart mı?', a: 'Hayır. B2 First ve C1 Advanced sınavları İngiltere’nin birçok şehrinde ve Türkiye’de de yapılır. Cambridge’in avantajı, sınav hazırlık gruplarının yaygın ve ortamın akademik olmasıdır.' },
    ],
  },
  {
    slug: 'manchester', path: `${ukBase}/manchester-dil-okullari`, name: 'Manchester', loc: 'Manchester’da', code: 'MAN', country: 'ingiltere', currency: '£', weeks: UK_WEEKS,
    image: '/img/hero/ingiltere-dil-okullari-fiyat-listesi-manchester.jpg',
    intro: 'Kuzey İngiltere’nin öğrenci şehri Manchester’da dil okullarının eğitim, aile yanı ve yurt ücretleri; kayıt ve konaklama rezervasyon bedelleriyle birlikte.',
    about: [
      'Manchester, büyük şehir hayatını Londra’dan daha düşük bir konaklama bütçesiyle yaşamak isteyenlere uygundur. Haftalık aile yanı 205 £’dan, 4 haftalık genel İngilizce ise 1.140 £’dan başlar.',
      'New College Group’un incelediğimiz listesi 2026 yılına, diğer iki okulun listesi 2027’ye aittir; tabloda yılı ayrıca gösteriyoruz.',
    ],
    schools: [
      {
        school: 'New College Group (NCG)', year: 2026,
        courses: [
          { name: 'Genel İngilizce veya IELTS', hours: '15 saat', rates: [[2, 285], [8, 270], [16, 255], [24, 240], [36, 225]] },
          { name: 'Yoğun İngilizce veya IELTS', hours: '21 saat', rates: [[2, 340], [8, 325], [16, 310], [24, 295], [36, 280]] },
        ],
        homestay: 240, residence: 290, registration: 75, accommodationFee: 75,
        notes: ['31 Mayıs–30 Ağustos arasında aile yanına haftalık 35 £ eklenir.', 'Kitap ücreti 7 haftaya kadar 40 £, 8–15 hafta 70 £, 24–35 hafta 130 £’dur.'],
        source: 'NCG Standard Pricelist Manchester 2026 (PDF)',
      },
      {
        school: 'International House Manchester', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '15 saat', rates: [[1, 299]] },
          { name: 'Genel İngilizce', hours: '20 saat', rates: [[1, 368]] },
        ],
        homestay: 205, residence: 285, registration: 50, accommodationFee: 50,
        notes: ['2027 listesinde haftalık tek fiyat yayımlandığı için uzun süre toplamları indirimsiz hesaplanmıştır.', '8 hafta ve üzeri kayıtta ders kitabı ücretsizdir. Haziran–Ağustos’ta aile yanına haftalık 35 £ eklenir.'],
        source: 'ihmanchester.com prices 2027',
      },
      {
        school: 'Express English College', year: 2027,
        courses: [
          { name: 'Genel İngilizce veya IELTS', hours: '20 ders (15 saat)', rates: [[1, 320], [8, 315], [13, 310], [24, 300]] },
          { name: 'Yoğun İngilizce', hours: '30 ders (22,5 saat)', rates: [[1, 420], [8, 415], [13, 410], [24, 400]] },
        ],
        homestay: 280, residence: 399, registration: 100, accommodationFee: 100,
        notes: ['Yurt yalnızca temmuz ve ağustosta sunulur (özel stüdyo).', 'Kitap ücreti seviye başına 30 £’dur.'],
        source: 'Express English College Price List 2026/27 (PDF)',
      },
    ],
    faqs: [
      { q: 'Manchester’da dil okulu Londra’dan ne kadar uygun?', a: 'Aile yanı konaklama Manchester’da haftalık 205–280 £, Londra’da 230–343 £ aralığındadır. Kurs ücretleri Londra’nın uygun okullarına yakındır; asıl tasarruf konaklama ve günlük yaşam giderlerinden gelir.' },
      { q: 'Manchester’da 12 haftalık dil eğitimi kaç para?', a: 'Haftada 15 saatlik genel İngilizce 12 haftada 3.240 £ ile 3.780 £ arasındadır. Aile yanı konaklamayla birlikte toplam yaklaşık 6.150 £’dan başlar.' },
    ],
  },
  {
    slug: 'bournemouth', path: `${ukBase}/bournemouth-dil-okullari`, name: 'Bournemouth', loc: 'Bournemouth’ta', code: 'BOH', country: 'ingiltere', currency: '£', weeks: UK_WEEKS,
    image: '/img/cities/bournemouth.jpg',
    intro: 'Güney sahilindeki Bournemouth, incelediğimiz şehirler arasında en uygun toplam bütçelerden birini sunuyor. Okulların 2027 eğitim ve konaklama ücretlerini karşılaştırın.',
    about: [
      'Bournemouth’ta 4 haftalık genel İngilizce 960 £’dan, yarım pansiyon aile yanı haftalık 185 £’dan başlar. İkisi birlikte düşünüldüğünde şehir, İngiltere’de sınırlı bütçeyle dil eğitimi planlayanlar için güçlü bir seçenektir.',
      'Uzun süreli kayıtlarda haftalık ücret belirgin biçimde düşer. 24 haftalık programlarda listelenen dört okulun tamamında haftalık eğitim ücreti 260 £’nun altındadır.',
    ],
    schools: [
      {
        school: 'The Bournemouth School of English', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '15 saat', rates: [[1, 240], [9, 225], [17, 210], [25, 195]] },
          { name: 'Yoğun İngilizce', hours: '20 saat', rates: [[1, 320], [9, 300], [17, 280], [25, 260]] },
        ],
        homestay: 200, residence: 225, registration: 100, accommodationFee: 60,
        notes: ['Temmuz–Ağustos’ta konaklamaya haftalık 30 £ eklenir.', 'Materyal ücreti 50 £, öğrenci kartı 5 £’dur.'],
        source: 'BSE Price List 2027 (PDF, bournemouthschoolofenglish.co.uk)',
      },
      {
        school: 'Cavendish School of English', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat) + 4 konuşma dersi', rates: [[1, 255], [13, 235], [26, 215]] },
          { name: 'Yoğun İngilizce', hours: '30 ders (22,5 saat) + 4 konuşma dersi', rates: [[1, 318], [13, 297], [26, 277]] },
        ],
        homestay: 185, residence: 200, registration: 70, accommodationFee: 35,
        notes: ['Haziran–Ağustos’ta kursa haftalık 40 £ eklenir; aile yanı 30 Mayıs–28 Ağustos’ta haftalık 225 £’dur.', 'En fazla 8 kişilik Premium sınıflarda genel İngilizce haftalık 287 £’dan başlar.'],
        source: 'Cavendish Dates and Fees 2027 (PDF, cavendishschool.com)',
      },
      {
        school: 'Kings Bournemouth', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '20 ders (15 saat)', rates: [[2, 310], [12, 285], [24, 255], [32, 250], [40, 245]] },
          { name: 'Yoğun İngilizce', hours: 'Yoğun', rates: [[2, 380], [12, 350], [24, 310], [32, 305], [40, 300]] },
        ],
        homestay: 220, residence: 340, registration: 85,
        notes: ['13 Haziran–8 Ağustos arasında tek kişilik aile yanı haftalık 250 £’dur.'],
        source: kings,
      },
      {
        school: 'Southbourne School of English', year: 2027,
        courses: [
          { name: 'Genel İngilizce', hours: '15 saat', rates: [[1, 325], [12, 295], [24, 255], [40, 245]] },
          { name: 'Yoğun İngilizce', hours: '21 saat', rates: [[1, 375], [12, 345], [24, 300], [40, 290]] },
        ],
        homestay: 185, residence: 305, registration: 120,
        notes: ['27 Haziran–22 Ağustos arasında 10 haftadan kısa kurslara haftalık 55 £ eklenir; aile yanı haftalık 220 £ olur.', 'Yurt yalnızca 4 hafta ve üzeri kalışlarda sunulur. Kitaplar 2 hafta ve üzeri kurslarda kayıt ücretine dahildir.'],
        source: 'Southbourne Price List 2027 (PDF, southbourneschool.co.uk)',
      },
    ],
    faqs: [
      { q: 'İngiltere’de en uygun dil okulu şehri Bournemouth mu?', a: 'Eğitim ve konaklama birlikte hesaplandığında Bournemouth, incelediğimiz altı şehir arasında en uygun seçeneklerden biridir. 4 haftalık genel İngilizce, yarım pansiyon aile yanı ve kayıt ücretleriyle toplam yaklaşık 1.865 £’dan başlar.' },
      { q: 'Bournemouth’ta yazın fiyatlar artıyor mu?', a: 'Evet. Okula göre haziran–ağustos döneminde kursa haftalık 40–55 £, konaklamaya haftalık 30–40 £ eklenir. Tarihiniz esnekse eylül–mayıs arası daha uygundur.' },
    ],
  },
]

export const maltaPrices: PriceCity = {
  slug: 'malta', path: '/malta-dil-okullari-fiyat-listesi', name: 'Malta', loc: 'Malta’da', code: 'MLA', country: 'malta', currency: '€', weeks: [2, 4, 8, 12, 24],
  image: '/img/hero/malta-dil-okullari-fiyat-listesi.jpg',
  intro: 'Malta dil okullarının genel ve yoğun İngilizce ücretleri, aile yanı ve yurt fiyatları tek tabloda. 2 haftadan 24 haftaya kadar toplam eğitim ücretini karşılaştırın.',
  about: [
    'Malta, İngilizce eğitimi için Avrupa’nın uygun bütçeli adreslerindendir. İncelediğimiz 2027 listelerinde haftada 20 derslik genel İngilizce 4 haftada 800–1.024 € arasındadır; süre uzadıkça haftalık ücret belirgin biçimde düşer.',
    'Fiyatı en çok sezon etkiler. Haziran–ağustos arasında hem kurs hem konaklama pahalanır. Tarihiniz esnekse sonbahar ve ilkbahar, hem hava hem bütçe açısından dengeli bir dönemdir.',
  ],
  schools: [
    {
      school: 'International House Malta', year: 2027,
      courses: [
        { name: 'Genel İngilizce', hours: '20 ders', rates: [[1, 200]], totals: { 24: 4320 } },
        { name: 'Yoğun İngilizce', hours: '30 ders', rates: [[1, 275]], totals: { 24: 5700 } },
      ],
      homestay: 385, residence: 385, registration: 75,
      notes: ['Düşük sezon fiyatlarıdır; yüksek sezonda genel İngilizce haftalık 250 €, yoğun program 325 €’dur.', 'İki kişilik odada yurt haftalık 280 €, üç kişilikte 245 €’dur.', '8 hafta ve üzeri için okulun kampanyalı paketleri vardır: genel İngilizce 12 hafta, kayıt dahil 2.100 €.'],
      source: 'https://www.ihmalta.com/en/price-list/',
    },
    {
      school: 'Maltalingua', year: 2027,
      courses: [
        { name: 'Genel İngilizce', hours: '20 ders', totals: { 2: 486, 4: 940, 8: 1832, 12: 2664, 24: 5136 } },
        { name: 'Yoğun İngilizce', hours: '30 ders', totals: { 2: 678, 4: 1312, 8: 2536, 12: 3684, 24: 7104 } },
      ],
      homestay: 399, residence: 322,
      notes: ['Kayıt, kitap, materyal ve konaklama rezervasyonu için ayrıca ücret alınmaz.', '21 Haziran–27 Ağustos arasında genel İngilizceye haftalık 60 €, yoğun programa 53 € eklenir.', 'Konaklama fiyatları kış dönemine aittir; okul dairesinde iki kişilik oda haftalık 210 €’dan başlar.'],
      source: 'https://www.maltalingua.com/prices/',
    },
    {
      school: 'Cavendish School of English Malta', year: 2027,
      courses: [
        { name: 'Genel İngilizce', hours: '20 ders + 4 konuşma dersi', rates: [[1, 256], [13, 225]] },
        { name: 'Yoğun İngilizce', hours: '30 ders + 4 konuşma dersi', rates: [[1, 328], [13, 297]] },
      ],
      homestay: 205, residence: 438, registration: 86, accommodationFee: 43,
      notes: ['Kurs fiyatları Mart–Mayıs ve Eylül–Ekim içindir. Kasım–Şubat’ta genel İngilizce haftalık 219 €, Haziran–Ağustos’ta 277 €’dur.', 'Yurt fiyatı okulun Valletta’daki dairesinde bir oda içindir (Kasım–Mart); Nisan–Ekim’de 577 €, temizlik ücreti 45 €.'],
      source: 'Cavendish Dates and Fees 2027 (PDF), Malta bölümü',
    },
  ],
  faqs: [
    { q: 'Malta’da dil okulu fiyatları ne kadar?', a: 'Haftada 20 derslik genel İngilizce, 2027 listelerine göre düşük ve ara sezonda 4 haftada 800–1.024 €, 12 haftada 2.400–3.072 € arasındadır. Yarım pansiyon, tek kişilik aile yanı haftalık 205 €’dan başlar.' },
    { q: 'Malta’ya ne zaman gitmek daha uygun?', a: 'Kasım–mart arası en düşük fiyatlı dönemdir. Haziran–ağustos arasında kursa haftalık yaklaşık 20–60 €, konaklamaya ise okula göre daha yüksek bir fark eklenir.' },
    { q: 'Malta’da 3 aydan uzun dil eğitimi alınabilir mi?', a: 'Evet. 90 güne kadar programlar Schengen kısa süreli vizesiyle, daha uzun programlar ulusal (D tipi) vizeyle yapılır. Uzun dönem için başvuru takvimini en az 3 ay önceden planlamanızı öneririz.' },
  ],
}

export const irelandPrices: PriceCity = {
  slug: 'irlanda', path: '/irlanda-dil-okullari-fiyat-listesi', name: 'İrlanda', loc: 'İrlanda’da', code: 'DUB', country: 'irlanda', currency: '€', weeks: [2, 4, 8, 12, 25],
  image: '/img/hero/irlanda-dil-okullari-fiyat-listesi.jpg',
  intro: 'Dublin, Bray ve Cork’taki dil okullarının eğitim, aile yanı ve yurt ücretleri. Çalışma hakkı veren 25 haftalık programların fiyatları da tabloda.',
  about: [
    'İrlanda’yı dil eğitiminde farklı kılan, 25 haftalık onaylı programlara kayıt olan öğrencilere tanınan çalışma hakkıdır. Bu yüzden okullar 25 hafta için ayrı ve haftalık bazda daha uygun bir fiyat yayımlar.',
    'Kısa kurslarda Dublin genellikle Malta’dan pahalıdır. Aynı okul grubunun Cork ve Bray şubelerinde ise genel İngilizce ücretleri Dublin’e göre daha düşüktür.',
  ],
  schools: [
    {
      school: 'Everest Language School (Dublin)', year: 2027,
      courses: [
        { name: 'Genel İngilizce (sabah)', hours: '20 saat', totals: { 2: 450, 4: 900, 12: 2640, 25: 3980 }, note: '25 haftalık fiyat çalışma haklı Academic Year programıdır; IELTS sınavı ve sigorta dahildir' },
        { name: 'Genel İngilizce (öğleden sonra)', hours: '15 saat', totals: { 2: 250, 4: 500, 12: 1460, 25: 2840 }, note: '25 haftalık fiyat Academic Year programıdır; IELTS sınavı ve sigorta dahildir' },
      ],
      homestay: 275, residence: 325, registration: 35, accommodationFee: 50,
      notes: ['Ders materyalleri kurs ücretine dahildir.', 'Yurt fiyatı özel banyolu tek oda başlangıç fiyatıdır; nevresim seti 50 €.'],
      source: 'everestlanguageschool.com 2027 price list',
    },
    {
      school: 'ILSC Dublin', year: 2027,
      courses: [
        { name: 'Genel İngilizce (sabah)', hours: '18 ders (15 saat)', rates: [[1, 310], [13, 280], [26, 250]], totals: { 25: 6000 }, note: '25 haftalık fiyat, 8 hafta tatil içeren Study and Work programıdır' },
        { name: 'Genel İngilizce (tam zamanlı)', hours: '22,5 ders (19 saat)', rates: [[1, 370], [13, 340], [26, 310]] },
      ],
      homestay: 300, registration: 75, accommodationFee: 75,
      notes: ['13 Haziran–16 Ağustos arasında aile yanı haftalık 325 €’dur.', 'Materyal ücreti 4 haftaya kadar 20 €, sonrasında haftalık 5 € (en fazla 120 €).'],
      source: 'ilsc.com Dublin fees 2027',
    },
    {
      school: 'ATC Bray', year: 2027,
      courses: [
        { name: 'Genel İngilizce', hours: '20 saat', rates: [[1, 320], [5, 295], [9, 275], [13, 250], [17, 230], [21, 220], [25, 210]] },
        { name: 'Yoğun İngilizce', hours: '26 saat', rates: [[1, 415], [5, 390], [9, 370], [13, 345], [17, 325], [21, 315], [25, 305]] },
      ],
      homestay: 300, residence: 325, registration: 70, accommodationFee: 65,
      notes: ['Bray, Dublin’in güneyinde bir sahil kasabasıdır.', 'İlk kitap ve e-öğrenme ücreti 85 €’dur.'],
      source: 'ATC Adult Pricing 2027 (PDF, atclanguageschools.com)',
    },
    {
      school: 'ATC Dublin', year: 2027,
      courses: [
        { name: 'Genel İngilizce', hours: '20 saat', rates: [[1, 365], [5, 345], [9, 325], [13, 285], [17, 260], [21, 235], [25, 220]] },
        { name: 'Yoğun İngilizce', hours: '26 saat', rates: [[1, 460], [5, 440], [9, 420], [13, 380], [17, 355], [21, 330], [25, 315]] },
      ],
      homestay: 300, residence: 410, registration: 70, accommodationFee: 65,
      notes: ['İlk kitap ve e-öğrenme ücreti 85 €’dur.', 'AB dışından gelen uzun dönem öğrenciler için zorunlu MediPel sigortası 140 €’dur.'],
      source: 'ATC Adult Pricing 2027 (PDF, atclanguageschools.com)',
    },
    {
      school: 'CES Cork', year: 2027,
      courses: [
        { name: 'Genel İngilizce', hours: '20 ders', rates: [[1, 300], [5, 265], [12, 240], [24, 215], [36, 205]] },
        { name: 'Yoğun İngilizce', hours: '26 ders', rates: [[1, 370], [5, 330], [12, 310], [24, 285], [36, 275]] },
      ],
      homestay: 285, residence: 380, registration: 85, accommodationFee: 85,
      notes: ['30 Mayıs–12 Eylül arasında tek kişilik aile yanına haftalık 50 € eklenir.', 'Dersler 55 dakikadır; kitap ve dijital erişim 33 €.'],
      source: ces,
    },
    {
      school: 'CES Dublin', year: 2027,
      courses: [
        { name: 'Genel İngilizce', hours: '20 ders', rates: [[1, 375], [5, 330], [12, 305], [24, 285], [36, 275]], totals: { 25: 7090 }, note: '25 haftalık fiyat, 8 hafta tatil içeren uzun dönem programdır' },
        { name: 'Yoğun İngilizce', hours: '26 ders', rates: [[1, 445], [5, 420], [12, 410], [24, 370], [36, 350]] },
      ],
      homestay: 295, residence: 300, registration: 85, accommodationFee: 85,
      notes: ['30 Mayıs–12 Eylül arasında tek kişilik aile yanına haftalık 40 € eklenir.', 'Yurt fiyatı merkeze 4–5 km uzaklıktaki okul yurdu içindir; şehir merkezindeki yurt haftalık 399 €’dan başlar.', 'Dersler 55 dakikadır; kitap ve dijital erişim 33 €.'],
      source: ces,
    },
  ],
  faqs: [
    { q: 'İrlanda’da 25 haftalık dil okulu kaç para?', a: 'Haftada 15–20 saatlik sabah programlarında 2027 fiyatları 3.980 € ile 7.090 € arasındadır. Öğleden sonra programı 2.840 €’dan başlar. Sınav ve sigorta bazı okullarda fiyata dahil, bazılarında ayrıdır; karşılaştırırken bunu kontrol edin.' },
    { q: 'İrlanda’da dil okuluna giderken çalışabilir miyim?', a: 'En az 25 haftalık, onaylı listede (ILEP) yer alan bir programa kayıt olan öğrenciler dönem içinde haftada 20, belirlenen tatil dönemlerinde 40 saate kadar çalışabilir. Ayrıntılar: [İrlanda work and study](/work-and-study/irlanda).' },
    { q: 'Dublin mi, Cork mu daha uygun?', a: 'Aynı okul grubunun iki şubesini karşılaştırırsak, CES’te 12 haftalık genel İngilizce Cork’ta 2.880 €, Dublin’de 3.660 €’dur. Aile yanı konaklama farkı ise haftalık yalnızca 10 €’dur.' },
  ],
}

/** Tüm fiyat listesi sayfaları */
export const allPriceCities: PriceCity[] = [...ukPriceCities, maltaPrices, irelandPrices]

export const priceCityBySlug = Object.fromEntries(ukPriceCities.map((c) => [c.slug, c])) as Record<string, PriceCity>

/** Listedeki en düşük 4 haftalık eğitim ücreti */
export const fromPrice = (c: PriceCity) => {
  const all = c.schools.flatMap((s) => s.courses.map((k) => courseTotal(k, 4))).filter((x): x is number => x !== null)
  return all.length ? Math.min(...all) : null
}

/** Örnek toplam: okulun ilk (en uygun) programı + aile yanı + kayıt + konaklama rezervasyonu */
export const sampleTotal = (s: SchoolPrice, weeks: number) => {
  const tuition = courseTotal(s.courses[0], weeks)
  return tuition === null || !s.homestay ? null : tuition + s.homestay * weeks + (s.registration ?? 0) + (s.accommodationFee ?? 0)
}

/** 2027 yazı için okulların yayımladığı genç yaz programı fiyatları (kontrol: priceListChecked) */
export const ukSummerPrices: { school: string; city: string; age: string; price: string; includes: string }[] = [
  { school: 'Cavendish School of English', city: 'Bournemouth', age: '8–17', price: 'Haftalık 878 £ (aile yanı) · 928 £ (yurt)', includes: '20 ders, konaklama, geziler, gündüz ve akşam etkinlikleri' },
  { school: 'Express English College', city: 'Manchester', age: '12–17', price: '2 hafta 2.475 £ · 4 hafta 4.375 £', includes: '20 ders, spor veya etkinlik, tam pansiyon, tek kişilik oda, transfer' },
  { school: 'Bell (2026 fiyatı)', city: 'Cambridge', age: '11–17', price: '2 hafta 2.800–3.300 £ + 95 £ kayıt', includes: 'Yatılı yaz programı; belirlenen havalimanlarından transfer' },
  { school: 'The London School of English', city: 'Londra', age: '15–18', price: '2 hafta 4.330 £ · 4 hafta 7.700 £', includes: 'Haftada 26,5 saat ders, konaklama, tüm öğünler, transfer, geziler, sigorta' },
]
