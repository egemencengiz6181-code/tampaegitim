import type { ItalyArticle } from './types'

export const sinavlar: ItalyArticle[] = [
  {
    kind: 'sinav',
    slug: 'imat',
    title: 'IMAT Sınavı: İtalya’da İngilizce Tıp İçin Giriş Sınavı',
    seoTitle: 'IMAT Sınavı 2027: Soru Dağılımı, Puanlama, Kontenjan',
    description: 'IMAT nedir, kimler girer? 60 soru, 100 dakika, +1,5 / -0,4 puanlama, 2026 sınavı, AB dışı kontenjanlar, sıralama, kaydırma ve hazırlık planı tek sayfada.',
    lead: 'IMAT, İtalya devlet üniversitelerinde İngilizce tıp, diş hekimliği ve veterinerlik programlarına girişin tek yoludur. Formatı, puanlaması ve takvimi son yıllarda birkaç kez değiştiği için güncel kuralları burada topladık.',
    summary: 'IMAT (International Medical Admissions Test), İtalya devlet üniversitelerindeki İngilizce tıp, diş hekimliği ve veterinerlik programlarının ulusal giriş sınavıdır. 2026 sınavı 29 Eylül’de yapıldı: 60 soru, 100 dakika, doğru +1,5, yanlış -0,4, boş 0 puan, en yüksek puan 90. Türkiye’den başvuranlar AB dışı kontenjanda, seçtikleri üniversitenin sıralamasında yarışır.',
    facts: [
      { label: 'Düzenleyen', value: 'İtalya Üniversite ve Araştırma Bakanlığı (MUR)' },
      { label: 'Format', value: '60 soru, 100 dakika, 5 seçenekli' },
      { label: 'Puanlama', value: 'Doğru +1,5 · Yanlış -0,4 · Boş 0 (en fazla 90)' },
      { label: 'Son sınav', value: '29 Eylül 2026 (DM n. 1005, 6 Ağustos 2026)' },
      { label: '2027 sınavı', value: 'Tarih henüz açıklanmadı' },
      { label: 'Başvuru', value: 'Universitaly portalı üzerinden' },
    ],
    body: `## IMAT nedir ve kimler girer?

IMAT (International Medical Admissions Test), İtalya’daki devlet üniversitelerinin **İngilizce** eğitim veren tıp ve cerrahi (Medicine and Surgery), diş hekimliği ve veterinerlik programlarına öğrenci seçmek için kullanılan ulusal sınavdır. Sınavı her yıl İtalya Üniversite ve Araştırma Bakanlığı (MUR) bir kararname ile düzenler; kayıtlar Universitaly portalı üzerinden alınır. Uzun yıllar Cambridge tarafından hazırlanan sınav, son yıllarda doğrudan Bakanlık takvimiyle yürütülüyor.

Sınava lise son sınıf öğrencileri ve lise mezunları girebilir. Türk vatandaşları, İtalya’da oturum izniyle yaşamıyorlarsa **AB dışı, yurt dışında ikamet eden aday** kategorisindedir ve ayrı bir kontenjanda yarışır. Programın genel yapısını [İtalya’da tıp eğitimi](/italyada-egitim/bolumler/tip) sayfasında, Avrupa’daki diğer seçeneklerle karşılaştırmayı [Avrupa’da tıp eğitimi](/bilgi-bankasi/avrupada-tip-egitimi) yazısında bulabilirsiniz.

İtalyanca tıp programlarında ise durum farklı: 2025/26’dan itibaren İtalyanca programlarda giriş sınavı kaldırıldı ve yerine “semestre filtro” denen açık birinci dönem getirildi. Öğrenciler biyoloji, kimya ve fizik derslerine kaydolup sınavlarını veriyor, ulusal sıralama bu sonuçlara göre yapılıyor. IMAT bu düzenlemenin dışında kaldı; İngilizce programlarda sınav devam ediyor. Özel üniversiteler (Humanitas, San Raffaele, Cattolica, UniCamillus gibi) ise kendi sınavlarını yapar ve IMAT puanı istemez.

## IMAT soru dağılımı ve süre

2026 kararnamesine göre sınav 60 çoktan seçmeli sorudan oluşur, her sorunun beş seçeneği ve tek doğru cevabı vardır. Süre 100 dakikadır ve bölümler arasında ayrı süre sınırı yoktur; adaylar zamanı kendileri paylaştırır.

| Bölüm | Soru sayısı | En yüksek puan |
|---|---|---|
| Okuma becerileri ve genel bilgi | 4 | 6 |
| Mantıksal akıl yürütme ve problem çözme | 5 | 7,5 |
| Biyoloji | 23 | 34,5 |
| Kimya | 15 | 22,5 |
| Fizik ve matematik | 13 | 19,5 |
| **Toplam** | **60** | **90** |

Soruların 51’i, yani yaklaşık yüzde 85’i fen ve matematikten gelir. Bu nedenle eski yıllarda ağırlığı yüksek olan mantık ve genel kültür hazırlığı artık ikinci planda; puanı belirleyen asıl alan biyoloji ve kimyadır. Eski kaynaklarda geçen “60 soru / 90 dakika” ya da farklı bölüm dağılımları güncel değildir.

## IMAT puanlama: doğru, yanlış ve boş

- **Doğru cevap:** +1,5 puan
- **Yanlış cevap:** -0,4 puan
- **Boş bırakılan soru:** 0 puan

En yüksek puan 90’dır. AB vatandaşları ve İtalya’da yasal olarak yaşayan AB dışı adaylar için sıralamaya girme barajı **20 puan**dır. Yurt dışında yaşayan AB dışı adayların sıralamasını ise her üniversite kendisi oluşturur. Puan eşitliğinde sırasıyla biyoloji, kimya, fizik-matematik, mantık ve okuma bölümlerindeki puana bakılır; yine eşitlik sürerse daha genç aday öne geçer.

Yanlış cevabın eksi puanı küçük görünse de 3–4 yanlış yaklaşık bir doğruyu götürür. Pratikte tahmin stratejisi şöyle kurulur: iki seçeneği kesin eleyebiliyorsanız işaretlemek genellikle mantıklıdır, hiç fikriniz yoksa boş bırakmak daha güvenlidir. Kendi denemelerinizi hızlıca puanlamak için [IMAT puan hesaplama aracımızı](/italyada-egitim/sinavlar/imat-puan-hesaplama) kullanabilirsiniz.

## Hangi üniversiteler IMAT ile öğrenci alıyor?

IMAT puanı; Milano, Pavia, Bologna, Padova, Roma Sapienza, Roma Tor Vergata, Napoli Federico II, Bari, Messina, Parma, Torino ve Milano-Bicocca gibi İngilizce tıp programı olan devlet üniversitelerinde geçerlidir. Liste ve kontenjanlar her yıl kararnamenin ekinde yeniden yayımlanır; 2026’da Floransa Üniversitesi de listeye sonradan bir düzeltme ile eklendi. Tüm seçenekleri [İtalya üniversiteleri](/universiteler/italya) sayfasında karşılaştırabilirsiniz.

## AB dışı kontenjanlar ve sıralama nasıl işler?

IMAT’ta iki ayrı yarış vardır:

1. **AB vatandaşları ve İtalya’da yaşayan AB dışı adaylar:** Ulusal sıralamaya girer, tercih listesindeki üniversitelere puan sırasına göre yerleşir.
2. **Yurt dışında yaşayan AB dışı adaylar (Türkiye’den başvuranların çoğu):** Universitaly ön başvurusunu yaptıkları **tek üniversitenin** yerel sıralamasında yarışır. Başka üniversitenin kontenjanına geçiş yoktur.

AB dışı kontenjanlar her yıl kararnameyle belirlenir ve üniversiteden üniversiteye çok değişir; bazı programlarda yalnızca birkaç kişilik yer bulunur. 2026’da kontenjanlar önceki yıla göre belirgin şekilde artırıldı, ancak ilk açıklanan rakamlar geçicidir ve sonradan düzeltilebilir. Bu yüzden üniversite seçimini kontenjan büyüklüğü, önceki yılların rekabeti ve yaşam maliyeti birlikte değerlendirilerek yapmak gerekir. Ücret tarafını [İtalya tıp fakültesi ücretleri](/fiyatlar/italya-tip-fakultesi-ucretleri) sayfasında ele aldık.

## Kaydırma (scorrimento) ve son kabul puanları

Sonuçlar açıklandıktan sonra sıralamada yer alan adaylara belirli bir süre içinde kayıt hakkı verilir. Yerini onaylamayan ya da süresi içinde kayıt yaptırmayan adayların bıraktığı kontenjanlar sıradaki adaylara geçer; buna **scorrimento** (kaydırma) denir. 2026’da ulusal sıralama Ekim sonunda yayımlandı, kaydırmalar Kasım’a kadar sürdü. AB dışı adaylar için kaydırma, üniversitenin yerel sıralaması üzerinden ve üniversitenin belirlediği takvimle yapılır.

Son kabul puanları (cut-off) yıl, üniversite ve kategoriye göre çok değişir; aynı üniversitede bile AB ve AB dışı sıralamaların son puanları birbirinden uzak olabilir. Resmi olarak doğrulanmış bir tablo sunamadığımız için burada rakam vermiyoruz. Başvuru döneminde hedef üniversitenin önceki yıllardaki sıralamalarını birlikte inceliyor, gerçekçi bir üniversite seçimi yapıyoruz.

## Türkiye’de IMAT sınav merkezi var mı?

IMAT yalnızca İtalya’da değil, dünyanın farklı ülkelerindeki merkezlerde de yapılır. Yurt dışı merkezlerin listesi her yıl kararnamenin ekinde (Tabella A) yayımlanır. Türkiye son yıllarda bu listede yer aldı ve Türkiye merkezlerindeki yerler kayıt açılır açılmaz hızla doluyor. Hangi şehirlerde merkez açılacağı 2027 için **henüz açıklanmadı**; kayıt döneminde ilk gün başvurmak büyük avantaj sağlar. Sınav ücreti 2026’da yaklaşık 130 € düzeyindeydi.

## IMAT 2027 için takvim: ne biliniyor?

IMAT’ın tarihi son yıllarda değişti; 2026 sınavı 29 Eylül’de yapıldı, kayıtlar 26 Ağustos – 9 Eylül arasında alındı. 2027 sınavının tarihi, kontenjanları ve merkezleri **henüz açıklanmadı**; kararname genellikle yaz aylarında yayımlanır. Bu arada yapılması gerekenler:

- Universitaly ön başvurusu ve üniversite ön değerlendirmesi ([Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru))
- Diploma denkliği için CIMEA veya DoV belgesi ([CIMEA ve DoV](/bilgi-bankasi/cimea-dov-nedir))
- İngilizce program için genellikle B2 düzeyinde dil belgesi ([IELTS](/bilgi-bankasi/ielts))

## 6 aylık IMAT hazırlık planı

1. **1–2. ay:** Lise biyolojisi ve kimyasının tamamını İngilizce terimlerle tekrar edin. Hücre, genetik, insan fizyolojisi, organik kimya ve stokiyometri öncelikli.
2. **3–4. ay:** Fizik ve matematik konularını kapatın; her hafta bir bölüm bazlı soru seti çözün.
3. **5. ay:** Haftada iki tam deneme; her denemeden sonra yanlış ve boşların listesini çıkarın.
4. **Son ay:** Süre yönetimi ve eksi puan stratejisi. Kendi oranlarınızı puan hesaplama aracıyla takip edin.

Çıkmış sorular hazırlığın vazgeçilmezidir, ancak 2024 öncesi sınavların bölüm dağılımının farklı olduğunu unutmayın. Başvuru ve kayıt adımlarında [üniversite kayıt hizmetimiz](/italyada-egitim/hizmetler/universite-kayit) ile yanınızdayız.

## IMAT başvurusu adım adım

1. **Program ve üniversite seçimi:** AB dışı adaylar yalnızca tek bir üniversitenin sıralamasında yarıştığı için seçim, sınavdan önce yapılır. Kontenjan, şehir, yaşam maliyeti ve önceki yılların rekabetini birlikte değerlendirin.
2. **Universitaly ön başvurusu:** Seçilen üniversite için çevrim içi ön başvuru yapılır; pasaport, diploma veya öğrenci belgesi, transkript ve fotoğraf yüklenir.
3. **IMAT kaydı:** Kararname yayımlandıktan sonra Universitaly üzerinden sınav kaydı ve ücret ödemesi yapılır. Bu aşamada sınav merkezi seçilir; Türkiye’deki merkezler kontenjanlıdır.
4. **Sınav ve sonuç:** Puanlar önce anonim olarak, ardından kişisel alanda açıklanır. AB dışı adayların sıralamasını üniversite yayımlar.
5. **Kayıt ve vize:** Sıralamada yer alan aday, belirlenen sürede yerini onaylar ve öğrenci vizesi sürecini başlatır. Bu aşamada [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) desteğimizden yararlanabilirsiniz.

Sınavın Eylül sonunda yapıldığı bir takvimde sonuç, kayıt ve vize adımları Ekim–Kasım aylarına sıkışır ve derslerin başlangıcına geç kalınabilir. Bu yüzden belgeleri (diploma denkliği, apostil, yeminli tercüme, dil belgesi) sınavdan önce hazır tutmak büyük zaman kazandırır.`,
    unis: [
      'milano-universitesi',
      'pavia-universitesi',
      'bologna-universitesi',
      'padova-universitesi',
      'roma-sapienza-universitesi',
      'roma-tor-vergata-universitesi',
      'napoli-federico-ii-universitesi',
      'bari-aldo-moro-universitesi',
      'messina-universitesi',
      'parma-universitesi',
      'torino-universitesi',
      'milano-bicocca-universitesi',
    ],
    related: [
      '/italyada-egitim/sinavlar/imat-puan-hesaplama',
      '/italyada-egitim/bolumler/tip',
      '/italyada-egitim/bolumler/dis-hekimligi',
      '/fiyatlar/italya-tip-fakultesi-ucretleri',
      '/italyada-egitim/rehber/tipta-uzmanlik',
    ],
    faqs: [
      { q: 'IMAT kaç soru ve kaç dakikadır?', a: '2026 kararnamesine göre IMAT 60 sorudan oluşur ve süre 100 dakikadır. 4 okuma ve genel bilgi, 5 mantık, 23 biyoloji, 15 kimya ve 13 fizik-matematik sorusu bulunur.' },
      { q: 'IMAT’ta yanlış cevap puan götürür mü?', a: 'Evet. Doğru cevap +1,5, yanlış cevap -0,4 puan, boş bırakılan soru 0 puandır. En yüksek puan 90’dır.' },
      { q: 'IMAT 2027 ne zaman?', a: '2027 sınavının tarihi henüz açıklanmadı. 2026 sınavı 29 Eylül’de yapıldı; kararname genellikle yaz aylarında yayımlanır ve kayıtlar Universitaly üzerinden alınır.' },
      { q: 'Türkiye’den başvuranlar hangi kontenjanda yarışır?', a: 'İtalya’da oturum izni olmayan Türk vatandaşları AB dışı, yurt dışında ikamet eden aday kategorisindedir ve ön başvuru yaptıkları tek üniversitenin yerel sıralamasında yarışır.' },
      { q: 'IMAT’a Türkiye’de girilebilir mi?', a: 'Türkiye son yıllarda yurt dışı sınav merkezleri arasında yer aldı. 2027’de hangi şehirlerde merkez açılacağı henüz açıklanmadı; yerler hızla dolduğu için kaydın ilk gününde başvurmak önemlidir.' },
      { q: 'İtalyanca tıp programları için de IMAT gerekir mi?', a: 'Hayır. İtalyanca tıp programlarında 2025/26’dan itibaren giriş sınavı yerine açık birinci dönem (semestre filtro) uygulanıyor. IMAT yalnızca İngilizce programlar içindir.' },
      { q: 'Scorrimento nedir?', a: 'Kayıt yaptırmayan adayların bıraktığı yerlerin sıralamadaki sonraki adaylara geçmesidir. AB dışı adaylar için kaydırma üniversitenin yerel sıralaması üzerinden yapılır.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'sinav',
    slug: 'tolc',
    title: 'TOLC Sınavları: TOLC-I, TOLC-E ve Diğer CISIA Testleri',
    seoTitle: 'TOLC Sınavı Nedir? TOLC-I, TOLC-E, Puanlama 2027',
    description: 'TOLC sınavı nedir? CISIA’nın TOLC-I, TOLC-E, TOLC-F, TOLC-B, TOLC-S ve diğer türleri, TOLC@CASA, 35 € ücret, puanlama ve TOLC kullanan üniversiteler.',
    lead: 'TOLC, İtalya’da onlarca devlet üniversitesinin lisans girişinde kullandığı çevrim içi sınav ailesidir. Hangi bölüm için hangi TOLC’a girileceği, nasıl puanlandığı ve Türkiye’den nasıl alınabileceği bu sayfada.',
    summary: 'TOLC (Test Online CISIA), Pisa merkezli üniversiteler konsorsiyumu CISIA’nın hazırladığı, İtalyanca programlara girişte kullanılan çevrim içi sınavdır. Mühendislik için TOLC-I, ekonomi için TOLC-E gibi on farklı türü vardır. Ücreti 35 €’dur, her ay tekrar edilebilir; doğru 1, yanlış -0,25, boş 0 puan alır.',
    facts: [
      { label: 'Düzenleyen', value: 'CISIA (üniversiteler konsorsiyumu, Pisa)' },
      { label: 'Tür sayısı', value: '10 (I, E, F, B, S, SU, AV, PSI, LP, SPS)' },
      { label: 'Ücret', value: '35 €' },
      { label: 'Dönem', value: 'Şubat–Kasım, her ay bir kez tekrar' },
      { label: 'Biçim', value: 'TOLC@UNI (üniversitede) veya TOLC@CASA (evden)' },
      { label: 'Dil', value: 'İtalyanca (İngilizce programlar için CEnT-S)' },
    ],
    body: `## TOLC nedir?

TOLC (Test Online CISIA), İtalyan üniversitelerinin lisans programlarına girişte bilgi düzeyini ölçmek için kullandığı bilgisayar tabanlı bir sınavdır. Sınavı, merkezi Pisa’da bulunan ve devlet üniversitelerinin ortak kurduğu CISIA konsorsiyumu hazırlar. Her aday kendine özgü bir soru seti alır; sorular çoktan seçmelidir ve tek doğru cevap vardır.

TOLC iki farklı amaçla kullanılır. Kontenjanlı (numero programmato) programlarda **seçme sınavıdır**: sıralama TOLC puanına göre yapılır. Serbest girişli programlarda ise **seviye tespit** işlevi görür; düşük puan alan öğrenci kaydolabilir ama birinci yılda ek yükümlülük (OFA) tamamlaması gerekir. Hangisinin geçerli olduğunu her programın kabul ilanı (bando) belirler.

Önemli bir ayrıntı: TOLC sınavları İtalyancadır. İngilizce programlar için eskiden kullanılan English TOLC-I, TOLC-E ve TOLC-F, Kasım 2025’ten itibaren tek bir İngilizce sınavda, [CEnT-S](/italyada-egitim/sinavlar/cent-s) sınavında birleştirildi.

## TOLC türleri ve hangi bölüm için kullanıldığı

| TOLC türü | Kullanıldığı alan |
|---|---|
| TOLC-I | Mühendislik ve teknik-bilimsel bölümler |
| TOLC-E | Ekonomi, işletme, istatistik, sosyal bilimler |
| TOLC-F | Eczacılık ve ilgili bilimsel bölümler |
| TOLC-B | Biyoloji ve yaşam bilimleri |
| TOLC-S | Matematik, fizik, kimya gibi temel bilimler |
| TOLC-SU | Beşeri bilimler (edebiyat, tarih, felsefe, dil) |
| TOLC-AV | Tarım, gıda ve hayvan bilimleri |
| TOLC-PSI | Psikoloji |
| TOLC-LP | Mesleğe yönelik lisans programları (lauree professionalizzanti) |
| TOLC-SPS | Siyaset bilimi ve sosyal bilimler |

Eskiden var olan TOLC-MED ve TOLC-VET artık CISIA’nın sınav listesinde yer almıyor; İtalyanca tıp ve veterinerlikte giriş sistemi 2025/26’dan itibaren açık birinci dönem modeline geçti. İngilizce tıp için ise [IMAT](/italyada-egitim/sinavlar/imat) geçerlidir.

## TOLC-I ve TOLC-E: bölümler, soru sayıları ve süre

En çok sorulan iki tür mühendislik için TOLC-I ve ekonomi-işletme için TOLC-E’dir. CISIA’nın güncel yapısı şöyledir:

| Sınav | Bölüm | Soru | Süre |
|---|---|---|---|
| TOLC-I | Matematik | 20 | 50 dk |
| TOLC-I | Mantık | 10 | 20 dk |
| TOLC-I | Fen bilimleri | 10 | 20 dk |
| TOLC-I | Sözel anlama | 10 | 20 dk |
| TOLC-I | İngilizce (ek bölüm) | 30 | 15 dk |
| TOLC-E | Mantık | 13 | 30 dk |
| TOLC-E | Sözel anlama | 10 | 30 dk |
| TOLC-E | Matematik | 13 | 30 dk |
| TOLC-E | İngilizce (ek bölüm) | 30 | 15 dk |

TOLC-I’nin ana kısmı 50 soru ve 110 dakika, İngilizce ile birlikte 80 soru ve 125 dakikadır. TOLC-E’nin ana kısmı 36 soru ve 90 dakika, İngilizce ile 66 soru ve 105 dakikadır. Her bölümün kendi süresi vardır; süre dolunca sonraki bölüme geçilir ve geri dönülemez. Bölümü erken bitirirseniz kalan süre aktarılmaz.

## TOLC nasıl puanlanır?

- **Doğru cevap:** 1 puan
- **Boş bırakılan soru:** 0 puan
- **Yanlış cevap:** -0,25 puan

İngilizce bölümünde eksi puan yoktur: doğru 1, yanlış ve boş 0 puan sayılır. Sonuç TOLC@UNI’de sınav biter bitmez ekranda görünür, TOLC@CASA’da 48 saat sonra CISIA kişisel alanına yüklenir. Geçme puanı ya da sıralamada kullanılacak formül CISIA tarafından değil, üniversitenin ilanında belirlenir. Örneğin bir mühendislik programı 50 üzerinden belirli bir puanın altında kalanlara OFA verirken, kontenjanlı bir ekonomi programı doğrudan puan sıralaması yapabilir.

## TOLC@UNI ve TOLC@CASA: Türkiye’den girilebilir mi?

TOLC iki biçimde yapılır:

- **TOLC@UNI:** Üniversitenin bilgisayar laboratuvarında. Sınava hangi üniversitede girdiğiniz önemli değildir; sonuç, aynı TOLC türünü isteyen tüm üniversitelerde geçerlidir.
- **TOLC@CASA:** Evden, kendi bilgisayarınızla ve kameralı gözetim altında. Türkiye’deki adaylar için pratik bir yoldur, ancak her üniversite kabul etmez.

Burada dikkat: bazı üniversiteler yalnızca yüz yüze yapılan sınavı kabul eder. Örneğin Politecnico di Torino, 2027/28’den itibaren TOLC’a geçerken yalnızca TOLC@UNI ve CEnT@UNI sonuçlarını kabul edeceğini açıkladı. Başvurmadan önce hedef programın ilanını okumak bu yüzden şarttır.

## Takvim, ücret ve tekrar hakkı

TOLC her yıl **Şubat’tan Kasım’a** kadar, üniversitelerin açtığı oturumlarda yapılır. Aynı türden bir TOLC’a ayda bir kez girilebilir; sınavdan sonraki gün bir sonraki ayın oturumuna kayıt yapılabilir. Ücret **35 €**’dur ve kredi kartıyla ödenebilir. Lise son sınıftan bir önceki yıldan itibaren sınava girmek mümkündür; bu, erken başlayıp birkaç deneme yapmak isteyenler için avantajdır.

## TOLC kullanan üniversiteler

TOLC-I’yi kullanan ya da kabul eden üniversiteler arasında Padova, Bologna, Pisa, Floransa, Napoli Federico II, Trento, Ferrara, Siena, Roma Sapienza, Milano, Pavia ve Politecnico di Bari bulunur. Politecnico di Milano kendi sınavı TOL’un yanında TOLC-I’yi alternatif olarak kabul eder; Politecnico di Torino ise 2027/28’den itibaren TOLC sistemine katılıyor. Liste türlere göre değişir ve CISIA sitesinde güncellenir.

## Türk öğrenciler için TOLC ne zaman gerekir?

İtalyanca bir lisans programına başvuruyorsanız TOLC büyük olasılıkla yolunuza çıkacaktır. Bu durumda genellikle B2 düzeyinde İtalyanca belgesi de gerekir; seçenekleri [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sayfasında anlattık. İngilizce bir program hedefliyorsanız TOLC yerine CEnT-S, SAT ya da üniversitenin kendi testi istenir. Hangi sınavın gerektiğini, program listenizi çıkarırken birlikte netleştiriyoruz; ayrıntılar için [başvuru süreci](/italyada-egitim/basvuru-sureci) sayfasına göz atabilirsiniz.

## TOLC’a kayıt adım adım

1. **İlanı okuyun:** Hedef programın kabul ilanında hangi TOLC türünün istendiğini, hangi biçimin (UNI veya CASA) kabul edildiğini ve son tarihleri kontrol edin.
2. **CISIA hesabı açın:** CISIA sitesinde kişisel alan (Area riservata) oluşturun. Yabancı adaylar için İtalyan vergi numarası (codice fiscale) zorunlu değildir, ancak varsa eklemek işleri kolaylaştırır; ayrıntılar için [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir) yazımıza bakabilirsiniz.
3. **Oturum seçin:** Takvimden bir üniversite ve tarih seçin. Kontenjanlar sınırlı olduğu için özellikle bahar aylarında yerler hızla dolar.
4. **Ödeme yapın:** 35 € ücreti kredi kartıyla ödeyin ve kayıt belgesini indirin.
5. **Sonucu kullanın:** Sınavdan sonra puanınızı hedef üniversitenin başvuru sistemine kendiniz girmeniz ya da yüklemeniz gerekebilir; puan her zaman otomatik aktarılmaz.

## Sınav günü nelere dikkat etmeli?

TOLC@UNI’de geçerli bir kimlik belgesi (yabancı adaylar için pasaport) ve kayıt belgesi gerekir. TOLC@CASA’da ise sessiz ve tek kişilik bir oda, kamerası olan bir bilgisayar ve gözetim için ikinci bir cihaz istenir; odada not, kitap veya başka bir kişi bulunmamalıdır. Kurallara uyulmadığında sınav geçersiz sayılabilir. İlk kez TOLC’a girecek adaylara, CISIA’nın ücretsiz alıştırma alanında birkaç tam deneme çözerek bölüm sürelerine alışmalarını öneriyoruz.

## TOLC puanı ne kadar olmalı?

Tek bir “iyi TOLC puanı” yoktur, çünkü eşiği her üniversite kendisi belirler. Serbest girişli bir mühendislik programında amaç çoğu zaman ek yükümlülük (OFA) almamaktır; bu programlarda matematik bölümündeki puan özellikle önemlidir. Kontenjanlı programlarda ise sıralama belirleyicidir ve son kabul puanı yıldan yıla, programdan programa değişir. Başvuru yaptığınız yılın ilanında yazan eşikleri esas alın ve hedefinizi bunun belirgin şekilde üzerine koyun. TOLC’a ayda bir girilebildiği için ilk sonuç beklentinizin altında kalırsa sonraki ay yeniden denemek mümkündür; bu yüzden ilk denemeyi takvimin başına koymak akıllıca bir stratejidir.`,
    unis: [
      'padova-universitesi',
      'bologna-universitesi',
      'pisa-universitesi',
      'floransa-universitesi',
      'napoli-federico-ii-universitesi',
      'trento-universitesi',
      'roma-sapienza-universitesi',
      'milano-politeknik-universitesi',
      'torino-politeknik-universitesi',
      'ferrara-universitesi',
      'siena-universitesi',
      'bari-politeknik-universitesi',
    ],
    related: [
      '/italyada-egitim/sinavlar/cent-s',
      '/italyada-egitim/sinavlar/til-politecnico-di-torino',
      '/italyada-egitim/bolumler/muhendislik',
      '/italyada-egitim/bolumler/isletme-ve-ekonomi',
      '/italyada-egitim/basvuru-sureci',
    ],
    faqs: [
      { q: 'TOLC sınavı kaç para?', a: 'CISIA’nın açıkladığı ücret 35 €’dur. Ödeme kredi kartı ile yapılabilir.' },
      { q: 'TOLC’a kaç kez girebilirim?', a: 'Aynı türden bir TOLC’a ayda bir kez girebilirsiniz. Sınavdan sonraki gün, bir sonraki ayın oturumu için kayıt açılır.' },
      { q: 'TOLC evden yapılabilir mi?', a: 'Evet, TOLC@CASA biçimiyle evden yapılabilir. Ancak her üniversite kabul etmez; örneğin Politecnico di Torino 2027/28 için yalnızca yüz yüze sonuçları kabul edeceğini açıkladı.' },
      { q: 'TOLC-I’de yanlış cevap puan götürür mü?', a: 'Evet. Doğru 1, boş 0, yanlış -0,25 puandır. İngilizce bölümünde ise eksi puan uygulanmaz.' },
      { q: 'İngilizce programlar için TOLC gerekir mi?', a: 'Hayır. İngilizce programlar için eski English TOLC sınavları Kasım 2025’ten itibaren CEnT-S adlı tek sınavda birleştirildi.' },
      { q: 'TOLC sonucu hangi üniversitelerde geçerli?', a: 'Hangi üniversitede girdiğinizden bağımsız olarak, aynı TOLC türünü isteyen tüm üniversitelerde geçerlidir. Geçerlilik süresi ve kullanım şartları üniversitenin ilanında yazar.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'sinav',
    slug: 'cent-s',
    title: 'CEnT-S Sınavı: İngilizce Programlar İçin CISIA Testi',
    seoTitle: 'CEnT-S Sınavı Nedir? Bölümler, Puanlama, Tarihler',
    description: 'CEnT-S nedir? 65 soru, 140 dakika, 6 bölüm, 55 € ücret, 2027/28 için 5 dönem, CEnT@CASA ile Türkiye’den sınav ve CEnT-S kabul eden üniversiteler.',
    lead: 'CEnT-S, İtalya’daki İngilizce mühendislik, ekonomi, eczacılık ve fen programlarına girişte kullanılan yeni CISIA sınavıdır. Eski English TOLC sınavlarının yerini aldı.',
    summary: 'CEnT-S (CISIA English Test – Sciences), İtalyan üniversitelerinin İngilizce mühendislik, ekonomi, eczacılık ve fen programlarına girişte kullandığı sınavdır. Kasım 2025’te English TOLC-I, TOLC-E ve TOLC-F’nin yerini aldı. 65 soru ve 140 dakikadır, ücreti 55 €’dur; 2027/28 başvuruları için yılda beş dönemde birer kez girilebilir.',
    facts: [
      { label: 'Düzenleyen', value: 'CISIA' },
      { label: 'Format', value: '65 soru, 6 bölüm, 140 dakika' },
      { label: 'Puanlama', value: 'Doğru 1 · Yanlış -0,25 · Boş 0 (normalize edilir)' },
      { label: 'Ücret', value: '55 €' },
      { label: 'Dönemler', value: '2027/28 için 5 dönem (Kasım–Eylül)' },
      { label: 'Biçim', value: 'CEnT@UNI veya CEnT@CASA' },
    ],
    body: `## CEnT-S nedir ve neden çıktı?

CEnT-S (CISIA English Test – Sciences), İtalyan devlet üniversitelerinin ağırlıklı olarak İngilizce eğitim veren lisans programlarına girişte kullandığı çevrim içi sınavdır. Sınavı, [TOLC](/italyada-egitim/sinavlar/tolc) sınavlarını da hazırlayan CISIA konsorsiyumu düzenler.

Kasım 2025’e kadar İngilizce programlar için alana göre ayrılmış üç sınav vardı: English TOLC-I (mühendislik), English TOLC-E (ekonomi) ve English TOLC-F (eczacılık). CISIA bunları tek bir sınavda birleştirdi. Artık mühendislik, ekonomi, eczacılık ve diğer fen alanlarındaki İngilizce programlara aynı sınavla başvurulabiliyor. Bu, birden fazla alanı düşünen aday için büyük kolaylık: tek sınav sonucu farklı türde programlarda kullanılabilir.

## Kimler CEnT-S’e girmeli?

- İtalya’da **İngilizce** mühendislik, bilgisayar, ekonomi, işletme, eczacılık veya fen programına başvuracak adaylar
- Hedef üniversitesi kabul ilanında CEnT-S’i giriş sınavı ya da alternatif sınav olarak gösteren adaylar
- Politecnico di Torino’nun İngilizce programlarına 2027/28’de başvuracak uluslararası adaylar

Tıp için CEnT-S kullanılmaz; İngilizce tıp programlarına giriş [IMAT](/italyada-egitim/sinavlar/imat) ile yapılır. Bocconi gibi özel üniversiteler de kendi testlerini veya SAT’ı kullanır.

## CEnT-S bölümleri, soru sayıları ve süre

| Bölüm | Soru | Süre |
|---|---|---|
| Okuma ve anlama (Reading and comprehension) | 10 | 30 dk |
| Matematik | 15 | 30 dk |
| Metin ve veri üzerinde akıl yürütme | 15 | 30 dk |
| Biyoloji | 10 | 20 dk |
| Kimya | 10 | 20 dk |
| Fizik | 5 | 10 dk |
| **Toplam** | **65** | **140 dk** |

Okuma bölümündeki metinler B2 (upper intermediate) düzeyinde İngilizcedir ve kurgu dışı, edebi ve gazete metinlerinden seçilir. Her bölümün süresi ayrıdır; süre dolunca bir sonraki bölüme geçilir ve geri dönülemez. Bölümü erken bitirirseniz kalan süre aktarılmaz. İnternette dolaşan “55 soru, 110 dakika” bilgisi sınavın ilk duyurularına aittir; CISIA’nın güncel yapısı yukarıdaki gibidir.

## CEnT-S nasıl puanlanır?

Ham puan şu şekilde hesaplanır:

- **Doğru cevap:** 1 puan
- **Boş bırakılan soru:** 0 puan
- **Yanlış cevap:** -0,25 puan

TOLC’tan farklı olarak CEnT-S’te **normalize edilmiş puan** kullanılır. Her dönemin sonunda CISIA soruların gerçek zorluğunu analiz eder ve ham puana bir düzeltme katsayısı ekler; daha zor bir sınav seti alan aday daha yüksek bir katsayıyla dengelenir. Sınav biter bitmez ekranda yalnızca doğru, yanlış ve boş sayınızı görürsünüz; kesin puan dönem bitiminde kişisel alana yüklenir.

## 2027/28 için CEnT-S dönemleri

CISIA, 2027/28 başvuruları için beş dönem belirledi. Her dönemde bir kez sınava girilebilir:

| Dönem | Aylar | Kesin puan |
|---|---|---|
| 1. dönem | Kasım, Aralık, Ocak | 29 Ocak’a kadar |
| 2. dönem | Şubat, Mart | 31 Mart’a kadar |
| 3. dönem | Nisan, Mayıs | 31 Mayıs’a kadar |
| 4. dönem | Haziran, Temmuz | 30 Temmuz’a kadar |
| 5. dönem | Ağustos, Eylül | 17 Eylül’e kadar |

AB dışı adaylar için pratik öneri: ilk iki dönemde en az bir kez sınava girin. Vize süreci Universitaly ön başvurusu ve konsolosluk randevusu gerektirdiği için yaz dönemindeki sonuçlar çoğu zaman geç kalır. Üniversite ilanları kendi son tarihlerini de belirler; bazı programlar yalnızca belirli dönemlerin sonuçlarını kabul eder.

## Türkiye’den CEnT-S’e nasıl girilir?

CEnT-S iki biçimde yapılır:

- **CEnT@UNI:** Bir İtalyan üniversitesinin bilgisayar laboratuvarında. Sınava girdiğiniz üniversite, kaydolmak istediğinizden farklı olabilir.
- **CEnT@CASA:** Evden, dizüstü bilgisayar ve Webex bağlantısı için ikinci bir cihaz (telefon veya tablet) ile, gözetmen eşliğinde.

Türkiye’deki adayların çoğu için CEnT@CASA en kolay yoldur, ancak **yalnızca hedef programınız kabul ediyorsa** işe yarar. Örneğin Politecnico di Torino 2027/28 için yalnızca CEnT@UNI sonuçlarını kabul edeceğini açıkladı; bu da sınav için İtalya’ya gitmeyi gerektirebilir. Kayıt CISIA kişisel alanından yapılır, ücret **55 €**’dur ve kredi kartıyla ödenir. Sınav öncesinde Horizon uygulamasının kurulması ve profil fotoğrafı yüklenmesi gerekir.

## CEnT-S ile TOLC arasındaki farklar

| | TOLC | CEnT-S |
|---|---|---|
| Dil | İtalyanca | İngilizce |
| Program | İtalyanca programlar | İngilizce programlar |
| Tür | Alana göre 10 ayrı sınav | Fen alanları için tek sınav |
| Ücret | 35 € | 55 € |
| Tekrar | Ayda bir | Dönemde bir (yılda 5) |
| Puan | Ham puan, hemen | Normalize puan, dönem sonunda |

## CEnT-S kabul eden üniversiteler

CISIA listesine göre CEnT-S’i kullanan veya kabul eden üniversiteler arasında Bologna, Padova, Roma Sapienza, Roma Tor Vergata, Napoli Federico II, Milano, Milano-Bicocca, Pavia, Trento, Trieste, Floransa, Siena, Ca’ Foscari, Bolzano ve Politecnico di Milano bulunur. Politecnico di Milano’da CEnT-S, kendi sınavı TOL’un alternatifidir ve sonuç TOL eşdeğeri puana çevrilir. Liste her yıl güncellenir.

## Hazırlık için öneriler

CEnT-S’in yaklaşık yarısı matematik ve akıl yürütmedir; fen bölümleri kısa ama eksi puan nedeniyle dikkat ister. Lise matematiğini İngilizce terimlerle tekrar etmek, grafik ve tablo yorumlama alıştırmaları yapmak ve okuma bölümü için akademik metin okumak en verimli hazırlıktır. CISIA’nın ücretsiz alıştırma alanı formatı tanımak için iyi bir başlangıçtır. İngilizce dil belgesi gerekliliği için [İngilizce programlar ve dil belgesi](/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi) rehberine bakabilirsiniz.

## CEnT@CASA için teknik hazırlık

Evden sınava girecekseniz hazırlık yalnızca konu çalışmaktan ibaret değildir. CISIA’nın istediği düzen şöyledir:

- Kameralı ve mikrofonlu bir dizüstü bilgisayar ile Webex sanal sınıfına bağlanmak için ikinci bir cihaz (telefon veya tablet)
- Kesintisiz ve stabil bir internet bağlantısı
- Kapısı kapanabilen, sessiz ve tek kişilik bir oda; masada yalnızca izin verilen malzemeler
- Sınavdan önce kişisel alandan indirilen Horizon uygulaması ve yüklenmiş bir profil fotoğrafı

Kimlik kontrolü sanal sınıfta kamera üzerinden yapılır. Teknik bir sorun yaşanırsa sanal sınıftaki görevliye ve CISIA yardım masasına hemen haber verilmelidir.

## Sık yapılan hatalar

1. **Yanlış biçimi seçmek:** Hedef program yalnızca CEnT@UNI kabul ediyorsa evden alınan sonuç işe yaramaz.
2. **Son döneme kalmak:** Kesin puan dönem sonunda açıklandığı için yaz dönemine bırakılan bir sınav, AB dışı adayların vize takvimine yetişmeyebilir.
3. **Fen bölümlerini önemsememek:** Biyoloji, kimya ve fizik toplam 25 soru eder; mühendislik adayları bu kısmı çoğu zaman ihmal eder.
4. **Puanın otomatik aktarıldığını sanmak:** Birçok üniversite, puanın kendi başvuru sistemine adayın girmesini ister.

Başvuru takvimini ve sınav dönemini birlikte planlamak için [başvuru süreci](/italyada-egitim/basvuru-sureci) sayfasına göz atabilirsiniz.

## CEnT-S puanı ne işe yarar?

CEnT-S’te geçme ya da kalma yoktur; puanın nasıl kullanılacağını her üniversite kendisi belirler. Kontenjanlı İngilizce programlarda normalize puan, çoğu zaman not ortalamasıyla birlikte sıralamanın temelini oluşturur. Bazı programlar asgari bir puan şartı koyar, bazıları ise bölüm puanlarına (örneğin matematik) ayrıca bakar. Politecnico di Milano gibi kendi sınavı olan üniversiteler CEnT-S sonucunu kendi ölçeğine çevirir. Bu nedenle hedef programın ilanını okumadan “kaç puan yeterli” sorusuna cevap vermek mümkün değildir; başvuru listenizi çıkarırken her programın eşiğini birlikte not ediyoruz.`,
    unis: [
      'bologna-universitesi',
      'padova-universitesi',
      'roma-sapienza-universitesi',
      'roma-tor-vergata-universitesi',
      'napoli-federico-ii-universitesi',
      'milano-universitesi',
      'milano-bicocca-universitesi',
      'pavia-universitesi',
      'trento-universitesi',
      'milano-politeknik-universitesi',
      'torino-politeknik-universitesi',
      'ca-foscari-universitesi',
    ],
    related: [
      '/italyada-egitim/sinavlar/tolc',
      '/italyada-egitim/sinavlar/til-politecnico-di-torino',
      '/italyada-egitim/bolumler/muhendislik',
      '/italyada-egitim/bolumler/bilgisayar-muhendisligi',
      '/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi',
    ],
    faqs: [
      { q: 'CEnT-S kaç sorudur?', a: 'CEnT-S 65 sorudan oluşur: 10 okuma, 15 matematik, 15 akıl yürütme, 10 biyoloji, 10 kimya ve 5 fizik. Toplam süre 140 dakikadır.' },
      { q: 'CEnT-S ücreti ne kadar?', a: 'CISIA’nın açıkladığı ücret 55 €’dur. Kayıt ve ödeme CISIA kişisel alanından yapılır.' },
      { q: 'CEnT-S’e kaç kez girebilirim?', a: '2027/28 başvuruları için beş dönem var ve her dönemde bir kez girilebilir. Yani bir başvuru yılı içinde en fazla beş deneme yapılabilir.' },
      { q: 'CEnT-S evden yapılabilir mi?', a: 'Evet, CEnT@CASA biçimiyle evden yapılabilir. Ancak hedef programın bunu kabul etmesi gerekir; bazı üniversiteler yalnızca üniversitede yapılan sınavı geçerli sayar.' },
      { q: 'CEnT-S, English TOLC ile aynı şey mi?', a: 'CEnT-S, Kasım 2025’te English TOLC-I, TOLC-E ve TOLC-F’nin yerine gelen tek İngilizce sınavdır. Eski sınavlar artık yapılmıyor.' },
      { q: 'CEnT-S sonucu ne zaman açıklanır?', a: 'Sınav sonunda yalnızca doğru, yanlış ve boş sayısı görünür. Normalize edilmiş kesin puan, girdiğiniz dönemin bitiminde CISIA kişisel alanına yüklenir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'sinav',
    slug: 'til-politecnico-di-torino',
    title: 'Politecnico di Torino Giriş Sınavları: TIL’den TOLC ve CEnT-S’e',
    seoTitle: 'Polito TIL Sınavı ve 2027/28 Yeni Sistem: TOLC, CEnT-S',
    description: 'Politecnico di Torino giriş sınavı: TIL-I, TIL-D ve TIL-A yapısı, SAT alternatifi ve 2027/28’den itibaren TOLC ile CEnT-S’e geçiş. Takvim ve öneriler.',
    lead: 'Politecnico di Torino yıllarca kendi sınavı TIL ile öğrenci aldı. 2027/28’den itibaren CISIA sistemine geçiyor. Bu sayfada son TIL döneminin kurallarını ve yeni sistemde bilinenleri anlatıyoruz.',
    summary: 'Politecnico di Torino 2026/27’ye kadar mühendislik için TIL-I, tasarım için TIL-D ve mimarlık için TIL-A sınavlarını kullandı; mühendislik ve tasarımda SAT da kabul edildi. 2027/28’den itibaren üniversite CISIA’ya katılıyor: İtalyan adaylar TOLC, uluslararası adaylar CEnT-S ile başvuracak ve yalnızca üniversitede yapılan sınavlar geçerli olacak.',
    facts: [
      { label: 'Üniversite', value: 'Politecnico di Torino (Polito)' },
      { label: '2026/27’ye kadar', value: 'TIL-I, TIL-D, TIL-A (Polito’nun kendi sınavları)' },
      { label: '2027/28’den itibaren', value: 'TOLC (ulusal) ve CEnT-S (uluslararası)' },
      { label: 'Kabul edilen biçim', value: 'Yalnızca TOLC@UNI ve CEnT@UNI' },
      { label: 'TOLC-I kaydı', value: '24 Kasım 2026’da açıldı' },
      { label: 'Resmi ilan', value: '2027/28 bandosu henüz yayımlanmadı' },
    ],
    body: `## Politecnico di Torino’da büyük değişiklik: 2027/28’de CISIA’ya geçiş

Politecnico di Torino (Polito), İtalya’nın en köklü mühendislik ve mimarlık okullarından biridir. Üniversite uzun yıllar boyunca adaylarını kendi hazırladığı **TIL (Test in Laib)** sınavlarıyla seçti. Temmuz 2026’da yaptığı duyuruda ise **2027/28 akademik yılından itibaren CISIA konsorsiyumuna katılacağını** açıkladı. Yeni düzende:

- İtalyan ve AB adayları için [TOLC](/italyada-egitim/sinavlar/tolc) sınavları,
- Uluslararası adaylar için [CEnT-S](/italyada-egitim/sinavlar/cent-s) kullanılacak.

Polito’nun lisans kabul sayfasına göre yalnızca **yüz yüze yapılan sınavlar** kabul edilecek: TOLC@UNI ve CEnT@UNI. Evden yapılan TOLC@CASA ve CEnT@CASA sonuçları geçerli sayılmayacak. Sınav Polito’da ya da CISIA’ya üye başka bir üniversitede yapılabilir. Polito’da TOLC-I kayıtları 24 Kasım 2026’da açıldı. Tasarım ve mimarlık programlarında hangi testin kullanılacağı, SAT’ın kabul edilip edilmeyeceği ve son tarihler ise 2027/28 resmi kabul ilanında (bando) belirlenecek; bu ilan bugün itibarıyla **henüz yayımlanmadı**.

Türkiye’den başvuracaklar için en önemli sonuç şu: CEnT-S’e evden girmek Polito için yeterli olmayacak. Sınav için İtalya’daki bir üniversiteye gitmeyi takvime şimdiden eklemek gerekiyor.

## TIL-I: son dönemdeki mühendislik sınavı

2026/27 başvurularında mühendislik programları için kullanılan TIL-I’nin yapısı, yeni sistemle karşılaştırma yapabilmek için hâlâ yol göstericidir:

| Bölüm | Soru | Süre |
|---|---|---|
| Matematik | 16 | 36 dk |
| Okuma ve mantıksal akıl yürütme | 10 | 20 dk |
| Fizik | 10 | 22 dk |
| Temel teknik bilgi | 6 | 12 dk |
| **Toplam** | **42** | **90 dk** |

Puanlama: doğru 1, boş 0, yanlış -0,25. Matematik bölümünde 16 üzerinden 4,8’in altında kalan kabul edilmiş öğrencilere ek yükümlülük (OFA) veriliyordu. Sınav ücreti 50 €’du ve bir aday en fazla üç kez sınava girebiliyordu; en yüksek puan dikkate alınıyordu. Oturumlar Şubat’tan Temmuz’a kadar sürdü, ancak vize gerektiren AB dışı adaylar için son oturum 22 Mayıs 2026’ydı.

Yeni sistemde TOLC-I’nin yapısı farklıdır (50 soru ve 110 dakikalık ana kısım ile 30 soruluk İngilizce bölümü), CEnT-S ise 65 soru ve 140 dakikadır. Yani TIL’e göre hazırlanmış eski materyaller artık birebir işe yaramaz.

## TIL-D: tasarım ve iletişim programı

Polito’nun Design and Communication (tasarım ve iletişim) lisans programı için TIL-D kullanıldı. Sınav İtalyanca yapılıyordu:

| Bölüm | Soru | Süre |
|---|---|---|
| Tasarım bilgisi | 12 | 24 dk |
| Mantık ve matematik | 12 | 30 dk |
| Okuma ve anlama | 6 | 12 dk |
| Genel kültür | 12 | 24 dk |
| **Toplam** | **42** | **90 dk** |

Puanlama TIL-I ile aynıydı. 2027/28’de tasarım programına hangi CISIA testinin uygulanacağı resmi ilanla netleşecek.

## TIL-A: mimarlık sınavı

Mimarlık programı (Architettura / Architecture) için Polito, ulusal mimarlık kararnamesine uygun olarak kendi testi TIL-A’yı yaptı. 2026/27’de sınav 21 veya 22 Temmuz 2026’da, yüz yüze ve tek oturumda yapıldı; İtalyanca veya İngilizce seçilebiliyordu.

| Bölüm | Soru | Süre |
|---|---|---|
| Okuma ve anlama | 10 | 20 dk |
| Tarih, sanat tarihi ve genel kültür | 10 | 20 dk |
| Mantıksal akıl yürütme | 10 | 20 dk |
| Çizim ve temsil | 10 | 20 dk |
| Fizik ve matematik | 10 | 20 dk |
| **Toplam** | **50** | **100 dk** |

En yüksek puan 50’dir (doğru 1, boş 0, yanlış -0,25). Mimarlıkta SAT hiçbir zaman alternatif olarak kabul edilmedi. Mimarlık sınavları hakkında genel bilgi için [mimarlık giriş sınavları](/italyada-egitim/sinavlar/mimarlik-sinavi) sayfasına bakabilirsiniz.

## SAT alternatifi ne olacak?

2026/27’de mühendislik ve tasarım adayları TIL yerine **SAT** puanı sunabiliyordu. Polito, Evidence-Based Reading and Writing ve Math bölümlerinin her birinde en az 650 puan istiyordu ve bu asgari puan tek başına kabul anlamına gelmiyordu; SAT ile başvuranlar ayrı bir sıralamada değerlendiriliyordu. 2027/28’de SAT’ın kabul edilmeye devam edip etmeyeceği **henüz açıklanmadı**. SAT’a hazırlanan bir öğrencinin, CEnT-S’i de yedek plan olarak takvimine eklemesini öneriyoruz. SAT hakkında ayrıntı için [SAT ve ACT](/bilgi-bankasi/sat-act) yazımıza göz atabilirsiniz.

## Polito 2027/28 için önerdiğimiz takvim

1. **Aralık–Ocak:** CEnT-S’in ilk dönemi (Kasım–Ocak) sürüyor. Polito yalnızca CEnT@UNI kabul ettiği için İtalya’da sınava girilebilecek tarihleri CISIA takviminden takip edin.
2. **Şubat–Mart:** İkinci CEnT-S dönemi. AB dışı adaylar için en güvenli zaman aralığı budur; Polito’nun yeni ilanı yayımlandığında son tarihler netleşecek.
3. **Bahar:** Kabul sonrası Universitaly ön başvurusu ve vize hazırlığı ([öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi)).
4. **Yaz:** Konaklama ve kesin kayıt hazırlığı.

Polito ayrıca İngilizce programlar için B2 düzeyinde İngilizce, İtalyanca programlar için B2 düzeyinde İtalyanca belgesi ister. Diploma şartı olarak lise diplomasına ek olarak ülkenin üniversite giriş sınavı sonucu (Türkiye için YKS) da talep edilebilir.

## Polito mu Polimi mi?

İki politeknik de mühendislik, mimarlık ve tasarımda güçlüdür ama giriş sistemleri farklıdır. Politecnico di Milano mühendislik için kendi sınavı TOL’u kullanır ve TOLC-I, CEnT-S ile SAT’ı alternatif olarak kabul eder; mimarlıkta CISIA’nın ARCHED testini kullanır. Polito ise 2027/28’de tamamen CISIA sistemine geçiyor. Hangisinin size uygun olduğunu bölüm, şehir ve bütçe açısından [mühendislik](/italyada-egitim/bolumler/muhendislik) sayfasında karşılaştırabilir, başvuru planınızı bizimle birlikte yapabilirsiniz.

## Yeni sistemin Türk adaylar için anlamı

Polito’nun CISIA’ya geçişi Türkiye’den başvuranlar için hem kolaylık hem de yeni bir planlama yükü getiriyor:

- **Artı:** CEnT-S sonucu tek başına Polito’ya bağlı değildir. Aynı sınavla Bologna, Padova, Politecnico di Milano gibi CEnT-S kabul eden başka üniversitelere de başvurabilirsiniz. Eskiden TIL yalnızca Polito’da işe yarıyordu.
- **Artı:** Sınav Polito dışındaki CISIA üyesi üniversitelerde de yapılabiliyor; İtalya’da başka bir şehirde bulunan aday için esneklik sağlıyor.
- **Eksi:** Yalnızca yüz yüze sınav kabul edildiği için sınav için İtalya’ya seyahat gerekebilir; bu da vize, uçuş ve konaklama planı demek.
- **Eksi:** CEnT-S’e dönemde yalnızca bir kez girilebildiği için TIL’deki gibi kısa aralıklarla tekrar şansı yoktur.

Bu nedenle CEnT-S’e erken dönemde, mümkünse Polito’nun yeni ilanı yayımlanır yayımlanmaz girmeyi planlamak gerekiyor. Polito’nun ilanı çıktığında son tarihleri, SAT politikasını ve tasarım ile mimarlık programlarının kurallarını bu sayfada güncelleyeceğiz. O zamana kadar diploma denkliği ([CIMEA ve DoV](/bilgi-bankasi/cimea-dov-nedir)), dil belgesi ve not dökümü gibi belgeleri hazırlamaya başlamak en doğru adımdır.

## Polito’ya başvururken bilmeniz gereken diğer şartlar

Sınavın yanı sıra Polito, yurt dışı diplomalı adaylardan en az 12 yıllık öğrenimi gösteren lise diplomasını ve not dökümünü ister. Türkiye’den başvuranlar için ülkenin üniversite giriş sınavı sonucu (YKS) da talep edilebilir. Kabul sonrasında diploma denkliği için CIMEA belgesi veya DoV gerekir ve AB dışı adaylar Universitaly ön başvurusunu tamamlamak zorundadır. Kabul alan öğrencinin belirli bir süre içinde yerini onaylaması ve kayıt ücretini ödemesi gerekir; aksi halde yer sıradaki adaya geçer. Katkı payı aile gelirine göre belirlenir; ücret ve burs seçenekleri için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) sayfamıza bakabilirsiniz.`,
    unis: ['torino-politeknik-universitesi', 'milano-politeknik-universitesi'],
    related: [
      '/italyada-egitim/sinavlar/cent-s',
      '/italyada-egitim/sinavlar/tolc',
      '/italyada-egitim/sinavlar/mimarlik-sinavi',
      '/italyada-egitim/bolumler/muhendislik',
      '/universiteler/italya/torino-politeknik-universitesi',
    ],
    faqs: [
      { q: 'Politecnico di Torino 2027/28’de TIL sınavı yapacak mı?', a: 'Polito, 2027/28’den itibaren CISIA’ya katılacağını ve ulusal adaylar için TOLC, uluslararası adaylar için CEnT-S kullanacağını açıkladı. Tasarım ve mimarlık programlarının ayrıntıları resmi ilanla netleşecek.' },
      { q: 'Polito için CEnT-S’e evden girebilir miyim?', a: 'Hayır. Polito yalnızca üniversitede yapılan TOLC@UNI ve CEnT@UNI sonuçlarını kabul edeceğini açıkladı; evden yapılan sınavlar geçerli değil.' },
      { q: 'Polito SAT kabul ediyor mu?', a: '2026/27’de mühendislik ve tasarım için her bölümde en az 650 puanlı SAT kabul edildi, mimarlık için kabul edilmedi. 2027/28 için SAT politikası henüz açıklanmadı.' },
      { q: 'TIL-I kaç soruydu?', a: 'TIL-I 42 soru ve 90 dakikaydı: 16 matematik, 10 okuma ve mantık, 10 fizik, 6 temel teknik bilgi. Doğru 1, yanlış -0,25, boş 0 puandı.' },
      { q: 'Polito mimarlık sınavı nasıl?', a: '2026/27’de mimarlık için TIL-A yapıldı: 5 bölümde 50 soru, 100 dakika, en yüksek puan 50. Sınav Temmuz’da tek oturumda ve yüz yüze yapıldı.' },
      { q: 'Polito için dil belgesi gerekir mi?', a: 'Evet. İngilizce programlar için B2 düzeyinde İngilizce, İtalyanca programlar için B2 düzeyinde İtalyanca belgesi istenir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'sinav',
    slug: 'mimarlik-sinavi',
    title: 'İtalya’da Mimarlık Giriş Sınavları: ARCHED, Polimi ve Polito',
    seoTitle: 'İtalya Mimarlık Giriş Sınavı: ARCHED, Polimi, Polito',
    description: 'İtalya’da mimarlık için giriş sınavı: ulusal kararname, CISIA’nın ARCHED testi, Politecnico di Milano ve Politecnico di Torino sınavları, puanlama, takvim.',
    lead: 'İtalya’da mimarlık ve yapı mühendisliği-mimarlık programları kontenjanlıdır ve giriş sınavı zorunludur. Sınavın içeriğini Bakanlık belirler, uygulamayı üniversiteler yapar.',
    summary: 'İtalya’da mimarlık lisansı ve beş yıllık yapı mühendisliği-mimarlık programlarına giriş, Bakanlığın her yıl yayımladığı kararnameye göre yapılan sınavla olur. Birçok üniversite CISIA’nın ARCHED testini kullanır: 50 soru, 100 dakika, en fazla 50 puan. Politecnico di Torino aynı yapıda kendi testi TIL-A’yı uyguladı. Sınavlar genellikle Temmuz sonunda yapılır.',
    facts: [
      { label: 'Yasal dayanak', value: 'MUR’un yıllık mimarlık kararnamesi' },
      { label: 'Yaygın test', value: 'TEST ARCHED (CISIA)' },
      { label: 'Format', value: '50 soru, 5 bölüm, 100 dakika' },
      { label: 'Puanlama', value: 'Doğru 1 · Yanlış -0,25 · Boş 0 (en fazla 50)' },
      { label: 'Dönem', value: 'Genellikle Temmuz sonu' },
      { label: 'Geçerlilik', value: 'Yalnızca sınava girilen üniversitede' },
    ],
    body: `## Mimarlık sınavı neden zorunlu?

İtalya’da mimarlık, ulusal düzeyde kontenjanlı (accesso programmato nazionale) bölümler arasındadır. Mimarlık lisansı (Scienze dell’architettura vb.) ve beş yıllık tek aşamalı yapı mühendisliği-mimarlık (Ingegneria edile-architettura) programlarına girmek için sınav zorunludur. Sınavın yapısını, konularını ve puanlamasını her yıl Üniversite ve Araştırma Bakanlığı (MUR) bir kararname ile belirler; üniversiteler bu kurallara göre kendi kabul ilanlarını yayımlar ve sınavı kendileri uygular.

Eskiden mimarlık sınavı Bakanlık tarafından tüm İtalya’da aynı gün, kâğıt üzerinde ve ulusal olarak yapılıyordu. Bugün ise sınav bilgisayar ortamında ve üniversite bazında yapılıyor. Bu yüzden eski yıllara ait “ulusal mimarlık sınavı tarihi” haberleri artık güncel değildir.

Sık yapılan bir karışıklığı da düzeltelim: **TOLC-AV mimarlık sınavı değildir**; tarım, gıda ve hayvan bilimleri için kullanılır. Mimarlıkta kullanılan CISIA testi **ARCHED**’dir.

## TEST ARCHED: bölümler, soru sayıları ve süre

ARCHED (Architettura ed Edile-Architettura), CISIA’nın mimarlık ve yapı mühendisliği-mimarlık için hazırladığı testtir. Yapısı Bakanlık kararnamesine göre belirlenir:

| Bölüm | Soru | Süre |
|---|---|---|
| Metin anlama | 10 | 20 dk |
| Öğrenim bilgisi ve tarih (sanat tarihi dahil) | 10 | 20 dk |
| Mantıksal akıl yürütme | 10 | 20 dk |
| Çizim ve temsil | 10 | 20 dk |
| Fizik ve matematik | 10 | 20 dk |
| **Toplam** | **50** | **100 dk** |

Puanlama: **doğru 1, boş 0, yanlış -0,25 puan**; en yüksek puan 50’dir. Her bölümün süresi ayrıdır; süre dolunca sonraki bölüme geçilir, geri dönülemez. Yurt dışında yaşayan AB dışı adaylar için tarih ve genel kültür bölümünde İtalya’ya özgü sorular yerine uluslararası genel kültür soruları yer alır; bu, Türk adaylar için önemli bir kolaylıktır.

Çizim ve temsil bölümü elle çizim yapmanızı istemez; plan, görünüş, aksonometri gibi temsil biçimlerini okuma ve yorumlama becerisini ölçer.

## ARCHED’in önemli kuralı: sonuç yalnızca o üniversitede geçerli

TOLC’tan farklı olarak ARCHED sonucu **taşınabilir değildir**. Sınava hangi üniversitede girdiyseniz yalnızca o üniversiteye kaydolmak için kullanabilirsiniz. Kayıt da CISIA üzerinden değil, hedef üniversitenin kendi başvuru sistemi üzerinden yapılır. Birden fazla üniversiteye başvurmak istiyorsanız:

- Üniversiteler sınavı farklı günlerde yapıyorsa her birine ayrı ayrı kaydolup girebilirsiniz.
- Aynı gün yapıyorlarsa birini seçmek zorundasınız.

Sınav bazı üniversitelerde evden (TEST@CASA), bazılarında üniversitede (TEST@UNI) yapılır; hangi biçimin geçerli olduğunu üniversitenin ilanı belirler.

## Politecnico di Milano’da mimarlık sınavı

Politecnico di Milano, mimarlık tasarımı (Architectural Design) lisansı ve yapı mühendisliği-mimarlık programı için ARCHED testini kullanır. 2026/27 başvurularında İngilizce programlar için sınav 23 Temmuz 2026’da, İtalyanca programlar için 24 Temmuz 2026’da yapıldı.

Polimi’ye özgü birkaç ayrıntı:

- İtalyanca sınava giren adaylar, ARCHED’in ardından **TENG** adlı 30 soruluk, 15 dakikalık İngilizce testini de çözer. Bu test sıralamayı etkilemez; 24’ten az doğru yapan öğrenciye İngilizce ek yükümlülüğü (OFA) verilir.
- Yurt dışında yaşayan ve İtalyanca programı seçen AB dışı adaylar, sınava girebilmek için B2 düzeyinde İtalyanca belgesi yüklemeli ya da CISIA’nın uzaktan yaptığı İtalyanca dil testinden B2 almalıdır. İngilizce sınava girenlerden İtalyanca istenmez.

Ayrıntılar için [Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi) sayfasına bakabilirsiniz.

## Politecnico di Torino’da mimarlık sınavı

Politecnico di Torino, 2026/27’de aynı ulusal yapıya (5 bölüm, 50 soru, 100 dakika) uyan kendi testi **TIL-A**’yı kullandı. Sınav 21 veya 22 Temmuz 2026’da yüz yüze yapıldı, İtalyanca veya İngilizce seçilebiliyordu ve kayıt ücreti 50 €’du. Fizik ve matematik bölümünde 10 üzerinden 3’ün altında kalan kabul edilmiş öğrencilere ek yükümlülük veriliyordu.

Polito 2027/28’den itibaren CISIA sistemine katılacağını açıkladı; mimarlıkta TIL-A yerine ARCHED’e geçilip geçilmeyeceği resmi ilanla netleşecek. Ayrıntılar [Polito giriş sınavları](/italyada-egitim/sinavlar/til-politecnico-di-torino) sayfasında.

## Mimarlık sınavı takvimi: genel tablo

| Adım | Genellikle |
|---|---|
| Bakanlık kararnamesi | Mayıs–Haziran |
| Üniversite ilanları ve kayıt | Haziran–Temmuz başı |
| Sınav | Temmuz sonu |
| Sıralama ve kayıt | Ağustos–Eylül |
| Kaydırma (boşalan yerler) | Eylül boyunca |

AB dışı adaylar için tablo daha sıkıştırılmıştır: sınav Temmuz’da olduğu için vize başvurusu ile sıralama arasında az zaman kalır. Universitaly ön başvurusunu ve belgeleri sınavdan önce tamamlamak bu yüzden kritik önem taşır. 2027 sınav tarihleri **henüz açıklanmadı**.

## Mimarlık programlarında AB dışı kontenjanlar

Mimarlık programlarında yurt dışında yaşayan AB dışı adaylar için ayrılan kontenjanlar genellikle küçüktür; bazı programlarda birkaç kişiyle sınırlıdır. Kontenjanlar her yıl kararnamenin ekinde ve üniversite ilanlarında açıklanır. Bu nedenle tek bir üniversiteye bağlı kalmak yerine farklı günlerde sınav yapan iki üniversiteyi hedeflemek mantıklı bir stratejidir. Mimarlık programlarını ve şehirleri [İtalya’da mimarlık](/italyada-egitim/bolumler/mimarlik) sayfasında karşılaştırdık.

## Hazırlık önerileri

1. **Çizim ve temsil:** Teknik resim temel kavramlarını (plan, kesit, görünüş, aksonometri, perspektif) çalışın.
2. **Sanat ve mimarlık tarihi:** Antik dönemden çağdaş mimarlığa ana akımlar, önemli yapılar ve mimarlar.
3. **Fizik ve matematik:** Lise düzeyinde geometri, trigonometri, mekanik.
4. **Mantık ve okuma:** Süreli soru çözümüyle hız kazanın; her bölüm 20 dakika.

CISIA’nın alıştırma alanı ve Bakanlığın yayımladığı eski sınavlar iyi bir başlangıçtır. Portfolyo isteyen tasarım ve iç mimarlık programları için [tasarım portfolyosu](/italyada-egitim/rehber/tasarim-portfolyosu) rehberimize de göz atabilirsiniz.

## Mimarlık başvurusu için gereken belgeler

Sınavdan önce ya da sınavla eş zamanlı olarak hazırlanması gereken belgeler genellikle şunlardır:

- Pasaport
- Lise diploması veya son sınıf öğrenci belgesi ve not dökümü; İtalyanca ya da İngilizce yeminli tercüme ve apostil ([apostil ve yeminli tercüme](/bilgi-bankasi/apostil-ve-yeminli-tercume))
- Diploma denkliği için CIMEA belgesi veya DoV
- Programın diline göre İngilizce ya da İtalyanca dil belgesi (çoğu zaman B2)
- Universitaly ön başvurusu (AB dışı adaylar için)

Bazı üniversiteler Türkiye’deki üniversite giriş sınavının (YKS) sonucunu da ister. Belgelerin bir kısmının hazırlanması haftalar sürdüğünden, Temmuz’daki sınava göre geriye doğru plan yapmak gerekir: belgeler bahar aylarında, dil belgesi ise en geç bahar sonunda hazır olmalıdır.

Mimarlık sınavını kazandıktan sonra kayıt süresi kısadır ve yerinizi belirlenen günler içinde onaylamazsanız sıradaki adaya geçer. Sıralama, kayıt ve vize adımlarını birlikte takip ediyoruz; ayrıntılar için [üniversite kayıt hizmetimiz](/italyada-egitim/hizmetler/universite-kayit) sayfasına bakabilirsiniz.

## Mimarlık mı, iç mimarlık ve tasarım mı?

Mimarlık sınavına hazırlanan bazı adaylar aslında iç mimarlık veya tasarım programlarına daha uygundur. Bu ayrım önemlidir, çünkü iç mimarlık ve tasarım programları ulusal mimarlık sınavına tabi değildir. Devlet üniversitelerinde bu programlar üniversitenin kendi testiyle (Politecnico di Milano’da tasarım için ayrı test, Politecnico di Torino’da 2026/27’de TIL-D) öğrenci alırken, özel tasarım okulları genellikle portfolyo ve mülakatla değerlendirme yapar. Mimar olarak meslek odasına kayıt hedefiniz varsa beş yıllık eğitim (lisans artı yüksek lisans ya da tek aşamalı program) gerekir. Seçenekleri [iç mimarlık](/italyada-egitim/bolumler/ic-mimarlik) sayfasında karşılaştırabilirsiniz.`,
    unis: [
      'milano-politeknik-universitesi',
      'torino-politeknik-universitesi',
      'venedik-iuav-universitesi',
      'roma-sapienza-universitesi',
      'floransa-universitesi',
      'napoli-federico-ii-universitesi',
      'genova-universitesi',
      'roma-tre-universitesi',
    ],
    related: [
      '/italyada-egitim/bolumler/mimarlik',
      '/italyada-egitim/sinavlar/til-politecnico-di-torino',
      '/italyada-egitim/bolumler/ic-mimarlik',
      '/italyada-egitim/rehber/tasarim-portfolyosu',
      '/universiteler/italya/milano-politeknik-universitesi',
    ],
    faqs: [
      { q: 'İtalya’da mimarlık için sınav zorunlu mu?', a: 'Evet. Mimarlık lisansı ve yapı mühendisliği-mimarlık programları ulusal düzeyde kontenjanlıdır ve giriş sınavı zorunludur. Sınavın kuralları her yıl Bakanlık kararnamesiyle belirlenir.' },
      { q: 'ARCHED testi kaç sorudur?', a: 'ARCHED 50 soru ve 100 dakikadır. Metin anlama, tarih ve genel kültür, mantık, çizim ve temsil, fizik ve matematik bölümlerinin her birinde 10 soru vardır.' },
      { q: 'ARCHED sonucu başka üniversitede kullanılabilir mi?', a: 'Hayır. ARCHED sonucu yalnızca sınava girilen üniversiteye kayıt için geçerlidir. Farklı günlerde sınav yapan üniversitelere ayrı ayrı girilebilir.' },
      { q: 'TOLC-AV mimarlık sınavı mı?', a: 'Hayır. TOLC-AV tarım, gıda ve hayvan bilimleri için kullanılır. Mimarlıkta kullanılan CISIA testi ARCHED’dir.' },
      { q: 'Politecnico di Milano mimarlık sınavı ne zaman?', a: '2026/27 için İngilizce sınav 23 Temmuz, İtalyanca sınav 24 Temmuz 2026’da yapıldı. 2027 tarihleri henüz açıklanmadı.' },
      { q: 'Mimarlık sınavı İngilizce yapılabilir mi?', a: 'Evet. İngilizce programlar için Politecnico di Milano İngilizce ARCHED, Politecnico di Torino İngilizce TIL-A uyguladı. İngilizce sınava girenlerden İtalyanca belgesi istenmez.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'sinav',
    slug: 'bocconi-test',
    title: 'Bocconi Online Test: Bölümler, Puanlama ve Başvuru Dönemleri',
    seoTitle: 'Bocconi Online Test 2027/28: Bölümler, Puan, Tarihler',
    description: 'Bocconi Online Test nedir? 50 soru, 75 dakika, puanlama, SAT ve ACT alternatifi, 2027/28 Early ve Winter dönemleri, yüksek lisansta GMAT ve GRE farkı.',
    lead: 'Bocconi’ye lisans başvurusunda puanınızın yüzde 55’i giriş testinden gelir. Bocconi Online Test, SAT ve ACT arasında seçim yapmadan önce yapıyı, puanlamayı ve takvimi bilmek gerekir.',
    summary: 'Bocconi Online Test, Bocconi Üniversitesi’nin lisans başvurularında kullandığı çevrim içi sınavdır: 50 soru, 75 dakika; matematik, okuma, sayısal akıl yürütme ve eleştirel düşünme bölümleri vardır. Doğru 1, yanlış -0,2 puandır. Değerlendirmede test yüzde 55, son iki yılın not ortalaması yüzde 45 ağırlık taşır; SAT ve ACT de kabul edilir.',
    facts: [
      { label: 'Format', value: '50 soru, 75 dakika, evden ve gözetimli' },
      { label: 'Puanlama', value: 'Doğru 1 · Yanlış -0,2 · Boş 0' },
      { label: 'Alternatifler', value: 'SAT, ACT (hukuk için LSAT)' },
      { label: 'Ağırlık', value: 'Test %55 + not ortalaması %45' },
      { label: 'Deneme hakkı', value: 'Yılda en fazla 4' },
      { label: '2027/28 Winter', value: 'Başvuru 25 Kasım 2026 – 26 Ocak 2027' },
    ],
    body: `## Bocconi lisans başvurusu nasıl değerlendirilir?

Milano’daki Bocconi Üniversitesi, ekonomi, işletme, finans ve hukuk alanında Avrupa’nın en çok tercih edilen özel üniversitelerinden biridir. Lisans başvurularında değerlendirme yalnızca iki unsura dayanır:

1. **Giriş testi puanı – yüzde 55:** Bocconi Online Test, Bocconi Online Test – Law, SAT, LSAT ya da ACT
2. **Lisede sondan üçüncü ve sondan ikinci yılın not ortalaması – yüzde 45:** Türkiye’deki bir öğrenci için genellikle 10. ve 11. sınıf notları

Motivasyon mektubu, referans mektubu veya özgeçmiş değerlendirmeye **katılmaz**. Bu, Bocconi’yi diğer seçici üniversitelerden ayıran önemli bir özelliktir: dosyanızın gücü neredeyse tamamen test puanına ve not ortalamasına bağlıdır. 2027/28 için tüm lisans programlarında toplam yaklaşık 3.000 kontenjan bulunuyor; İngilizce programlarda kontenjanların yüzde 50–55’e kadarı uluslararası adaylara ayrılabiliyor.

## Bocconi Online Test: bölümler ve soru sayıları

Bocconi’nin açıkladığı yapı SAT’a benzer şekilde tasarlanmıştır:

| Bölüm | Soru sayısı |
|---|---|
| Matematik | 24 |
| Okuma ve anlama | 11 |
| Sayısal akıl yürütme | 6 |
| Eleştirel düşünme | 9 |
| **Toplam** | **50 soru / 75 dakika** |

Sorular konu ve zorluk açısından karışık sıralanır. Matematik bölümü cebir, geometri, analitik geometri, trigonometri, logaritma, kümeler, olasılık ve istatistik konularını kapsar. Eleştirel düşünme sorularında bir metin ve bir yargı verilir; yargının doğru, yanlış ya da metinden çıkarılamaz olduğuna karar verirsiniz.

Hukuk programları (Law ve Global Law) için ayrı bir test vardır: **Bocconi Online Test – Law**. Bu test de 50 sorudur ama ağırlık mantık ve sözel beceridedir: 5 matematik, 11 okuma, 6 sayısal akıl yürütme, 18 mantık ve eleştirel düşünme, 10 sözel akıl yürütme.

## Puanlama ve baraj

- **Doğru cevap:** 1 puan
- **Boş bırakılan soru:** 0 puan
- **Yanlış cevap:** -0,2 puan (yalnızca üç seçenekli eleştirel düşünme sorularında -0,33)

Eksi puanlar dahil toplam puanı **17’nin altında** kalan aday değerlendirmeye alınmaz. Bu bir baraj puanıdır, kabul puanı değil; gerçek rekabet bunun çok üstünde gerçekleşir.

## Teste nasıl girilir?

Test, Bocconi’nin web tabanlı sınav platformunda, kendi bilgisayarınızla ve gözetim sistemi altında yapılır; İtalyanca veya İngilizce seçilebilir. Uluslararası adaylar 2027/28 için **13 Temmuz 2026 – 19 Ocak 2027** arasında test satın alıp tarih seçebilir. Her test türü için yılda **en fazla dört deneme** hakkı vardır; denemeler aynı gün veya art arda günlerde yapılamaz. Başvuruda hangi puanı kullanacağınıza siz karar verirsiniz; puanlar sisteme otomatik aktarılmaz.

Bocconi ücretsiz bir deneme sınavı ve soru uygulaması da sunar. Deneme sınavı 50 soru ve 75 dakikadır, ekranda üçer soru gösterilir ve bir sonraki sayfaya geçince geri dönülemez.

## SAT veya ACT ile başvuru

Bocconi Online Test yerine **SAT** veya **ACT** puanı da kullanılabilir; bu sınavlarla tüm lisans programlarına (hukuk dahil) başvurmak mümkündür. LSAT ise yalnızca hukuk programları için geçerlidir. SAT ile başvuranların, başvuru son gününe kadar College Board üzerinden Bocconi’yi puan alıcısı olarak belirlemiş olması yeterlidir. Birden fazla sınav sonucunuz varsa en güçlü olanı seçebilirsiniz. SAT hakkında genel bilgi için [SAT ve ACT](/bilgi-bankasi/sat-act) yazımıza bakabilirsiniz.

Hangisini seçmeli? Bocconi testi, Bocconi’ye özel hazırlandığı için diğer üniversitelerde işe yaramaz. SAT ise ABD’den Avrupa’ya pek çok üniversitede geçerlidir. Yalnızca Bocconi’yi hedefleyen bir aday için Bocconi testi daha kısa bir hazırlık yoludur; geniş bir liste yapan aday için SAT daha verimli olabilir.

## 2027/28 başvuru dönemleri: Early ve Winter

2027/28 için iki seçme dönemi var:

| Dönem | Çevrim içi başvuru | Sonuç |
|---|---|---|
| Early Session | 2 – 29 Eylül 2026 | 11 Kasım 2026 |
| Winter Session | 25 Kasım 2026 – 26 Ocak 2027 | Mart 2027 ortası |

Early dönem kapanmıştır; bugün itibarıyla **Winter dönemi açık**. Winter dönemi için son test tarihi 21 Ocak 2027’dir ve testin en az 48 saat önceden ayrılması gerekir. Başvuru ücreti 100 €’dur ve iade edilmez. Early dönemde kabul alamayan aday Winter dönemine yeniden başvurabilir. World Bachelor in Business ve HEC-Bocconi çift diploma programlarının ayrı başvuru takvimleri vardır.

Bocconi, erken başvurunun burs olanakları ve AB dışı öğrencilerin vize takvimi açısından avantajlı olduğunu vurgular. Burs seçenekleri için [İtalya’da burs başvurusu](/italyada-egitim/hizmetler/burs-basvurusu) sayfasına göz atabilirsiniz.

## Yüksek lisansta durum farklı: GMAT, GRE veya Bocconi testi

Bocconi yüksek lisans (Master of Science) başvurularında uluslararası adaylar için 2027/28’de dört dönem var:

| Dönem | Başvuru | Sonuç |
|---|---|---|
| 1. dönem | 1 – 29 Ekim 2026 | 17 Aralık 2026 |
| 2. dönem | 30 Ekim 2026 – 26 Ocak 2027 | 4 Mart 2027 |
| 3. dönem | 27 Ocak – 11 Mart 2027 | 13 Nisan 2027 |
| 4. dönem | 12 Mart – 29 Nisan 2027 | 10 Haziran 2027 |

Yüksek lisansta zorunlu unsurlardan biri **GMAT, GRE veya Bocconi online testi** sonucudur; programlara göre asgari puanlar belirlenir. Lisanstan farklı olarak değerlendirme bütüncüldür: akademik geçmiş, test puanı ve diğer unsurlar birlikte ele alınır. Bir başvuruda en fazla beş program seçilebilir ve aynı anda iki döneme başvurulamaz. Yüksek lisans seçenekleri için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) sayfasına bakabilirsiniz.

## Hazırlık planı

1. **Tanı denemesi:** Bocconi’nin ücretsiz deneme sınavını çözün ve SAT ile karşılaştırın.
2. **Matematik:** 24 soruyla en ağır bölüm; olasılık, istatistik, logaritma ve analitik geometriye öncelik verin.
3. **Eleştirel düşünme:** “Doğru / yanlış / çıkarılamaz” mantığına alışmak için düzenli pratik yapın.
4. **Strateji:** Yanlış cevap -0,2 puan götürdüğü için iki seçeneği eleyebildiğiniz sorularda işaretlemek çoğu zaman mantıklıdır.

Not ortalamanız yüzde 45 ağırlık taşıdığı için 10. ve 11. sınıf notlarınızın resmi transkriptini erkenden hazırlamak da önemlidir. Başvuru dosyasını sizinle birlikte hazırlıyor, dönem seçimini birlikte planlıyoruz.

## Bocconi başvurusunda sık yapılan hatalar

1. **Testi son haftaya bırakmak:** Test platformu her dönemin son başvuru gününden birkaç gün önce kapanır. Winter dönemi için son test günü 21 Ocak 2027’dir; yerler dolabileceği için daha erken bir tarih seçin.
2. **Puanın otomatik aktarıldığını sanmak:** Bocconi test puanınızı başvuru sistemine kendiniz eklemeniz gerekir.
3. **Hukuk testiyle işletme programına başvurmak:** Bocconi Online Test – Law ile yalnızca hukuk programlarına başvurulabilir. Hem işletme hem hukuk düşünüyorsanız genel testi, SAT’ı ya da ACT’yi seçin.
4. **Not dökümünü geç hazırlamak:** Değerlendirmenin yüzde 45’i not ortalamasına dayandığı için resmi transkriptin başvuru sırasında eksiksiz yüklenmesi gerekir.
5. **Başvuruyu onaylamayı unutmak:** Ücreti ödemek tek başına yeterli değildir; başvuru Apply2B sisteminde son gün saat 15.00’e (İtalya saati) kadar onaylanıp gönderilmelidir.

Bocconi’nin ücretleri aile gelirine göre farklı dilimlerde belirlenir; uluslararası öğrenciler de belirli şartlarla gelir beyanı (ISEE parificato) sunarak indirimli dilime başvurabilir. Ayrıntılar için [İtalya DSU bursu ve ISEE](/bilgi-bankasi/italya-dsu-bursu-isee) yazımıza göz atabilirsiniz.

## Bocconi testine ne kadar sürede hazırlanılır?

Lise matematiği güçlü bir öğrenci için 6–8 haftalık düzenli bir hazırlık genellikle yeterlidir; matematiği zayıf olanlar için bu süre 3–4 aya çıkabilir. Okuma ve eleştirel düşünme soruları İngilizce yapıldığında dil seviyesi de belirleyici olur. Akademik İngilizce metinleri düzenli okumak, bu bölümlerde hem hızı hem doğruluğu artırır. Dört deneme hakkını stratejik kullanmak da önemlidir: ilk denemeyi başvuru döneminden haftalar önce yapıp eksikleri gördükten sonra ikinci denemeye girmek, son haftaya sıkışmaktan çok daha verimlidir.`,
    unis: ['bocconi-universitesi'],
    related: [
      '/universiteler/italya/bocconi-universitesi',
      '/italyada-egitim/bolumler/isletme-ve-ekonomi',
      '/bilgi-bankasi/sat-act',
      '/italyada-egitim/hizmetler/burs-basvurusu',
      '/yurtdisi-yuksek-lisans/italya',
    ],
    faqs: [
      { q: 'Bocconi Online Test kaç sorudur?', a: 'Test 50 soru ve 75 dakikadır: 24 matematik, 11 okuma, 6 sayısal akıl yürütme ve 9 eleştirel düşünme sorusu. Hukuk programları için ayrı bir test vardır.' },
      { q: 'Bocconi testinde yanlış cevap puan götürür mü?', a: 'Evet. Doğru 1 puan, boş 0, yanlış -0,2 puandır; üç seçenekli eleştirel düşünme sorularında yanlış -0,33 puandır. Toplamı 17’nin altında kalanlar değerlendirilmez.' },
      { q: 'Bocconi SAT kabul ediyor mu?', a: 'Evet. Lisans başvurularında Bocconi Online Test yerine SAT veya ACT kullanılabilir. Hukuk programları için LSAT da kabul edilir.' },
      { q: 'Bocconi testine kaç kez girebilirim?', a: 'Her test türü için bir başvuru yılında en fazla dört deneme hakkı vardır. Denemeler aynı gün veya art arda günlerde yapılamaz.' },
      { q: 'Bocconi 2027/28 başvuruları ne zaman?', a: 'Early dönem 2–29 Eylül 2026’da yapıldı. Winter dönemi başvuruları 25 Kasım 2026 – 26 Ocak 2027 arasında, sonuçlar Mart 2027 ortasında.' },
      { q: 'Bocconi’de motivasyon mektubu önemli mi?', a: 'Lisans başvurularında motivasyon mektubu, referans mektubu ve özgeçmiş değerlendirilmez. Karar test puanı (yüzde 55) ve not ortalamasına (yüzde 45) göre verilir.' },
      { q: 'Bocconi yüksek lisans için GMAT şart mı?', a: 'Uluslararası adaylardan GMAT, GRE veya Bocconi online testi sonucundan biri zorunlu olarak istenir. Asgari puanlar programa göre değişir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'sinav',
    slug: 'cils-celi',
    title: 'CILS, CELI, PLIDA ve CERT.IT: İtalyanca Dil Belgeleri',
    seoTitle: 'CILS ve CELI Sınavları: Seviyeler, Ücret, Türkiye Merkezi',
    description: 'CILS, CELI, PLIDA ve CERT.IT nedir? Seviye karşılıkları, üniversite ve vize için gereken B2 düzeyi, Türkiye’de sınav merkezleri ve yaklaşık ücretler.',
    lead: 'İtalyanca eğitim veren bir programa başvuruyorsanız dil seviyenizi resmi bir belgeyle kanıtlamanız gerekir. Hangi belgenin geçerli olduğu, hangi seviyenin istendiği ve Türkiye’de sınava nerede girilebileceği bu sayfada.',
    summary: 'İtalya Dışişleri Bakanlığı’nın tanıdığı dört İtalyanca belgesi vardır: Siena Yabancılar Üniversitesi’nin CILS’i, Perugia Yabancılar Üniversitesi’nin CELI’si, Dante Alighieri Derneği’nin PLIDA’sı ve Roma Tre Üniversitesi’nin CERT.IT’i. İtalyanca lisans programlarının çoğu B2 düzeyi ister. İstanbul İtalyan Kültür Enstitüsü yılda iki CELI oturumu düzenler.',
    facts: [
      { label: 'Belgeler', value: 'CILS, CELI, PLIDA, CERT.IT' },
      { label: 'Seviye sistemi', value: 'Avrupa Ortak Çerçevesi A1–C2' },
      { label: 'Üniversite için', value: 'Genellikle B2 (CILS Due, CELI 3, PLIDA B2)' },
      { label: 'Türkiye’de', value: 'İstanbul İtalyan Kültür Enstitüsü (CELI)' },
      { label: 'Ücret', value: 'Merkeze ve seviyeye göre yaklaşık 80–200 €' },
      { label: 'Geçerlilik', value: 'Süresiz' },
    ],
    body: `## İtalyanca dil belgesi kimlere gerekir?

İtalya’da **İtalyanca** eğitim veren bir lisans veya yüksek lisans programına başvuruyorsanız, dil seviyenizi resmi bir belgeyle göstermeniz istenir. Çoğu üniversite İtalyanca programlar için **B2** düzeyi şart koşar; örneğin Politecnico di Torino ve Politecnico di Milano İtalyanca programlarda B2 ister. Bazı üniversiteler belgeniz yoksa kendi dil sınavlarını yapar ya da kayıt sırasında seviye tespiti uygular.

İngilizce programlara başvuranlardan İtalyanca belgesi istenmez. Yine de günlük hayat, yarı zamanlı iş ve staj için en az A2–B1 düzeyinde İtalyanca büyük kolaylık sağlar. İngilizce programlar için gereken belgeleri [İngilizce programlar ve dil belgesi](/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi) rehberinde anlattık.

Vize tarafında da dil önemlidir. İtalyanca bir programa kabul alan öğrencinin dil seviyesi, Universitaly ön başvurusu ve konsolosluk değerlendirmesi sırasında incelenebilir. Bu yüzden belgeyi vize başvurusundan önce elde etmek en güvenli yoldur. Süreç için [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) sayfamıza bakabilirsiniz.

## Dört resmi belge: CILS, CELI, PLIDA ve CERT.IT

İtalya Dışişleri Bakanlığı, yurt dışındaki İtalyan Kültür Enstitüleri aracılığıyla yapılan sınavlar için dört kurumla anlaşma yapmıştır:

- **CILS** (Certificazione di Italiano come Lingua Straniera): Siena Yabancılar Üniversitesi
- **CELI** (Certificato di Conoscenza della Lingua Italiana): Perugia Yabancılar Üniversitesi
- **PLIDA** (Progetto Lingua Italiana Dante Alighieri): Società Dante Alighieri
- **CERT.IT**: Roma Tre Üniversitesi

Dört belge de İtalyan kurumlarınca tanınır ve süresiz geçerlidir. Bu belgeler, İtalyanca sertifikalar için oluşturulan kalite çerçevesi CLIQ (Certificazione Lingua Italiana di Qualità) kapsamındadır; bazı üniversiteler ilanlarında doğrudan “CLIQ belgesi” ifadesini kullanır.

## Seviye karşılıkları tablosu

| Avrupa seviyesi | CELI (Perugia) | CILS (Siena) | PLIDA | CERT.IT (Roma Tre) |
|---|---|---|---|---|
| A1 | CELI Impatto | CILS A1 | PLIDA A1 | — |
| A2 | CELI 1 | CILS A2 | PLIDA A2 | — |
| B1 | CELI 2 | CILS Uno | PLIDA B1 | ele.IT |
| B2 | CELI 3 | CILS Due | PLIDA B2 | — |
| C1 | CELI 4 | CILS Tre | PLIDA C1 | — |
| C2 | CELI 5 | CILS Quattro | PLIDA C2 | IT |

Üniversite başvurusu için hedeflenmesi gereken satır **B2**’dir: CELI 3, CILS Due veya PLIDA B2. Roma Tre’nin CERT.IT sisteminde İtalyan Kültür Enstitülerinin tablosunda B1 (ele.IT) ve C2 (IT) düzeyleri yer alır; bu nedenle B2 isteyen bir üniversite için diğer üç belgeden biri daha pratik bir seçimdir.

## Sınavlar hangi becerileri ölçer?

Dört sınav da Avrupa Ortak Çerçevesi’ne göre hazırlanır ve dört temel beceriyi ölçer: dinleme, okuma, yazma ve konuşma. CILS’te ayrıca dil yapıları (gramer) bölümü bulunur. Konuşma bölümü genellikle sınav görevlisiyle yüz yüze yapılır. Bazı sınavlarda bir bölümden kalırsanız, belirli bir süre içinde yalnızca o bölümü tekrar edebilirsiniz; bu kural belgeye göre değişir.

Hangisi daha kolay sorusunun net bir cevabı yoktur. Seçimi genellikle sınav tarihinin size uygunluğu ve yakınınızdaki merkezin hangi belgeyi sunduğu belirler.

## Türkiye’de sınav merkezleri

Türkiye’de İtalyanca sınavlarının en bilinen adresi **İstanbul İtalyan Kültür Enstitüsü**’dür (Istituto Italiano di Cultura di Istanbul). İtalya Dışişleri Bakanlığı’nın resmi sayfasına göre Enstitü, Perugia Yabancılar Üniversitesi’nin **CELI** sınavı için yılda **iki oturum** düzenler ve İtalyanca kursları da sunar.

İstanbul dışındaki şehirlerde (Ankara, İzmir vb.) hangi sınavın yapıldığını ve CILS ile PLIDA’nın Türkiye’de güncel bir merkezi olup olmadığını bu sayfa için doğrulayamadık. Sınav kurumlarının merkez listeleri değişebildiği için kayıt öncesinde Siena, Perugia ve Dante Alighieri’nin kendi sitelerindeki güncel merkez listesine bakmak gerekir. Türkiye’de uygun tarih bulunamazsa, sınava İtalya’daki bir merkezde de girilebilir; birçok öğrenci bunu İtalya’da yapılan bir dil kursuyla birleştirir.

## Sınav takvimi ve ücretler

| Konu | Genel durum |
|---|---|
| Oturum sayısı | Merkeze göre değişir; İstanbul’da CELI için yılda 2 oturum |
| Kayıt | Genellikle sınavdan 1–2 ay önce kapanır |
| Ücret | Merkeze ve seviyeye göre yaklaşık 80–200 € |
| Sonuç | Genellikle birkaç ay içinde |
| Geçerlilik | Süresiz |

Ücret seviye yükseldikçe artar ve her merkez kendi ücretini ayrıca duyurur. Sonuçların açıklanması ve belgenin basılması birkaç ay sürebildiği için, B2 belgesini başvuru yılından önceki sonbahar veya kış oturumunda almak takvim açısından en güvenli seçenektir.

## B2’ye ne kadar sürede ulaşılır?

Sıfırdan başlayan bir öğrencinin B2 düzeyine ulaşması, yoğun ve düzenli çalışmayla genellikle 9–12 ay sürer. Türkçe ile İtalyancanın yapısı farklı olsa da İtalyancanın telaffuzu Türk öğrenciler için görece kolaydır. En hızlı yol, temel düzeyi Türkiye’de alıp bir süre İtalya’da yoğun kursa katılmaktır. İtalya’daki dil okulu seçeneklerini [İtalya dil okulları](/yurtdisi-dil-okullari/italya) sayfasında bulabilirsiniz.

Önerdiğimiz yol haritası:

1. **0–3. ay:** A1–A2, temel gramer ve günlük iletişim.
2. **4–7. ay:** B1, okuma ve dinleme ağırlıklı çalışma.
3. **8–12. ay:** B2, yazma ve konuşma pratiği, deneme sınavları ve sınav kaydı.

## Hangi belgeyi seçmeliyim?

- Üniversite başvurusu için: CELI 3, CILS Due veya PLIDA B2; üniversitenin ilanında özel bir belge adı geçiyorsa ona uyun.
- Türkiye’de girmek istiyorsanız: İstanbul’daki CELI oturumları en somut seçenek.
- İtalya’da dil kursuna gidecekseniz: Kursun yapıldığı şehirdeki merkezde CILS veya CELI’ye girebilirsiniz.

İtalyanca programlara başvuran öğrencilerimizle dil planını program listesiyle birlikte hazırlıyoruz; bölüm seçenekleri için [İtalya’da okunabilecek bölümler](/italyada-egitim/bolumler) sayfasına göz atabilirsiniz.

## Sınav günü için pratik ipuçları

- **Kimlik:** Kayıtta kullandığınız pasaport veya kimlik belgesini mutlaka yanınızda getirin.
- **Yazma bölümü:** Görevlerde istenen kelime sınırına uyun; konu dışına çıkmak ve sınırın çok altında kalmak puan kaybettirir.
- **Dinleme bölümü:** Kayıtlar genellikle iki kez dinletilir; ilk dinlemede genel anlamı, ikincisinde ayrıntıları yakalamaya çalışın.
- **Konuşma bölümü:** Kısa ve ezber cevaplar yerine düşüncelerinizi örneklerle açıklamaya çalışın; görevli akıcılığı ve iletişim becerisini değerlendirir.
- **Zaman:** Her bölümün süresini önceden bilin ve deneme sınavlarıyla alışın.

Belgeniz elinize ulaştığında, üniversite başvurusunda taranmış kopyasını yükleyecek, kesin kayıt sırasında ise aslını göstereceksiniz. Belgeyi beklerken sınav sonuç yazısı da bazı üniversitelerce geçici olarak kabul edilebilir; bunu başvurduğunuz programın ilanından kontrol etmek gerekir.

## Dil belgesi yoksa ne olur?

Belgeniz başvuru sırasında hazır değilse her şey bitmiş değildir. Bazı üniversiteler İtalyanca programlar için kendi dil sınavlarını yapar; örneğin Politecnico di Milano mimarlık adayları için CISIA’nın uzaktan yapılan İtalyanca testini kabul etti. Bazı programlar ise öğrenciyi kabul edip birinci yıl içinde belirli bir seviyeyi kanıtlamasını şart koşar. Yine de bu seçenekler programa göre değişir ve vize aşamasında dil seviyesinin sorgulanma ihtimali vardır. En güvenli yol, başvuru yılından önce B2 belgesini almaktır.`,
    unis: ['siena-ve-perugia-yabancilar-universitesi', 'roma-tre-universitesi'],
    related: [
      '/yurtdisi-dil-okullari/italya',
      '/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi',
      '/italyada-egitim/hizmetler/ogrenci-vizesi',
      '/italyada-egitim/sinavlar/tolc',
      '/yurtdisi-dil-okullari/italya/floransa-dil-okullari',
    ],
    faqs: [
      { q: 'CILS ile CELI arasındaki fark nedir?', a: 'CILS Siena Yabancılar Üniversitesi, CELI Perugia Yabancılar Üniversitesi tarafından verilir. İkisi de Avrupa Ortak Çerçevesi’ne göre seviyelendirilir, İtalyan kurumlarınca tanınır ve süresiz geçerlidir.' },
      { q: 'İtalya’da üniversite için hangi seviye gerekir?', a: 'İtalyanca programların çoğu B2 düzeyi ister. Bu, CELI 3, CILS Due veya PLIDA B2 belgesine karşılık gelir. İngilizce programlarda İtalyanca belgesi istenmez.' },
      { q: 'Türkiye’de CELI sınavına nerede girilir?', a: 'İstanbul İtalyan Kültür Enstitüsü, Perugia Yabancılar Üniversitesi’nin CELI sınavı için yılda iki oturum düzenler. Güncel tarihler Enstitü tarafından duyurulur.' },
      { q: 'CILS veya CELI sınav ücreti ne kadar?', a: 'Ücret merkeze ve seviyeye göre değişir; yaklaşık 80–200 € aralığındadır. Her sınav merkezi kendi ücretini oturum öncesinde açıklar.' },
      { q: 'İtalyanca dil belgesinin geçerlilik süresi var mı?', a: 'CILS, CELI, PLIDA ve CERT.IT belgeleri süresiz geçerlidir. Yine de bazı üniversiteler daha yakın tarihli belge isteyebilir.' },
      { q: 'PLIDA nedir?', a: 'PLIDA, Società Dante Alighieri’nin verdiği İtalyanca dil belgesidir. A1’den C2’ye altı seviyesi vardır ve İtalya Dışişleri Bakanlığı tarafından tanınır.' },
    ],
    updated: '2026-12-02',
  },
]
