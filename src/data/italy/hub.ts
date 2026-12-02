// /italyada-egitim ana sayfasının içeriği ve IMAT puan hesaplama ayarları.
import type { Faq } from '../programs'

export const italyUpdated = '2026-12-02'

/**
 * Çözüm ortağı notu (hub SSS altında gösterilir). Kaldırmak için boş string yapın.
 * 2026-12-02: Tampa, İtalya programlarında Pisa Education ile çözüm ortaklığı kurdu.
 */
export const italyPartnerNote = 'İtalya programlarımızı, İtalya’da eğitim alanında uzun yıllara dayanan deneyime sahip çözüm ortağımız Pisa Education ile birlikte yürütüyoruz; İtalya’daki yerel işlemlerde öğrencilerimiz yalnız kalmıyor.'

export const italyFacts = [
  { label: 'Devlet üniversitesi ücreti', value: 'Gelire göre, yıllık ~160 – 4.000 €' },
  { label: 'Özel üniversite', value: 'Yıllık ~7.000 – 25.000 €' },
  { label: 'Eğitim dili', value: 'İtalyanca ve İngilizce' },
  { label: 'Lisans / Yüksek lisans', value: '3 yıl / 2 yıl' },
  { label: 'Tıp, diş, hukuk', value: 'Tek döngü 5–6 yıl' },
  { label: 'Burs', value: 'Bölgesel DSU bursu (gelire göre)' },
]

export const italyAdvantages = [
  { title: 'Gelire bağlı düşük katkı payı', text: 'Devlet üniversitelerinde yıllık ücret ailenizin gelir ve varlığına göre hesaplanır (ISEE parificato). Pek çok Türk öğrenci Avrupa ortalamasının çok altında bir ücret öder. Ayrıntılar [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) sayfasında.' },
  { title: 'DSU bursu: harç muafiyeti, yurt ve yemek', text: 'Bölgesel burs kurumları gelir şartını karşılayan uluslararası öğrencilere de katkı payı muafiyeti, nakit burs, yurt ve yemekhane desteği verir. Bkz. [burs başvurusu](/italyada-egitim/hizmetler/burs-basvurusu).' },
  { title: 'Tamamen İngilizce bölümler', text: 'Tıp, mühendislik, ekonomi, mimarlık ve tasarımda İngilizce lisans ve yüksek lisans programlarının sayısı her yıl artıyor. İtalyanca bilmeden başlayıp okurken öğrenmek mümkün.' },
  { title: 'YKS şartı olmadan başvuru', text: '12 yıllık lise diploması olan öğrenciler doğrudan lisansa başvurabilir; seçimde üniversitenin kendi sınavı, TOLC, SAT ya da IMAT belirleyicidir. Bkz. [kayıt şartları](/italyada-egitim/rehber/diploma-turlerine-gore-kayit-sartlari).' },
  { title: 'Tasarım, moda ve mimarlıkta dünya merkezi', text: 'Milano, Floransa ve Roma’daki tasarım okulları ile Politecnico’lar, sektörle iç içe eğitim ve güçlü portfolyo imkânı sunar.' },
  { title: 'AB diploması ve Schengen', text: 'Bologna sürecine dahil bir AB ülkesinde alınan diploma Avrupa’da tanınır; öğrenci oturum izniyle Schengen bölgesinde seyahat edebilirsiniz.' },
]

/** Ana sayfada öne çıkan üniversiteler (universities/list.ts slug'ları) */
export const italyFeatured = [
  'milano-politeknik-universitesi',
  'torino-politeknik-universitesi',
  'bologna-universitesi',
  'milano-universitesi',
  'padova-universitesi',
  'roma-sapienza-universitesi',
  'roma-tor-vergata-universitesi',
  'pavia-universitesi',
  'bocconi-universitesi',
  'humanitas-universitesi',
  'unicamillus-universitesi',
  'naba-universitesi',
  'domus-academy',
  'istituto-marangoni',
  'ied-istituto-europeo-di-design',
]

