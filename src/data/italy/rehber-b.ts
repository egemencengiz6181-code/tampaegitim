import type { ItalyArticle } from './types'

// İtalya rehber yazıları, grup B: yaşam, çalışma, sağlık, şehirler, kariyer, uzmanlık.
export const rehberB: ItalyArticle[] = [
  {
    kind: 'rehber',
    slug: 'yasam-maliyeti',
    title: 'İtalya’da Yaşam Maliyeti: Şehir Şehir Aylık Öğrenci Bütçesi',
    seoTitle: 'İtalya’da Yaşam Maliyeti 2027: Şehir Şehir Öğrenci Bütçesi',
    description: 'İtalya’da öğrenci olarak aylık ne harcanır? Milano’dan Palermo’ya 10 şehirde kira, mensa, ulaşım ve vize için istenen asgari tutar, 2026/27 verileriyle.',
    lead: 'İtalya’da bir öğrencinin aylık bütçesi şehre göre neredeyse iki kat değişir. Bu rehberde 10 öğrenci şehrinin kira, yemek ve ulaşım giderlerini ve vize başvurusunda gösterilmesi gereken asgari tutarı bir arada bulacaksınız.',
    summary: 'İtalya’da bir öğrenci 2026/27 itibarıyla güneyde ayda yaklaşık 650–950 €, kuzeyin büyük şehirlerinde 1.000–1.600 € harcar. En büyük kalem kiradır. Vize için 2026/27 ve 2027/28 akademik yıllarında yıllık en az 10.179,85 € (aylık yaklaşık 783 €) maddi imkân gösterilmesi istenir.',
    facts: [
      { label: 'Ortalama aylık bütçe', value: 'Yaklaşık 650–1.600 €' },
      { label: 'En pahalı şehir', value: 'Milano' },
      { label: 'Vize için asgari tutar', value: '10.179,85 € / yıl (2026/27 ve 2027/28)' },
      { label: 'Mensa öğünü', value: 'Gelire göre yaklaşık 2–8 €' },
      { label: 'Öğrenci toplu taşıma kartı', value: 'Aylık yaklaşık 20–40 €' },
    ],
    body: `## İtalya’da öğrenci yaşam maliyeti neye göre değişir?

İtalya, Batı Avrupa ülkeleri arasında öğrenci bütçesi açısından hâlâ makul sayılan ülkelerden biridir. Ancak “İtalya ucuzdur” genellemesi her şehir için geçerli değildir. Bütçeyi belirleyen üç ana etken vardır:

- **Şehir:** Milano ve Roma’da kira, güney şehirlerinin neredeyse iki katıdır. Kuzey–güney farkı İtalya’da çok belirgindir.
- **Konaklama türü:** Devlet yurdu (DSU yurdu), özel öğrenci rezidansı, paylaşımlı ev ya da tek kişilik daire arasında aylık yüzlerce euro fark oluşur.
- **Yaşam tarzı:** Mensada yemek, evde yemek yapmak ve toplu taşıma kartı kullanmak bütçeyi ciddi biçimde düşürür.

Aşağıdaki tutarlar 2026 sonbaharı itibarıyla öğrencilerin paylaştığı deneyimlere, üniversite ve yurt sitelerindeki ilanlara dayanan **yaklaşık** değerlerdir. Kira piyasası özellikle Milano, Bologna ve Floransa’da hızla değiştiği için kesin rakam yerine aralık veriyoruz.

## Şehir şehir aylık öğrenci bütçesi tablosu

| Şehir | Paylaşımlı evde tek oda | Market ve yemek | Ulaşım (öğrenci kartı) | Toplam aylık bütçe |
|---|---|---|---|---|
| Milano | 650–950 € | 250–330 € | 20–40 € | 1.200–1.600 € |
| Roma | 500–750 € | 230–300 € | 20–35 € | 1.000–1.400 € |
| Bologna | 500–750 € | 220–300 € | 15–30 € | 1.000–1.350 € |
| Floransa | 500–700 € | 220–300 € | 20–35 € | 950–1.300 € |
| Torino | 380–550 € | 200–280 € | 20–35 € | 850–1.150 € |
| Padova | 380–550 € | 200–270 € | 15–30 € | 850–1.150 € |
| Pisa | 350–500 € | 200–270 € | 15–30 € | 800–1.100 € |
| Napoli | 330–480 € | 190–260 € | 20–35 € | 750–1.050 € |
| Bari | 280–430 € | 180–250 € | 15–30 € | 700–950 € |
| Palermo | 250–400 € | 180–240 € | 15–30 € | 650–900 € |

Toplam bütçeye telefon, internet, ders materyali, kişisel harcamalar ve küçük bir sosyal pay dahildir. Faturalar (elektrik, gaz, internet) ev paylaşımında genellikle kişi başı ayda 40–80 € tutar ve kış aylarında artar.

## Konaklama: bütçenin en büyük kalemi

Kira, toplam harcamanın çoğu şehirde yarısından fazlasıdır. Seçenekleri kabaca şöyle sıralayabiliriz:

1. **DSU yurtları:** Bölgesel öğrenci hakları kurumlarının (ör. Lombardiya’da DSU, Lazio’da DiSCo, Toskana’da DSU Toscana) yurtları en ucuz seçenektir. Ancak yerler sınırlıdır ve genellikle gelir şartına bağlı burs başvurusuyla birlikte dağıtılır. Ayrıntılar için [ISEE ve DSU bursu](/bilgi-bankasi/italya-dsu-bursu-isee) sayfamıza bakabilirsiniz.
2. **Özel öğrenci rezidansları:** Güvenli, eşyalı ve faturaları dahil seçeneklerdir. Milano’da tek kişilik oda ayda 800–1.200 €, orta ölçekli şehirlerde 500–800 € aralığında olabilir.
3. **Paylaşımlı ev (stanza singola):** En yaygın çözümdür. Sözleşme türüne (contratto transitorio per studenti, 4+4 vb.) ve depozitoya dikkat etmek gerekir. Depozito genellikle 2–3 aylık kiradır.
4. **Tek kişilik stüdyo daire:** Büyük şehirlerde öğrenci bütçesini çoğu zaman aşar.

Konaklamayı vizeden önce ayarlamak hem konsolosluk başvurusunda hem de ilk haftalarda büyük kolaylık sağlar. [Yurt başvurusu](/italyada-egitim/hizmetler/yurt-basvurusu) ve [konaklama desteği](/italyada-egitim/hizmetler/konaklama) sayfalarımızda bu süreci nasıl yürüttüğümüzü anlattık.

## Yemek, mensa ve market giderleri

İtalya’da üniversite yemekhanesine **mensa** denir. Mensa fiyatları çoğu bölgede ISEE’ye (ya da yurt dışındaki öğrenciler için ISEE parificato’ya) göre kademelidir. Düşük gelir grubundaki öğrenciler tam öğün için 2–4 € öderken, en üst dilimde fiyat 6–8 € civarına çıkabilir. DSU bursu alan öğrencilere bazı bölgelerde günlük ücretsiz öğün hakkı da tanınır.

Evde yemek yapan bir öğrenci için aylık market gideri 180–300 € aralığındadır. Lidl, Eurospin, Penny ve MD gibi indirim marketleri bütçeyi düşürür; Esselunga ve Coop orta segmenttedir. Haftalık açık pazarlar (mercato rionale) sebze ve meyvede belirgin avantaj sağlar. Dışarıda bir pizza ve içecek 10–15 €, bar tezgâhında bir espresso 1,20–1,50 € civarındadır.

## Ulaşım ve diğer giderler

Büyük şehirlerin çoğunda 26–27 yaş altı öğrencilere indirimli abonman vardır. Milano’da ATM’nin genç abonmanı, Roma’da ATAC’ın öğrenci kartı ve Bologna’da TPER’in öğrenci abonmanları aylık hesapta genellikle 15–40 € tutar; yıllık alındığında daha da ucuzlar. Pisa, Padova ve Bologna gibi şehirlerde bisiklet en pratik ulaşım aracıdır.

Diğer düzenli giderler:

- **Telefon hattı:** Aylık 7–15 € ile bol internetli paketler bulunur.
- **Ders materyali:** Ayda ortalama 30–60 €; mimarlık ve tasarım bölümlerinde malzeme gideri daha yüksektir.
- **Sağlık:** Ulusal sağlık sistemine gönüllü kayıt öğrenciler için yıllık 700 €’dur (ayda yaklaşık 58 €). Ayrıntılar [sağlık sistemi ve sigorta](/italyada-egitim/rehber/saglik-sistemi-ve-sigorta) rehberimizde.
- **Oturum izni:** İlk başvuruda posta kiti, harç ve pul toplamı yaklaşık 100–120 € tutar; bkz. [oturum izni hizmeti](/italyada-egitim/hizmetler/oturum-izni).

## Vize için istenen asgari maddi imkân 2026/27

Öğrenci vizesinde konsolosluklar, öğrencinin İtalya’daki yaşamını karşılayabileceğini gösteren belge ister. Dışişleri Bakanlığı ve Üniversite ve Araştırma Bakanlığının (MUR) yabancı öğrenci kayıt prosedürlerine göre **2026/27 ve 2027/28 akademik yılları için asgari tutar yıllık 10.179,85 €’dur**. Bu tutar, 2025/26’ya kadar geçerli olan 6.947,33 €’ya göre belirgin bir artıştır. Bazı konsolosluklar bunu aylık yaklaşık 783 € olarak da ifade eder.

Dikkat edilmesi gereken noktalar:

- Tutar öğrencinin kendi hesabında ya da ebeveyn hesabında, son aylara ait banka dökümleriyle gösterilir. Kabul edilen belge türleri konsolosluğa göre değişebilir.
- Burs alan öğrenciler burs belgesiyle bu şartı karşılayabilir.
- Ayrıca dönüş bileti ya da dönüş masrafını karşılayacak tutar ve konaklama belgesi istenir.
- Asgari tutar bir eşiktir; Milano gibi bir şehirde gerçek yaşam maliyeti bunun üzerindedir.

Vize dosyasının hazırlanmasını [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) sayfamızda adım adım anlattık.

## Bütçeyi düşürmenin pratik yolları

- **DSU bursuna başvurun:** Gelir şartını karşılayan öğrenciler hem yıllık burs hem yurt hem de mensa indirimi alabilir. Bölge bölge farklar için [bölgesel burs kurumları](/italyada-egitim/rehber/bolgesel-burs-kurumlari) rehberine göz atın.
- **Şehri bilinçli seçin:** Aynı bölümü Torino, Padova ya da Pisa’da okumak, Milano’ya göre yılda birkaç bin euro tasarruf sağlayabilir.
- **Sözleşmeyi kayıtlı yapın:** Kayıtlı (registrato) kira sözleşmesi hem oturum izni hem de olası kira vergi indirimleri için gereklidir.
- **Yarı zamanlı çalışmayı plan dahilinde tutun:** Öğrenciler haftada 20 saate kadar çalışabilir; ancak bütçeyi tamamen bu gelire dayandırmamak gerekir. Bkz. [öğrenciyken çalışma](/italyada-egitim/rehber/ogrenciyken-calisma).

Okul ücretleriyle birlikte toplam maliyeti görmek için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) sayfamıza da bakabilirsiniz.`,
    unis: ['milano-politeknik-universitesi', 'bologna-universitesi', 'roma-sapienza-universitesi', 'padova-universitesi', 'torino-politeknik-universitesi', 'pisa-universitesi', 'napoli-federico-ii-universitesi', 'bari-aldo-moro-universitesi', 'palermo-universitesi', 'floransa-universitesi'],
    related: ['/fiyatlar/italya-universite-fiyatlari', '/italyada-egitim/hizmetler/konaklama', '/bilgi-bankasi/italya-dsu-bursu-isee', '/italyada-egitim/rehber/ogrenci-sehirleri', '/italyada-egitim/hizmetler/ogrenci-vizesi'],
    faqs: [
      { q: 'İtalya’da bir öğrenci ayda ne kadar harcar?', a: 'Şehre göre değişir. Güney şehirlerinde aylık yaklaşık 650–950 €, Torino, Padova ve Pisa gibi orta ölçekli kuzey şehirlerinde 800–1.150 €, Milano ve Roma’da 1.000–1.600 € arasında bir bütçe gerçekçidir.' },
      { q: 'İtalya öğrenci vizesi için hesapta ne kadar para olmalı?', a: '2026/27 ve 2027/28 akademik yılları için yıllık asgari tutar 10.179,85 €’dur (aylık yaklaşık 783 €). Konsolosluklar ayrıca dönüş masrafı ve konaklama belgesi ister; belge türleri konsolosluğa göre değişebilir.' },
      { q: 'İtalya’nın en ucuz öğrenci şehirleri hangileri?', a: 'Genel olarak güney ve adalardaki şehirler daha ekonomiktir: Palermo, Bari, Messina, Catania ve Napoli’nin bazı semtleri. Kuzeyde Pavia, Padova ve Torino, Milano’ya göre belirgin biçimde daha uygundur.' },
      { q: 'Mensada bir öğün kaç euro?', a: 'Çoğu bölgede fiyat ISEE ya da ISEE parificato değerine göre kademelidir. Tam öğün düşük gelir diliminde yaklaşık 2–4 €, üst dilimde 6–8 € civarındadır. DSU bursu alanlara bazı bölgelerde ücretsiz öğün hakkı tanınır.' },
      { q: 'Kira için depozito ne kadar istenir?', a: 'Paylaşımlı evlerde genellikle 2–3 aylık kira tutarında depozito istenir. Ayrıca ilk ayın kirası peşin ödenir. Ajans üzerinden kiralamalarda ek komisyon çıkabilir.' },
      { q: 'Yaşam maliyetine sağlık sigortası dahil mi?', a: 'Tablodaki tutarlara sağlık dahil değildir. Ulusal sağlık sistemine gönüllü kayıt öğrenciler için yıllık 700 €’dur; alternatif olarak tüm kalış süresini kapsayan özel sigorta yaptırılabilir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'ogrenciyken-calisma',
    title: 'İtalya’da Öğrenciyken Çalışma: Saat Sınırı, Sözleşmeler ve Vergi',
    seoTitle: 'İtalya’da Öğrenciyken Çalışma Şartları ve Saat Sınırı',
    description: 'İtalya’da öğrenci oturum izniyle haftada 20 saat, yılda 1.040 saat çalışabilirsiniz. Sözleşme türleri, vergi kodu, staj (tirocinio) ve dikkat edilecekler.',
    lead: 'İtalya’da öğrenci oturum izni (permesso di soggiorno per studio) yarı zamanlı çalışmaya izin verir. Ancak saat sınırı, sözleşme türü ve vergi kuralları bilinmeden yapılan bir iş, oturum iznini riske atabilir.',
    summary: 'AB dışından gelen öğrenciler, geçerli öğrenci oturum izniyle haftada en fazla 20 saat, yılda toplam 1.040 saati aşmamak kaydıyla çalışabilir. Çalışmak için vergi kodu (codice fiscale) ve kayıtlı bir iş sözleşmesi gerekir. Müfredata bağlı stajlar bu sınırdan ayrı değerlendirilir; serbest çalışma için izin dönüşümü gerekir.',
    facts: [
      { label: 'Haftalık sınır', value: '20 saat' },
      { label: 'Yıllık sınır', value: '1.040 saat' },
      { label: 'Gerekli belgeler', value: 'Öğrenci oturum izni, codice fiscale, banka hesabı' },
      { label: 'Yaygın işler', value: 'Kafe-restoran, mağaza, üniversite içi part-time, özel ders' },
      { label: 'Serbest çalışma', value: 'Öğrenci izniyle doğrudan yapılamaz, dönüşüm gerekir' },
    ],
    body: `## Öğrenci oturum izniyle çalışmak yasal mı?

Evet. İtalya’da öğrenim amaçlı oturum izni taşıyan AB dışı öğrenciler, göçmenlik mevzuatının uygulama yönetmeliği (D.P.R. 394/1999, madde 14) çerçevesinde yarı zamanlı çalışabilir. Bu hak, izin kartı elinize geçmeden önce de, oturum izni başvurusunun alındı belgesi (ricevuta) ve vize ile birlikte kullanılabilir; işverenlerin çoğu yine de bu belgeleri birlikte görmek ister.

Çalışma hakkı öğrenciliğin bir **tamamlayıcısıdır**. Oturum izninin yenilenmesinde öğrencinin akademik ilerlemesi (kazanılan kredi sayısı) kontrol edilir. Yani iş yüzünden sınavlar aksarsa, sorun saat sınırından değil kredi eksikliğinden çıkabilir.

## Haftada 20 saat, yılda 1.040 saat kuralı

Temel kural basittir: haftada en fazla **20 saat**. Bu saatler 52 haftaya yayılabilir, ancak yıllık toplam **1.040 saati** geçemez. Pratikte şu anlama gelir:

- Sınav dönemlerinde daha az, yaz tatilinde daha fazla çalışmak mümkündür; yeter ki yıllık toplam aşılmasın ve sözleşme haftalık sınırla uyumlu olsun.
- Birden fazla işte çalışıyorsanız saatler **toplanır**.
- Sınırı aşan bir çalışma, oturum izninin yenilenmesinde sorun yaratabilir.

| Durum | Öğrenci izniyle mümkün mü? |
|---|---|
| Yarı zamanlı, belirli ya da belirsiz süreli iş sözleşmesi | Evet, 20 saat sınırı içinde |
| Üniversitenin öğrenci iş bursu (collaborazione part-time) | Evet |
| Müfredata bağlı zorunlu staj (tirocinio curriculare) | Evet, eğitimin parçasıdır |
| Mezuniyet sonrası ücretli staj (tirocinio extracurriculare) | Koşullara bağlı, Questura’ya danışılmalı |
| Tam zamanlı iş | Hayır, izin dönüşümü gerekir |
| Partita IVA ile serbest çalışma | Hayır, ayrı izin gerekir |

## Hangi sözleşme türleriyle çalışılır?

İtalya’da öğrencilerin en sık karşılaştığı sözleşmeler:

1. **Part-time iş sözleşmesi (contratto part-time):** Belirli süreli (tempo determinato) ya da belirsiz süreli olabilir. Haftalık saat sözleşmede yazılıdır; bu yüzden 20 saati aşmayan bir sözleşme imzalamak önemlidir.
2. **Çağrı üzerine çalışma (lavoro intermittente / a chiamata):** Restoran ve etkinlik sektöründe yaygındır. Saatler değişkendir, takibini öğrencinin kendisinin de yapması gerekir.
3. **Ara sıra hizmet (prestazione occasionale):** Tek seferlik, süreklilik taşımayan işler içindir. Öğrenci izniyle kullanılabilirliği yoruma açık olduğundan önceden danışmak gerekir. Ödemeden genellikle yüzde 20 stopaj (ritenuta d’acconto) kesilir. Yıllık toplamı 5.000 €’yu aşan gelirlerde sosyal güvenlik primi doğar.
4. **Üniversite iş bursu (collaborazione part-time studenti):** Üniversiteler kütüphane, danışma ve laboratuvar gibi birimlerde öğrencilere yılda genellikle 150–200 saatlik ücretli görevler açar. Kampüste olduğu için ders programıyla en uyumlu seçenektir.

Kayıt dışı (in nero) çalışmak hem sigortasız kalmak hem de oturum izni yenilemesinde gelir belgelenememesi anlamına gelir. Mutlaka kayıtlı sözleşme isteyin.

## Vergi kodu, maaş ve vergi

Çalışmaya başlamadan önce gerekenler:

- **Codice fiscale:** İtalya’daki vergi kimlik numarasıdır. Sözleşme, banka hesabı ve maaş bordrosu için zorunludur. Nasıl alındığını [codice fiscale nedir](/bilgi-bankasi/codice-fiscale-nedir) sayfamızda anlattık.
- **İtalyan banka hesabı ya da IBAN’lı bir hesap:** Maaşlar banka havalesiyle ödenir. Bkz. [SIM kart, banka ve ulaşım](/italyada-egitim/hizmetler/sim-kart-banka-ulasim).
- **Oturum izni ya da başvuru alındı belgesi.**

İtalya’da yasal bir genel asgari ücret yoktur; ücretler sektör toplu sözleşmeleriyle (CCNL) belirlenir. Öğrencilerin çalıştığı hizmet sektöründe net saat ücreti genellikle 7–10 € aralığındadır. Maaştan gelir vergisi (IRPEF) ve sosyal güvenlik primi kesilir; ancak düşük yıllık gelirlerde ücretlilere tanınan vergi indirimleri sayesinde vergi yükü çok azalır ya da sıfırlanabilir. Yıl sonunda fazla kesinti varsa iade için vergi beyannamesi (730) verilebilir.

## Staj (tirocinio) ve çalışma ilişkisi

İtalya’da staj iki türdür:

- **Tirocinio curriculare:** Bölüm müfredatının parçasıdır, kredi (CFU) kazandırır ve üniversitenin sözleşmesiyle yapılır. İş ilişkisi sayılmaz; çoğunlukla ücretsizdir ya da küçük bir destek ödenir.
- **Tirocinio extracurriculare:** Mezuniyete yakın ya da mezuniyet sonrası yapılan, bölge mevzuatına göre asgari aylık katkı (bölgeye göre genellikle 500–800 € civarı) ödenmesi zorunlu stajlardır. Öğrenci izniyle yapılabilirliği ve süresi bölgesel kurallara ve izin türüne göre değişir.

Mühendislik, işletme ve tasarım bölümlerinde zorunlu staj, mezuniyet sonrası işe geçişin en etkili kapısıdır. Bu konuda [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberimize bakabilirsiniz.

## Öğrenciler hangi işleri buluyor?

İtalyanca seviyesi, iş bulma şansını doğrudan belirler. Genel tablo:

- **İtalyanca bilmeden:** Uluslararası kafe zincirleri, turistik bölgelerdeki mağazalar, yemek kuryeliği, İngilizce ya da Türkçe özel ders, üniversite içi İngilizce görevler.
- **B1–B2 İtalyanca ile:** Restoran ve bar servisi, perakende, çağrı merkezleri, etkinlik ve fuar görevliliği.
- **Bölümle ilgili işler:** Laboratuvar asistanlığı, araştırma projelerinde öğrenci görevi, şirket stajları.

Milano ve Roma’da iş fırsatı daha fazladır; küçük şehirlerde ise üniversite içi işler öne çıkar. İtalyanca öğrenmeye gelmeden başlamak, ilk aylarda iş bulmayı kolaylaştırır; [CILS ve CELI sınavları](/italyada-egitim/sinavlar/cils-celi) dil seviyenizi belgelemenin yoludur.

## Çalışırken oturum iznini korumak

Öğrenci oturum izni her yıl ya da program süresine göre yenilenir ve yenilemede Questura iki şeye bakar: öğrenimin düzenli ilerlemesi ve geçim imkânı. Çalışan öğrenciler için pratik öneriler:

- **Kredi hedefini kaçırmayın:** Yenilemede, kayıt olunan yıla göre belirli sayıda kredi (CFU) kazanılmış olması beklenir. İlk yıldan sonra en az bir sınavın verilmiş olması gibi asgari şartlar üniversite belgesiyle gösterilir.
- **Bordroları saklayın:** Maaş bordroları (busta paga) ve iş sözleşmesi, geçim imkânını belgelemenin en sağlam yoludur.
- **Saatleri kendiniz de takip edin:** Özellikle çağrı üzerine çalışmada haftalık ve yıllık toplamı bir tabloda tutmak, olası sorulara hazırlıklı olmanızı sağlar.
- **İşvereni bilgilendirin:** İzninizin bitiş tarihini ve yenileme alındı belgesini işverenle paylaşın; yenileme süresince çalışmaya devam edebilmek için bu belge gereklidir.
- **Yaz aylarını planlayın:** Tatilde daha fazla çalışmak cazip olsa da yıllık 1.040 saatlik sınır tüm yıl için geçerlidir.

## Serbest çalışma ve izin dönüşümü

Öğrenci izni yalnızca bağımlı (ücretli) çalışmayı sınırlı saatle mümkün kılar. Partita IVA açarak serbest çalışmak, öğrenci izniyle doğrudan yapılamaz; bunun için izin türünün serbest çalışma iznine dönüştürülmesi gerekir. Bu konuyu [İtalya’da partita IVA](/italyada-egitim/rehber/partita-iva) rehberinde ayrıntılı anlattık. Haftada 20 saatten fazla ya da tam zamanlı çalışmak isteyen öğrenci de iznini çalışma iznine dönüştürmelidir; mezuniyet öncesinde bu dönüşüm kotalara tabi olabilir, İtalya’da derece aldıktan sonra ise genellikle kota dışında yapılır.

Mevzuat zaman zaman değiştiği için iş sözleşmesi imzalamadan önce izin durumunuzu kontrol etmenizi öneririz. [Oturum izni](/bilgi-bankasi/permesso-di-soggiorno) süreçlerinde öğrencilerimize destek oluyoruz.`,
    related: ['/bilgi-bankasi/permesso-di-soggiorno', '/bilgi-bankasi/codice-fiscale-nedir', '/italyada-egitim/hizmetler/oturum-izni', '/italyada-egitim/rehber/yasam-maliyeti', '/italyada-egitim/rehber/partita-iva'],
    faqs: [
      { q: 'İtalya’da öğrenciler haftada kaç saat çalışabilir?', a: 'AB dışından gelen öğrenciler öğrenci oturum izniyle haftada en fazla 20 saat çalışabilir. Saatler yıla yayılabilir, ancak yıllık toplam 1.040 saati geçemez. Birden fazla işteki saatler toplanır.' },
      { q: 'Oturum izni kartı çıkmadan çalışabilir miyim?', a: 'Genellikle vize ve oturum izni başvurusunun alındı belgesi (ricevuta) ile çalışmaya başlanabilir. İşverenler bu belgeleri ve vergi kodunu birlikte ister.' },
      { q: 'İtalyanca bilmeden iş bulunur mu?', a: 'Bulunabilir ama seçenekler daralır: uluslararası zincirler, kuryelik, özel ders ve üniversite içi İngilizce görevler. Restoran, perakende ve ofis işlerinin çoğunda en az B1 İtalyanca beklenir.' },
      { q: 'Öğrenci olarak partita IVA açabilir miyim?', a: 'Öğrenci oturum izni serbest çalışmaya doğrudan izin vermez. Partita IVA ile çalışmak için iznin serbest çalışma iznine dönüştürülmesi gerekir; bu dönüşüm şartlara ve kotalara bağlıdır.' },
      { q: 'Zorunlu staj 20 saat sınırına dahil mi?', a: 'Müfredata bağlı zorunlu staj (tirocinio curriculare) eğitimin parçası sayılır ve iş ilişkisi değildir. Ücretli iş sözleşmeleri ise 20 saat sınırına tabidir.' },
      { q: 'Öğrenci maaşından vergi kesilir mi?', a: 'Bordrolu işlerde gelir vergisi ve sosyal güvenlik primi kesilir. Düşük yıllık gelirlerde ücretlilere tanınan indirimler nedeniyle vergi çok azalabilir; fazla kesinti yıl sonu beyannamesiyle geri alınabilir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'saglik-sistemi-ve-sigorta',
    title: 'İtalya’da Sağlık Sistemi ve Öğrenci Sağlık Sigortası',
    seoTitle: 'İtalya’da Sağlık Sistemi: SSN Kaydı ve Öğrenci Sigortası',
    description: 'İtalya’da öğrenciler SSN’ye yıllık 700 € ile gönüllü kayıt olabilir ya da özel sigorta yaptırabilir. Tessera sanitaria, aile hekimi ve acil durum rehberi.',
    lead: 'İtalya’da öğrenci vizesi ve oturum izni için sağlık güvencesi zorunludur. Ulusal sağlık sistemine (SSN) gönüllü kayıt ile özel sigorta arasındaki farkı bilmek hem bütçenizi hem de hastaneye eriştiğiniz yolu belirler.',
    summary: 'İtalya’da AB dışı öğrenciler ya ulusal sağlık sistemine (Servizio Sanitario Nazionale) gönüllü kayıt olur ya da tüm kalış süresini kapsayan özel sigorta yaptırır. 2024’ten bu yana öğrenciler için SSN gönüllü kayıt ücreti yıllık en az 700 €’dur. Kayıt sonrası aile hekimi seçilir ve tessera sanitaria kartı verilir.',
    facts: [
      { label: 'Sistem', value: 'Servizio Sanitario Nazionale (SSN), bölgeler yönetir' },
      { label: 'Öğrenci gönüllü kayıt ücreti', value: 'Yıllık en az 700 € (2024’ten beri)' },
      { label: 'Kayıt süresi', value: 'Takvim yılı (Ocak–Aralık), bölünemez' },
      { label: 'Alternatif', value: 'Tüm kalışı kapsayan özel sağlık sigortası' },
      { label: 'Acil numara', value: '112' },
    ],
    body: `## İtalyan sağlık sistemi nasıl işler?

İtalya’nın kamu sağlık sistemi **Servizio Sanitario Nazionale (SSN)** adını taşır. Sistem ulusal düzeyde tanımlanır, ancak hizmetleri bölgeler yürütür. Bu yüzden Lombardiya’daki bir öğrenciyle Sicilya’daki bir öğrencinin başvuracağı kurum adı (ASL, ATS, ASP gibi), katılım payı tutarları ve randevu sistemleri farklılık gösterebilir.

Sistemin temel yapı taşları şunlardır:

- **Medico di base (aile hekimi):** SSN’ye kayıtlı herkes bir aile hekimi seçer. Muayene ücretsizdir; reçete ve uzman sevki buradan yapılır.
- **Uzman muayenesi ve tahliller:** Sevkle yapılır ve genellikle bölgeye göre değişen bir katılım payı (ticket) ödenir.
- **Pronto soccorso (acil servis):** Gerçek acillerde ücretsizdir. Acil olmayan durumlarda (beyaz kod) katılım payı istenebilir.
- **Guardia medica:** Gece, hafta sonu ve tatillerde aile hekiminin yerine bakan nöbetçi hekim hizmetidir.
- **Eczane (farmacia):** Reçeteli ilaçlarda katılım payı bölgeye göre değişir; basit rahatsızlıklarda eczacıdan danışmanlık almak yaygındır.

## Öğrenciler için iki seçenek: SSN kaydı ya da özel sigorta

AB dışından gelen öğrenciler İtalya’da otomatik olarak SSN kapsamında değildir. Oturum izni başvurusunda sağlık güvencesi göstermek için iki yol vardır:

| Kriter | SSN gönüllü kayıt | Özel sağlık sigortası |
|---|---|---|
| Yıllık maliyet | En az 700 € | Kapsama göre yaklaşık 150–600 € |
| Kapsam | Kamu sisteminin tamamı: aile hekimi, uzman, hastane | Poliçede yazan teminatlar |
| Aile hekimi | Var | Yok, kamu sistemine erişim sınırlı |
| Süre | Takvim yılı (Ocak–Aralık) | Poliçe tarihlerine göre |
| Kronik hastalık ve önleyici bakım | Kapsanır | Çoğu poliçede sınırlı ya da hariç |

Vize başvurusunda çoğunlukla en az 30.000 € teminatlı bir seyahat ya da sağlık sigortası istenir. İtalya’ya vardıktan sonra oturum izni için ya bu sigortanın tüm kalış süresini kapsaması ya da SSN kaydı yapılması gerekir. Hangisinin size uygun olduğunu [sağlık sigortası](/bilgi-bankasi/saglik-sigortasi) sayfamızda da özetledik.

## SSN gönüllü kayıt ücreti: 2024’ten itibaren 700 €

2024 bütçe kanunu (Legge 213/2023) yabancıların SSN’ye gönüllü kayıt ücretini yeniden düzenledi. Genel kategoride asgari katkı 2.000 €’ya çıkarılırken, **öğrenim amaçlı oturum izni taşıyanlar için asgari tutar yıllık 700 €** olarak belirlendi. Daha önce bu tutar yaklaşık 150 € düzeyindeydi. Üniversitelerin 2025/26 duyuruları da 700 €’luk tutarın değişmeden uygulandığını teyit ediyor.

Bilmeniz gereken ayrıntılar:

- Ücret **takvim yılı** için ödenir ve bölünemez. Eylülde gelen bir öğrenci o yılın kalan aylarını kapsayan kayıt için de tam ücreti öder, ocak ayında yeni yıl için tekrar ödeme yapar. Bu nedenle bazı öğrenciler ilk aylarda özel sigortayla başlayıp ocakta SSN’ye geçmeyi tercih eder.
- 700 €’luk tutar yalnızca öğrencinin kendisini kapsar; aile bireyleri için ayrı kurallar uygulanır.
- Ödeme genellikle bölgenin belirlediği hesaba ya da PagoPA sistemiyle yapılır.
- Bölgeler uygulamada farklı belgeler isteyebilir; başvuru öncesinde ilgili ASL’nin sayfası kontrol edilmelidir.

## Kayıt adımları ve tessera sanitaria

SSN’ye gönüllü kayıt için izlenen yol bölgeye göre küçük farklar gösterse de genel sıra şöyledir:

1. Oturum izni başvurusu (posta kiti) yapılır ve alındı belgesi alınır.
2. Codice fiscale ve İtalya’daki adres (kira sözleşmesi ya da yurt belgesi) hazırlanır. Ayrıntılar için [codice fiscale nedir](/bilgi-bankasi/codice-fiscale-nedir).
3. 700 € katkı payı ödenir.
4. Ödeme dekontu, pasaport, oturum izni alındı belgesi ve üniversite kayıt belgesiyle yerel ASL’ye başvurulur.
5. Listeden bir **medico di base** seçilir.
6. Bir süre sonra **tessera sanitaria** (sağlık kartı) adrese gönderilir. Kart aynı zamanda codice fiscale kartı işlevi görür.

Oturum izninizle bağlantılı tüm bu adımlarda [oturum izni hizmetimiz](/italyada-egitim/hizmetler/oturum-izni) kapsamında öğrencilerimize eşlik ediyoruz.

## Özel sigorta seçerken nelere dikkat etmeli?

Özel sigorta daha ucuz görünse de kapsamı dikkatle okunmalıdır:

- Poliçe İtalya’da geçerli olmalı ve **tüm kalış süresini** kapsamalıdır; oturum izni süresinden kısa bir poliçe yenileme sorunlarına yol açar.
- Hastane yatışı, acil durum, kaza ve ilaç giderleri açıkça yazılı olmalıdır.
- Önceden var olan hastalıklar, diş ve göz giderleri çoğu poliçede kapsam dışıdır.
- Bazı üniversiteler öğrencilere indirimli grup poliçeleri sunar.
- Türkiye’den yaptırılan bir poliçenin İtalyanca ya da İngilizce teminat belgesi bulunmalıdır; bazı Questura’lar ek onay isteyebilir.

## Acil durumda ne yapmalı?

- **112:** Avrupa ortak acil numarasıdır; ambulans, polis ve itfaiyeye ulaştırır. Bazı bölgelerde ambulans için 118 de kullanılır.
- **Pronto soccorso:** Hastanelerin acil servisidir. Triyajda renk kodu verilir; beyaz kod acil olmayan durumdur ve katılım payı doğurabilir.
- **116 117 ve guardia medica:** Gece ve hafta sonu acil olmayan tıbbi danışmanlık için kullanılır (her bölgede aktif değildir).
- **Üniversite sağlık birimleri:** Bazı üniversitelerin kampüsünde öğrencilere yönelik sağlık ya da psikolojik danışmanlık hizmeti vardır.

## Hangi durumda nereye başvurmalı?

İlk aylarda öğrencilerin en çok zorlandığı konu, hangi sağlık sorununda hangi kapıya gidileceğidir. Kabaca bir rehber:

| Durum | Başvurulacak yer |
|---|---|
| Soğuk algınlığı, hafif ateş, baş ağrısı | Eczane ya da aile hekimi |
| Reçete yenileme, tahlil ve uzman sevki | Aile hekimi (medico di base) |
| Gece ya da hafta sonu acil olmayan sorun | Guardia medica ya da 116 117 |
| Kaza, şiddetli ağrı, nefes darlığı | 112 ya da pronto soccorso |
| Diş ağrısı | Özel diş kliniği; acil durumda pronto soccorso |
| Stres, kaygı, uyum sorunları | Üniversitenin psikolojik danışmanlık servisi |

Özel sigortası olan öğrenciler, tedavi öncesinde sigorta şirketinin yardım hattını arayarak anlaşmalı kurumu ve ödeme yöntemini (doğrudan ödeme ya da geri ödeme) öğrenmelidir. Faturaları ve raporları her durumda saklamak, geri ödeme taleplerinde zaman kazandırır.

## Öğrencilere pratik öneriler

- Türkiye’den gelirken düzenli kullandığınız ilaçların reçetesini ve etken madde adlarını yanınıza alın; İtalya’da aynı marka olmayabilir.
- Diş tedavisi kamu sisteminde sınırlıdır ve özel klinikler pahalıdır; gelmeden önce kontrol yaptırmak bütçe dostudur.
- Psikolojik danışmanlık için üniversitelerin ücretsiz ya da düşük ücretli servislerini araştırın.
- SSN kaydınızın yenilenme zamanını (her ocak) takviminize ekleyin.

Sağlık güvencesi, toplam bütçenin önemli kalemlerinden biridir. Diğer giderleri [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberimizde bulabilirsiniz.`,
    related: ['/bilgi-bankasi/saglik-sigortasi', '/bilgi-bankasi/permesso-di-soggiorno', '/italyada-egitim/hizmetler/oturum-izni', '/italyada-egitim/rehber/yasam-maliyeti', '/bilgi-bankasi/codice-fiscale-nedir'],
    faqs: [
      { q: 'İtalya’da öğrenciler için SSN kaydı ne kadar?', a: '2024 bütçe kanunuyla öğrenim amaçlı oturum izni taşıyanlar için asgari gönüllü kayıt ücreti yıllık 700 € olarak belirlendi. Ücret takvim yılı için ödenir ve bölünemez.' },
      { q: 'SSN kaydı zorunlu mu?', a: 'Hayır. Oturum izni için sağlık güvencesi zorunludur, ancak bu güvence SSN kaydı ya da tüm kalış süresini kapsayan bir özel sigortayla sağlanabilir.' },
      { q: 'Tessera sanitaria nedir?', a: 'SSN’ye kayıtlı kişilere verilen sağlık kartıdır. Aile hekimi, reçete ve eczane işlemlerinde kullanılır ve aynı zamanda vergi kodu kartı işlevi görür.' },
      { q: 'Eylülde gelirsem 700 €’yu iki kez mi öderim?', a: 'Ücret takvim yılı esasına göre olduğu için eylülde yapılan kayıt aralık sonuna kadar geçerlidir; ocakta yeni yıl için yeniden ödeme yapılır. Bu yüzden bazı öğrenciler ilk aylarda özel sigorta kullanıp ocakta SSN’ye geçer.' },
      { q: 'Özel sigortayla devlet hastanesine gidebilir miyim?', a: 'Acil durumlarda pronto soccorso’ya herkes başvurabilir. Ancak aile hekimi ve sevkle uzman muayenesi gibi kamu hizmetlerine düzenli erişim SSN kaydı gerektirir; özel sigortada giderler poliçe şartlarına göre karşılanır.' },
      { q: 'Vize için hangi sigorta isteniyor?', a: 'Konsolosluklar genellikle İtalya’da geçerli, en az 30.000 € teminatlı bir sağlık ya da seyahat sigortası ister. Oturum izni aşamasında ise tüm kalış süresini kapsayan güvence gerekir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'ogrenci-sehirleri',
    title: 'İtalya’nın En İyi Öğrenci Şehirleri: Üniversiteler, Maliyet ve Yaşam',
    seoTitle: 'İtalya’da Öğrenci Şehirleri: 10 Şehir Karşılaştırması',
    description: 'Milano, Bologna, Padova, Torino, Pisa ve Napoli dahil İtalya’nın 10 öğrenci şehri: üniversiteler, aylık bütçe, şehir karakteri ve öğrenci deneyimleri.',
    lead: 'İtalya’da hangi üniversiteye gideceğiniz kadar hangi şehirde yaşayacağınız da önemlidir. Bu rehberde 10 öğrenci şehrini üniversiteleri, yaklaşık aylık bütçesi ve gündelik yaşamıyla karşılaştırdık.',
    summary: 'İtalya’nın öne çıkan öğrenci şehirleri Milano, Roma, Bologna, Torino, Padova, Floransa, Pisa, Trento, Napoli ve Sicilya’daki Messina–Palermo hattıdır. Kuzeyde iş ve staj olanakları güçlü ama kira yüksektir; Padova, Pisa ve Trento gibi orta ölçekli şehirler öğrenci yaşamı ve bütçe dengesiyle öne çıkar; güney ise en ekonomik seçenektir.',
    facts: [
      { label: 'Karşılaştırılan şehir', value: '10' },
      { label: 'En ekonomik', value: 'Palermo, Messina, Bari' },
      { label: 'Kariyer odaklı', value: 'Milano, Torino' },
      { label: 'Klasik öğrenci şehri', value: 'Bologna, Padova, Pisa' },
      { label: 'Aylık bütçe aralığı', value: 'Yaklaşık 650–1.600 €' },
    ],
    body: `## Öğrenci şehri seçerken nelere bakmalı?

Türkiye’den gelen öğrencilerle yaptığımız görüşmelerde en sık duyduğumuz cümle şu: “Üniversiteyi seçerken şehri hiç düşünmemiştim.” Oysa şehir; kira bütçesini, iş ve staj bulma kolaylığını, İtalyanca öğrenme hızını ve gündelik mutluluğu doğrudan etkiler. Karar verirken şu sorulara cevap vermenizi öneririz:

- Aylık ne kadar harcayabilirim? (Bkz. [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti))
- Büyük şehir temposu mu, yürüyerek her yere ulaşılan bir üniversite kenti mi istiyorum?
- Mezuniyet sonrası İtalya’da çalışmayı düşünüyor muyum?
- Türkiye’ye doğrudan uçuş benim için ne kadar önemli?

Aşağıdaki deneyim notları, farklı şehirlerde okuyan öğrencilerin bize aktardığı gözlemlerden anonim olarak derlenmiştir.

## Kuzeyin iş merkezleri: Milano ve Torino

### Milano

İtalya’nın finans, moda ve tasarım başkentidir. [Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi), [Bocconi](/universiteler/italya/bocconi-universitesi), [Milano Üniversitesi](/universiteler/italya/milano-universitesi), [Milano-Bicocca](/universiteler/italya/milano-bicocca-universitesi) ve [Cattolica](/universiteler/italya/cattolica-universitesi) aynı şehirdedir. Staj ve iş fırsatı ülkede en yüksek olan şehirdir; buna karşılık kira da en pahalı. Milano’da tıp okuyan bir öğrencimiz, şehrin beklediğinden pahalı olduğunu ama her alanda ucuz alternatif bulunduğunu, gece yarısından sonra toplu taşımanın seyreldiğini anlatmıştı. Daha fazlası için [Milano’da öğrenci olmak](/italyada-egitim/rehber/milanoda-ogrenci-olmak).

### Torino

Alplerin eteğinde, sakin ama sanayi ve otomotiv geleneği güçlü bir şehirdir. [Torino Politeknik](/universiteler/italya/torino-politeknik-universitesi) mühendislikte, [Torino Üniversitesi](/universiteler/italya/torino-universitesi) ise geniş bölüm yelpazesiyle öne çıkar. Makine mühendisliği okuyan bir öğrencimiz müfredatın zorlayıcı olduğunu, buna karşılık burs olanaklarının ve ücretsiz İtalyanca derslerinin büyük destek sağladığını, şehrin kalabalık olmadığı için yaşam kalitesinin yüksek olduğunu söylemişti. Kira Milano’nun yaklaşık yarısı ile üçte ikisi arasındadır.

## Tarihi üniversite kentleri: Bologna, Padova, Pisa

### Bologna

Avrupa’nın en eski üniversitesinin kenti. [Bologna Üniversitesi](/universiteler/italya/bologna-universitesi) şehrin her köşesine yayılmıştır ve nüfusun önemli kısmı öğrencidir. Revaklı sokaklar, canlı gece hayatı ve güçlü bir öğrenci kültürü vardır. En büyük sorun konut: kira son yıllarda belirgin şekilde arttı, ev aramaya erken başlamak şart.

### Padova

Venedik’e trenle yarım saat mesafede, bisikletle dolaşılan bir üniversite şehridir. [Padova Üniversitesi](/universiteler/italya/padova-universitesi) psikoloji, tıp ve mühendislikte güçlüdür. İngilizce psikoloji okuyan bir öğrencimiz şehri “ucuz, aktivitesi bol bir öğrenci kenti” olarak tanımlamış, özel bir yurtta makul bir ücretle kaldığını, sınavlara birden fazla dönemde girebilmenin öğrenmeyi rahatlattığını anlatmıştı.

### Pisa

Küçük, yürünebilir ve tamamen üniversite etrafında dönen bir şehir. [Pisa Üniversitesi](/universiteler/italya/pisa-universitesi) ve [Scuola Normale Superiore](/universiteler/italya/scuola-normale-superiore-pisa) bilimsel kimliği belirler. Floransa’ya trenle bir saatten az mesafededir; havalimanı şehrin içindedir.

## Roma ve Floransa: kültürün içinde okumak

### Roma

Başkent, öğrenciye her şeyi sunar ama mesafeler büyüktür. [Sapienza](/universiteler/italya/roma-sapienza-universitesi), [Tor Vergata](/universiteler/italya/roma-tor-vergata-universitesi), [Roma Tre](/universiteler/italya/roma-tre-universitesi) ve [LUISS](/universiteler/italya/luiss-guido-carli-universitesi) burada. Semt seçimi önemlidir; kampüse yakın bir oda, günde bir saatlik yolculuğu ortadan kaldırır.

### Floransa

Rönesansın kalbi, sanat, mimarlık ve tasarım öğrencileri için doğal bir laboratuvardır. [Floransa Üniversitesi](/universiteler/italya/floransa-universitesi) ve [Accademia Italiana](/universiteler/italya/accademia-italiana-floransa) gibi tasarım okulları buradadır. Turist yoğunluğu kira piyasasını zorlar; merkez yerine Campo di Marte ya da Novoli gibi semtler daha uygundur.

## Trento: yaşam kalitesinde zirve

Dağlarla çevrili, güvenli ve düzenli bir şehirdir. [Trento Üniversitesi](/universiteler/italya/trento-universitesi) bilgisayar bilimi, bilişsel bilimler ve sosyolojide tanınır. Öğrenci şehri olarak küçük ama kayak ve doğa sporları sevenler için idealdir. Bölgenin burs kurumu öğrencilere görece cömert destekler sunar.

## Güney ve Sicilya: en ekonomik seçenekler

### Napoli

Enerjisi yüksek, kalabalık ve sıcak bir şehir. [Napoli Federico II](/universiteler/italya/napoli-federico-ii-universitesi) dünyanın en eski devlet üniversitelerinden biridir. Yaşam maliyeti kuzeye göre belirgin şekilde düşüktür; mutfak kültürü tek başına bir sebep sayılabilir.

### Bari, Messina ve Palermo

[Bari Aldo Moro](/universiteler/italya/bari-aldo-moro-universitesi), [Messina](/universiteler/italya/messina-universitesi) ve [Palermo](/universiteler/italya/palermo-universitesi) üniversiteleri, İngilizce tıp programları nedeniyle Türk öğrencilerin radarındadır. Messina’da İngilizce tıp okuyan bir öğrencimiz, gelmeden önce kafasında soru işaretleri olduğunu ama şehri ve tarihi okulu beklediğinden çok daha güzel bulduğunu, kirasının Kuzey İtalya’nın yarısından az olduğunu, insanların yaklaşımını Türkiye’ye çok yakın bulduğunu anlatmıştı.

## Listeye girmeyen ama değerlendirilmesi gereken şehirler

On şehirle sınırlı kalmak zorunda değilsiniz. Daha sakin, daha ekonomik ya da belirli bir bölümde güçlü üniversiteler arıyorsanız şu şehirlere de bakmanızı öneririz:

- **Venedik:** [Ca’ Foscari](/universiteler/italya/ca-foscari-universitesi) ekonomi, işletme ve dillerde, [IUAV](/universiteler/italya/venedik-iuav-universitesi) mimarlık ve tasarımda öne çıkar. Ada üzerinde kira yüksektir; öğrencilerin çoğu Mestre’de oturur.
- **Pavia:** [Pavia Üniversitesi](/universiteler/italya/pavia-universitesi) ve kolej sistemiyle tanınan küçük bir üniversite kentidir. Milano’ya trenle yarım saat mesafededir; Milano’nun iş piyasasına yakın olup kirası daha düşüktür.
- **Siena:** [Siena Üniversitesi](/universiteler/italya/siena-universitesi), Toskana’nın ortaçağ dokusunda, sakin ve güvenli bir ortam sunar.
- **Parma ve Modena:** [Parma](/universiteler/italya/parma-universitesi) ve [Modena ve Reggio Emilia](/universiteler/italya/modena-ve-reggio-emilia-universitesi) üniversiteleri, Emilia-Romagna’nın yüksek yaşam kalitesini Bologna’dan daha uygun kiralarla birleştirir.
- **Trieste:** [Trieste Üniversitesi](/universiteler/italya/trieste-universitesi) ve araştırma kurumlarıyla bilim odaklı, denize kıyısı olan bir sınır şehridir.

Bu şehirlerin ortak avantajı, büyük merkezlere göre daha düşük kira ve daha kolay ev bulmadır. Dezavantajı ise yarı zamanlı iş ve staj seçeneklerinin daha sınırlı olmasıdır. Bölümünüz araştırma ağırlıklıysa ya da burs ve yurt olanaklarından yararlanmayı planlıyorsanız küçük şehirler bütçe açısından en akıllıca tercih olabilir. Bölgelere göre burs farkları için [bölgesel burs kurumları](/italyada-egitim/rehber/bolgesel-burs-kurumlari) rehberimize bakabilirsiniz.

## Şehirler bir bakışta

| Şehir | Öne çıkan üniversite | Karakter | Yaklaşık aylık bütçe |
|---|---|---|---|
| Milano | Politecnico, Bocconi | Kariyer, tasarım, hızlı tempo | 1.200–1.600 € |
| Roma | Sapienza | Başkent, büyük mesafeler | 1.000–1.400 € |
| Bologna | Bologna Üniversitesi | Klasik öğrenci kenti | 1.000–1.350 € |
| Floransa | Floransa Üniversitesi | Sanat ve tasarım | 950–1.300 € |
| Torino | Politecnico di Torino | Mühendislik, sakin | 850–1.150 € |
| Padova | Padova Üniversitesi | Bisiklet, öğrenci yoğun | 850–1.150 € |
| Pisa | Pisa Üniversitesi | Küçük, yürünebilir | 800–1.100 € |
| Trento | Trento Üniversitesi | Doğa, yüksek yaşam kalitesi | 850–1.150 € |
| Napoli | Federico II | Canlı, ekonomik | 750–1.050 € |
| Messina / Palermo | Messina, Palermo | Deniz, en ekonomik | 650–900 € |

Hangi şehrin bölümünüze ve bütçenize uygun olduğunu birlikte değerlendirmek için [iletişim](/iletisim) sayfamızdan bize ulaşabilirsiniz; tüm seçenekleri [İtalya üniversiteleri](/universiteler/italya) listemizde inceleyebilirsiniz.`,
    unis: ['milano-politeknik-universitesi', 'bologna-universitesi', 'padova-universitesi', 'torino-politeknik-universitesi', 'roma-sapienza-universitesi', 'pisa-universitesi', 'trento-universitesi', 'floransa-universitesi', 'napoli-federico-ii-universitesi', 'messina-universitesi', 'palermo-universitesi', 'milano-universitesi'],
    related: ['/italyada-egitim/rehber/yasam-maliyeti', '/italyada-egitim/rehber/milanoda-ogrenci-olmak', '/universiteler/italya', '/italyada-egitim/rehber/en-iyi-universiteler', '/italyada-egitim/hizmetler/konaklama'],
    faqs: [
      { q: 'İtalya’da öğrenciler için en iyi şehir hangisi?', a: 'Tek bir doğru cevap yok. Kariyer ve staj önceliğinizse Milano, klasik öğrenci yaşamı için Bologna, Padova ya da Pisa, bütçe önceliğinizse güney şehirleri öne çıkar.' },
      { q: 'İtalya’da en ucuz öğrenci şehri neresi?', a: 'Genel olarak Sicilya ve güney şehirleri en ekonomik olanlardır. Palermo, Messina ve Bari’de aylık yaklaşık 650–950 € ile yaşamak mümkündür.' },
      { q: 'Küçük bir şehirde okumak dezavantaj mı?', a: 'Çoğu zaman tersine avantajdır: kira daha düşük, kampüse yürüyerek ulaşılır ve İtalyanca daha hızlı öğrenilir. Staj ve iş fırsatları ise büyük şehirlere göre daha sınırlıdır.' },
      { q: 'Türkiye’ye doğrudan uçuş olan şehirler hangileri?', a: 'Milano, Roma, Bologna, Venedik ve Napoli gibi büyük havalimanlarına İstanbul’dan düzenli doğrudan uçuşlar bulunur. Diğer şehirler için sefer durumu mevsime ve havayoluna göre değişir; Padova’ya Venedik, Pisa’ya da Floransa üzerinden kolayca ulaşılır.' },
      { q: 'Güneyde okumak diplomanın değerini etkiler mi?', a: 'Hayır. İtalyan devlet üniversitelerinin diplomaları aynı ulusal sisteme bağlıdır ve AB genelinde tanınır. Farkı bölümün kalitesi, araştırma olanakları ve şehrin iş piyasası yaratır.' },
      { q: 'Şehir seçiminde Tampa nasıl yardımcı oluyor?', a: 'Bölümünüzü, bütçenizi ve hedeflerinizi birlikte değerlendirip uygun üniversite ve şehir listesini çıkarıyoruz; kabul sonrasında konaklama ve karşılama süreçlerinde de destek oluyoruz.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'milanoda-ogrenci-olmak',
    title: 'Milano’da Öğrenci Olmak: Semtler, Ulaşım, Konaklama ve Üniversiteler',
    seoTitle: 'Milano’da Öğrenci Olmak: Semtler, Ulaşım ve Yaşam Rehberi',
    description: 'Milano’da okumayı düşünenler için semt semt konaklama, ATM öğrenci abonmanı, üniversite kampüsleri, aylık bütçe ve kültürel yaşam üzerine pratik rehber.',
    lead: 'Milano, İtalya’da öğrenciye en çok fırsat sunan ama bütçeyi en çok zorlayan şehirdir. Hangi semtte oturacağınızı, ulaşımı ve kampüsleri önceden bilmek ilk yılınızı çok kolaylaştırır.',
    summary: 'Milano; Politecnico di Milano, Bocconi, Milano Üniversitesi, Bicocca ve Cattolica gibi kurumlarıyla İtalya’nın en büyük öğrenci merkezlerinden biridir. Paylaşımlı evde bir oda genellikle 650–950 €’dur. 27 yaş altı öğrenciler ATM toplu taşıma ağını aylık yaklaşık 22 € ya da yıllık yaklaşık 200 € ile kullanabilir.',
    facts: [
      { label: 'Başlıca üniversiteler', value: 'Politecnico, Bocconi, Statale, Bicocca, Cattolica' },
      { label: 'Paylaşımlı evde oda', value: 'Yaklaşık 650–950 € / ay' },
      { label: 'ATM 27 yaş altı abonman', value: 'Yaklaşık 22 € / ay, 200 € / yıl' },
      { label: 'Aylık toplam bütçe', value: 'Yaklaşık 1.200–1.600 €' },
      { label: 'Metro hattı', value: '5 hat (M1–M5)' },
    ],
    body: `## Neden Milano’da okumalı?

Milano, İtalya’nın ekonomik başkentidir. Uluslararası şirketlerin İtalya merkezleri, moda evleri, tasarım stüdyoları, bankalar ve teknoloji şirketleri burada toplanır. Öğrenci açısından bu, **staj ve iş bulma kolaylığı** demektir. Şehirde İngilizce program sayısı İtalya ortalamasının çok üzerindedir; uluslararası öğrenci topluluğu kalabalık olduğundan ilk aylardaki yabancılık hissi daha kısa sürer.

Bununla birlikte Milano bir “tatil şehri” değil, bir çalışma şehridir. Tempo hızlıdır, kira yüksektir ve hava kışın gri olabilir. Doğru beklentiyle gelen öğrenciler için ise İtalya’nın en dinamik ortamıdır.

## Milano’daki üniversiteler ve kampüsler

Milano’da devlet, özel ve sanat–tasarım kurumları bir arada bulunur:

- [Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi): Mühendislik ve mimarlık Leonardo (Città Studi) kampüsünde, tasarım ve bazı mühendislik programları Bovisa kampüsünde.
- [Milano Üniversitesi (La Statale)](/universiteler/italya/milano-universitesi): Merkezdeki tarihi binası beşeri bilimlere, Città Studi’deki binaları fen bilimlerine ev sahipliği yapar. Tıp eğitimi şehir hastanelerine yayılmıştır.
- [Bocconi](/universiteler/italya/bocconi-universitesi): İşletme, ekonomi ve hukuk alanında güneydeki Porta Romana–Navigli arasında kompakt bir kampüs.
- [Milano-Bicocca](/universiteler/italya/milano-bicocca-universitesi): Kuzeydoğuda, eski sanayi alanına kurulmuş modern bir kampüs.
- [Cattolica](/universiteler/italya/cattolica-universitesi): Sant’Ambrogio bazilikası yanında tarihi binalar.
- Sağlık alanında [Humanitas](/universiteler/italya/humanitas-universitesi) ve [Vita-Salute San Raffaele](/universiteler/italya/vita-salute-san-raffaele-universitesi); iletişimde [IULM](/universiteler/italya/iulm-universitesi); sanat ve tasarımda [NABA](/universiteler/italya/naba-universitesi), [Brera Akademisi](/universiteler/italya/brera-guzel-sanatlar-akademisi) ve [Istituto Marangoni](/universiteler/italya/istituto-marangoni); müzikte [Verdi Konservatuvarı](/universiteler/italya/milano-giuseppe-verdi-konservatuvari).

Kampüsünüzün yeri, oturacağınız semti belirlemenin ilk adımıdır.

## Öğrenciler hangi semtlerde oturur?

| Semt | Yakın olduğu kampüs | Karakter | Kira seviyesi |
|---|---|---|---|
| Città Studi / Lambrate | Politecnico Leonardo, Statale fen | Klasik öğrenci semti | Orta–yüksek |
| Bovisa / Dergano | Politecnico Bovisa | Gelişen, daha sakin | Orta |
| Bicocca / Greco | Milano-Bicocca | Modern, yeni binalar | Orta |
| Porta Romana / Navigli | Bocconi | Canlı, sosyal, gece hayatı | Yüksek |
| NoLo / Loreto | Merkeze ve Città Studi’ye yakın | Çok kültürlü, popülerleşen | Orta |
| Sesto San Giovanni | M1 ile merkeze bağlı | Şehir sınırının hemen dışında | Daha düşük |

Pratik ipucu: Metro hattının üzerinde, kampüse 20–30 dakika mesafedeki bir semt, kampüs dibindeki bir odadan çoğu zaman aylık 100–200 € daha ucuzdur.

## Ulaşım: ATM ile Milano

Milano’nun toplu taşımasını **ATM** işletir: beş metro hattı (M1–M5), tramvaylar ve otobüsler. M4 hattı Linate Havalimanı’nı şehir merkezine bağlar. Öğrenciler için en önemli bilgi:

- **27 yaş altı abonman:** Kentsel bölge için aylık yaklaşık 22 €, yıllık yaklaşık 200 €. Normal aylık abonman 39 € civarındadır.
- Abonman ATM uygulaması ya da ATM noktalarından alınan kişisel kartla kullanılır.
- Metro gece yarısı civarında kapanır; gece otobüsleri ve hafta sonu uzatılmış seferler vardır.
- Şehir düz olduğu için bisiklet ve paylaşımlı bisiklet (BikeMi) çok yaygındır.
- Malpensa Havalimanı’na Malpensa Express treniyle, Bergamo (Orio al Serio) havalimanına otobüslerle ulaşılır.

Varışta ulaşım kartı, telefon hattı ve banka hesabını tek seferde halletmek için [SIM kart, banka ve ulaşım](/italyada-egitim/hizmetler/sim-kart-banka-ulasim) desteğimizden yararlanabilirsiniz.

## Konaklama ve bütçe

Milano’da konaklama, öğrencinin en büyük gideridir:

- **DSU yurtları:** Politecnico, Statale ve Bicocca’nın bağlı olduğu bölgesel burs sistemiyle dağıtılır, yerler sınırlıdır. Bkz. [ISEE ve DSU bursu](/bilgi-bankasi/italya-dsu-bursu-isee).
- **Özel öğrenci rezidansları:** Ayda yaklaşık 800–1.200 €, faturalar genellikle dahildir.
- **Paylaşımlı ev:** Tek kişilik oda yaklaşık 650–950 €, iki kişilik odada yatak 450–600 €.

Market, yemek, ulaşım ve kişisel giderlerle birlikte aylık toplam 1.200–1.600 € gerçekçi bir bütçedir. Diğer şehirlerle karşılaştırma için [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberimize bakın. Ev aramaya kabul mektubu gelir gelmez başlamanızı öneririz; eylül ayında talep çok yüksektir. [Konaklama desteğimiz](/italyada-egitim/hizmetler/konaklama) bu süreci hızlandırır.

Kış aylarında Milano gri ve sisli olabilir; buna karşılık bahar ve sonbahar, şehrin parklarında ve kanal kenarlarında öğrenci yaşamının en canlı olduğu dönemlerdir. Şehir merkezinin kompakt yapısı sayesinde Duomo, Brera ve Navigli gibi bölgeler arasında yürüyerek dolaşmak mümkündür; bu da ulaşım masrafını azaltır.

## Staj ve yarı zamanlı iş fırsatları

Milano’nun en büyük artısı, öğrencilik sırasında iş dünyasıyla kurulan bağdır. Uluslararası danışmanlık firmaları, bankalar, moda evleri, reklam ajansları ve teknoloji şirketleri her dönem stajyer arar. Politecnico ve Bocconi gibi üniversitelerin kariyer ofisleri yıl boyunca şirket tanıtım günleri ve kariyer fuarları düzenler.

Yarı zamanlı işlerde ise İngilizce konuşulan kafe ve mağaza zincirleri, fuar ve etkinlik görevliliği (özellikle Fiera Milano Rho’daki büyük fuarlarda) ve özel ders öne çıkar. Öğrenci oturum izniyle haftada en fazla 20 saat çalışılabildiğini unutmamak gerekir; ayrıntılar [öğrenciyken çalışma](/italyada-egitim/rehber/ogrenciyken-calisma) rehberimizde. Mezuniyet sonrası Milano’da kalmak isteyenler için iş arama izni ve çalışma iznine geçişi [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) yazımızda anlattık.

## Kültür ve öğrenci yaşamı

Milano’yu öğrenci gözüyle keşfetmek pahalı olmak zorunda değil:

- **Müzeler:** Devlete ait müzeler ve sitler (ör. Pinacoteca di Brera) her ayın ilk pazarı ücretsizdir. Belediye müzelerinde belirli günlerde ücretsiz giriş vardır.
- **Aperitivo:** Navigli ve Isola’da bir içecekle birlikte atıştırmalık sunan aperitivo, öğrencilerin klasik buluşma biçimidir.
- **Tasarım Haftası (Salone del Mobile):** Her nisan şehir bir sergi alanına dönüşür; tasarım ve mimarlık öğrencileri için gönüllülük ve staj fırsatları doğar.
- **Moda Haftaları:** Moda öğrencileri için ağ kurma imkânıdır.
- **Opera ve konser:** La Scala gençlere yönelik indirimli biletler sunar.
- **Yeşil alanlar:** Parco Sempione, Biblioteca degli Alberi ve Idroscalo hafta sonu nefes aldırır.
- **Hafta sonu kaçamakları:** Como Gölü ve Bergamo trenle bir saat civarındadır.

## Milano’da ilk haftanız için kontrol listesi

1. Oturum izni başvurusunu varıştan sonraki 8 iş günü içinde postaneden yapın; bkz. [oturum izni](/italyada-egitim/hizmetler/oturum-izni).
2. Codice fiscale’nizi alın ve banka hesabını açın.
3. ATM 27 yaş altı abonmanını çıkarın.
4. Üniversitenin uluslararası öğrenci ofisine kaydınızı tamamlayın.
5. Sağlık güvencenizi netleştirin: SSN kaydı ya da özel sigorta.
6. İtalyanca kursuna yazılın; üniversitelerin çoğu ücretsiz ya da indirimli ders sunar. Kısa süreli program arayanlar için [Milano dil okulları](/yurtdisi-dil-okullari/italya/milano-dil-okullari) sayfamız da var.

Milano’ya varışta havalimanından konaklamaya kadar eşlik eden [karşılama hizmetimiz](/italyada-egitim/hizmetler/karsilama) ilk günleri stressiz hale getirir.`,
    unis: ['milano-politeknik-universitesi', 'bocconi-universitesi', 'milano-universitesi', 'milano-bicocca-universitesi', 'cattolica-universitesi', 'humanitas-universitesi', 'vita-salute-san-raffaele-universitesi', 'iulm-universitesi', 'naba-universitesi', 'istituto-marangoni', 'brera-guzel-sanatlar-akademisi', 'domus-academy'],
    related: ['/italyada-egitim/rehber/ogrenci-sehirleri', '/italyada-egitim/rehber/yasam-maliyeti', '/italyada-egitim/hizmetler/konaklama', '/yurtdisi-dil-okullari/italya/milano-dil-okullari', '/italyada-egitim/hizmetler/karsilama'],
    faqs: [
      { q: 'Milano’da öğrenci olarak aylık ne kadar harcanır?', a: 'Paylaşımlı evde tek kişilik oda dahil aylık 1.200–1.600 € gerçekçi bir bütçedir. DSU yurdunda kalan ve mensada yemek yiyen öğrenciler bunun altında kalabilir.' },
      { q: 'Milano’da öğrenciler için toplu taşıma ne kadar?', a: 'ATM’nin 27 yaş altı abonmanı kentsel bölge için aylık yaklaşık 22 €, yıllık yaklaşık 200 €’dur. Tarifeler değişebileceği için ATM’nin güncel listesini kontrol etmek gerekir.' },
      { q: 'Politecnico öğrencileri hangi semtte oturmalı?', a: 'Leonardo kampüsü için Città Studi, Lambrate ve NoLo; Bovisa kampüsü için Bovisa, Dergano ve Affori pratiktir. Metro hattı üzerinde biraz uzak bir semt kirayı belirgin şekilde düşürür.' },
      { q: 'Milano güvenli bir şehir mi?', a: 'Genel olarak güvenlidir. Büyük şehirlerde olduğu gibi kalabalık metro ve istasyonlarda yankesiciliğe karşı dikkatli olmak, gece geç saatlerde iyi aydınlatılmış güzergâhları tercih etmek yeterlidir.' },
      { q: 'Milano’da İtalyanca bilmeden yaşanır mı?', a: 'Üniversite ve günlük yaşamın önemli kısmı İngilizceyle yürür. Ancak bürokrasi, ev kiralama ve yarı zamanlı iş için temel İtalyanca büyük avantaj sağlar.' },
      { q: 'Milano’da yurt bulmak zor mu?', a: 'DSU yurtlarında yer sınırlıdır ve burs başvurusuna bağlıdır. Özel rezidanslarda da eylül öncesi doluluk yüksektir; kabul mektubunu alır almaz başvurmak gerekir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'mezuniyet-sonrasi-kariyer',
    title: 'İtalya’da Mezuniyet Sonrası Kariyer: İş Arama İzni, Çalışma İzni ve Maaşlar',
    seoTitle: 'İtalya’da Mezuniyet Sonrası İş: İzin, Mavi Kart ve Maaşlar',
    description: 'İtalya’da mezun olduktan sonra 9–12 aylık iş arama izni, çalışma iznine geçiş, AB Mavi Kart, öne çıkan sektörler ve yaklaşık başlangıç maaşları.',
    lead: 'İtalya’da derece alan AB dışı öğrenciler mezuniyetten sonra ülkeyi hemen terk etmek zorunda değildir. İş arama izni ve kota dışı çalışma iznine geçiş, İtalya’da kariyer kurmak isteyenlere önemli bir kapı açar.',
    summary: 'İtalya’da lisans, yüksek lisans, doktora ya da master derecesi alan AB dışı mezunlar, öğrenci oturum izni sona ermeden başvurarak 9 ile 12 ay arası geçerli bir iş arama ya da girişim izni alabilir. İş bulunduğunda izin, şartlar sağlanırsa çalışma iznine dönüştürülür. Nitelikli işler için AB Mavi Kart da bir seçenektir.',
    facts: [
      { label: 'İş arama izni', value: '9–12 ay (permesso per ricerca lavoro)' },
      { label: 'Başvuru zamanı', value: 'Öğrenci izni sona ermeden' },
      { label: 'Çalışma iznine geçiş', value: 'İtalya’da derece sonrası genellikle kota dışı' },
      { label: 'AB Mavi Kart maaş eşiği', value: 'Yıllık brüt yaklaşık 36.000 € (her yıl güncellenir)' },
      { label: 'Güçlü sektörler', value: 'Mühendislik, BT, finans, moda-tasarım, sağlık' },
    ],
    body: `## İtalya’da mezun olduktan sonra kalabilir miyim?

Evet. İtalya, Avrupa Birliğinin öğrenci ve araştırmacılara ilişkin 2016/801 sayılı direktifini iç hukukuna aktararak mezunlara bir **iş arama ya da girişim izni** tanıdı. Göçmenlik Kanununun (Testo Unico Immigrazione) 39-bis.1 maddesinde düzenlenen bu izin, halk arasında hâlâ eski adıyla **permesso per attesa occupazione** olarak da anılır.

Bu imkân, İtalya’da okumanın en önemli avantajlarından biridir: Mezun, derecesini aldığı ülkede iş aramak için yasal olarak zaman kazanır ve iş bulduğunda iznini çalışma iznine çevirebilir.

## İş arama izni (permesso per ricerca lavoro): şartlar ve süre

İzin, öğrenci oturum izni sona erdiğinde aşağıdaki derecelerden birini İtalya’da almış olanlara verilir:

- Laurea (lisans), laurea magistrale ya da tek döngülü yüksek lisans
- Dottorato di ricerca (doktora)
- Birinci ya da ikinci düzey master (master universitario)
- Bunlara denk sayılan yükseköğretim ve sanat–müzik (AFAM) diplomaları

Temel kurallar:

| Konu | Uygulama |
|---|---|
| Süre | En az 9, en fazla 12 ay |
| Başvuru zamanı | Öğrenci oturum izni sona ermeden, Questura’ya posta kitiyle |
| Amaç | Bölümle uyumlu iş aramak ya da şirket kurmak |
| Ek şart | İstihdam merkezine (Centro per l’impiego) iş aramaya hazır olduğunu beyan |
| Sağlık güvencesi | Geçerli sağlık sigortası ya da SSN kaydı |
| Sonrası | İş bulunursa çalışma iznine dönüşüm |

Bu izinle, iş arama süresinde bulunan işlerde çalışmaya başlanabilir. Başvuru dosyasının, mezuniyet belgesi ve sigortayla birlikte zamanında hazırlanması kritik önemdedir; süre kaçırılırsa bu yol kapanabilir. Mevzuat zaman zaman güncellendiği için başvuru öncesinde Questura’nın güncel listesini kontrol etmenizi öneririz.

## Çalışma iznine geçiş

İş arama izni ya da öğrenci izni, bir iş teklifiyle **çalışma iznine** dönüştürülebilir:

- **Bağımlı çalışma (lavoro subordinato):** İşverenin iş sözleşmesi teklifiyle yapılır. İtalya’da derece almış öğrenciler için bu dönüşüm genellikle yıllık göçmen kotalarından (decreto flussi) bağımsız, yani **kota dışı** yapılabilir. Mezuniyetten önce yapılan dönüşümler ise kotaya tabi olabilir.
- **Serbest çalışma (lavoro autonomo):** Şirket kurmak ya da serbest meslek için yapılır; gelir ve mesleki şartlar aranır. Bkz. [İtalya’da partita IVA](/italyada-egitim/rehber/partita-iva).
- **Araştırmacı statüsü:** Doktora sonrası araştırma pozisyonları için ayrı bir izin türü vardır; ayrıntılar [doktora rehberimizde](/italyada-egitim/rehber/doktora).

Dönüşüm başvuruları da posta kiti ve Sportello Unico per l’Immigrazione aracılığıyla yürür. [Oturum izni](/bilgi-bankasi/permesso-di-soggiorno) süreçleri hakkında genel bilgiyi kavram sayfamızda bulabilirsiniz.

## AB Mavi Kart (Carta Blu UE)

Yüksek nitelikli işler için **AB Mavi Kart**, standart çalışma iznine güçlü bir alternatiftir. İtalya, 2021/1883 sayılı yeni Mavi Kart direktifini 2023’te uygulamaya koydu. Temel özellikler:

- Yükseköğretim derecesi ve en az 6 aylık iş sözleşmesi gerekir.
- Brüt yıllık maaş, ulusal ortalama brüt ücrete bağlı olarak belirlenen eşiğin üzerinde olmalıdır. Bu eşik son güncellemelerde **yaklaşık 36.000 €** düzeyindedir ve her yıl yenilenir.
- Kota dışındadır ve aile birleşimi kolaylıkları sağlar.
- Belirli bir süre sonra başka AB ülkelerine geçişte kolaylık tanır.

Milano’daki mühendislik, BT ve finans pozisyonlarında başlangıç maaşları çoğu zaman bu eşiğe yaklaşır ya da üzerine çıkar; küçük şehirlerde ve genç mezun pozisyonlarında ise standart çalışma izni daha gerçekçidir.

## Hangi sektörlerde iş bulunur?

İtalya’da AB dışı mezunların en fazla iş bulduğu alanlar:

- **Mühendislik:** Makine, otomotiv, enerji, inşaat ve endüstri mühendisliği. Torino ve Milano çevresindeki sanayi kuşağı en büyük işverendir.
- **Bilgi teknolojileri:** Yazılım geliştirme, veri analizi, siber güvenlik. İngilizce çalışma ortamı en yaygın sektördür; bkz. [bilgisayar mühendisliği](/italyada-egitim/bolumler/bilgisayar-muhendisligi).
- **Finans ve danışmanlık:** Milano’da bankalar, denetim ve strateji danışmanlığı firmaları.
- **Moda, tasarım ve mimarlık:** Milano ve Floransa’da; giriş maaşları düşük ama portfolyo değeri yüksek. Bkz. [moda ve tasarım](/italyada-egitim/bolumler/moda-ve-tasarim).
- **Sağlık:** Hemşirelik başta olmak üzere sağlık personeli açığı belirgindir; ancak İtalyanca ve mesleki kayıt şarttır.
- **Turizm ve gastronomi:** Sezonluk ama geniş bir iş piyasası.

## Maaş aralıkları

İtalya’da maaşlar genellikle brüt yıllık (RAL, retribuzione annua lorda) olarak konuşulur. Aşağıdaki aralıklar, sektör raporları ve iş ilanlarından derlenen **yaklaşık** giriş seviyesi değerlerdir; şehir, şirket büyüklüğü ve dil becerisine göre değişir.

| Alan | Yeni mezun brüt yıllık | Not |
|---|---|---|
| Yazılım ve veri | 28.000–38.000 € | Milano’da üst banda yakın |
| Mühendislik | 28.000–36.000 € | Politeknik mezunları avantajlı |
| Finans ve danışmanlık | 30.000–42.000 € | Büyük firmalarda daha yüksek |
| Pazarlama ve satış | 24.000–32.000 € | Prim sistemi yaygın |
| Mimarlık ve tasarım | 20.000–28.000 € | Stajla başlamak sık görülür |
| Hemşirelik | 24.000–30.000 € | Toplu sözleşmeye bağlı |

Brüt maaştan sosyal güvenlik primi ve gelir vergisi kesildiğinde net tutar, maaş düzeyine göre yaklaşık yüzde 70–75 civarındadır. Çoğu toplu sözleşmede yıllık 13. maaş bulunur; ticaret gibi bazı sektörlerde 14. maaş da ödenir.

## Türkiye’ye dönmeyi düşünenler için

İtalya’da aldığınız diploma, Türkiye’de çalışmak için de güçlü bir referanstır. Türkiye’ye dönüşte dikkat edilecekler:

- **YÖK denkliği:** Kamu sektörü ve düzenlenmiş meslekler (mühendislik odası kaydı, sağlık meslekleri, öğretmenlik vb.) için diplomanın YÖK denkliği gerekir. Süreç için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) sayfamıza bakın.
- **Belgeler:** Diploma, transkript (diploma supplement dahil) ve ders içeriklerinin apostilli ve tercümeli kopyalarını İtalya’dan ayrılmadan hazırlamak işi kolaylaştırır.
- **İtalyan şirketlerinin Türkiye bağlantıları:** Otomotiv, makine, enerji ve moda sektöründe Türkiye’de faaliyet gösteren İtalyan şirketleri, iki dili ve iki kültürü bilen mezunları özellikle tercih eder.

## Kariyere öğrenciyken hazırlanmak

- **Zorunlu stajı stratejik seçin:** Stajyerlerin önemli kısmı aynı şirkette işe başlar.
- **İtalyanca öğrenin:** B2 seviyesi, iş piyasasında seçenekleri belirgin biçimde genişletir. [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sertifikaları CV’de güçlü bir sinyaldir.
- **Kariyer ofislerini kullanın:** Politecnico, Bocconi ve büyük devlet üniversitelerinin kariyer günleri ve iş portalları çok etkilidir.
- **Mezuniyet tarihini izin süresine göre planlayın:** Öğrenci izni bitmeden iş arama iznine başvurmayı unutmayın.

Bölüm seçerken kariyer hedefini baştan düşünmek isteyenler [İtalya’da bölümler](/italyada-egitim/bolumler) sayfamızdaki rehberlere göz atabilir; yüksek lisansla devam etmek isteyenler için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) seçeneklerini derledik.`,
    unis: ['milano-politeknik-universitesi', 'torino-politeknik-universitesi', 'bocconi-universitesi', 'bologna-universitesi', 'padova-universitesi', 'roma-sapienza-universitesi'],
    related: ['/bilgi-bankasi/permesso-di-soggiorno', '/italyada-egitim/rehber/partita-iva', '/italyada-egitim/rehber/ogrenciyken-calisma', '/yurtdisi-yuksek-lisans/italya', '/italyada-egitim/rehber/yuksek-lisans-derece-turleri'],
    faqs: [
      { q: 'İtalya’da mezun olduktan sonra iş aramak için ne kadar kalabilirim?', a: 'İtalya’da derece alan AB dışı mezunlar, öğrenci oturum izni sona ermeden başvurarak en az 9, en fazla 12 ay geçerli iş arama ya da girişim izni alabilir.' },
      { q: 'Permesso per attesa occupazione ile ricerca lavoro aynı şey mi?', a: 'Halk arasında hâlâ attesa occupazione denir; mezunlara yönelik güncel düzenleme Göçmenlik Kanununun 39-bis.1 maddesindeki iş arama ya da girişim iznidir. Pratikte aynı amaca hizmet eder.' },
      { q: 'Mezuniyet sonrası çalışma iznine geçiş kotaya tabi mi?', a: 'İtalya’da derece almış öğrencilerin bağımlı çalışma iznine geçişi genellikle yıllık kotalardan bağımsız yapılır. Mezuniyetten önceki dönüşümler kotaya tabi olabilir.' },
      { q: 'İtalya’da AB Mavi Kart için maaş eşiği ne kadar?', a: 'Eşik ulusal ortalama brüt ücrete bağlıdır ve her yıl güncellenir; son güncellemelerde yıllık brüt yaklaşık 36.000 € düzeyindedir. Başvuru öncesinde güncel tutar kontrol edilmelidir.' },
      { q: 'İtalya’da yeni mezun maaşları ne kadar?', a: 'Alanına göre değişir: yazılım ve mühendislikte yaklaşık 28.000–38.000 €, finans ve danışmanlıkta 30.000–42.000 €, tasarım ve mimarlıkta 20.000–28.000 € brüt yıllık başlangıç maaşları yaygındır.' },
      { q: 'İtalyanca bilmeden iş bulunur mu?', a: 'BT, araştırma ve bazı uluslararası şirketlerde İngilizce yeterli olabilir. Ancak çoğu sektörde en az B1–B2 İtalyanca beklenir ve dil bilgisi iş seçeneklerini belirgin biçimde artırır.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'partita-iva',
    title: 'İtalya’da Partita IVA: Serbest Çalışma, Regime Forfettario ve Öğrenciler',
    seoTitle: 'İtalya’da Partita IVA Almak: Forfettario ve Öğrenci İzni',
    description: 'İtalya’da partita IVA nedir, nasıl açılır? Regime forfettario vergi oranları, sosyal güvenlik primi ve öğrenci oturum izniyle serbest çalışmanın sınırları.',
    lead: 'Partita IVA, İtalya’da serbest çalışmanın ve şirket kurmanın anahtarıdır. Ancak AB dışı öğrenciler için asıl soru “nasıl açılır?” değil, “oturum iznim buna izin veriyor mu?” sorusudur.',
    summary: 'Partita IVA, İtalya’da serbest meslek ya da ticari faaliyet için alınan 11 haneli KDV numarasıdır. Yıllık geliri 85.000 €’yu aşmayanlar regime forfettario ile yüzde 15, ilk beş yıl şartlar sağlanırsa yüzde 5 vergi öder. Öğrenci oturum izni serbest çalışmaya doğrudan izin vermez; önce serbest çalışma iznine dönüşüm gerekir.',
    facts: [
      { label: 'Nedir?', value: '11 haneli KDV ve faaliyet numarası' },
      { label: 'Açılış', value: 'Agenzia delle Entrate, ücretsiz' },
      { label: 'Regime forfettario sınırı', value: 'Yıllık 85.000 € gelir' },
      { label: 'Vergi oranı', value: 'Yüzde 15; yeni faaliyette ilk 5 yıl yüzde 5' },
      { label: 'Öğrenci izniyle', value: 'Doğrudan serbest çalışma yapılamaz' },
    ],
    body: `## Partita IVA nedir?

**Partita IVA**, İtalya’da kendi hesabına çalışan herkesin almak zorunda olduğu, 11 haneden oluşan KDV ve faaliyet numarasıdır. Serbest çalışan bir yazılımcı, grafik tasarımcı, çevirmen, fotoğrafçı, danışman ya da küçük bir işletme sahibi faturasını bu numarayla keser.

Partita IVA ile **codice fiscale** farklı şeylerdir. Codice fiscale herkesin sahip olduğu kişisel vergi kodudur; partita IVA ise yalnızca bir ekonomik faaliyet yürütenlere verilir. Codice fiscale hakkında ayrıntıyı [codice fiscale nedir](/bilgi-bankasi/codice-fiscale-nedir) sayfamızda bulabilirsiniz.

## Öğrenci oturum izniyle partita IVA açılabilir mi?

Bu yazının en önemli bölümü budur. İtalya’da AB dışı öğrencilerin taşıdığı **öğrenim amaçlı oturum izni**, haftada en fazla 20 saat ve yılda 1.040 saati aşmayan **bağımlı (ücretli) çalışmaya** izin verir. Serbest çalışma, yani partita IVA ile müşteriye fatura keserek düzenli faaliyet yürütmek, öğrenci izninin kapsamında değildir.

Bu nedenle:

- Öğrenci iznindeyken partita IVA açıp serbest çalışmaya başlamak, oturum izninin yenilenmesinde ciddi sorun yaratabilir.
- Serbest çalışmak isteyen öğrencinin, iznini **lavoro autonomo** (serbest çalışma) iznine dönüştürmesi gerekir. Prefektörlüklerin uygulama rehberlerine göre partita IVA, izin verilmeden önce de alınabilir; ancak faaliyete izin çıkmadan başlanamaz.
- Mezuniyetten önceki dönüşümler yıllık kotalara (decreto flussi) tabi olabilir. İtalya’da lisans ya da lisansüstü derece aldıktan sonra yapılan dönüşüm ise üniversitelerin ve Sportello Unico’nun bilgilendirmelerine göre genellikle kota dışında yürür.
- Serbest çalışma izni için gelir yeterliliği, faaliyete özgü mesleki şartlar ve bazı durumlarda Ticaret Odası (Camera di Commercio) belgeleri istenir.
- Tek seferlik küçük işler için kullanılan ara sıra hizmet (prestazione occasionale) partita IVA gerektirmez; ancak öğrenci izniyle kullanılabilirliği yoruma açıktır ve süreklilik kazanırsa partita IVA zorunlu hale gelir.

Kısacası, öğrencilikte güvenli yol bordrolu yarı zamanlı iştir; bkz. [öğrenciyken çalışma](/italyada-egitim/rehber/ogrenciyken-calisma). Partita IVA, çoğu öğrenci için mezuniyet sonrasının bir seçeneğidir.

## Partita IVA nasıl açılır?

Oturum izni durumunuz serbest çalışmaya uygunsa açılış işlemi görece basittir:

1. **Faaliyet kodunu (ATECO) belirleyin:** Yapacağınız işi tanımlayan koddur ve vergi hesaplamasını doğrudan etkiler.
2. **Vergi rejimini seçin:** Küçük işletme ve serbest meslek sahiplerinin çoğu regime forfettario’yu tercih eder.
3. **Başvuruyu yapın:** Agenzia delle Entrate’ye faaliyet başlangıç bildirimi (bireyler için AA9 formu) verilir. İşlem ücretsizdir; çevrim içi ya da bir muhasebeci (commercialista) aracılığıyla yapılabilir.
4. **Sosyal güvenlik kaydı:** Faaliyete göre INPS’in serbest meslek fonu (gestione separata) ya da esnaf ve tüccar fonlarına kayıt yapılır. Bazı meslekler kendi mesleki fonlarına bağlıdır.
5. **Ticari faaliyetlerde Ticaret Odası kaydı:** Esnaf ve tüccarlar için gereklidir; serbest meslek sahipleri çoğunlukla muaftır.
6. **Elektronik fatura:** 2024’ten itibaren forfettario rejimindekiler dahil tüm partita IVA sahipleri e-fatura kesmek zorundadır.

## Regime forfettario: vergi oranları ve şartlar

Regime forfettario, küçük ölçekli faaliyetler için basitleştirilmiş bir vergi rejimidir:

| Konu | Kural |
|---|---|
| Gelir sınırı | Yıllık 85.000 € (aşılırsa ertesi yıl normal rejime geçilir) |
| Vergi oranı | Yüzde 15 yerine geçen tek vergi (imposta sostitutiva) |
| Yeni faaliyet indirimi | Şartlar sağlanırsa ilk 5 yıl yüzde 5 |
| Vergi matrahı | Gelir × faaliyet koduna göre kârlılık katsayısı |
| KDV | Faturaya KDV eklenmez |
| Gider düşme | Gerçek giderler düşülmez, katsayı bunun yerine geçer |

**Kârlılık katsayısı** rejimin kalbidir. Örneğin birçok mesleki, bilimsel ve teknik hizmette katsayı yüzde 78’dir. Yani 30.000 € gelir elde eden bir serbest çalışan için vergi matrahı 23.400 € kabul edilir; sosyal güvenlik primleri bu matrahtan düşüldükten sonra yüzde 5 ya da yüzde 15 vergi uygulanır.

Rejimden yararlanamayanlar arasında, aynı yıl belirli bir tutarın üzerinde ücretli geliri olanlar ve son iki yılda çalıştığı işverene ağırlıklı olarak fatura kesenler sayılabilir. Sınırlar bütçe kanunlarıyla güncellendiği için açılış öncesinde bir muhasebeciyle teyit etmek gerekir.

## Sosyal güvenlik primi ve gerçek maliyet

Vergi oranı düşük görünse de asıl maliyet çoğu zaman sosyal güvenlik primidir:

- **Gestione separata:** Kendi mesleki fonu olmayan serbest meslek sahipleri (ör. yazılım danışmanı, tasarımcı) vergi matrahı üzerinden yaklaşık yüzde 26 prim öder.
- **Esnaf ve tüccar fonları:** Gelirden bağımsız sabit bir asgari prim ve eşik üstü yüzdelik kısım vardır. Forfettario rejimindekiler belirli şartlarda indirim talep edebilir.
- **Muhasebeci ücreti:** Yıllık birkaç yüz ile bin euro arasında değişir; basit rejimde bile beyannameler için profesyonel destek yaygındır.

Basit bir hesapla, forfettario rejiminde yüzde 5 vergi ödeyen bir serbest meslek sahibinin toplam vergi ve prim yükü, brüt gelirin yaklaşık dörtte biri civarında olabilir.

Not: Bu yazıdaki oran ve sınırlar 2026 sonu itibarıyla yürürlükte olan kurallara dayanır. İtalya’da vergi rejimi her yıl bütçe kanunuyla güncellenebildiği için faaliyete başlamadan önce güncel durumu bir muhasebeciyle teyit etmenizi öneririz.

## Sık yapılan hatalar

Türkiye’den gelen genç profesyonellerin partita IVA sürecinde en sık düştüğü hatalar şunlardır:

- **İzin türünü kontrol etmeden faaliyete başlamak:** Partita IVA numarası almak, serbest çalışma hakkı doğurmaz. Belirleyici olan oturum izninin türüdür.
- **Yanlış ATECO kodu seçmek:** Kod, kârlılık katsayısını ve bağlı olunacak sosyal güvenlik fonunu belirler. Yanlış kod, yüksek vergi ya da prim farkı olarak geri döner.
- **Prim ödemelerini hesaba katmamak:** Yüzde 5’lik vergiye odaklanıp sosyal güvenlik primini bütçeye eklememek, yılın ortasında nakit sıkıntısına yol açar.
- **Türkiye’deki müşterilere fatura keserken vergi kurallarını atlamak:** Yurt dışına hizmet faturalarında e-fatura ve bildirim kuralları farklıdır; muhasebeciyle netleştirilmelidir.
- **Avans vergi ödemelerini unutmak:** İkinci yıldan itibaren cari yıl için peşin vergi (acconto) ödenir; ilk yıl biriken yük şaşırtıcı olabilir.

## Mezuniyet sonrası serbest çalışma yolu

İtalya’da mezun olduktan sonra serbest çalışmayı düşünenler için tipik yol şöyledir:

1. Öğrenci izni sona ermeden 9–12 aylık iş arama ya da girişim iznine başvurmak (bkz. [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer)).
2. Faaliyet planını, müşteri ve gelir öngörüsünü hazırlamak.
3. Gerekli belgelerle izni lavoro autonomo iznine dönüştürmek.
4. Partita IVA’yı açıp forfettario rejiminde faaliyete başlamak.

Oturum izni dönüşümleri ayrıntılı ve belgeye dayalı süreçlerdir. [Oturum izni](/italyada-egitim/hizmetler/oturum-izni) aşamalarında öğrencilerimize rehberlik ediyor, vergi ve sosyal güvenlik kurgusu için ise bir İtalyan muhasebeciyle çalışmalarını öneriyoruz.`,
    related: ['/italyada-egitim/rehber/ogrenciyken-calisma', '/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer', '/bilgi-bankasi/permesso-di-soggiorno', '/bilgi-bankasi/codice-fiscale-nedir', '/italyada-egitim/hizmetler/oturum-izni'],
    faqs: [
      { q: 'Partita IVA ile codice fiscale aynı şey mi?', a: 'Hayır. Codice fiscale herkesin sahip olduğu kişisel vergi kodudur. Partita IVA ise serbest meslek ya da ticari faaliyet yürütenlere verilen 11 haneli KDV ve faaliyet numarasıdır.' },
      { q: 'Öğrenci oturum izniyle partita IVA açabilir miyim?', a: 'Öğrenci izni yalnızca sınırlı saatte bağımlı çalışmaya izin verir. Partita IVA ile serbest çalışmak için iznin lavoro autonomo iznine dönüştürülmesi gerekir; izin çıkmadan faaliyete başlanamaz.' },
      { q: 'Regime forfettario’da vergi oranı nedir?', a: 'Genel oran yüzde 15’tir. Yeni başlayan faaliyetlerde şartlar sağlanırsa ilk beş yıl yüzde 5 uygulanır. Vergi, gelirin faaliyet koduna göre belirlenen kârlılık katsayısıyla çarpılmasıyla bulunan matraha uygulanır.' },
      { q: 'Regime forfettario için gelir sınırı ne kadar?', a: 'Yıllık 85.000 €’dur. Bu tutar aşılırsa ertesi yıl normal vergi rejimine geçilir; belirli bir üst sınır aşılırsa geçiş aynı yıl içinde gerçekleşir.' },
      { q: 'Partita IVA açmak ücretli mi?', a: 'Agenzia delle Entrate’de açılış ücretsizdir. Ancak sosyal güvenlik primleri, varsa Ticaret Odası harcı ve muhasebeci ücreti gibi süregelen maliyetler vardır.' },
      { q: 'Mezun olduktan sonra serbest çalışabilir miyim?', a: 'Evet. İtalya’da derece aldıktan sonra öğrenci ya da iş arama izni, gerekli şartlar sağlanırsa serbest çalışma iznine dönüştürülebilir ve bu dönüşüm genellikle kota dışında yapılır.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'tipta-uzmanlik',
    title: 'İtalya’da Tıpta Uzmanlık Eğitimi: SSM Sınavı, Şartlar ve Türkiye’de Denklik',
    seoTitle: 'İtalya’da Tıpta Uzmanlık: SSM Sınavı, Şartlar ve Denklik',
    description: 'İtalya’da tıpta uzmanlık (specializzazione) nasıl yapılır? Ulusal SSM sınavı, AB dışı hekimler için şartlar, uzmanlık maaşı ve Türkiye’de TUS ve denklik.',
    lead: 'İtalya’da tıp okuyan Türk öğrencilerin en çok sorduğu konu, mezuniyetten sonra uzmanlığı nerede ve nasıl yapacaklarıdır. İtalya’da uzmanlık ulusal bir sınavla, ücretli bir eğitim sözleşmesiyle yürür.',
    summary: 'İtalya’da tıpta uzmanlık, üniversitelere bağlı uzmanlık okullarında (scuole di specializzazione) 3–5 yıl süren ücretli bir eğitimdir. Giriş, Üniversite ve Araştırma Bakanlığının (MUR) her yıl düzenlediği ulusal SSM sınavıyla olur. AB dışı hekimler İtalya’da yasal olarak ikamet ediyorlarsa katılabilir; İtalya dışında mezun olanlardan diploma tanınması ve C1 İtalyanca istenir.',
    facts: [
      { label: 'Eğitim süresi', value: 'Branşa göre 3–5 yıl' },
      { label: 'Giriş', value: 'Ulusal SSM sınavı (MUR)' },
      { label: 'Sınav formatı (2026)', value: '140 soru, 210 dakika' },
      { label: 'Uzmanlık sözleşmesi', value: 'Brüt yıllık yaklaşık 25.000–26.000 €' },
      { label: 'Sınav dönemi', value: 'Son yıllarda genellikle yaz ayları' },
    ],
    body: `## İtalya’da tıpta uzmanlık nasıl işler?

İtalya’da tıpta uzmanlık eğitimi, tıp fakültelerine bağlı **uzmanlık okullarında** (scuole di specializzazione di area sanitaria) verilir. Uzmanlık öğrencisine **specializzando** denir. Eğitim, üniversite hastanesi ve ona bağlı hastanelerden oluşan bir eğitim ağında yürür.

Türkiye’deki asistanlık sistemine benzer şekilde uzmanlık öğrencisi hem eğitim görür hem çalışır ve bunun karşılığında **uzmanlık eğitim sözleşmesi** (contratto di formazione specialistica) ile ücret alır. Brüt yıllık ücret ilk iki yıl için yaklaşık 25.000 €, sonraki yıllar için yaklaşık 26.000 € düzeyindedir. Bu tutarın artırılması İtalya’da sık tartışılan bir konudur; güncel tutar her yıl ilanla birlikte kontrol edilmelidir.

Branşlara göre süreler kabaca şöyledir:

| Branş grubu | Süre | Örnek |
|---|---|---|
| Dahili branşlar | 4–5 yıl | İç hastalıkları, kardiyoloji, nöroloji |
| Cerrahi branşlar | 5 yıl | Genel cerrahi, ortopedi, beyin cerrahisi |
| Tanısal ve hizmet branşları | 4 yıl | Radyoloji, anesteziyoloji, patoloji |
| Bazı branşlar | 3 yıl | Örneğin bazı halk sağlığı ve laboratuvar alanları |

Aile hekimliği ise üniversite dışında, bölgelerin yürüttüğü ayrı bir genel tıp eğitim kursuyla (corso di formazione specifica in medicina generale) yapılır ve kendi sınavı vardır.

## Ulusal uzmanlık sınavı (Concorso SSM)

Uzmanlık okullarına giriş, MUR’un her yıl düzenlediği **ulusal SSM sınavıyla** olur. 2026 sınavının ana hatları:

- **Başvuru:** Universitaly portalı üzerinden, 2026’da mayıs sonu ile haziran başı arasında alındı.
- **Sınav:** Tüm ülkede aynı gün, bilgisayar ortamında yapıldı (2026’da 21 Temmuz).
- **Format:** 140 çoktan seçmeli soru, büyük kısmı klinik vaka; süre 210 dakika. Doğru cevap +1, yanlış −0,25, boş 0 puan.
- **Sıralama ve tercih:** Ağustosta ulusal sıralama, eylülde branş ve şehir tercihleri ve yerleştirme yapıldı.
- **Başlangıç:** Uzmanlık eğitimi 2026 kasımında başladı.
- **Kontenjan:** 2025/26 dönemi için devlet finansmanlı sözleşme sayısı 15.000’in üzerindedir; bölgeler ve özel kurumlar ek kontenjan sağlar.

Sınav takvimi her yıl yayımlanan ilanla (bando) belirlenir ve son yıllarda değişiklik göstermiştir. 2027 sınavının da yaz aylarında yapılması beklenir; kesin tarih için MUR ilanının yayımlanmasını beklemek gerekir.

## Başvuru şartları

Sınava başvurmak için genel şartlar şunlardır:

1. **Tıp diploması:** İtalya’da Medicina e Chirurgia derecesi ya da İtalya’da tanınmış yabancı tıp diploması. Adaylar, ilanda belirtilen tarihe kadar mezun olmuş olmalıdır.
2. **Hekimlik yetkisi (abilitazione):** 2020’den bu yana İtalya’daki tıp dereceleri doğrudan hekimlik yetkisi veren (laurea abilitante) bir yapıya sahiptir. Yurt dışında yetki almış olanlar tanıma kararını belgelemelidir.
3. **Hekimler odasına (Ordine dei Medici) kayıt:** Eğitime başlamadan önce tamamlanmalıdır.

İtalya’da İngilizce ya da İtalyanca tıp okuyan Türk öğrenciler, mezuniyetle birlikte hekimlik yetkisini almış olur ve İtalyan mezunlarla aynı sınava girer. İtalya’da tıp eğitimine giden yolu [İtalya’da tıp](/italyada-egitim/bolumler/tip) ve [IMAT](/italyada-egitim/sinavlar/imat) sayfalarımızda anlattık.

## AB dışı hekimler için kurallar

AB vatandaşı olmayan hekimler için durum, İtalya’da ikamet statüsüne ve diplomanın nereden alındığına göre değişir:

- **İtalya’da yasal olarak ikamet eden AB dışı adaylar** (geçerli ya da yenileme sürecindeki oturum izniyle) sınava katılabilir ve devlet finansmanlı sözleşmeler için yarışabilir.
- **İtalyanca:** 2026 ilanına göre AB dışı adaylardan, dereceyi İtalya’da almamışlarsa C1 düzeyinde İtalyanca belgesi istenir. İngilizce program mezunları da dahil, uzmanlık eğitimi İtalyan hastanelerinde verildiği için ileri düzey İtalyanca fiilen zorunludur.
- **Yabancı diploma:** İtalya dışında mezun olanlar için Sağlık Bakanlığının (Ministero della Salute) diploma ve yetki tanıma kararı gerekir.
- **Kontenjan üstü yerler:** İlanlar, Dışişleri Bakanlığı (MAECI) bursu alan gelişmekte olan ülke hekimleri ve yabancı burslu AB dışı hekimler için kontenjan üstü (soprannumero) yerler öngörebilir. Bu yerlerin varlığı ve sayısı her yıl ayrı kararlarla belirlenir.

## Türkiye’de uzmanlık: TUS ve denklik

İtalya’da tıp okuyan bir öğrencinin önünde iki ana yol vardır:

**1. Türkiye’ye dönüp TUS ile uzmanlık yapmak**

- Önce İtalyan tıp diplomasının **YÖK denkliği** alınmalıdır. Tıp diplomaları için YÖK mevzuatına göre Seviye Tespit Sınavı (STS) şartı aranabilir; muafiyet koşulları YÖK kararlarıyla belirlenir. Süreç için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) sayfamıza bakabilirsiniz.
- Denklik sonrası Türkiye’de hekimlik yapma ve ÖSYM’nin düzenlediği **TUS**’a girme hakkı doğar.

**2. İtalya’da uzmanlık yapıp Türkiye’de tanıtmak**

- İtalya’da alınan uzmanlık diploması (diploma di specializzazione), Türkiye’de Sağlık Bakanlığı Tıpta Uzmanlık Kurulu tarafından değerlendirilir.
- Kurul; eğitim süresini, rotasyonları ve müfredatı Türkiye’deki standartlarla karşılaştırır. Eksik görülen durumlarda tamamlayıcı eğitim ya da sınav istenebilir.
- Bu yüzden uzmanlık boyunca rotasyon, logbook ve eğitim belgelerini düzenli saklamak büyük önem taşır.

Belgelerin apostil ve yeminli tercüme süreçleri için [apostil ve yeminli tercüme](/bilgi-bankasi/apostil-ve-yeminli-tercume) rehberimize göz atabilirsiniz.

## Tıp fakültesindeyken uzmanlığa hazırlık

SSM sınavı, altı yıllık tıp eğitiminin tamamını kapsayan klinik ağırlıklı bir sınavdır. Bu yüzden hazırlık son yıla bırakılmamalıdır:

- **İtalyancayı erken öğrenin:** Klinik stajlarda hastayla iletişim, hem öğrenme hem de sınav başarısı için belirleyicidir.
- **Tez ve araştırma:** Sınav puanı belirleyici olsa da uzmanlık okullarında akademik ilgi ve araştırma deneyimi, eğitim süresince fark yaratır.
- **İlgilendiğiniz branşta staj yapın:** Seçmeli stajlar, branş tercihini netleştirmenin en iyi yoludur.
- **Soru bankalarıyla çalışın:** İtalyan öğrenciler genellikle son iki yılda yayımlanmış resmi soru setleri ve hazırlık platformlarıyla çalışır.

## İtalya’da uzmanlık mı, Türkiye’de mi?

| Kriter | İtalya’da uzmanlık | Türkiye’de TUS |
|---|---|---|
| Giriş | Ulusal SSM sınavı | TUS |
| Dil | İleri düzey İtalyanca | Türkçe |
| Ücret | Brüt yaklaşık 25.000–26.000 € / yıl | Türkiye’deki asistan maaşı |
| Uzmanlık sonrası | AB içinde çalışma olanakları | Türkiye’de çalışma |
| Ek işlem | Türkiye’ye dönüşte Bakanlık değerlendirmesi | İtalyan tıp diplomasının YÖK denkliği |

Uzun vadede Avrupa’da çalışmayı hedefleyenler için İtalya’da uzmanlık güçlü bir seçenektir; aile ve kariyer planı Türkiye’de olanlar için ise denklik ve TUS yolu daha doğrudandır. Kararı tıp eğitiminin ilk yıllarında vermek zorunda değilsiniz, ama İtalyancayı erken öğrenmek iki kapıyı da açık tutar. Avrupa’daki tıp eğitimi seçeneklerinin genel çerçevesi için [Avrupa’da tıp eğitimi](/bilgi-bankasi/avrupada-tip-egitimi) sayfamıza, ücretler için [İtalya tıp fakültesi ücretleri](/fiyatlar/italya-tip-fakultesi-ucretleri) sayfamıza bakabilirsiniz.`,
    unis: ['milano-universitesi', 'padova-universitesi', 'bologna-universitesi', 'roma-sapienza-universitesi', 'pavia-universitesi', 'torino-universitesi', 'napoli-federico-ii-universitesi', 'messina-universitesi', 'bari-aldo-moro-universitesi'],
    related: ['/italyada-egitim/bolumler/tip', '/italyada-egitim/sinavlar/imat', '/bilgi-bankasi/yok-denkligi', '/bilgi-bankasi/avrupada-tip-egitimi', '/fiyatlar/italya-tip-fakultesi-ucretleri'],
    faqs: [
      { q: 'İtalya’da tıpta uzmanlık kaç yıl sürer?', a: 'Branşa göre 3 ile 5 yıl arasında değişir. Cerrahi branşlar genellikle 5 yıl, dahili branşların çoğu 4–5 yıl, radyoloji ve anesteziyoloji gibi branşlar 4 yıl sürer.' },
      { q: 'İtalya’da uzmanlık öğrencisi maaş alır mı?', a: 'Evet. Uzmanlık öğrencileri bir eğitim sözleşmesiyle çalışır; brüt yıllık ücret ilk iki yıl yaklaşık 25.000 €, sonraki yıllarda yaklaşık 26.000 €’dur.' },
      { q: 'SSM sınavı ne zaman yapılıyor?', a: 'Tarih her yıl MUR’un ilanıyla belirlenir. 2026 sınavı 21 Temmuz’da yapıldı; 2027 sınavının da yaz aylarında yapılması beklenir, kesin tarih ilanla açıklanır.' },
      { q: 'Türk vatandaşları İtalya’da uzmanlık sınavına girebilir mi?', a: 'Evet. İtalya’da yasal olarak ikamet eden AB dışı adaylar sınava katılabilir. İtalya’da mezun olanlar İtalyan öğrencilerle aynı şartlarla yarışır; yurt dışında mezun olanlardan diploma tanınması ve C1 İtalyanca istenir.' },
      { q: 'İngilizce tıp okuyan öğrenci uzmanlığı İngilizce yapabilir mi?', a: 'Uzmanlık eğitimi İtalyan hastanelerinde hasta bakımıyla yürüdüğü için pratikte ileri düzey İtalyanca gerekir. İngilizce program öğrencilerinin eğitim süresince İtalyanca öğrenmesi şarttır.' },
      { q: 'İtalya’da tıp okuyup Türkiye’de TUS’a girebilir miyim?', a: 'Evet. Önce İtalyan tıp diplomasının YÖK denkliğinin alınması gerekir; bu süreçte mevzuata göre Seviye Tespit Sınavı şartı aranabilir. Denklik sonrası TUS’a başvurulabilir.' },
      { q: 'İtalya’da aldığım uzmanlık Türkiye’de geçerli mi?', a: 'İtalyan uzmanlık diploması Sağlık Bakanlığı Tıpta Uzmanlık Kurulu tarafından değerlendirilir. Eğitim süresi ve içerik karşılaştırılır; eksik görülürse tamamlayıcı eğitim ya da sınav istenebilir.' },
    ],
    updated: '2026-12-02',
  },
]
