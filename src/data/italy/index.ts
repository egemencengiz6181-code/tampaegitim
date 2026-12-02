// İtalya'da Eğitim bölümünün hafif listesi: hub sayfaları, menü, rota ve site haritası bu dosyayı kullanır.
// Tam içerik (ItalyArticle) aşağıdaki dosyalardadır ve yalnızca ilgili sayfada yüklenir.
// Yeni sayfa eklerken hem buraya hem içerik dosyasına ekleyin; uyuşmazsa prerender hata verir (italyListMismatch).
import type { ItalyKind } from './types'

export type ItalyFile = 'genel' | 'bolumler-a' | 'bolumler-b' | 'hizmetler' | 'sinavlar' | 'rehber-a' | 'rehber-b' | 'rehber-c'

export type ItalyMeta = { kind: ItalyKind; slug: string; label: string; summary: string; file: ItalyFile; group?: string }

export const italyBase = '/italyada-egitim'

const seg: Record<ItalyKind, string> = { genel: '', bolum: 'bolumler', hizmet: 'hizmetler', sinav: 'sinavlar', rehber: 'rehber' }

export const italyPath = (x: { kind: ItalyKind; slug: string }) => (x.kind === 'genel' ? `${italyBase}/${x.slug}` : `${italyBase}/${seg[x.kind]}/${x.slug}`)

/** Liste (hub) sayfaları */
export const italyHubs: { kind: Exclude<ItalyKind, 'genel'>; path: string; label: string; title: string }[] = [
  { kind: 'bolum', path: `${italyBase}/bolumler`, label: 'Bölümler', title: 'İtalya’da Okunabilecek Bölümler' },
  { kind: 'hizmet', path: `${italyBase}/hizmetler`, label: 'Hizmetler', title: 'İtalya’da Öğrenci Hizmetlerimiz' },
  { kind: 'sinav', path: `${italyBase}/sinavlar`, label: 'Sınavlar', title: 'İtalya Üniversite Giriş Sınavları' },
  { kind: 'rehber', path: `${italyBase}/rehber`, label: 'Rehber', title: 'İtalya’da Eğitim Rehberi' },
]

export const italyImatCalcPath = `${italyBase}/sinavlar/imat-puan-hesaplama`