export const italySteps = [
  { title: 'Ön görüşme ve profil analizi', text: 'Not ortalamanızı, dil seviyenizi, hedef bölümünüzü ve bütçenizi değerlendirip size uygun üniversite listesini çıkarıyoruz.' },
  { title: 'Sınav ve dil planı', text: 'IMAT, TOLC, CEnT-S, SAT veya üniversitenin kendi testi; IELTS ya da İtalyanca belge için takvim kuruyoruz.' },
  { title: 'Üniversite başvuruları', text: 'Üniversite portallarında ön değerlendirme başvurularını, motivasyon mektubu ve portfolyo hazırlığıyla birlikte yapıyoruz.' },
  { title: 'Kabul ve Universitaly', text: 'Ön kabulün ardından Universitaly ön başvurusunu, CIMEA veya DoV belgesini ve tercüme-apostil işlemlerini tamamlıyoruz.' },
  { title: 'Burs ve konaklama', text: 'ISEE parificato için belgeleri hazırlıyor, DSU burs ve yurt başvurularını takvimine göre yapıyor, konaklama seçeneklerini araştırıyoruz.' },
  { title: 'Öğrenci vizesi', text: 'Ulusal D tipi öğrenci vizesi dosyanızı, finansal yeterlilik ve konaklama belgeleriyle eksiksiz hazırlıyoruz.' },
  { title: 'İtalya’da ilk hafta', text: 'Codice fiscale, 8 gün içinde oturum izni başvurusu, üniversite kaydı, banka ve SIM kart gibi ilk adımlarda yanınızdayız.' },
]

export const italyFaqs: Faq[] = [
  { q: 'İtalya’da üniversite okumak için YKS şart mı?', a: 'Hayır, genel kural olarak 12 yıllık lise eğitimini tamamlamış olmak yeterlidir. Seçim üniversitenin kendi sınavı, TOLC, SAT ya da tıp için IMAT ile yapılır. Bazı üniversiteler dosyada YKS sonuç belgesi isteyebilir; hedef programın şartını başvurudan önce birlikte kontrol ediyoruz. Ayrıntılar [kayıt şartları](/italyada-egitim/rehber/diploma-turlerine-gore-kayit-sartlari) rehberinde.' },
  { q: 'İtalya’da üniversite ücretleri ne kadar?', a: 'Devlet üniversitelerinde katkı payı aile gelirine göre hesaplanır ve yıllık yaklaşık 160 € ile 4.000 € arasında değişir; bazı üniversiteler AB dışı öğrencilere sabit ücret uygular. Özel üniversite ve tasarım okullarında yıllık ücret yaklaşık 7.000–25.000 € aralığındadır. Ayrıntılar için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari).' },
  { q: 'İtalya’da İngilizce eğitim var mı?', a: 'Evet. Özellikle yüksek lisansta yüzlerce İngilizce program vardır; lisansta tıp, diş hekimliği, mühendislik, ekonomi, mimarlık ve tasarımda İngilizce seçenekler artıyor. İngilizce programlar için genellikle IELTS 5.5–6.5 veya eşdeğeri istenir. Bkz. [İngilizce programlar ve dil belgesi](/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi).' },
  { q: 'İtalya’da tıp okumak için hangi sınava girilir?', a: 'Devlet üniversitelerinin İngilizce tıp ve diş hekimliği programları IMAT ile öğrenci alır; özel üniversiteler (Humanitas, San Raffaele, Cattolica, UniCamillus gibi) kendi sınavlarını yapar. İtalyanca tıp programlarında ise 2025/26’dan itibaren yeni bir giriş modeli uygulanıyor. Ayrıntılar [İtalya’da tıp](/italyada-egitim/bolumler/tip) ve [IMAT](/italyada-egitim/sinavlar/imat) sayfalarında.' },
  { q: 'İtalya diploması Türkiye’de geçerli mi?', a: 'İtalyan devlet ve tanınmış özel üniversitelerinin diplomaları YÖK denklik sürecinde değerlendirilir. Denklik program, öğrenim süresi ve eğitim şekline göre verilir; uzaktan eğitim programları ve bazı özel kurum sertifikaları denklik alamayabilir. Kayıttan önce programın durumunu birlikte kontrol ediyoruz. Bkz. [YÖK denkliği](/bilgi-bankasi/yok-denkligi).' },
  { q: 'İtalya’da öğrenciyken çalışabilir miyim?', a: 'Evet. Öğrenci oturum izniyle haftada en fazla 20 saat, yılda en fazla 1.040 saat çalışabilirsiniz. Ayrıntılar [öğrenciyken çalışma](/italyada-egitim/rehber/ogrenciyken-calisma) rehberinde.' },
  { q: 'İtalya’da aylık yaşam maliyeti ne kadar?', a: 'Şehre göre değişir: Milano’da konaklama dahil ayda yaklaşık 1.100–1.500 €, Bologna, Roma ve Floransa’da 900–1.300 €, Torino ve Padova’da 800–1.100 €, güney şehirlerinde 650–900 € öngörmek gerçekçidir. Ayrıntılar [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberinde.' },
  { q: 'İtalya’ya başvurular ne zaman başlar?', a: 'Eylül/Ekim’de başlayan akademik yıl için başvurular bir önceki yılın sonbaharında açılır. İngilizce programlarda ilk başvuru turları genellikle Ekim–Ocak arasındadır; Universitaly ön başvurusu ve vize yaz aylarında tamamlanır. Adım adım takvim için [başvuru süreci](/italyada-egitim/basvuru-sureci) sayfamıza bakın.' },
]

/** Sayfa içi "İlgili sayfalar" listesinde İtalya dışındaki yolların okunur adları */
export const italyLinkLabels: Record<string, string> = {
  '/universiteler/italya': 'İtalya üniversiteleri',
  '/italyada-egitim': 'İtalya’da eğitim',
  '/italyada-egitim/sinavlar/imat-puan-hesaplama': 'IMAT puan hesaplama',
  '/lisans-programlari/italya': 'İtalya’da lisans',
  '/yurtdisi-yuksek-lisans/italya': 'İtalya’da yüksek lisans',
  '/yurtdisi-dil-okullari/italya': 'İtalya dil okulları',
  '/yurtdisi-dil-okullari/italya/milano-dil-okullari': 'Milano dil okulları',
  '/yurtdisi-dil-okullari/italya/roma-dil-okullari': 'Roma dil okulları',
  '/yurtdisi-dil-okullari/italya/floransa-dil-okullari': 'Floransa dil okulları',
  '/yurtdisi-yaz-okullari/italya': 'İtalya yaz okulları',
  '/fiyatlar/italya-universite-fiyatlari': 'İtalya üniversite fiyatları',
  '/fiyatlar/italya-tip-fakultesi-ucretleri': 'İtalya tıp fakültesi ücretleri',
  '/ulkeler/italya': 'İtalya ülke rehberi',
  '/blog/italyada-burslu-universite': 'İtalya’da burslu üniversite',
  '/bilgi-bankasi/universitaly-on-basvuru': 'Universitaly ön başvurusu',
  '/bilgi-bankasi/cimea-dov-nedir': 'CIMEA ve DoV nedir?',
  '/bilgi-bankasi/codice-fiscale-nedir': 'Codice fiscale nedir?',
  '/bilgi-bankasi/permesso-di-soggiorno': 'Permesso di soggiorno',
  '/bilgi-bankasi/italya-dsu-bursu-isee': 'DSU bursu ve ISEE',
  '/bilgi-bankasi/yok-denkligi': 'YÖK denkliği',
  '/bilgi-bankasi/apostil-ve-yeminli-tercume': 'Apostil ve yeminli tercüme',
  '/bilgi-bankasi/erasmus-nedir': 'Erasmus nedir?',
  '/bilgi-bankasi/avrupada-tip-egitimi': 'Avrupa’da tıp eğitimi',
  '/bilgi-bankasi/ielts': 'IELTS',
  '/bilgi-bankasi/toefl': 'TOEFL',
  '/bilgi-bankasi/sat-act': 'SAT ve ACT',
  '/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir': 'Motivasyon mektubu',
  '/bilgi-bankasi/referans-mektubu': 'Referans mektubu',
  '/bilgi-bankasi/saglik-sigortasi': 'Sağlık sigortası',
  '/basvuru': 'Başvuru formu',
  '/iletisim': 'İletişim',
}

/** IMAT puanlama (MUR kararnamesi). 2026 sınavı: 60 soru, 100 dakika. Kurallar değişirse yalnızca burayı güncelleyin. */
export const imatConfig = {
  title: 'IMAT 2026 formatı',
  minutes: 100,
  correct: 1.5,
  wrong: -0.4,
  blank: 0,
  sections: [
    { name: 'Okuma becerileri ve genel bilgi', questions: 4 },
    { name: 'Mantık ve problem çözme', questions: 5 },
    { name: 'Biyoloji', questions: 23 },
    { name: 'Kimya', questions: 15 },
    { name: 'Fizik ve matematik', questions: 13 },
  ],
}