// summary alanları içerik dosyalarındaki description'dan kopyalandı; içerik değişirse elle güncelleyin.
export const italyList: ItalyMeta[] = [
  // Genel
  { kind: 'genel', slug: 'basvuru-sureci', label: 'İtalya üniversite başvuru süreci', summary: 'İtalya’da üniversite başvurusu 2027/28: takvim, ön değerlendirme, giriş sınavları, Universitaly, CIMEA/DoV, dil belgesi, vize ve varış sonrası işlemler.', file: 'genel' },

  // Bölümler
  { kind: 'bolum', slug: 'tip', label: 'Tıp', summary: 'İtalya’da tıp okumak: 6 yıllık program, İngilizce tıpta IMAT, İtalyancada semestre filtro, devlet ve özel üniversite ücretleri, YÖK denkliği ve STS.', file: 'bolumler-a', group: 'Sağlık' },
  { kind: 'bolum', slug: 'dis-hekimligi', label: 'Diş hekimliği', summary: 'İtalya’da diş hekimliği: 6 yıllık Odontoiatria programı, İngilizce programlarda IMAT, İtalyancada semestre filtro, kontenjanlar, ücretler ve YÖK denkliği.', file: 'bolumler-a', group: 'Sağlık' },
  { kind: 'bolum', slug: 'eczacilik', label: 'Eczacılık', summary: 'İtalya’da eczacılık: 5 yıllık Farmacia programı, Tor Vergata ve Bologna’da İngilizce seçenek, CEnT-S ile giriş, ücretler, staj ve Türkiye’de YÖK denkliği.', file: 'bolumler-a', group: 'Sağlık' },
  { kind: 'bolum', slug: 'hemsirelik', label: 'Hemşirelik', summary: 'İtalya’da hemşirelik: 3 yıllık meslek yetkili lisans, Eylül’deki giriş sınavı, Sapienza, Palermo ve UniCamillus’ta İngilizce program, ücretler ve denklik.', file: 'bolumler-a', group: 'Sağlık' },
  { kind: 'bolum', slug: 'veterinerlik', label: 'Veterinerlik', summary: 'İtalya’da veterinerlik: 5 yıllık tek aşamalı program, Bologna’da İngilizce bölüm ve IMAT, İtalyancada semestre filtro, ücretler ve Türkiye’de YÖK denkliği.', file: 'bolumler-a', group: 'Sağlık' },
  { kind: 'bolum', slug: 'psikoloji', label: 'Psikoloji', summary: 'İtalya’da psikoloji: 3+2 yıllık sistem, Padova ve Cattolica’da İngilizce lisans, İngilizce yüksek lisanslar, ücretler, psikolog olma yolu ve YÖK denkliği.', file: 'bolumler-a', group: 'Sosyal bilimler' },
  { kind: 'bolum', slug: 'hukuk', label: 'Hukuk', summary: 'İtalya’da hukuk: 5 yıllık İtalyanca Giurisprudenza, Bocconi Global Law, ücretler, İtalya’da avukatlık yolu ve Türkiye’de denklik, HMGS ve staj gerçeği.', file: 'bolumler-a', group: 'Sosyal bilimler' },
  { kind: 'bolum', slug: 'isletme-ve-ekonomi', label: 'İşletme ve ekonomi', summary: 'İtalya’da işletme ve ekonomi: İngilizce lisans ve yüksek lisans, Bocconi, Luiss, Ca’ Foscari, Bologna, CEnT-S ve SAT ile giriş, ücretler ve denklik.', file: 'bolumler-a', group: 'Sosyal bilimler' },
  { kind: 'bolum', slug: 'uluslararasi-iliskiler', label: 'Uluslararası ilişkiler', summary: 'İtalya’da uluslararası ilişkiler: Bologna, Milano ve Roma’da İngilizce lisans ve yüksek lisans, CEnT-S ile giriş, devlet ve özel ücretler, denklik.', file: 'bolumler-a', group: 'Sosyal bilimler' },
  { kind: 'bolum', slug: 'muhendislik', label: 'Mühendislik', summary: 'İtalya’da mühendislik 3+2 yıl sürer. TOLC-I, CEnT-S ve Polimi TOL sınavları, İngilizce programlar, Politecnico’lar, ücretler ve YÖK denkliği.', file: 'bolumler-b', group: 'Mühendislik ve mimarlık' },
  { kind: 'bolum', slug: 'bilgisayar-muhendisligi', label: 'Bilgisayar mühendisliği', summary: 'İtalya’da bilgisayar mühendisliği ve Informatica farkı, İngilizce lisans programları, TOLC-I ve CEnT-S sınavları, ücretler ve Türkiye’de mühendis unvanı.', file: 'bolumler-b', group: 'Mühendislik ve mimarlık' },
  { kind: 'bolum', slug: 'mimarlik', label: 'Mimarlık', summary: 'İtalya’da mimarlık 3+2 ya da 5 yıllık tek programla okunur. ARCHED sınavı, Polimi ve Polito’da İngilizce mimarlık, ücretler, YÖK denkliği ve oda kaydı.', file: 'bolumler-b', group: 'Mühendislik ve mimarlık' },
  { kind: 'bolum', slug: 'ic-mimarlik', label: 'İç mimarlık', summary: 'İtalya’da iç mimarlık Polimi’de Interior Design lisansı ya da Marangoni, IED, NABA gibi okullarda okunur. Diploma türü, dil, TOLD, ücret ve denklik.', file: 'bolumler-b', group: 'Sanat ve tasarım' },
  { kind: 'bolum', slug: 'moda-ve-tasarim', label: 'Moda ve tasarım', summary: 'Milano ve Floransa’da moda ve tasarım okulları: Marangoni, NABA, IED, Polimi. MUR onaylı diploma farkı, portfolyo, ücretler 2027 ve Türkiye’de denklik.', file: 'bolumler-b', group: 'Sanat ve tasarım' },
  { kind: 'bolum', slug: 'guzel-sanatlar', label: 'Güzel sanatlar', summary: 'İtalya’da resim, heykel, grafik ve sinema güzel sanatlar akademilerinde okunur. Brera, RUFA, NABA, Accademia Italiana; giriş sınavı, dil, ücret ve diploma.', file: 'bolumler-b', group: 'Sanat ve tasarım' },
  { kind: 'bolum', slug: 'muzik', label: 'Müzik ve konservatuvar', summary: 'İtalya’da müzik konservatuvarlarda AFAM sistemiyle okunur. Triennio ve biennio, yetenek sınavı, İtalyanca B2 şartı, ücretler, Milano Verdi Konservatuvarı.', file: 'bolumler-b', group: 'Sanat ve tasarım' },
  { kind: 'bolum', slug: 'gastronomi', label: 'Gastronomi', summary: 'İtalya’da gastronomi bilimleri lisansı ile profesyonel aşçılık programı farkı. Bologna, Parma, Napoli, Pollenzo; dil şartı, ücretler, Türkiye’de denklik.', file: 'bolumler-b', group: 'Sanat ve tasarım' },

  // Hizmetler
  { kind: 'hizmet', slug: 'universite-kayit', label: 'Üniversite başvuru ve kayıt', summary: 'İtalya’da üniversite başvuru ve kayıt işlemleri: program seçimi, ön değerlendirme, Universitaly, yüksek lisans başvuruları, kesin kayıt ve Tampa desteği.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'ogrenci-vizesi', label: 'İtalya öğrenci vizesi', summary: 'İtalya öğrenci vizesi (D tipi) için belgeler, 10.179,85 € geçim şartı, sigorta, konaklama, iDATA başvurusu, son tarihler ve sık yapılan hatalar.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'konsolosluk-ve-denklik', label: 'Konsolosluk, DoV ve belge tasdiki', summary: 'İtalya için DoV ve CIMEA farkı, apostil ve yeminli tercüme sırası, Ankara, İstanbul ve İzmir temsilcilikleri ve YÖK tanınma kontrolü adım adım.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'oturum-izni', label: 'Oturum izni (permesso di soggiorno)', summary: 'İtalya’da öğrenci oturum izni başvurusu: 8 iş günü kuralı, Poste Italiane kit postale, ücretler, Questura randevusu, ricevuta ve yenileme şartları.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'burs-basvurusu', label: 'Burs başvurusu (DSU ve ISEE)', summary: 'İtalya’da DSU burs başvurusu için ISEE parificato hazırlığı: Türkiye’den alınacak gelir ve varlık belgeleri, CAF süreci, takvim ve yaklaşık burs tutarları.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'yurt-basvurusu', label: 'Yurt başvurusu', summary: 'İtalya’da yurt başvurusu: bölgesel kurum yurtları, üniversite rezidansları ve özel öğrenci rezidansları; başvuru zamanı, belgeler ve yaklaşık ücretler.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'konaklama', label: 'Konaklama ayarlama', summary: 'İtalya’da öğrenci konaklaması: şehirlere göre kira aralıkları, sözleşme türleri, cedolare secca, depozito ve kiralık ev dolandırıcılığından korunma.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'karsilama', label: 'Havalimanı karşılama ve ilk hafta', summary: 'İtalya’ya varışta karşılama ve ilk hafta: havalimanı, codice fiscale, oturum izni, üniversite kaydı, sağlık kaydı, SIM kart ve banka için kontrol listesi.', file: 'hizmetler' },
  { kind: 'hizmet', slug: 'sim-kart-banka-ulasim', label: 'SIM kart, banka hesabı ve ulaşım kartı', summary: 'İtalya’da öğrenciler için SIM kart, banka ve dijital hesap, öğrenci ulaşım abonelikleri: operatörler, gerekli belgeler, şehir örnekleri ve sık hatalar.', file: 'hizmetler' },

  // Sınavlar
  { kind: 'sinav', slug: 'imat', label: 'IMAT', summary: 'IMAT nedir, kimler girer? 60 soru, 100 dakika, +1,5 / -0,4 puanlama, 2026 sınavı, AB dışı kontenjanlar, sıralama, kaydırma ve hazırlık planı tek sayfada.', file: 'sinavlar' },
  { kind: 'sinav', slug: 'tolc', label: 'TOLC sınavları', summary: 'TOLC sınavı nedir? CISIA’nın TOLC-I, TOLC-E, TOLC-F, TOLC-B, TOLC-S ve diğer türleri, TOLC@CASA, 35 € ücret, puanlama ve TOLC kullanan üniversiteler.', file: 'sinavlar' },
  { kind: 'sinav', slug: 'cent-s', label: 'CEnT-S', summary: 'CEnT-S nedir? 65 soru, 140 dakika, 6 bölüm, 55 € ücret, 2027/28 için 5 dönem, CEnT@CASA ile Türkiye’den sınav ve CEnT-S kabul eden üniversiteler.', file: 'sinavlar' },
  { kind: 'sinav', slug: 'til-politecnico-di-torino', label: 'TIL (Politecnico di Torino)', summary: 'Politecnico di Torino giriş sınavı: TIL-I, TIL-D ve TIL-A yapısı, SAT alternatifi ve 2027/28’den itibaren TOLC ile CEnT-S’e geçiş. Takvim ve öneriler.', file: 'sinavlar' },
  { kind: 'sinav', slug: 'mimarlik-sinavi', label: 'Mimarlık giriş sınavları', summary: 'İtalya’da mimarlık için giriş sınavı: ulusal kararname, CISIA’nın ARCHED testi, Politecnico di Milano ve Politecnico di Torino sınavları, puanlama, takvim.', file: 'sinavlar' },
  { kind: 'sinav', slug: 'bocconi-test', label: 'Bocconi Online Test', summary: 'Bocconi Online Test nedir? 50 soru, 75 dakika, puanlama, SAT ve ACT alternatifi, 2027/28 Early ve Winter dönemleri, yüksek lisansta GMAT ve GRE farkı.', file: 'sinavlar' },
  { kind: 'sinav', slug: 'cils-celi', label: 'CILS, CELI ve İtalyanca dil belgeleri', summary: 'CILS, CELI, PLIDA ve CERT.IT nedir? Seviye karşılıkları, üniversite ve vize için gereken B2 düzeyi, Türkiye’de sınav merkezleri ve yaklaşık ücretler.', file: 'sinavlar' },

  // Rehber
  { kind: 'rehber', slug: 'egitim-sistemi', label: 'İtalyan yükseköğretim sistemi', summary: 'İtalya’da eğitim sistemi nasıl işler? Laurea, laurea magistrale, ciclo unico, CFU kredisi, AFAM ve ITS Academy farkları ile devlet ve özel üniversiteler.', file: 'rehber-a', group: 'Eğitim sistemi' },
  { kind: 'rehber', slug: 'notlandirma-ve-sinav-donemleri', label: 'Notlandırma ve sınav dönemleri', summary: 'İtalyan üniversitelerinde notlar 30 üzerinden verilir. 30 e lode, 110 e lode mezuniyet puanı, appello ve sessione kavramları ve sözlü sınavlar bu rehberde.', file: 'rehber-a', group: 'Eğitim sistemi' },
  { kind: 'rehber', slug: 'diploma-turlerine-gore-kayit-sartlari', label: 'Diploma türüne göre kayıt şartları', summary: 'Türk lise diploması, YKS şartı, IB, A-level, AP, meslek lisesi ve açık lise ile İtalya’da üniversiteye kayıt şartları. 12 yıl kuralı ve CIMEA belgeleri.', file: 'rehber-a', group: 'Eğitim sistemi' },
  { kind: 'rehber', slug: 'ingilizce-programlar-ve-dil-belgesi', label: 'İngilizce programlar ve dil belgesi', summary: 'İtalya’da İngilizce eğitim veren bölümler, kabul edilen IELTS, TOEFL ve Cambridge seviyeleri, muafiyet koşulları ve İtalyanca öğrenmenin değeri.', file: 'rehber-a', group: 'Eğitim sistemi' },
  { kind: 'rehber', slug: 'italyan-lisesi-ve-maturita', label: 'İtalyan lisesi mezunları ve Maturità', summary: 'Türkiye’deki İtalyan liseleri, Maturità sınavının yapısı ve puanlaması, İtalyan diplomasıyla İtalya’da üniversiteye İtalyan öğrenciler gibi başvuru hakkı.', file: 'rehber-a', group: 'Eğitim sistemi' },
  { kind: 'rehber', slug: 'akademik-takvim-ve-tatiller', label: 'Akademik takvim ve tatiller', summary: 'İtalyan üniversitelerinde dönemler ne zaman başlar, sınavlar hangi aylarda? Resmî tatiller, Noel ve Paskalya araları, ağustos kapanışı ve azizler günü.', file: 'rehber-a', group: 'Eğitim sistemi' },
  { kind: 'rehber', slug: 'yuksek-lisans-derece-turleri', label: 'Laurea Magistrale ve Master farkı', summary: 'İtalya’da laurea magistrale ile Master di I ve II livello arasındaki fark, MBA programları, YÖK denkliği açısından önemi ve doğru dereceyi seçme rehberi.', file: 'rehber-a', group: 'Yüksek lisans ve kariyer' },
  { kind: 'rehber', slug: 'doktora', label: 'İtalya’da doktora', summary: 'İtalya’da doktora (dottorato di ricerca) nasıl yapılır? Burslu PhD sistemi, bando ilanları, başvuru belgeleri, burs tutarı ve akademik kariyer olanakları.', file: 'rehber-a', group: 'Yüksek lisans ve kariyer' },
  { kind: 'rehber', slug: 'yasam-maliyeti', label: 'Yaşam maliyeti', summary: 'İtalya’da öğrenci olarak aylık ne harcanır? Milano’dan Palermo’ya 10 şehirde kira, mensa, ulaşım ve vize için istenen asgari tutar, 2026/27 verileriyle.', file: 'rehber-b', group: 'Yaşam' },
  { kind: 'rehber', slug: 'ogrenciyken-calisma', label: 'Öğrenciyken çalışma', summary: 'İtalya’da öğrenci oturum izniyle haftada 20 saat, yılda 1.040 saat çalışabilirsiniz. Sözleşme türleri, vergi kodu, staj (tirocinio) ve dikkat edilecekler.', file: 'rehber-b', group: 'Yaşam' },
  { kind: 'rehber', slug: 'saglik-sistemi-ve-sigorta', label: 'Sağlık sistemi ve öğrenci sigortası', summary: 'İtalya’da öğrenciler SSN’ye yıllık 700 € ile gönüllü kayıt olabilir ya da özel sigorta yaptırabilir. Tessera sanitaria, aile hekimi ve acil durum rehberi.', file: 'rehber-b', group: 'Yaşam' },
  { kind: 'rehber', slug: 'ogrenci-sehirleri', label: 'Öğrenci şehirleri', summary: 'Milano, Bologna, Padova, Torino, Pisa ve Napoli dahil İtalya’nın 10 öğrenci şehri: üniversiteler, aylık bütçe, şehir karakteri ve öğrenci deneyimleri.', file: 'rehber-b', group: 'Yaşam' },
  { kind: 'rehber', slug: 'milanoda-ogrenci-olmak', label: 'Milano’da öğrenci olmak', summary: 'Milano’da okumayı düşünenler için semt semt konaklama, ATM öğrenci abonmanı, üniversite kampüsleri, aylık bütçe ve kültürel yaşam üzerine pratik rehber.', file: 'rehber-b', group: 'Yaşam' },
  { kind: 'rehber', slug: 'mezuniyet-sonrasi-kariyer', label: 'Mezuniyet sonrası çalışma ve kariyer', summary: 'İtalya’da mezun olduktan sonra 9–12 aylık iş arama izni, çalışma iznine geçiş, AB Mavi Kart, öne çıkan sektörler ve yaklaşık başlangıç maaşları.', file: 'rehber-b', group: 'Yüksek lisans ve kariyer' },
  { kind: 'rehber', slug: 'partita-iva', label: 'Partita IVA (serbest çalışma)', summary: 'İtalya’da partita IVA nedir, nasıl açılır? Regime forfettario vergi oranları, sosyal güvenlik primi ve öğrenci oturum izniyle serbest çalışmanın sınırları.', file: 'rehber-b', group: 'Yüksek lisans ve kariyer' },
  { kind: 'rehber', slug: 'tipta-uzmanlik', label: 'Tıpta uzmanlık', summary: 'İtalya’da tıpta uzmanlık (specializzazione) nasıl yapılır? Ulusal SSM sınavı, AB dışı hekimler için şartlar, uzmanlık maaşı ve Türkiye’de TUS ve denklik.', file: 'rehber-b', group: 'Yüksek lisans ve kariyer' },
  { kind: 'rehber', slug: 'neden-italya', label: 'Neden İtalya’da okumalı?', summary: 'İtalya’da üniversite okumanın avantajları ve dezavantajları: düşük katkı payı, DSU bursu, İngilizce programlar, bürokrasi ve bütçe karşılaştırması.', file: 'rehber-c', group: 'Başlarken' },
  { kind: 'rehber', slug: 'en-iyi-universiteler', label: 'En iyi İtalyan üniversiteleri', summary: 'İtalya’nın en iyi üniversiteleri QS 2027, QS 2026 ve THE 2027’ye göre: Politecnico di Milano, Sapienza, Bologna, Padova ve alan bazında öne çıkanlar.', file: 'rehber-c', group: 'Başlarken' },
  { kind: 'rehber', slug: 'avrupanin-en-eski-universiteleri', label: 'Avrupa’nın en eski üniversiteleri', summary: 'Avrupa’nın en eski üniversiteleri kuruluş yıllarıyla: Bologna, Oxford, Paris, Salamanca, Padova ve Napoli. Bugün bu kurumlarda okumak mümkün mü?', file: 'rehber-c', group: 'Başlarken' },
  { kind: 'rehber', slug: 'bolgesel-burs-kurumlari', label: 'Bölgesel burs kurumları', summary: 'İtalya’da bölge bölge DSU burs kurumları: Lombardia, EDISU Piemonte, ER.GO, ESU, DSU Toscana, DiSCo Lazio, ADISURC, ERSU. 2026/27 ISEE sınırı ve tutarlar.', file: 'rehber-c', group: 'Burslar' },
  { kind: 'rehber', slug: 'hukumet-burslari', label: 'İtalyan hükümeti bursları', summary: 'İtalya Dışişleri (MAECI) bursları, Invest Your Talent in Italy, Bocconi, NABA ve Floransa bursları: Türk öğrenciler için uygunluk, tutar ve takvim.', file: 'rehber-c', group: 'Burslar' },
  { kind: 'rehber', slug: 'erasmus', label: 'İtalya’da Erasmus', summary: 'Türk üniversitesinden İtalya’ya Erasmus: hibe tutarları, başvuru şartları, en çok tercih edilen şehirler, vize ve İtalya’da okurken Erasmus’a çıkmak.', file: 'rehber-c', group: 'Burslar' },
  { kind: 'rehber', slug: 'tasarim-portfolyosu', label: 'Tasarım okulları için portfolyo', summary: 'NABA, Domus Academy, Marangoni, IED ve Politecnico di Milano için portfolyo hazırlama: içerik, dosya boyutu, okul bazında beklentiler ve 10 kural.', file: 'rehber-c', group: 'Başvuru' },
  { kind: 'rehber', slug: 'surdurulebilirlik-programlari', label: 'Sürdürülebilirlik programları', summary: 'İtalya’da sürdürülebilirlik odaklı lisans ve yüksek lisans: çevre mühendisliği, enerji, sürdürülebilir tasarım, tarım-gıda ve bu alanda güçlü üniversiteler', file: 'rehber-c', group: 'Başvuru' },
]

export const italyBySlug = (kind: ItalyKind, slug: string) => italyList.find((x) => x.kind === kind && x.slug === slug)
