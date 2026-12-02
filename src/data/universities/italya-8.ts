import type { University } from './types'

// İtalya üniversite detay sayfaları — Batch 8: yüksek araştırma okulları (scuole superiori),
// uluslararası kurumlar, yabancılar üniversiteleri ve papalık üniversiteleri.
// Bu kurumlar Türk öğrencilerin küçük bir kısmına hitap eder; metinler kimin için uygun olduklarını açıkça söyler.
// Ücretler ve burs tutarları yaklaşıktır; her çağrı döneminde resmi siteden kontrol edilmelidir.
// Bu kurumların hiçbiri Tampa’nın anlaşmalı kurumu olarak listelenmemiştir.
export const italya8Unis: University[] = [
  // ───────────────────────── SCUOLA NORMALE SUPERIORE ─────────────────────────
  {
    country: 'italya',
    slug: 'scuola-normale-superiore-pisa',
    name: 'Scuola Normale Superiore (Pisa)',
    official: 'Scuola Normale Superiore',
    city: 'Pisa',
    founded: '1810',
    type: 'Devlet',
    website: 'https://www.sns.it',
    seoTitle: 'Scuola Normale Superiore Pisa: Burslu Doktora ve Kabul',
    description:
      'Scuola Normale Superiore (Pisa) rehberi: burslu doktora (PhD), corso ordinario giriş sınavı, Pisa ve Floransa kampüsleri, kimler için uygun olduğu.',
    lead:
      'Scuola Normale Superiore, İtalya’nın en seçici yüksek araştırma okulu. Klasik anlamda bir üniversite değildir: küçük kontenjanlı, tamamen burslu bir doktora okulu ve sınavla öğrenci alan paralel bir “corso ordinario” programı sunar.',
    summary:
      'Scuola Normale Superiore, 1810’da Napolyon döneminde Pisa’da kurulan devlet statüsünde bir yüksek araştırma okuludur. Beşeri bilimler, fen bilimleri ve siyaset-sosyal bilimler alanlarında burslu doktora programları yürütür. Corso ordinario öğrencileri aynı anda Pisa Üniversitesi’nde lisans okur; kabul İtalyanca yazılı ve sözlü sınavla yapılır.',
    facts: [
      { label: 'Kurum türü', value: 'Scuola superiore (özel statülü devlet yüksek araştırma okulu)' },
      { label: 'Öğrenci sayısı', value: 'Birkaç yüz; corso ordinario ve doktora toplamı küçük ölçekte' },
      { label: 'Akademik birimler', value: 'Lettere e Filosofia, Scienze, Scienze Politico-Sociali' },
      { label: 'Eğitim dili', value: 'Corso ordinario İtalyanca; doktorada İngilizce ve İtalyanca' },
      { label: 'Kampüsler', value: 'Pisa (Palazzo della Carovana) ve Floransa (Palazzo Strozzi)' },
      { label: 'Ücret durumu', value: 'Doktora ve corso ordinario öğrencileri için öğrenim ücreti alınmaz; burs ve konaklama desteği verilir' },
    ],
    intro: [
      'Scuola Normale Superiore, 1810’da Napolyon’un kararnamesiyle Paris’teki École Normale Supérieure’ün Pisa şubesi olarak kuruldu. Adındaki “normale” kelimesi, kuruluş amacının öğretmen yetiştirmek olduğunu hatırlatır. Bugün ise İtalya’da “eccellenza” denen seçkin eğitim modelinin simgesidir: az öğrenci, yoğun bireysel danışmanlık ve araştırmaya erken başlama.',
      'Türk öğrencilerin bilmesi gereken ilk nokta şu: Normale, bölüm seçip Universitaly’den başvurduğunuz sıradan bir üniversite değildir. İki ana yolu vardır. Birincisi **corso ordinario**: lise mezunları yazılı ve sözlü bir giriş sınavına girer, kazananlar Normale’nin kolejinde yaşar ve aynı anda [Pisa Üniversitesi](/universiteler/italya/pisa-universitesi)’nde lisans ve yüksek lisans okur. İkincisi **doktora (PhD, eski adıyla perfezionamento)**: yüksek lisans mezunlarına açık, tamamen burslu araştırma programlarıdır.',
      'Corso ordinario sınavları İtalyanca yapılır ve İtalyan lise müfredatının çok üstünde bir derinlik bekler. Bu yüzden Türkiye’den doğrudan lise sonrası başvuru çok nadir ve gerçekçi olarak yalnızca İtalyancası ileri düzeyde, olimpiyat derecesi ya da güçlü akademik birikimi olan öğrenciler için anlamlıdır. Türk adaylar için asıl kapı doktoradır: yüksek lisansını bitirmiş, araştırma kariyeri hedefleyen adaylar uluslararası çağrılara İngilizce dosyayla başvurabilir.',
      'Kimin için uygun? Akademisyen olmak isteyen, felsefe, tarih, edebiyat, klasik filoloji, matematik, fizik, kimya, biyoloji ya da siyaset bilimi gibi alanlarda temel araştırma yapmayı hedefleyen adaylar için. Bir meslek diploması, İngilizce lisans programı veya kısa yoldan Avrupa’da iş arayanlar için uygun değildir; onlara klasik devlet üniversitelerini öneririz. Genel seçenekler için [İtalya üniversiteleri](/universiteler/italya) listemize bakabilirsiniz.',
    ],
    strengths: [
      { title: 'Beşeri bilimler (Lettere e Filosofia)', text: 'Klasik filoloji, antik tarih, arkeoloji, sanat tarihi, İtalyan edebiyatı, felsefe ve dil bilimi alanlarında İtalya’nın en köklü araştırma geleneklerinden birine sahiptir. Kütüphanesi ve el yazması koleksiyonları araştırmacılar için önemli bir kaynaktır.' },
      { title: 'Fen bilimleri (Scienze)', text: 'Matematik, teorik ve deneysel fizik, kimya, nanobilim ve biyoloji alanlarında doktora verir. Fizik laboratuvarları Pisa’daki ulusal araştırma merkezleriyle (CNR, INFN) yakın çalışır.' },
      { title: 'Siyaset ve sosyal bilimler (Floransa)', text: 'Floransa’daki Palazzo Strozzi’de yürütülen siyaset bilimi, sosyoloji ve çağdaş tarih doktoraları, Avrupa çalışmaları ve karşılaştırmalı siyaset alanında güçlüdür.' },
      { title: 'Kolej ve mentorluk modeli', text: 'Corso ordinario öğrencileri kolejde birlikte yaşar, düzenli seminerlere ve ek derslere katılır, yıl sonu kolokyumlarıyla değerlendirilir. Bu yoğun model, öğrencinin erken yaşta yayın ve araştırma deneyimi kazanmasını sağlar.' },
    ],
    programs: [
      { level: 'Lisans', items: ['Corso ordinario (5 yıl, Pisa Üniversitesi’nde lisans + yüksek lisansla paralel)', 'Beşeri bilimler sınıfı: edebiyat, tarih, felsefe, arkeoloji, sanat tarihi', 'Fen bilimleri sınıfı: matematik, fizik, kimya, biyoloji'], note: 'Normale kendi başına lisans diploması vermez; lisans derecesi Pisa Üniversitesi’nden, Normale diploması ise ek olarak alınır. Sınav ve dersler İtalyancadır.' },
      { level: 'Yüksek lisans', items: ['Corso ordinario’nun 4. ve 5. yılı (Pisa Üniversitesi yüksek lisansıyla paralel)', 'Corso ordinario’ya yüksek lisans düzeyinde ayrı bir giriş sınavı da yapılır'], note: 'Normale’nin bağımsız, İngilizce bir yüksek lisans programı yoktur.' },
      { level: 'Doktora', items: ['Felsefe, klasik filoloji, antik ve modern tarih, sanat tarihi, dil bilimi', 'Matematik, fizik, kimya, nanobilim, moleküler biyoloji ve nörobilim', 'Siyaset bilimi, sosyoloji, çağdaş tarih (Floransa)', 'Diğer üniversitelerle ortak doktora programları'], note: 'Doktoralar genellikle 3–4 yıl sürer ve kabul edilen öğrencilerin tamamına yakını burslu olur.' },
    ],
    admission: [
      { level: 'Corso ordinario (lise sonrası)', items: ['Lise diploması (İtalya’da yükseköğretime erişim sağladığının CIMEA veya DoV ile belgelenmesi)', 'Yaz sonunda Pisa’da yapılan İtalyanca yazılı ve sözlü giriş sınavı', 'Sınava hazırlık için İtalyancanın C1 düzeyine yakın olması pratikte zorunludur', 'Kabul sonrası Pisa Üniversitesi’ne kayıt ve yıllık ortalama ile sınav başarısı şartlarını koruma'] },
      { level: 'Doktora', items: ['Yüksek lisans diploması veya başvuru yılının sonbaharına kadar mezun olma', 'Araştırma projesi, CV, transkript ve genellikle iki referans mektubu', 'Dosya değerlendirmesi sonrası yazılı ve/veya sözlü sınav ya da mülakat (çevrim içi olabilir)', 'İngilizce yeterlik genellikle mülakatta değerlendirilir; beşeri bilimlerde İtalyanca okuma becerisi beklenebilir'] },
    ],
    costs: [
      { item: 'Öğrenim ücreti (doktora)', value: 'Alınmaz', note: 'Kabul edilen doktora öğrencileri burslu kayıt olur' },
      { item: 'Doktora bursu', value: 'Yıllık brüt yaklaşık 16.000 – 17.000 € düzeyinde', note: 'İtalya’daki asgari doktora bursu esas alınır; Normale ek destekler sağlayabilir, güncel tutar çağrıda yazar' },
      { item: 'Corso ordinario', value: 'Pisa Üniversitesi katkı payı Normale tarafından karşılanır', note: 'Kolejde ücretsiz konaklama ve yemek, ayrıca yıllık katkı desteği verilir' },
      { item: 'Aylık yaşam gideri (Pisa)', value: 'Yaklaşık 750 – 1.000 €', note: 'Kolejde kalanlar için çok daha düşüktür' },
      { item: 'Aylık yaşam gideri (Floransa)', value: 'Yaklaşık 950 – 1.300 €', note: 'Siyaset-sosyal bilimler doktora öğrencileri için' },
    ],
    scholarships: [
      'Doktora bursu: kabul edilen her doktora adayı için standart burs; yurt dışı araştırma dönemlerinde burs tutarı artırılır.',
      'Corso ordinario öğrencileri için ücretsiz konaklama, yemek ve yıllık katkı desteği; bu destekler yıllık başarı şartına bağlıdır.',
      'Araştırma ve konferans katılımı için ek fonlar; kurum içi çağrılarla dağıtılır.',
    ],
    campus: [
      'Normale’nin kalbi Pisa’daki Piazza dei Cavalieri’dir. Vasari’nin tasarladığı Palazzo della Carovana bu meydandadır ve okulun ana binası olarak kullanılır. Kolejler, kütüphane ve laboratuvarlar şehir merkezine yürüme mesafesindedir. Pisa küçük, öğrenci yoğun ve bisikletle dolaşılabilen bir şehirdir; Pisa Üniversitesi’nin varlığı sayesinde akademik hayat çok canlıdır.',
      'Siyaset ve sosyal bilimler birimi Floransa’da, Rönesans döneminden kalma Palazzo Strozzi’de çalışır. Floransa’daki doktora öğrencileri Avrupa Üniversitesi Enstitüsü gibi yakın kurumların seminerlerine de katılabilir. Pisa ile Floransa arasında trenle yaklaşık bir saatlik bağlantı vardır.',
      'Şehre yerleşirken ilk işler aynıdır: [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir) almak ve 8 gün içinde [oturma izni](/bilgi-bankasi/permesso-di-soggiorno) başvurusu yapmak. Doktora öğrencileri için vize ve oturum işlemlerinde [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) ve [oturum izni](/italyada-egitim/hizmetler/oturum-izni) hizmetlerimizle destek veriyoruz.',
    ],
    calendar: [
      { label: 'Doktora çağrıları', value: 'Genellikle kış ve bahar aylarında; alana göre birden fazla oturum açılabilir' },
      { label: 'Doktora mülakatları', value: 'Çoğunlukla bahar ve yaz başında' },
      { label: 'Corso ordinario sınavı', value: 'Genellikle Ağustos sonu–Eylül başında Pisa’da' },
      { label: 'Akademik yıl', value: 'Kasım başlangıçlı; doktora yılı genellikle 1 Kasım’da başlar' },
    ],
    faqs: [
      { q: 'Scuola Normale Superiore’ye Türkiye’den lise sonrası girilebilir mi?', a: 'Teorik olarak evet; corso ordinario sınavı uyruktan bağımsızdır. Ancak sınav İtalyancadır ve İtalyan lise müfredatının ötesinde bir hazırlık ister. Pratikte yalnızca İtalyancası ileri düzeyde ve akademik olarak çok güçlü öğrenciler için gerçekçidir.' },
      { q: 'Normale’de doktora ücretli mi?', a: 'Hayır. Doktora öğrencilerinden öğrenim ücreti alınmaz ve kabul edilen adaylar burslu kayıt olur. Burs tutarı İtalya’daki asgari doktora bursuna dayanır; güncel tutar her yılın çağrısında yazılıdır.' },
      { q: 'Scuola Normale İngilizce eğitim veriyor mu?', a: 'Doktora programlarının birçoğunda çalışma dili İngilizcedir, özellikle fen bilimleri ve siyaset-sosyal bilimlerde. Beşeri bilimlerde ise İtalyanca okuma ve yazma becerisi büyük avantaj sağlar. Corso ordinario tamamen İtalyancadır.' },
      { q: 'Normale diploması YÖK tarafından tanınır mı?', a: 'Normale bir İtalyan devlet kurumudur ve doktora derecesi resmî bir PhD’dir. Türkiye’de akademik kadro veya denklik için başvururken YÖK’ün doktora denklik mevzuatı uygulanır; ayrıntılar için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) rehberimize bakabilirsiniz.' },
      { q: 'Normale ile Pisa Üniversitesi aynı kurum mu?', a: 'Hayır, ayrı kurumlardır. Corso ordinario öğrencileri lisans derecesini Pisa Üniversitesi’nden alır, Normale ise ek bir diploma ve yoğun eğitim sağlar. Doktora programları ise doğrudan Normale’ye aittir.' },
      { q: 'Normale’de doktora başvurusu için ne hazırlamalıyım?', a: 'Güçlü bir araştırma projesi, akademik CV, transkriptler ve genellikle iki referans mektubu gerekir. Proje metni seçimde belirleyicidir. [Referans mektubu](/bilgi-bankasi/referans-mektubu) ve İtalya’da [doktora](/italyada-egitim/rehber/doktora) rehberlerimiz hazırlığa yardımcı olur.' },
    ],
  },
  // ───────────────────────── IMT LUCCA ─────────────────────────
  {
    country: 'italya',
    slug: 'imt-lucca-ileri-arastirmalar-okulu',
    name: 'IMT Lucca İleri Araştırmalar Okulu',
    official: 'Scuola IMT Alti Studi Lucca',
    city: 'Lucca',
    founded: '2005',
    type: 'Devlet',
    website: 'https://www.imtlucca.it',
    seoTitle: 'IMT Lucca: Tam Burslu Doktora Programları ve Başvuru',
    description:
      'IMT Lucca İleri Araştırmalar Okulu’nda İngilizce, tam burslu doktora: ekonomi, bilgisayar bilimi, nörobilim ve kültürel miras. Şartlar ve takvim.',
    lead:
      'IMT Lucca, Toskana’nın surlarla çevrili küçük şehri Lucca’da yalnızca doktora düzeyinde eğitim veren genç bir devlet yüksek araştırma okulu. Programları İngilizcedir; kabul edilen öğrencilere burs, kampüste ücretsiz konaklama ve yemek sağlanır.',
    summary:
      'IMT Lucca, 2005’te bakanlık kararnamesiyle kurulan özel statülü bir devlet okuludur. Ekonomi-analitik, bilgisayar bilimi ve sistem mühendisliği, bilişsel nörobilim ve kültürel miras alanlarında İngilizce doktora programları sunar. Doktora öğrencileri aylık burs alır; kampüste konaklama ve yemekhane genellikle ücretsizdir. Lisans ve yüksek lisans programı yoktur.',
    facts: [
      { label: 'Kurum türü', value: 'Scuola superiore; yalnızca doktora ve doktora sonrası araştırma' },
      { label: 'Öğrenci sayısı', value: 'Yaklaşık 200 doktora öğrencisi (tahmini)' },
      { label: 'Eğitim dili', value: 'İngilizce' },
      { label: 'Kampüs', value: 'Lucca tarihi merkezinde San Francesco kompleksi' },
      { label: 'Doktora bursu', value: 'Aylık brüt yaklaşık 1.350 €, net yaklaşık 1.200 € (2026 çağrıları)' },
      { label: 'Ek imkânlar', value: 'Kampüste ücretsiz konaklama ve yemek (ilk yıllarda, çağrıya göre)' },
    ],
    intro: [
      'IMT Lucca, 18 Kasım 2005’te İtalya Üniversite ve Araştırma Bakanlığı’nın kararnamesiyle kuruldu. Adı başlangıçta “Kurumlar, Pazarlar, Teknolojiler” kelimelerinin baş harflerinden geliyordu; bugün ise ekonomi, bilgisayar bilimi, nörobilim ve kültürel mirası aynı çatı altında birleştiren disiplinler arası bir araştırma okulu olarak tanınır. Pisa’daki Scuola Normale ve Sant’Anna ile Pavia’daki IUSS gibi, İtalya’nın küçük ve seçici “scuole superiori” ağına dahildir.',
      'IMT’nin en belirgin özelliği, lisans ve yüksek lisans öğrencisi almamasıdır. Kurum yalnızca doktora öğrencileri, doktora sonrası araştırmacılar ve öğretim üyelerinden oluşur. Bu yüzden bir Türk öğrenci için IMT ancak yüksek lisans sonrası, araştırma kariyerine yönelik bir tercih olabilir. Lisans veya yüksek lisans arayanlar için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) seçeneklerimize bakmanızı öneririz.',
      'Programlar tamamen İngilizcedir ve kontenjanlar azdır; her program yılda genellikle birkaç ila on civarında burslu yer açar. Seçim akademik başarı, araştırma potansiyeli ve mülakat performansına göre yapılır. Kabul edilen öğrencilere aylık doktora bursu verilir ve kampüs içindeki odalarda konaklama ile yemekhane hizmeti çağrıda belirtilen süre boyunca ücretsiz sunulur. Bu paket, İtalya’daki burslu doktoralar arasında en cömert olanlardan biridir.',
      'Kimin için uygun? Ekonomi, istatistik, veri bilimi, bilgisayar bilimi, kontrol ve sistem mühendisliği, psikoloji ve bilişsel bilimler, arkeoloji ya da sanat tarihi alanında yüksek lisansını tamamlamış, tez yazmayı ve yayın yapmayı seven adaylar için. Türkiye’de araştırma görevlisi olarak çalışan ya da yurt dışında akademik kariyer planlayan genç araştırmacılar IMT’yi ciddi şekilde değerlendirebilir.',
    ],
    strengths: [
      { title: 'Ekonomi, analitik ve karar bilimleri (EADS)', text: 'Ekonometri, ağ analizi, makine öğrenmesi ve karar teorisini birleştiren program; ekonomi, işletme analitiği ve operasyon araştırması geçmişi olan adaylar için uygundur.' },
      { title: 'Bilgisayar bilimi ve sistem mühendisliği', text: 'Dinamik sistemler, kontrol, optimizasyon, siber güvenlik ve yazılım güvenilirliği alanlarında çalışan araştırma birimleriyle bağlantılıdır. Mühendislik ve bilgisayar mühendisliği mezunlarının en çok ilgilendiği alandır.' },
      { title: 'Zihin, beyin ve insan düşüncesi (MBHT)', text: 'Bilişsel, hesaplamalı ve sosyal nörobilimi kapsar. Psikoloji, nörobilim ve felsefe kökenli adaylara açıktır; görüntüleme ve deneysel laboratuvarlarla çalışır.' },
      { title: 'Kültürel sistemler ve kültürel miras', text: 'Arkeoloji, sanat tarihi, müzecilik ve kültürel mirasın dijital analizini birleştirir. Toskana’nın sanat mirası, saha çalışması için doğal bir laboratuvardır.' },
    ],
    programs: [
      { level: 'Doktora', items: ['Economics, Analytics and Decision Sciences (EADS)', 'Computer Science and Systems Engineering', 'Mind, Brain and Human Thought (MBHT)', 'Cultural Systems (kültürel miras, arkeoloji, sanat tarihi)', 'Diğer kurumlarla ortak veya ulusal doktora programları'], note: 'Program adları ve sayıları çağrıdan çağrıya değişebilir; başvuru yılında imtlucca.it’deki güncel çağrı esas alınmalıdır. IMT’de lisans ve yüksek lisans programı yoktur.' },
    ],
    admission: [
      { level: 'Doktora', items: ['Yüksek lisans diploması veya çağrıda belirtilen tarihe kadar mezun olma (bazı programlarda son sınıf yüksek lisans öğrencileri de başvurabilir)', 'Çevrim içi başvuru: CV, transkriptler, niyet mektubu veya araştırma önerisi', 'Genellikle iki referans mektubu', 'İngilizce yeterlik: belge istenebilir ya da mülakatta değerlendirilir', 'Ön elemeyi geçen adaylarla çevrim içi veya Lucca’da mülakat'] },
    ],
    costs: [
      { item: 'Öğrenim ücreti', value: 'Alınmaz', note: 'Kabul edilen doktora öğrencileri burslu kayıt olur' },
      { item: 'Doktora bursu', value: 'Aylık brüt yaklaşık 1.350 € (yaklaşık 1.200 € net)', note: '2026 çağrılarına göre; 3–4 yıl, programa göre' },
      { item: 'Konaklama ve yemek', value: 'Kampüste ücretsiz (çağrıda belirtilen süre boyunca)', note: 'Okulun değerlendirmesine göre ayda en az 800 € değerinde bir avantaj' },
      { item: 'Başvuru ücreti', value: 'Genellikle yok veya sembolik', note: 'Güncel çağrıda kontrol edilmeli' },
      { item: 'Aylık kişisel gider (Lucca)', value: 'Yaklaşık 300 – 500 €', note: 'Konaklama ve yemek kampüsten karşılandığında' },
    ],
    scholarships: [
      'IMT doktora bursu: tüm kabul edilen öğrencilere verilir; yurt dışı araştırma dönemlerinde artırılabilir.',
      'Kampüste ücretsiz konaklama ve yemekhane: İtalya’daki doktora paketleri arasında öne çıkan bir avantajdır.',
      'Araştırma bütçesi: konferans, yaz okulu ve saha çalışması için yıllık kişisel araştırma fonu.',
    ],
    campus: [
      'IMT’nin ana kampüsü, Lucca’nın 16. yüzyıldan kalma surlarının içindeki San Francesco kompleksidir. Restore edilmiş eski manastırda derslikler, kütüphane, öğrenci odaları ve yemekhane bir arada bulunur. Bu yapı, doktora öğrencilerinin araştırma, yemek ve sosyal hayatı aynı mekânda paylaşmasını sağlar ve küçük, birbirini tanıyan bir topluluk yaratır.',
      'Lucca yaklaşık 90.000 nüfuslu, sakin ve güvenli bir şehirdir. Surların üzerindeki 4 kilometrelik yürüyüş ve bisiklet yolu şehrin simgesidir. Pisa’ya trenle yaklaşık 30 dakika, Floransa’ya bir buçuk saat civarında uzaklıktadır; Pisa Havalimanı uluslararası bağlantılar için en yakın seçenektir. Puccini’nin doğduğu şehir olarak yaz aylarındaki müzik etkinlikleri de bilinir.',
      'Küçük bir şehirde yaşamanın avantajı düşük maliyet ve odaklanma; dezavantajı ise büyük şehir hareketliliğinin olmamasıdır. İtalyanca bilmek zorunlu değildir ama günlük hayatı kolaylaştırır. Varıştan sonra [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir) ve [oturma izni](/bilgi-bankasi/permesso-di-soggiorno) işlemleri yapılmalıdır; araştırmacı ve doktora öğrencileri için vize sürecinde [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) hizmetimizden yararlanabilirsiniz.',
    ],
    calendar: [
      { label: 'Doktora çağrıları', value: 'Genellikle kış sonu–bahar aylarında yayımlanır; programlar farklı tarihlerde kapanabilir' },
      { label: 'Mülakatlar', value: 'Çoğunlukla bahar sonu ve yaz başında, çevrim içi' },
      { label: 'Sonuçlar ve kabul', value: 'Yaz aylarında' },
      { label: 'Program başlangıcı', value: 'Genellikle Kasım; bazı programlarda Ekim' },
    ],
    faqs: [
      { q: 'IMT Lucca’da lisans veya yüksek lisans okunabilir mi?', a: 'Hayır. IMT yalnızca doktora programları ve doktora sonrası araştırma pozisyonları sunar. Lisans ve yüksek lisans için İtalya’daki klasik devlet üniversitelerine bakmanız gerekir.' },
      { q: 'IMT Lucca doktorası tamamen ücretsiz mi?', a: 'Kabul edilen öğrencilerden öğrenim ücreti alınmaz ve aylık burs ödenir. Ayrıca kampüste konaklama ve yemek çağrıda belirtilen süre boyunca ücretsizdir. Kişisel harcamalar dışında büyük bir maliyet doğmaz.' },
      { q: 'IMT Lucca’ya başvurmak için not ortalaması kaç olmalı?', a: 'Resmî bir taban ortalama ilan edilmez. Ancak seçim çok rekabetçidir; güçlü transkript, alanla uyumlu yüksek lisans tezi, yayın veya araştırma deneyimi ve iyi referans mektupları belirleyicidir.' },
      { q: 'IMT doktorası YÖK’te tanınır mı?', a: 'IMT bir İtalyan devlet kurumudur ve verdiği PhD resmî bir doktora derecesidir. Türkiye’de denklik için YÖK’ün doktora denklik kuralları uygulanır; tez ve öğrenim süresi belgeleri dikkatle saklanmalıdır. [YÖK denkliği](/bilgi-bankasi/yok-denkligi) rehberimize bakabilirsiniz.' },
      { q: 'IMT Lucca’da İtalyanca bilmek gerekli mi?', a: 'Hayır, programların dili İngilizcedir. Lucca’da günlük hayatta temel İtalyanca işinizi kolaylaştırır; okul da doktora öğrencilerine genellikle İtalyanca kursu imkânı sunar.' },
      { q: 'Araştırma önerisi nasıl yazılmalı?', a: 'Kısa, net bir araştırma sorusu, yöntem ve IMT’deki hangi araştırma birimiyle çalışmak istediğinizi gösteren bir metin hazırlayın. Akademisyenlerin güncel yayınlarına göndermeler yapmak dosyanızı güçlendirir. [Motivasyon mektubu](/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir) rehberimiz başlangıç için faydalıdır.' },
    ],
  },
  // ───────────────────────── IUSS PAVIA ─────────────────────────
  {
    country: 'italya',
    slug: 'iuss-pavia-universitesi',
    name: 'IUSS Pavia İleri Araştırmalar Üniversitesi',
    official: 'Scuola Universitaria Superiore IUSS Pavia',
    city: 'Pavia',
    founded: '1997',
    type: 'Devlet',
    website: 'https://www.iusspavia.it',
    seoTitle: 'IUSS Pavia: Deprem Mühendisliği ve Burslu Doktora Rehberi',
    description:
      'IUSS Pavia İleri Araştırmalar Üniversitesi: deprem mühendisliği ve nörobilim doktoraları, Pavia kolejleriyle corso ordinario, burslar ve başvuru şartları.',
    lead:
      'IUSS Pavia, Lombardiya’nın tarihi üniversite kenti Pavia’da kurulu küçük bir yüksek araştırma okulu. Türk mühendisler arasında özellikle deprem mühendisliği doktorası ve uluslararası yüksek lisans ağlarıyla tanınır.',
    summary:
      'IUSS Pavia, 1997’de kurulan ve 2005’te bağımsız scuola superiore statüsü kazanan bir devlet okuludur. Pavia Üniversitesi ve şehrin tarihi kolejleriyle birlikte seçkin öğrencilere corso ordinario sunar; deprem mühendisliği, bilişsel nörobilim, dil bilimi ve ileri terapiler alanlarında burslu doktora programları yürütür.',
    facts: [
      { label: 'Kurum türü', value: 'Scuola superiore (özel statülü devlet okulu)' },
      { label: 'Öğrenci sayısı', value: 'Birkaç yüz; corso ordinario, yüksek lisans ve doktora birlikte' },
      { label: 'Eğitim dili', value: 'Doktorada büyük ölçüde İngilizce; corso ordinario İtalyanca' },
      { label: 'Öne çıkan alan', value: 'Deprem mühendisliği ve sismik risk (Eucentre ile birlikte)' },
      { label: 'Kampüs', value: 'Pavia tarihi merkezi, Palazzo del Broletto ve kolejler' },
      { label: 'Ortaklar', value: 'Pavia Üniversitesi, Ghislieri ve Borromeo kolejleri, Eucentre Vakfı' },
    ],
    intro: [
      'Pavia, Milano’nun yaklaşık 35 kilometre güneyinde, yüzyıllardır bir üniversite kenti olarak bilinir. IUSS (Istituto Universitario di Studi Superiori) 1997’de Pavia Üniversitesi ve şehrin tarihi kolejlerinin işbirliğiyle kuruldu; 2005’te bağımsız bir “Scuola Universitaria Superiore” statüsü kazandı. Model olarak Pisa’daki Scuola Normale ve Sant’Anna’yı izler: az sayıda, çok seçilmiş öğrenci ve yoğun araştırma kültürü.',
      'IUSS’un yapısı üç katmanlıdır. **Corso ordinario**, Pavia Üniversitesi’nde lisans okuyan ve Ghislieri, Borromeo gibi tarihi kolejlere sınavla girmiş öğrencilere ek dersler ve ek bir diploma sunar. **Yüksek lisans** düzeyinde Pavia Üniversitesi ile ortak yürütülen ve uluslararası konsorsiyumlara bağlı programlar vardır. **Doktora** ise kurumun en uluslararası kısmıdır ve Türk adayların gerçekçi giriş kapısıdır.',
      'Türk öğrenciler açısından IUSS’un en bilinen yüzü deprem mühendisliğidir. Pavia’daki Eucentre Vakfı ile birlikte yürütülen deprem mühendisliği doktorası ve sismik risk odaklı uluslararası yüksek lisans ağları, dünyanın bu alandaki önemli merkezlerinden biri sayılır. Türkiye’nin deprem gerçeği düşünüldüğünde, inşaat mühendisliği mezunları için anlamlı bir uzmanlık yoludur.',
      'Kimin için uygun? İnşaat mühendisliği yüksek lisansı yapmış ve deprem, sismik tasarım ya da risk analizi alanında uzmanlaşmak isteyenler; psikoloji, nörobilim veya dil bilimi alanında doktora hedefleyenler. Corso ordinario ise İtalyanca eğitim alacak, Pavia Üniversitesi’ne kayıtlı ve kolej sınavını geçebilecek düzeyde güçlü öğrenciler için düşünülebilir. Pavia Üniversitesi hakkında ayrıntılar için [Pavia Üniversitesi](/universiteler/italya/pavia-universitesi) sayfamıza bakabilirsiniz.',
    ],
    strengths: [
      { title: 'Deprem mühendisliği', text: 'Eucentre ile birlikte büyük ölçekli deney laboratuvarları, sarsma masaları ve sayısal modelleme altyapısı kullanılır. Doktora programı her yıl en çok kontenjan açan IUSS programlarındandır.' },
      { title: 'Bilişsel ve beyin bilimleri', text: 'Pavia Üniversitesi ile ortak yürütülen program, nöropsikoloji, bilişsel nörobilim ve beyin görüntüleme alanlarını kapsar. Pavia’daki araştırma hastaneleriyle (IRCCS) bağlantılıdır.' },
      { title: 'Kuramsal ve deneysel dil bilimi', text: 'Sözdizimi, nörodilbilim ve dil edinimi alanlarında çalışan küçük ama uluslararası bir araştırma grubuna sahiptir.' },
      { title: 'İleri terapiler (STAT)', text: 'Fondazione Telethon gibi ortaklarla yürütülen ulusal doktora programı; gen ve hücre terapileri alanında biyomedikal araştırma hedefleyenlere yöneliktir.' },
      { title: 'Kolej ve corso ordinario geleneği', text: 'Pavia’nın yüzyıllık kolej sistemiyle birleşen corso ordinario, öğrencilere ek seminerler, disiplinler arası dersler ve küçük gruplarla mentorluk sağlar.' },
    ],
    programs: [
      { level: 'Lisans', items: ['Corso ordinario: Pavia Üniversitesi lisans programına paralel ek eğitim', 'Alan grupları: beşeri bilimler, sosyal bilimler, bilim ve teknoloji, biyomedikal bilimler'], note: 'IUSS ayrı bir lisans diploması vermez; lisans derecesi Pavia Üniversitesi’nden alınır, IUSS ek diploma verir. Kolej giriş sınavı gerekir.' },
      { level: 'Yüksek lisans', items: ['Deprem mühendisliği ve sismik risk alanında uluslararası yüksek lisans programları (Pavia Üniversitesi ve konsorsiyum ortaklarıyla)', 'Corso ordinario’nun yüksek lisans düzeyindeki devamı', 'Bazı ileri düzey master (I. / II. livello master) programları'], note: 'Yüksek lisans programlarının adı, ortakları ve ücretleri yıldan yıla değişebilir; güncel listeyi iusspavia.it’den kontrol edin.' },
      { level: 'Doktora', items: ['Earthquake Engineering (Pavia Üniversitesi ile ortak)', 'Cognitive Brain Sciences (Pavia Üniversitesi ile ortak)', 'Theoretical and Experimental Linguistics', 'Science and Technology for Advanced Therapies (STAT, ulusal program)', 'The Human Mind and Its Explanations (HUME, Milano Üniversitesi ile ortak)'], note: '2026/27 çağrısında IUSS programlarına toplam yaklaşık 23 doktora yeri açıldı.' },
    ],
    admission: [
      { level: 'Corso ordinario', items: ['Pavia Üniversitesi’nde bir lisans programına kabul ve kayıt', 'Pavia kolejlerinin (Ghislieri, Borromeo, Nuovo, Santa Caterina, Volta) İtalyanca giriş sınavı', 'İleri düzey İtalyanca; yıl içinde not ortalaması ve sınav başarısı şartı', 'Lise diplomasının CIMEA veya DoV ile değerlendirilmesi'] },
      { level: 'Yüksek lisans', items: ['İlgili alanda lisans diploması (deprem programları için inşaat mühendisliği veya yakın alanlar)', 'İngilizce yeterlik: genellikle B2 ve üzeri (IELTS, TOEFL)', 'CV, niyet mektubu ve referanslar; programa göre mülakat', 'Universitaly ön başvurusu ve vize işlemleri'] },
      { level: 'Doktora', items: ['Yüksek lisans diploması veya eşdeğeri', 'Araştırma önerisi, CV, transkript ve referans mektupları', 'Dosya değerlendirmesi ve sözlü sınav / mülakat (çevrim içi olabilir)', 'Çağrıya göre küçük bir başvuru ücreti (ör. STAT için 30 €)'] },
    ],
    costs: [
      { item: 'Doktora öğrenim ücreti', value: 'Burslu öğrenciler için genellikle alınmaz', note: 'Yıllık küçük bir bölgesel vergi ve damga pulu ödenebilir' },
      { item: 'Doktora bursu', value: 'Yıllık brüt yaklaşık 16.000 – 17.000 €', note: 'Ulusal asgari doktora bursu; güncel tutar çağrıda yazar' },
      { item: 'Yüksek lisans ücreti', value: 'Programa göre değişir; yıllık birkaç bin euro olabilir', note: 'Konsorsiyum programlarında ayrı ücret ve burs kuralları geçerlidir' },
      { item: 'Aylık yaşam gideri (Pavia)', value: 'Yaklaşık 800 – 1.100 €', note: 'Milano’ya göre belirgin şekilde daha uygundur' },
      { item: 'Oda kirası', value: 'Yaklaşık 400 – 600 € / ay', note: 'Kolej veya EDiSU yurtları daha ekonomik olabilir' },
    ],
    scholarships: [
      'Doktora bursları: IUSS, Pavia Üniversitesi ve dış ortaklar (Eucentre, Telethon vb.) tarafından finanse edilir.',
      'Lombardiya bölgesinin gelire dayalı DSU bursu (Pavia’da EDiSU aracılığıyla): yüksek lisans ve Pavia Üniversitesi öğrencileri için. Ayrıntılar: [İtalya DSU bursu ve ISEE](/bilgi-bankasi/italya-dsu-bursu-isee).',
      'Kolej bursları: corso ordinario öğrencileri kolejlerde konaklama ve yemek desteği alabilir.',
    ],
    campus: [
      'IUSS’un merkezi, Pavia katedralinin yanındaki tarihi Palazzo del Broletto’dur. Derslikler, seminer salonları ve idari birimler şehir merkezinde, Pavia Üniversitesi’nin tarihi binalarına yürüme mesafesindedir. Deprem mühendisliği araştırmaları ise Eucentre’nin laboratuvarlarında yürütülür.',
      'Pavia, “yüz kuleli şehir” olarak anılan, Ticino Nehri kıyısında kurulu sakin bir öğrenci kentidir. Nüfusunun önemli bir kısmı öğrencidir ve kolej sistemi şehrin sosyal hayatını şekillendirir. Milano’ya trenle yaklaşık 30 dakikada ulaşılır; bu da büyük şehrin iş ve kültür imkânlarını uygun maliyetli bir hayatla birleştirmeyi mümkün kılar.',
      'Yeni gelen öğrenciler için ilk adımlar [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir), [oturma izni](/bilgi-bankasi/permesso-di-soggiorno) ve sağlık sigortasıdır. Konaklama arayışında EDiSU yurtları ve kolejler ilk bakılacak yerlerdir; [yurt başvurusu](/italyada-egitim/hizmetler/yurt-basvurusu) sürecinde destek veriyoruz.',
    ],
    calendar: [
      { label: 'Doktora çağrıları', value: 'Genellikle bahar aylarında yayımlanır; programa göre Haziran–Temmuz’da kapanır' },
      { label: 'Kolej / corso ordinario sınavları', value: 'Genellikle yaz sonunda, Ağustos–Eylül' },
      { label: 'Yüksek lisans başvuruları', value: 'Programa göre; çoğunlukla kış ve bahar aylarında' },
      { label: 'Akademik yıl', value: 'Ekim–Kasım başlangıç; doktora genellikle 1 Kasım’da başlar' },
    ],
    faqs: [
      { q: 'IUSS Pavia ile Pavia Üniversitesi aynı kurum mu?', a: 'Hayır, IUSS bağımsız bir devlet okuludur. Ancak iki kurum yakın çalışır: corso ordinario öğrencileri Pavia Üniversitesi’nde okur, birçok doktora ve yüksek lisans programı ortak yürütülür.' },
      { q: 'IUSS Pavia’da deprem mühendisliği doktorası İngilizce mi?', a: 'Evet, deprem mühendisliği doktorası İngilizce yürütülür ve uluslararası öğrencilere açıktır. Başvuru için genellikle inşaat mühendisliği alanında yüksek lisans ve güçlü bir yapısal analiz geçmişi beklenir.' },
      { q: 'IUSS doktorası burslu mu?', a: 'Doktora yerlerinin önemli kısmı burslu açılır ve burslu öğrencilerden öğrenim ücreti alınmaz. Bazı yerler bursuz olabilir; çağrıda her yerin finansman durumu ayrıca belirtilir.' },
      { q: 'Lise sonrası IUSS’a başvurabilir miyim?', a: 'Doğrudan değil. Önce Pavia Üniversitesi’nde bir lisans programına kabul almanız ve Pavia kolejlerinin İtalyanca giriş sınavını geçmeniz gerekir. Bu yol ileri düzey İtalyanca ve güçlü akademik geçmiş ister.' },
      { q: 'Pavia’da yaşamak pahalı mı?', a: 'Milano’ya göre belirgin şekilde ucuzdur. Konaklama dahil aylık yaklaşık 800–1.100 € ile yaşamak mümkündür. Ayrıntılı karşılaştırma için [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberimize bakabilirsiniz.' },
    ],
  },
  // ───────────────────────── SISSA ─────────────────────────
  {
    country: 'italya',
    slug: 'sissa-trieste',
    name: 'SISSA – Uluslararası İleri Araştırmalar Okulu',
    official: 'Scuola Internazionale Superiore di Studi Avanzati (SISSA)',
    city: 'Trieste',
    founded: '1978',
    type: 'Devlet',
    website: 'https://www.sissa.it',
    seoTitle: 'SISSA Trieste: Fizik, Matematik ve Nörobilim Doktorası',
    description:
      'SISSA Trieste’de burslu PhD: fizik, matematik, nörobilim ve veri bilimi. Trieste Üniversitesi ile ortak yüksek lisanslar, burs tutarı ve başvuru takvimi.',
    lead:
      'SISSA, Trieste’de fizik, matematik ve nörobilim alanlarında yalnızca lisansüstü düzeyde eğitim veren uluslararası bir araştırma okulu. İtalya’da “PhD” unvanını ilk veren kurum olarak bilinir ve doktora öğrencilerinin neredeyse tamamı burslu okur.',
    summary:
      'SISSA, 1978’de Trieste’de kurulan devlet statüsünde bir yüksek araştırma okuludur. Fizik, matematik ve nörobilim alanlarında İngilizce, burslu doktora programları yürütür; Trieste Üniversitesi ile birlikte matematik, karmaşık sistemler fiziği, veri bilimi ve nörobilim yüksek lisansları sunar. Lisans programı yoktur.',
    facts: [
      { label: 'Kurum türü', value: 'Scuola superiore; lisansüstü ve araştırma odaklı' },
      { label: 'Öğrenci sayısı', value: 'Yaklaşık 300 doktora öğrencisi (tahmini)' },
      { label: 'Eğitim dili', value: 'İngilizce' },
      { label: 'Alanlar', value: 'Fizik, Matematik, Nörobilim; veri bilimi ve bilimsel hesaplama' },
      { label: 'Kampüs', value: 'Trieste, Miramare’ye yakın tepelik kampüs (Via Bonomea)' },
      { label: 'Doktora bursu', value: 'Yıllık brüt yaklaşık 16.200 €, aylık net yaklaşık 1.200 €' },
    ],
    intro: [
      'SISSA (Scuola Internazionale Superiore di Studi Avanzati), 1978’de fizikçi Paolo Budinich’in girişimiyle Trieste’de kuruldu. Okulun doğuşu, Nobel ödüllü Abdus Salam ile birlikte kurulan Uluslararası Kuramsal Fizik Merkezi’nin (ICTP) Trieste’ye getirdiği bilimsel birikime dayanır. SISSA, İtalya’da “Philosophiae Doctor” unvanını uluslararası anlamıyla veren ilk kurumdur.',
      'SISSA’nın yapısı sade ve odaklıdır: fizik, matematik ve nörobilim olmak üzere üç ana alan, bunların altında birbirinden bağımsız doktora programları. Programlar İngilizcedir ve öğrencilerin büyük kısmı yurt dışından gelir. Lisans eğitimi verilmez; SISSA’ya bir Türk öğrencinin girebileceği seviyeler yüksek lisans (Trieste Üniversitesi ile ortak programlar) ve doktoradır.',
      'Doktora öğrencileri SISSA’nın bursuyla ya da dış kaynaklı (ERC projeleri, ICTP, sanayi ortakları, Avrupa Sosyal Fonu) burslarla okur. Burs tutarı İtalya’nın asgari doktora bursuna dayanır ve aylık net yaklaşık 1.200 € civarındadır. Trieste’nin İtalya ortalamasına göre makul yaşam maliyeti düşünüldüğünde bu tutar tek kişilik bir öğrenci hayatını karşılar.',
      'Kimin için uygun? Teorik fizik, astrofizik, yoğun madde, istatistik fizik, matematiksel analiz, geometri, matematiksel fizik, sayısal yöntemler veya bilişsel nörobilim ve nörobiyoloji alanında akademik kariyer hedefleyen güçlü öğrenciler için. Türkiye’de fizik veya matematik bölümünü yüksek ortalamayla bitirip araştırma deneyimi kazanmış adaylar SISSA’yı ciddi bir hedef olarak düşünebilir. Mühendislik ya da uygulamalı iş odaklı bir diploma arayanlar için uygun değildir.',
    ],
    strengths: [
      { title: 'Kuramsal fizik ve astrofizik', text: 'Teorik parçacık fiziği, astroparçacık fiziği, kozmoloji ve kütle çekim dalgaları alanlarında güçlü gruplar bulunur. ICTP ve Trieste’deki diğer araştırma merkezleriyle seminer ağı çok yoğundur.' },
      { title: 'Yoğun madde ve istatistik fizik', text: 'Yoğun maddenin kuramı ve sayısal simülasyonu ile istatistik fizik ve biyofizik, SISSA’nın en eski ve en uluslararası alanlarındandır.' },
      { title: 'Matematik', text: 'Matematiksel analiz, modelleme ve uygulamalar, geometri ve matematiksel fizik doktoraları; sayısal analiz ve bilimsel hesaplama için mathLab adlı uygulamalı matematik laboratuvarı vardır.' },
      { title: 'Nörobilim', text: 'Bilişsel nörobilim, nörobiyoloji ve fonksiyonel ve yapısal genomik alanlarında deneysel laboratuvarlar bulunur. Psikoloji ve biyoloji kökenli adaylara açıktır.' },
      { title: 'Veri bilimi ve bilimsel hesaplama', text: 'Trieste Üniversitesi ve ICTP ile birlikte yürütülen Data Science and Scientific Computing yüksek lisansı, yüksek başarımlı hesaplama ve makine öğrenmesine odaklanır.' },
    ],
    programs: [
      { level: 'Yüksek lisans', items: ['Physics of Complex Systems (uluslararası ortak program)', 'Data Science and Scientific Computing (Trieste Üniversitesi ve ICTP ile)', 'Mathematics (Trieste Üniversitesi ile ortak)', 'Neuroscience (Trieste Üniversitesi ile ortak)'], note: 'Bu yüksek lisansların diploması ortak üniversitelerle verilir; başvuru ve ücret kuralları genellikle Trieste Üniversitesi üzerinden yürür. Güncel liste her yıl kontrol edilmelidir.' },
      { level: 'Doktora', items: ['Fizik: astrofizik ve kozmoloji, astroparçacık fiziği, teorik parçacık fiziği, yoğun madde, istatistik fizik, moleküler ve istatistiksel biyofizik', 'Matematik: matematiksel analiz-modelleme-uygulamalar, geometri ve matematiksel fizik', 'Nörobilim: bilişsel nörobilim, nörobiyoloji, fonksiyonel ve yapısal genomik', 'Kuramsal ve bilimsel veri bilimi'], note: 'Doktora süresi genellikle 4 yıldır; bazı alanlarda iki başvuru oturumu açılır.' },
    ],
    admission: [
      { level: 'Yüksek lisans', items: ['İlgili alanda lisans diploması (fizik, matematik, mühendislik, bilgisayar, biyoloji, psikoloji; programa göre)', 'İngilizce yeterlik: genellikle B2 ve üzeri', 'CV, transkript ve niyet mektubu; bazı programlarda mülakat', 'Universitaly ön başvurusu ve diplomanın CIMEA veya DoV ile değerlendirilmesi'] },
      { level: 'Doktora', items: ['Yüksek lisans diploması ya da başlama tarihine kadar mezun olma', 'Çevrim içi başvuru: CV, transkriptler, araştırma ilgi alanı metni ve referans mektupları', 'Yazılı sınav (özellikle fizik ve matematikte) ve/veya sözlü mülakat; çoğu oturum çevrim içi yapılabilir', 'Bazı programlarda kış ve bahar olmak üzere iki ayrı seçim oturumu'] },
    ],
    costs: [
      { item: 'Doktora öğrenim ücreti', value: 'Alınmaz', note: 'Burslu doktora öğrencileri ücretsiz kayıt olur' },
      { item: 'Doktora bursu', value: 'Yıllık brüt yaklaşık 16.200 € (aylık net yaklaşık 1.200 €)', note: 'Yurt dışı araştırma dönemlerinde ek ödeme yapılabilir; güncel tutar çağrıda yazar' },
      { item: 'Ortak yüksek lisans ücreti', value: 'Trieste Üniversitesi’nin gelire dayalı katkı payı sistemiyle', note: 'ISEE parificato’ya göre; yaklaşık birkaç yüz euro ile 3.000 € arası' },
      { item: 'Aylık yaşam gideri (Trieste)', value: 'Yaklaşık 800 – 1.100 €', note: 'Konaklama dahil' },
      { item: 'Oda kirası', value: 'Yaklaşık 350 – 550 € / ay', note: 'Kampüse otobüsle ulaşılan semtlerde daha uygun' },
    ],
    scholarships: [
      'SISSA doktora bursları ve dış kaynaklı burslar (ERC projeleri, ICTP, sanayi ortakları, Avrupa Sosyal Fonu).',
      'Friuli-Venezia Giulia bölgesinin ARDiS kurumu aracılığıyla gelire dayalı DSU bursu (ortak yüksek lisans öğrencileri için). Ayrıntılar: [bölgesel burs kurumları](/italyada-egitim/rehber/bolgesel-burs-kurumlari).',
      'İtalya Dışişleri Bakanlığı’nın yabancı öğrencilere yönelik devlet bursları; [hükümet bursları](/italyada-egitim/rehber/hukumet-burslari) rehberimizde anlatılır.',
    ],
    campus: [
      'SISSA’nın kampüsü Trieste’nin kuzeyinde, Adriyatik’e bakan bir tepede yer alır. Eski bir hastane binasından dönüştürülen kampüste ofisler, laboratuvarlar, kütüphane, kafeterya, spor salonu ve personel çocukları için kreş bulunur. ICTP ve Miramare Şatosu kısa bir mesafededir; bu sayede Trieste’nin bilimsel topluluğu küçük ama çok yoğun bir ağ oluşturur.',
      'Trieste, Slovenya sınırına yakın, Habsburg mimarisi ve Orta Avrupa kahve kültürüyle tanınan sakin bir liman şehridir. İtalyan, Sloven, Avusturya ve Yunan etkileri şehrin karakterini belirler. Venedik’e trenle yaklaşık iki saat, Ljubljana’ya otobüsle bir buçuk saat civarında uzaklıktadır. Deniz kenarındaki uzun yürüyüş yolu ve karst platosundaki doğa rotaları öğrenciler arasında popülerdir.',
      'Yaşam maliyeti Milano ve Roma’ya göre belirgin şekilde düşüktür. Varışta [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir) ve [oturma izni](/bilgi-bankasi/permesso-di-soggiorno) başvurusu yapılmalıdır; SISSA’nın öğrenci ofisi yeni gelen uluslararası öğrencilere bu süreçte rehberlik eder. Trieste’deki diğer seçenekler için [Trieste Üniversitesi](/universiteler/italya/trieste-universitesi) sayfamıza bakabilirsiniz.',
    ],
    calendar: [
      { label: 'Doktora çağrısı', value: 'Genellikle sonbahar sonu–kış başında yayımlanır' },
      { label: 'Seçim oturumları', value: 'Alana göre kış ve bahar aylarında; bazı programlarda iki oturum' },
      { label: 'Ortak yüksek lisans başvuruları', value: 'Genellikle kış ve bahar aylarında, Trieste Üniversitesi takvimine göre' },
      { label: 'Program başlangıcı', value: 'Doktora genellikle Kasım; yüksek lisans Eylül–Ekim' },
    ],
    faqs: [
      { q: 'SISSA’da lisans eğitimi var mı?', a: 'Hayır. SISSA yalnızca lisansüstü eğitim verir: Trieste Üniversitesi ile ortak yüksek lisanslar ve kendi doktora programları. Lisans için Trieste veya diğer devlet üniversitelerine bakmanız gerekir.' },
      { q: 'SISSA doktora bursu ne kadar?', a: 'Burs, İtalya’nın asgari doktora bursuna dayanır ve yıllık brüt yaklaşık 16.200 €, aylık net yaklaşık 1.200 € civarındadır. Tutar her yılın çağrısında güncellenir; yurt dışı araştırma dönemlerinde ek ödeme yapılabilir.' },
      { q: 'SISSA’ya başvurmak için yüksek lisans şart mı?', a: 'Doktora için genellikle yüksek lisans diploması veya başlama tarihine kadar mezun olma şartı aranır. Türkiye’de dört yıllık lisansın ardından doğrudan doktora başvurusu çoğu programda kabul edilmez; önce yüksek lisans yapmanız gerekir.' },
      { q: 'SISSA giriş sınavı nasıl?', a: 'Fizik ve matematik alanlarında genellikle yazılı bir sınav ve ardından sözlü mülakat yapılır; nörobilimde dosya ve mülakat ağırlıklıdır. Sınavlar alanın temel konularını derinlemesine ölçer. Oturumların önemli kısmı çevrim içi yapılabilir.' },
      { q: 'SISSA mezunları ne iş yapıyor?', a: 'Mezunların büyük kısmı akademide doktora sonrası araştırmacı olarak devam eder. Veri bilimi, finans, yazılım ve biyoteknoloji şirketlerine geçenler de vardır. Kariyer seçenekleri için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberimize bakabilirsiniz.' },
      { q: 'Trieste’de İtalyanca bilmeden yaşanır mı?', a: 'SISSA’da çalışma dili İngilizcedir ve bilimsel topluluk çok uluslararasıdır. Günlük hayatta temel İtalyanca işleri kolaylaştırır; okul yeni öğrencilere dil kursu imkânı sunar.' },
    ],
  },
  // ───────────────────────── EUI ─────────────────────────
  {
    country: 'italya',
    slug: 'avrupa-universitesi-enstitusu-eui',
    name: 'Avrupa Üniversitesi Enstitüsü (EUI)',
    official: 'European University Institute',
    city: 'Floransa (Fiesole)',
    founded: '1972',
    type: 'Devlet',
    website: 'https://www.eui.eu',
    seoTitle: 'Avrupa Üniversitesi Enstitüsü (EUI): Doktora, LLM ve Burs',
    description:
      'Avrupa Üniversitesi Enstitüsü (EUI) Floransa: sosyal bilimlerde doktora, LLM, Transnational Governance yüksek lisansı ve Türk adaylara burs seçenekleri.',
    lead:
      'EUI, Avrupa Birliği üye devletlerinin kurduğu, Floransa’ya bakan Fiesole tepelerinde çalışan uluslararası bir lisansüstü ve araştırma kurumu. Ekonomi, hukuk, tarih ve siyaset-sosyal bilimlerde doktora, bir yıllık LLM ve doktora sonrası programlarla tanınır.',
    summary:
      'Avrupa Üniversitesi Enstitüsü (EUI), 1972’de AB’nin kurucu üye devletlerince imzalanan bir uluslararası anlaşmayla kuruldu ve 1976’da eğitime başladı. Ekonomi, hukuk, tarih ve siyaset-sosyal bilimler bölümlerinde doktora, karşılaştırmalı hukukta LLM, Transnational Governance yüksek lisansı ve Max Weber gibi doktora sonrası programlar sunar. Lisans programı yoktur.',
    facts: [
      { label: 'Kurum türü', value: 'AB üye devletlerinin kurduğu uluslararası kurum (hükümetlerarası anlaşma)' },
      { label: 'Bölümler', value: 'Ekonomi, Hukuk, Tarih, Siyaset ve Sosyal Bilimler' },
      { label: 'Diğer birimler', value: 'Robert Schuman Merkezi, School of Transnational Governance, Max Weber Programı, AB Tarihi Arşivleri' },
      { label: 'Eğitim dili', value: 'İngilizce (ikinci bir AB dilini okuyabilmek beklenebilir)' },
      { label: 'Kampüs', value: 'Fiesole ve Floransa’da tarihi villalar (Badia Fiesolana, Villa Salviati vb.)' },
      { label: 'Programlar', value: 'Doktora, LLM, MRes (ekonomi), Transnational Governance yüksek lisansı, doktora sonrası' },
    ],
    intro: [
      'Avrupa Üniversitesi Enstitüsü, 1972’de Avrupa Toplulukları’nın altı kurucu üyesinin imzaladığı bir uluslararası sözleşmeyle kuruldu ve ilk öğrencilerini 1976’da kabul etti. Bugün AB üye devletlerinin çoğu sözleşmeye taraftır. EUI bir İtalyan devlet üniversitesi değildir; İtalya’da konumlanan, hükümetlerarası bir kurumdur. Sitemizdeki tür sınıflandırmasında kamu kaynaklı yapısı nedeniyle “Devlet” olarak gösterilmektedir.',
      'EUI’de lisans eğitimi yoktur. Kurumun çekirdeği dört bölümdeki doktora programlarıdır. Hukuk bölümü bir yıllık **LLM in Comparative, European and International Laws** programını, ekonomi bölümü doktoraya giden bir **MRes** yılını yürütür. School of Transnational Governance ise kamu politikası ve küresel yönetişim alanında iki yıllık **Master of Arts in Transnational Governance** programı sunar. Max Weber Programı ve Jean Monnet bursları gibi seçenekler ise doktora sonrası araştırmacılara yöneliktir.',
      'Türk adaylar açısından en önemli konu finansmandır. EUI doktora bursları büyük ölçüde üye devletlerin ulusal kurumları tarafından kendi vatandaşlarına verilir. Türkiye EUI’nin üyesi değildir, bu yüzden Türk vatandaşları ulusal burs kanalını kullanamaz. EUI’nin açıkladığı bilgilere göre Türk adaylar, İtalya Dışişleri Bakanlığı’nın yabancılara yönelik burs programına uygun ülkeler listesindedir ve EUI başvurusu bu burs için de başvuru sayılır; ancak bu imkân yıla ve kontenjana göre değişir. AB vatandaşlığı da olan çifte vatandaşlar bu bursun dışında tutulur. Güncel burs listesini başvuru yılında EUI’nin finansman sayfasından mutlaka kontrol edin.',
      'Kimin için uygun? Avrupa hukuku, AB politikaları, uluslararası ilişkiler, karşılaştırmalı siyaset, makroekonomi veya Avrupa tarihi üzerine doktora yapmak isteyen, güçlü bir yüksek lisans geçmişi ve araştırma önerisi olan adaylar için. Türkiye’de AB hukuku, uluslararası ilişkiler veya iktisat alanında akademik kariyer planlayanlar için prestijli ama rekabeti çok yüksek bir hedeftir. İlgili alanlar için [İtalya’da uluslararası ilişkiler](/italyada-egitim/bolumler/uluslararasi-iliskiler) ve [İtalya’da hukuk](/italyada-egitim/bolumler/hukuk) sayfalarımıza da bakabilirsiniz.',
    ],
    strengths: [
      { title: 'Hukuk bölümü ve LLM', text: 'Avrupa hukuku, uluslararası hukuk, insan hakları ve karşılaştırmalı hukuk alanlarında doktora ve bir yıllık LLM. AB kurumlarında ve uluslararası mahkemelerde çalışmayı hedefleyen hukukçular için güçlü bir ağ sağlar.' },
      { title: 'Siyaset ve sosyal bilimler', text: 'Karşılaştırmalı siyaset, Avrupa entegrasyonu, göç, sosyoloji ve kamu politikası üzerine doktora. Robert Schuman İleri Araştırmalar Merkezi ile politika odaklı projelere katılma imkânı vardır.' },
      { title: 'Ekonomi', text: 'Makroekonomi, uygulamalı mikroekonomi ve ekonometri alanlarında doktora; ilk yıl yoğun bir MRes programıyla başlar.' },
      { title: 'Tarih', text: 'Avrupa ve küresel tarih, kültürel tarih ve AB tarihi üzerine doktora. Villa Salviati’deki AB Tarihi Arşivleri benzersiz bir kaynaktır.' },
      { title: 'Transnational Governance', text: 'School of Transnational Governance, iki yıllık yüksek lisans ve kısa yönetici programlarıyla diplomat, kamu görevlisi ve sivil toplum profesyonellerine yönelik eğitim verir.' },
    ],
    programs: [
      { level: 'Yüksek lisans', items: ['LLM in Comparative, European and International Laws (1 yıl, Hukuk bölümü)', 'Master of Arts in Transnational Governance (2 yıl, School of Transnational Governance)', 'MRes in Economics (doktoraya giden ilk yıl)'], note: 'Transnational Governance yüksek lisansının ücreti üçüncü taraf kaynaklarda yıllık yaklaşık 14.000 € olarak verilir; tam ve kısmi ücret muafiyetleri vardır. Güncel tutarı eui.eu’dan doğrulayın.' },
      { level: 'Doktora', items: ['Ekonomi', 'Hukuk', 'Tarih', 'Siyaset ve Sosyal Bilimler'], note: 'Doktora genellikle 4 yıl sürer. Max Weber, Jean Monnet ve Fernand Braudel gibi programlar ise doktora sonrası araştırmacılara yöneliktir.' },
    ],
    admission: [
      { level: 'Doktora ve LLM', items: ['Doktora için ilgili alanda yüksek lisans diploması (veya başlama tarihine kadar mezun olma); LLM için hukuk diploması', 'Araştırma önerisi (doktora), CV, transkriptler ve genellikle iki referans mektubu', 'İngilizce yeterlik: genellikle C1 düzeyi; belirli sınav sonuçları istenebilir', 'Bölümün ön elemesinin ardından mülakat (çoğunlukla çevrim içi)', 'Finansman için ulusal burs veya EUI’nin açıkladığı diğer burs programlarına uygunluk'] },
      { level: 'Transnational Governance yüksek lisansı', items: ['Lisans diploması ve ilgili alanda akademik veya mesleki geçmiş', 'İngilizce yeterlik belgesi', 'Niyet mektubu, CV ve referanslar; mülakat', 'Ücret muafiyeti için ayrı değerlendirme'] },
    ],
    costs: [
      { item: 'Doktora öğrenim ücreti', value: 'Burslu doktora öğrencileri için genellikle ücretsiz', note: 'Finansmanı olmayan aday doktoraya kabul edilmez' },
      { item: 'İtalya Dışişleri Bakanlığı bursu (EUI doktora)', value: 'Aylık yaklaşık 1.650 € (1 Ocak 2026 itibarıyla)', note: 'Türkiye uygun ülkeler listesinde; kontenjan sınırlı' },
      { item: 'Transnational Governance yüksek lisansı', value: 'Yıllık yaklaşık 14.000 €', note: 'Üçüncü taraf kaynaklara göre; tam ve kısmi muafiyetler var' },
      { item: 'Aylık yaşam gideri (Floransa)', value: 'Yaklaşık 1.000 – 1.400 €', note: 'Konaklama dahil' },
      { item: 'Oda / stüdyo kirası', value: 'Yaklaşık 550 – 900 € / ay', note: 'Fiesole ve Floransa’nın kuzey semtleri' },
    ],
    scholarships: [
      'Üye devletlerin ulusal doktora bursları: yalnızca o devletlerin vatandaşlarına açıktır; Türk vatandaşları bu kanaldan yararlanamaz.',
      'İtalya Dışişleri Bakanlığı “Grants for Foreigners” programı: Türkiye uygun ülkeler arasında listelenmiştir; EUI başvurusu burs başvurusu yerine geçer.',
      'EUI’nin kendi özel doktora bursları ve dış kaynaklı burslar: uygun ülke listesi yıldan yıla değişir, başvuru döneminde kontrol edilmelidir.',
      'Transnational Governance yüksek lisansı için tam ve kısmi ücret muafiyetleri.',
    ],
    campus: [
      'EUI’nin ana binası, Fiesole’nin eteklerindeki tarihi Badia Fiesolana manastırıdır. Kurum, Floransa’ya bakan yamaçlara dağılmış çok sayıda tarihi villa ve binada çalışır: Villa Schifanoia, Villa La Fonte, Villa Salviati (AB Tarihi Arşivleri) ve Floransa merkezindeki Palazzo Buontalenti bunlardan bazılarıdır. Binalar arasında servis ve şehir otobüsleriyle ulaşım sağlanır.',
      'Floransa, dünyanın en zengin sanat şehirlerinden biridir ama öğrenciler için konaklama pahalı ve rekabetçidir. EUI’nin konut ofisi ilan desteği verir; yine de kabul alır almaz aramaya başlamak gerekir. Fiesole daha sakin, Floransa merkezi ise daha hareketlidir. Yaşam maliyeti hakkında ayrıntı için [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberimize bakabilirsiniz.',
      'EUI’nin uluslararası statüsü nedeniyle bazı idari işlemler klasik İtalyan üniversitelerinden farklı işler; kurum vize ve oturum için kendi yönlendirmelerini yapar. Floransa’daki diğer seçenekler için [Floransa Üniversitesi](/universiteler/italya/floransa-universitesi) sayfamıza göz atabilirsiniz.',
    ],
    calendar: [
      { label: 'Doktora ve LLM başvuruları', value: 'Genellikle Ekim–Ocak arasında açık; son tarih çoğunlukla Ocak sonu–Şubat başı' },
      { label: 'Mülakatlar', value: 'Genellikle Mart–Nisan' },
      { label: 'Transnational Governance yüksek lisansı', value: 'Başvurular genellikle sonbahar–kış aylarında; kesin son tarih eui.eu’da duyurulur' },
      { label: 'Program başlangıcı', value: 'Eylül' },
    ],
    faqs: [
      { q: 'EUI’de lisans veya klasik yüksek lisans var mı?', a: 'Lisans programı yoktur. Yüksek lisans düzeyinde yalnızca bir yıllık LLM, ekonomi MRes yılı ve School of Transnational Governance’ın yüksek lisansı bulunur. Kurumun ana odağı doktora ve doktora sonrası araştırmadır.' },
      { q: 'Türk öğrenciler EUI’ye başvurabilir mi?', a: 'Evet, başvuru uyruktan bağımsızdır. Asıl mesele finansmandır: doktora bursları çoğunlukla üye devletlerin kendi vatandaşlarına verilir. Türk adaylar için EUI’nin açıkladığı İtalya Dışişleri Bakanlığı bursu gibi seçenekler vardır; uygunluğu her yıl kontrol etmek gerekir.' },
      { q: 'EUI doktorası tanınıyor mu?', a: 'EUI, uluslararası bir anlaşmayla kurulmuş bir kurumdur ve doktora derecesi Avrupa’da yaygın olarak tanınır. Türkiye’de denklik için YÖK’ün doktora denklik kuralları uygulanır; kayıt öncesi güncel mevzuatı kontrol etmenizi öneririz. [YÖK denkliği](/bilgi-bankasi/yok-denkligi) rehberimize bakabilirsiniz.' },
      { q: 'EUI LLM programı ne kadar sürer?', a: 'LLM in Comparative, European and International Laws bir yıllık bir programdır ve hukuk diploması olanlara yöneliktir. Bir tez yazılarak tamamlanır ve bazı mezunlar ardından EUI’de doktoraya devam eder.' },
      { q: 'EUI başvurusunda en önemli belge hangisi?', a: 'Doktora için araştırma önerisi belirleyicidir; seçilen bölümdeki öğretim üyelerinin çalışma alanlarıyla uyumlu olmalıdır. Referans mektupları ve yüksek lisans tezi de ağırlıklıdır. [Referans mektubu](/bilgi-bankasi/referans-mektubu) rehberimiz hazırlıkta işinize yarar.' },
    ],
  },
  // ───────────────────────── VIU ─────────────────────────
  {
    country: 'italya',
    slug: 'venice-international-university',
    name: 'Venice International University (VIU)',
    official: 'Venice International University',
    city: 'Venedik (San Servolo)',
    founded: '1995',
    type: 'Özel',
    website: 'https://www.univiu.org',
    seoTitle: 'Venice International University (VIU): Dönem ve Yaz Okulu',
    description:
      'Venice International University (VIU), San Servolo adasındaki üniversiteler konsorsiyumu: Globalization Program dönemleri, yaz okulları, kimler katılır.',
    lead:
      'Venice International University, Venedik lagünündeki San Servolo adasında çalışan, dünyanın farklı ülkelerinden üniversitelerin kurduğu bir konsorsiyum. Kendi diplomasını vermez; üye üniversite öğrencilerine bir dönemlik eğitim, yaz okulları ve kısa lisansüstü programlar sunar.',
    summary:
      'Venice International University (VIU), 1995’te Venedik’te kurulan uluslararası bir üniversiteler konsorsiyumudur. Ca’ Foscari, IUAV ve Padova gibi İtalyan üniversitelerinin yanı sıra Avrupa, Amerika, Asya ve Afrika’dan üyeleri vardır. Ana programı olan Globalization Program’da üye üniversitelerin öğrencileri bir dönem İngilizce ders alır; kredileri kendi üniversitelerine aktarılır.',
    facts: [
      { label: 'Kurum türü', value: 'Üniversiteler konsorsiyumu (özel hukuk statüsünde); kendi derecesini vermez' },
      { label: 'Kampüs', value: 'San Servolo adası, Venedik lagünü' },
      { label: 'Eğitim dili', value: 'İngilizce' },
      { label: 'Ana program', value: 'Globalization Program (güz ve bahar dönemleri, lisans düzeyi)' },
      { label: 'Diğer programlar', value: 'Yaz okulları, lisansüstü yoğun programlar, doktora seminerleri, yönetici eğitimleri' },
      { label: 'Üyeler (örnek)', value: 'Ca’ Foscari, IUAV, Padova, Tor Vergata, Milano-Bicocca, Boston College, Duke, Waseda, Tsinghua, Tel Aviv, Stellenbosch, Bordeaux' },
    ],
    intro: [
      'Venice International University 1995’te, farklı kıtalardan üniversitelerin ortak bir akademik merkez kurma fikriyle doğdu. Kampüs, Venedik’in tarihi merkezine vaporettoyla yaklaşık on dakika uzaklıktaki San Servolo adasındadır. Konsorsiyumun üyeleri arasında Venedik’in Ca’ Foscari ve IUAV üniversiteleri, Padova Üniversitesi ve Avrupa, Kuzey Amerika, Asya ve Afrika’dan üniversiteler bulunur; üye listesi zaman içinde değişir.',
      'VIU’yu anlamanın anahtarı şu: bir lisans veya yüksek lisans diploması için başvurabileceğiniz bir üniversite değildir. Kendi derecesini vermez. Ana programı olan **Globalization Program**, üye üniversitelerin öğrencilerine bir dönem boyunca Venedik’te İngilizce ders alma imkânı tanır. Öğrenciler küresel değişim, sürdürülebilirlik, İtalyan kültürü, mirasın korunması, ekonomi ve dijital teknoloji gibi disiplinler arası derslere katılır; kazandıkları krediler kendi üniversitelerine aktarılır.',
      'Bunun yanında VIU yaz okulları, belirli konularda kısa yoğun lisansüstü programlar, doktora seminerleri ve kamu-özel sektöre yönelik eğitimler düzenler. Bazı yaz programları üye olmayan üniversitelerin öğrencilerine de açılabilir; bu programlar kurumun en erişilebilir kapısıdır.',
      'Kimin için uygun? Halihazırda VIU üyesi bir üniversitede okuyan ve bir dönemi Venedik’te geçirmek isteyen öğrenciler için; ya da kısa bir yaz programıyla uluslararası bir sınıf deneyimi arayanlar için. Bildiğimiz kadarıyla şu anda Türk bir üye üniversite yoktur; bu yüzden Türkiye’deki bir üniversitenin öğrencisi Globalization Program’a ancak üye bir üniversiteye kayıtlıysa veya program özel bir açık kontenjan duyurursa katılabilir. Venedik’te tam bir diploma programı arıyorsanız [Ca’ Foscari Üniversitesi](/universiteler/italya/ca-foscari-universitesi) ve [Venedik IUAV Üniversitesi](/universiteler/italya/venedik-iuav-universitesi) sayfalarımıza bakın.',
    ],
    strengths: [
      { title: 'Globalization Program', text: 'Güz ve bahar dönemlerinde, farklı üye üniversitelerden gelen öğretim üyelerinin verdiği İngilizce dersler. Sınıflar küçük ve çok kültürlüdür; öğrenciler genellikle 10’dan fazla ülkeden gelir.' },
      { title: 'Sürdürülebilirlik ve iklim', text: 'Venedik’in deniz seviyesi ve lagün ekosistemiyle ilgili sorunları, iklim değişikliği ve kentsel dayanıklılık derslerinde canlı bir vaka olarak kullanılır.' },
      { title: 'Kültürel miras ve İtalyan kültürü', text: 'Venedik’in sanat, mimari ve tarih birikimi, miras yönetimi ve kültür ekonomisi derslerinin doğal laboratuvarıdır. Bienal dönemleri sanat ve mimarlık öğrencileri için ek fırsatlar sunar.' },
      { title: 'Yaz okulları ve yoğun programlar', text: 'Birkaç haftalık yaz programları ve konuya özel lisansüstü atölyeler, üye olmayan kurumlardan da katılıma açılabilen kısa seçeneklerdir.' },
    ],
    programs: [
      { level: 'Lisans', items: ['Globalization Program – güz dönemi (Eylül–Aralık)', 'Globalization Program – bahar dönemi (Şubat–Mayıs)', 'Ders alanları: küresel değişim ve sürdürülebilirlik, İtalyan kültürü, miras ve kentsel çalışmalar, ekonomi ve yönetim, dijital teknoloji, İtalyanca'], note: 'Bir dönemlik değişim programıdır; diploma vermez. Krediler öğrencinin kendi üniversitesine aktarılır. Katılım için genellikle üye bir üniversitede kayıtlı olmak gerekir.' },
      { level: 'Yüksek lisans', items: ['Konuya özel yoğun lisansüstü programlar ve yaz okulları (ör. sürdürülebilirlik, miras, kentsel yönetim)', 'Üye üniversitelerin ortak lisansüstü atölyeleri'], note: 'Bunlar derece programı değildir; katılım sertifikası veya üye üniversitede kredi ile sonuçlanır.' },
      { level: 'Doktora', items: ['Doktora öğrencilerine yönelik kısa seminerler ve yaz okulları'], note: 'Kendi doktora programı yoktur.' },
    ],
    admission: [
      { level: 'Globalization Program (lisans dönemi)', items: ['Üye bir üniversitede kayıtlı lisans (bazı durumlarda yüksek lisans) öğrencisi olmak', 'Kendi üniversitesinin uluslararası ofisi üzerinden aday gösterilmek', 'İngilizce yeterlik (genellikle B2 ve üzeri)', 'Ders seçimi ve kredi aktarımı için kendi üniversitesinin onayı'] },
      { level: 'Yaz okulları ve yoğun programlar', items: ['Programa göre lisans veya lisansüstü öğrenci olmak', 'Çevrim içi başvuru formu, CV ve niyet mektubu', 'İngilizce yeterlik', 'Bazı programlar yalnızca üye üniversite öğrencilerine açıktır'] },
    ],
    costs: [
      { item: 'Globalization Program ücreti', value: 'Üye üniversite öğrencileri genellikle kendi üniversitelerine öğrenim ücreti öder', note: 'Değişim mantığıyla çalışır; VIU’ya ayrıca ücret ödenmeyebilir' },
      { item: 'Yaz okulu ücreti', value: 'Programa göre değişir; birkaç yüz ile birkaç bin euro arası', note: 'Konaklama ayrı olabilir' },
      { item: 'San Servolo’da konaklama', value: 'Ada üzerindeki öğrenci yurdu; dönemlik ücretlendirme', note: 'Güncel fiyat VIU’dan öğrenilmeli' },
      { item: 'Aylık yaşam gideri (Venedik)', value: 'Yaklaşık 1.000 – 1.400 €', note: 'Venedik tarihi merkezi İtalya’nın en pahalı yerleşimlerindendir' },
      { item: 'Ulaşım (ACTV vaporetto aboneliği)', value: 'Öğrenci aboneliği ile aylık yaklaşık 25 – 40 €', note: 'Yaşa ve abonelik türüne göre' },
    ],
    scholarships: [
      'Üye üniversitelerin kendi değişim bursları (ör. Erasmus+ veya ikili anlaşma bursları); ayrıntılar için [Erasmus nedir](/bilgi-bankasi/erasmus-nedir) sayfamıza bakabilirsiniz.',
      'VIU’nun belirli yaz okulları ve yoğun programlar için duyurduğu kısmi burslar ve ücret indirimleri.',
    ],
    campus: [
      'San Servolo adası, 18. yüzyıldan kalma bir manastır ve hastane kompleksinin restore edilmesiyle bugünkü kampüse dönüştü. Adada derslikler, kütüphane, öğrenci yurdu, yemekhane ve geniş bahçeler bulunur. Vaporetto hattı adayı San Marco ve San Zaccaria iskelelerine bağlar; Venedik’in tarihi merkezi on dakikalık bir yolculuk uzaklığındadır.',
      'Ada hayatı sakindir ve kampüs topluluğu küçük olduğu için öğrenciler birbirini hızla tanır. Akşamları ve hafta sonları öğrenciler Venedik’in sokaklarına, Lido’ya ya da Padova ve Verona gibi yakın şehirlere giderler. Venedik’te yaşam pahalıdır; yemek ve konaklama bütçesi dikkatli planlanmalıdır.',
      'VIU’ya bir dönemliğine gelen AB dışı öğrencilerin de vize ve oturum işlemlerini tamamlaması gerekir. Kısa programlar için vize türü programın süresine göre değişir; [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) hizmetimiz bu konuda yol gösterir. İtalya’daki yaz programlarına genel bakış için [İtalya yaz okulları](/yurtdisi-yaz-okullari/italya) sayfamıza da göz atabilirsiniz.',
    ],
    calendar: [
      { label: 'Güz dönemi (Globalization Program)', value: 'Genellikle Eylül başı–Aralık' },
      { label: 'Bahar dönemi', value: 'Genellikle Şubat–Mayıs' },
      { label: 'Aday gösterme', value: 'Üye üniversitelerin iç takvimine göre; genellikle dönem başlangıcından birkaç ay önce' },
      { label: 'Yaz okulları', value: 'Haziran–Temmuz; başvurular genellikle bahar aylarında' },
    ],
    faqs: [
      { q: 'Venice International University diploma veriyor mu?', a: 'Hayır. VIU bir üniversiteler konsorsiyumudur ve kendi lisans, yüksek lisans veya doktora derecesini vermez. Öğrenciler aldıkları dersleri kendi üniversitelerine kredi olarak aktarır ya da yaz programlarından katılım sertifikası alır.' },
      { q: 'Türkiye’deki bir üniversitenin öğrencisi VIU’ya gidebilir mi?', a: 'Globalization Program’a katılım genellikle üye bir üniversitede kayıtlı olmayı gerektirir. Türkiye’deki üniversiteler bildiğimiz kadarıyla şu an üye değildir. Bazı yaz okulları ve yoğun programlar ise dışarıdan başvurulara açılabilir; duyuruları takip etmek gerekir.' },
      { q: 'VIU’da dersler hangi dilde?', a: 'Tüm dersler İngilizcedir. Programın bir parçası olarak başlangıç düzeyinden itibaren İtalyanca dersleri de alınabilir.' },
      { q: 'VIU ile Ca’ Foscari arasındaki fark nedir?', a: 'Ca’ Foscari, lisans ve yüksek lisans diploması veren bir devlet üniversitesidir ve VIU’nun üyelerinden biridir. VIU ise farklı üniversitelerin öğrencilerini kısa dönemli programlar için bir araya getiren bir platformdur.' },
      { q: 'Venedik’te bir dönem geçirmek ne kadara mal olur?', a: 'Öğrenim ücretini çoğu zaman kendi üniversitenize ödersiniz. Konaklama, yemek ve günlük giderler için aylık yaklaşık 1.000–1.400 € bütçe planlamak gerçekçidir. Ayrıntılar için [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberimize bakabilirsiniz.' },
    ],
  },
  // ───────────────────────── SIENA VE PERUGIA YABANCILAR ÜNİVERSİTELERİ ─────────────────────────
  {
    country: 'italya',
    slug: 'siena-ve-perugia-yabancilar-universitesi',
    name: 'Siena ve Perugia Yabancılar Üniversiteleri',
    official: 'Università per Stranieri di Siena / Università per Stranieri di Perugia',
    city: 'Siena ve Perugia',
    founded: '1917 (Siena kursları) / 1925 (Perugia); ikisi de 1992’de üniversite statüsü',
    type: 'Devlet',
    website: 'https://www.unistrasi.it',
    seoTitle: 'Siena ve Perugia Yabancılar Üniversitesi: CILS, CELI, Kurs',
    description:
      'Siena ve Perugia Yabancılar Üniversiteleri: İtalyanca kursları, CILS ve CELI sınavları, dil-kültür odaklı lisans ve yüksek lisanslar, ücretler ve kayıt.',
    lead:
      'İtalya’da yabancılara İtalyan dili ve kültürünü öğretmek için kurulmuş iki devlet üniversitesi: Toskana’da Siena, Umbria’da Perugia. İkisi de hem kısa ve uzun süreli dil kursları hem de uluslararası tanınan İtalyanca sınavlarının (CILS ve CELI) merkezidir.',
    summary:
      'Siena Yabancılar Üniversitesi ve Perugia Yabancılar Üniversitesi, İtalyan dili ve kültürüne odaklanan iki ayrı devlet üniversitesidir. Siena CILS, Perugia CELI sınavını hazırlar ve yönetir. Her ikisi de A1’den C2’ye İtalyanca kursları, İtalyanca öğretmenliği sertifikaları ve dil, iletişim, uluslararası ilişkiler odaklı İtalyanca lisans ve yüksek lisans programları sunar.',
    facts: [
      { label: 'Kurum türü', value: 'İki ayrı devlet üniversitesi (yabancılar üniversitesi statüsü)' },
      { label: 'Sınav merkezi', value: 'Siena: CILS ve DITALS / Perugia: CELI ve DILS-PG' },
      { label: 'Dil kursları', value: 'A1–C2 düzeylerinde aylık ve dönemlik İtalyanca kursları' },
      { label: 'Derece programları', value: 'İtalyanca yürütülen lisans ve yüksek lisanslar' },
      { label: 'Kampüs', value: 'Siena tarihi merkezi / Perugia’da Palazzo Gallenga' },
      { label: 'Ücret sistemi', value: 'Derece programlarında gelire dayalı katkı payı; kurslar sabit ücretli' },
    ],
    intro: [
      'İtalya’da yabancılara özel olarak kurulmuş iki devlet üniversitesi vardır ve ikisi de Orta İtalya’nın tarihi şehirlerindedir. **Perugia Yabancılar Üniversitesi (Università per Stranieri di Perugia)** 1920’lerde yabancılara yönelik kültür kurslarıyla başladı ve İtalya’nın en eski yabancı öğrenci kurumu olarak bilinir. **Siena Yabancılar Üniversitesi (Università per Stranieri di Siena)** ise kökenini 1917’de başlayan yaz kurslarına dayandırır. İki kurum 1992’de tam üniversite statüsü kazandı.',
      'Bu iki üniversite Türk öğrenciler için üç farklı amaçla işe yarar: **İtalyanca öğrenmek** (birkaç haftalık kurslardan bir akademik yıllık hazırlığa kadar), **resmî İtalyanca belgesi almak** (CILS veya CELI) ve **İtalyan dili, kültürü ya da iletişim üzerine diploma almak**. Tıp, mühendislik veya işletme gibi alanlarda diploma arayanlar için uygun değildir; onlar için bu kurumlar yalnızca dil hazırlığı durağı olabilir.',
      'Kimin için uygun? İtalyanca lisans programına başlamadan önce B2 düzeyine ulaşmak isteyen lise mezunları, İtalyan vatandaşlığı veya oturum için CILS/CELI belgesi almak isteyenler, İtalyanca öğretmeni olmak ya da İtalyan edebiyatı, dil bilimi ve kültür alanında okumak isteyenler. Dil hazırlığını hangi şehirde yapacağınıza karar vermek için [İtalya dil okulları](/yurtdisi-dil-okullari/italya) sayfamızdaki seçeneklerle karşılaştırma yapmanızı öneririz.',
    ],
    strengths: [
      { title: 'Siena: CILS sınavı', text: 'CILS (Certificazione di Italiano come Lingua Straniera), Siena Yabancılar Üniversitesi’nin geliştirdiği ve İtalya Dışişleri Bakanlığı’nca tanınan bir İtalyanca yeterlik sınavıdır. A1’den C2’ye düzeyleri ve vatandaşlık için kullanılan B1 Cittadinanza seçeneği vardır.' },
      { title: 'Perugia: CELI sınavı', text: 'CELI (Certificato di Conoscenza della Lingua Italiana), Perugia Yabancılar Üniversitesi’nin değerlendirme merkezi CVCL tarafından hazırlanır. Üniversite kayıtlarında ve oturum işlemlerinde yaygın kabul görür.' },
      { title: 'İtalyanca öğretmenliği sertifikaları', text: 'Siena DITALS, Perugia DILS-PG adlı sertifikalarla yabancılara İtalyanca öğretenlere mesleki yeterlik belgesi verir. Türkiye’de İtalyanca öğretmeni olmayı hedefleyenler için değerlidir.' },
      { title: 'Dil ve kültür odaklı dereceler', text: 'İki üniversite de İtalyan dili ve kültürü, dil aracılığı, uluslararası iletişim ve kültürel miras alanlarında İtalyanca lisans ve yüksek lisanslar sunar.' },
    ],
    programs: [
      { level: 'Hazırlık / Foundation', items: ['Siena ve Perugia: A1–C2 düzeylerinde aylık İtalyanca kursları', 'Uzun dönemli (3–6 aylık veya akademik yıl) yoğun kurslar', 'Yaz kursları ve kültür kursları (sanat tarihi, İtalyan sineması, gastronomi kültürü vb.)', 'CILS ve CELI sınavlarına hazırlık kursları'], note: 'Kurslar derece vermez; dil düzeyi belgesi ve katılım sertifikası verir. Perugia’da kurslar tarihi Palazzo Gallenga’da yapılır.' },
      { level: 'Lisans', items: ['Siena: İtalyan dili ve kültürü (küresel bağlamda), İtalyan dili-edebiyatı-sanatları (uluslararası perspektif), dil ve kültür aracılığı', 'Perugia: İtalyan dili ve kültürü, uluslararası ve kültürlerarası iletişim, Made in Italy-gıda-ağırlama odaklı program'], note: 'Program adları sık güncellenir; güncel listeyi unistrasi.it ve unistrapg.it’den kontrol edin. Dersler İtalyancadır.' },
      { level: 'Yüksek lisans', items: ['Siena: metin becerileri, yayıncılık ve öğretim odaklı yüksek lisans; dil bilimi ve kültürlerarası iletişim', 'Perugia: uluslararası ilişkiler ve kalkınma işbirliği, iletişim ve reklamcılık, yabancılara İtalyanca öğretimi'], note: 'İtalyanca yüksek lisanslar için genellikle B2–C1 düzeyi beklenir.' },
    ],
    admission: [
      { level: 'Dil kursları', items: ['Lise öğrencisi veya mezunu olmak (yaş sınırı kursa göre; genellikle 16–18 yaş üstü)', 'Çevrim içi kayıt ve ilk gün düzey belirleme sınavı', 'Kurs 90 günü aşıyorsa uzun süreli öğrenci vizesi (dil kursu kategorisi)', 'Konaklama ve sağlık sigortası belgesi'] },
      { level: 'Lisans', items: ['12 yıllık lise diploması ve CIMEA veya DoV değerlendirmesi', 'İtalyanca yeterlik: genellikle B2 (CILS veya CELI ile belgelenebilir) ya da üniversitenin kendi dil sınavı', 'Universitaly ön başvurusu ve öğrenci vizesi', 'Genel koşullar; bölüme göre değişir'] },
      { level: 'Yüksek lisans', items: ['İlgili alanda lisans diploması ve kredi şartları', 'İtalyanca yeterlik: genellikle B2–C1', 'Dosya değerlendirmesi veya mülakat', 'Universitaly ön başvurusu'] },
    ],
    costs: [
      { item: 'Aylık İtalyanca kursu', value: 'Dört haftalık kurs için yaklaşık 400 – 600 €', note: 'Kurum, düzey ve süreye göre değişir; güncel tarifeler kurumların sitelerinde yayımlanır' },
      { item: 'CILS / CELI sınav ücreti', value: 'Düzeye göre yaklaşık 60 – 200 €', note: 'Türkiye’deki sınav merkezlerinde ücret farklı olabilir' },
      { item: 'Lisans / yüksek lisans katkı payı', value: 'Gelire dayalı; düşük gelirde ücretsiz olabilir', note: 'Perugia 2026/27 için ISEE 22.000 €’ya kadar öğrenim ücreti almayacağını açıkladı' },
      { item: 'Aylık yaşam gideri (Siena)', value: 'Yaklaşık 800 – 1.100 €', note: 'Konaklama dahil' },
      { item: 'Aylık yaşam gideri (Perugia)', value: 'Yaklaşık 700 – 1.000 €', note: 'Orta İtalya’nın en uygun öğrenci şehirlerinden' },
    ],
    scholarships: [
      'Toskana (DSU Toscana) ve Umbria (ADiSU) bölgesel burs kurumlarının gelire dayalı bursları (derece öğrencileri için). Ayrıntılar: [bölgesel burs kurumları](/italyada-egitim/rehber/bolgesel-burs-kurumlari).',
      'İtalya Dışişleri Bakanlığı’nın dil ve kültür kursları için verdiği yabancı öğrenci bursları; bkz. [hükümet bursları](/italyada-egitim/rehber/hukumet-burslari).',
      'Kurumların kendi kurs bursları ve indirimleri: belirli ülkelerden veya öğretmenlere yönelik dönemlik duyurulur.',
    ],
    campus: [
      '**Siena:** Siena Yabancılar Üniversitesi, Toskana’nın orta çağdan kalma tarihi kentinin merkezinde, Piazza del Campo’ya yürüme mesafesindedir. Şehir küçük, yürünebilir ve güvenlidir; yaz aylarındaki Palio at yarışı ile tanınır. Floransa’ya otobüsle yaklaşık bir saat uzaklıktadır. Siena’da aynı zamanda büyük bir genel devlet üniversitesi olan [Siena Üniversitesi](/universiteler/italya/siena-universitesi) de bulunur; dil hazırlığı ve ardından diploma programını aynı şehirde planlamak mümkündür.',
      '**Perugia:** Perugia Yabancılar Üniversitesi’nin ana binası, şehrin tarihi merkezindeki 18. yüzyıldan kalma Palazzo Gallenga’dır. Perugia, Umbria’nın tepe üstü başkentidir; Etrüsk surları, Umbria Jazz festivali ve çikolata festivali ile bilinir. Yaklaşık 160.000 nüfuslu bir şehir için öğrenci yoğunluğu çok yüksektir. Diploma programı hedefleyenler için [Perugia Üniversitesi](/universiteler/italya/perugia-universitesi) de seçenekler arasındadır.',
      'Hangi şehri seçmeli? Siena biraz daha pahalı ve sakin, Perugia daha kalabalık ve öğrenci hayatı açısından daha hareketlidir. İki şehirde de İtalyanca öğrenmek için ideal bir ortam vardır, çünkü İngilizce Roma veya Milano kadar yaygın değildir. Sınav seçimi için [CILS ve CELI sınavları](/italyada-egitim/sinavlar/cils-celi) sayfamıza bakabilirsiniz.',
    ],
    calendar: [
      { label: 'Aylık dil kursları', value: 'Yıl boyu, genellikle her ayın başında yeni kur' },
      { label: 'CILS / CELI oturumları', value: 'Yılda birkaç oturum; genellikle Haziran ve Aralık ana dönemleri, ek oturumlar yıla göre değişir' },
      { label: 'Lisans ve yüksek lisans başvuruları', value: 'Genellikle bahar ve yaz aylarında; Universitaly ön başvurusu vize öncesinde' },
      { label: 'Akademik yıl', value: 'Eylül–Ekim başlangıç' },
    ],
    faqs: [
      { q: 'CILS mi CELI mi almalıyım?', a: 'İkisi de İtalya Dışişleri Bakanlığı’nca tanınır ve üniversite kayıtlarında kabul edilir. CILS Siena’nın, CELI Perugia’nın sınavıdır. Seçimi genellikle size yakın sınav merkezi ve tarih belirler. Türkiye’de İtalyan Kültür Merkezleri bu sınavların merkezleri arasındadır.' },
      { q: 'Yabancılar üniversitesinde okumak beni başka bölüme geçirmez mi?', a: 'Dil kursları derece vermez; amaç İtalyancanızı geliştirmek ve belge almaktır. Kursu bitirdikten sonra istediğiniz bir İtalyan üniversitesinin İtalyanca lisansına başvurabilirsiniz. Lisans programları ise dil, kültür ve iletişim alanlarıyla sınırlıdır.' },
      { q: 'Dil kursu için vize gerekir mi?', a: '90 günü aşan kurslar için uzun süreli öğrenci vizesi gerekir; daha kısa kurslarda kısa süreli vize kullanılır. Vize için kurs kayıt belgesi, konaklama ve maddi yeterlik istenir. Süreç için [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) sayfamıza bakın.' },
      { q: 'Lisans programları İngilizce mi?', a: 'Hayır, derece programlarının neredeyse tamamı İtalyancadır. Bu kurumlar zaten İtalyan dili ve kültürü üzerine uzmanlaşmıştır. Genellikle B2 düzeyinde İtalyanca belge istenir.' },
      { q: 'Kaç ayda B2 düzeyine ulaşılır?', a: 'Sıfırdan başlayan ve yoğun kursa giden bir öğrenci genellikle 8–10 ayda B2’ye ulaşabilir. Bu süre önceki dil deneyimine ve günlük çalışma temposuna göre değişir. Üniversiteye başlamadan bir yıl önce dil hazırlığına başlamak gerçekçi bir plandır.' },
      { q: 'Siena ve Perugia Yabancılar Üniversitesi diploması YÖK’te tanınır mı?', a: 'İki kurum da İtalyan devlet üniversitesidir ve lisans ile yüksek lisans dereceleri resmîdir. Denklik, Türkiye’de karşılığı olan programlara göre değerlendirilir; dil ve kültür programlarında ders içeriği önem kazanır. [YÖK denkliği](/bilgi-bankasi/yok-denkligi) rehberimize bakabilirsiniz.' },
    ],
  },
  // ───────────────────────── GREGORIANA ─────────────────────────
  {
    country: 'italya',
    slug: 'papalik-gregoryen-universitesi',
    name: 'Papalık Gregoryen Üniversitesi',
    official: 'Pontificia Università Gregoriana',
    city: 'Roma',
    founded: '1551 (Collegio Romano olarak)',
    type: 'Özel',
    website: 'https://www.unigre.it',
    seoTitle: 'Papalık Gregoryen Üniversitesi: Fakülteler ve Denklik',
    description:
      'Papalık Gregoryen Üniversitesi Roma: ilahiyat, felsefe, kilise hukuku ve sosyal bilimler; Vatikan dereceleri, İtalya’da tanınma ve YÖK denkliği notları.',
    lead:
      'Gregoriana, 1551’de Ignatius Loyola’nın kurduğu Collegio Romano’nun devamı olan Cizvit geleneğindeki papalık üniversitesi. Roma’nın merkezinde, 100’ü aşkın ülkeden öğrenciye ilahiyat, felsefe, kilise hukuku, kilise tarihi ve sosyal bilimler alanlarında eğitim verir.',
    summary:
      'Papalık Gregoryen Üniversitesi, Roma’da Piazza della Pilotta’da bulunan Katolik bir papalık üniversitesidir. Dereceleri İtalyan devletinin değil Vatikan’ın (Holy See) yükseköğretim sistemine aittir. İlahiyat, felsefe, kilise hukuku, kilise tarihi ve kültürel miras, misyoloji ve sosyal bilimler fakülteleri ile maneviyat ve psikoloji enstitüleri vardır.',
    facts: [
      { label: 'Kurum türü', value: 'Papalık üniversitesi (Holy See sistemi, Cizvit tarikatına emanet)' },
      { label: 'Öğrenci sayısı', value: 'Yaklaşık 2.500 – 3.000 (tahmini)' },
      { label: 'Uluslararası öğrenci', value: 'Öğrencilerin büyük çoğunluğu İtalya dışından; 100’ü aşkın ülke' },
      { label: 'Eğitim dili', value: 'Ağırlıklı olarak İtalyanca; bazı programlar ve dersler İngilizce' },
      { label: 'Kalite güvencesi', value: 'Holy See’nin kalite ajansı AVEPRO' },
      { label: 'Kampüs', value: 'Roma, Piazza della Pilotta (Trevi Çeşmesi yakını)' },
    ],
    intro: [
      'Gregoriana’nın kökeni, Cizvit tarikatının kurucusu Ignatius Loyola’nın 1551’de açtığı Collegio Romano’ya dayanır. Papa XIII. Gregorius’un desteğiyle büyüyen kurum, 1873’te Gregoryen Üniversitesi adını aldı. Bugün Roma’daki papalık üniversitelerinin en büyüklerinden biridir ve öğretim kadrosu da öğrencileri de son derece uluslararasıdır.',
      'Türk öğrencilerin bilmesi gereken en önemli nokta: Gregoriana bir İtalyan devlet ya da özel üniversitesi değil, **papalık üniversitesidir**. Verdiği dereceler (baccalaureato, licenza, dottorato) Vatikan’ın (Holy See) yükseköğretim sistemine aittir. Holy See Bologna Süreci’ne ve Lizbon Tanıma Sözleşmesi’ne taraftır, bu da Avrupa’da tanınmayı kolaylaştırır. Ancak İtalya’da ve Türkiye’de tanınma otomatik değildir.',
      'İtalya, 1985 Konkordatosu ve 1994 tarihli uygulama düzenlemesi kapsamında ilahiyat ve Kutsal Kitap alanındaki papalık derecelerini tanır. 2019’da imzalanan ve aynı yıl yürürlüğe giren İtalya–Holy See anlaşmasıyla diğer kilise disiplinlerindeki derecelerin tanınma prosedürleri kolaylaştırıldı; MUR 2024’te iki sistem arasındaki derece karşılıklarını gösteren bir tablo yayımladı. Bu derecelerle İtalya’da kamu kurumlarında çalışmak veya devlet üniversitesinde yüksek lisansa geçmek için yine de tanınma başvurusu gerekir.',
      'YÖK açısından dikkatli olmak gerekir. Katolik ilahiyatı, kilise hukuku gibi programların Türkiye’de birebir karşılığı olmayabilir ve denklik başvurusu kurumun statüsüne, programın içeriğine ve öğrenim süresine göre ayrıca değerlendirilir. Türkiye’de diploma kullanmayı planlıyorsanız kayıt öncesinde YÖK’e bilgi danışmanızı öneririz. Kimin için uygun? Katolik din adamları ve seminer öğrencileri, Hristiyan toplulukların üyeleri, dinler tarihi, felsefe veya kilise tarihi alanında araştırma yapan akademisyenler. Meslek diploması arayan genel öğrenci kitlesi için uygun bir tercih değildir.',
    ],
    strengths: [
      { title: 'İlahiyat', text: 'Dogmatik, ahlak, temel ilahiyat, Kutsal Kitap ve patristik alanlarında üç kademeli eğitim. Gregoriana’nın en büyük ve en köklü fakültesidir.' },
      { title: 'Felsefe', text: 'Metafizik, epistemoloji, etik ve felsefe tarihi alanlarında baccalaureato, licenza ve doktora. Felsefe programları din adamı olmayan öğrencilere de açıktır.' },
      { title: 'Kilise hukuku', text: 'Katolik Kilisesi’nin hukuk sistemi (kanon hukuku) üzerine uzmanlaşma; kilise mahkemelerinde ve idaresinde görev alacaklar için temel eğitimdir.' },
      { title: 'Kilise tarihi ve kültürel miras', text: 'Kilise tarihi, arşivcilik ve kilise mirasının korunması ve yönetimi alanında programlar. Roma’nın arşiv ve kütüphaneleri doğal bir araştırma ortamı sunar.' },
      { title: 'Psikoloji, maneviyat ve dinlerarası çalışmalar', text: 'Psikoloji Enstitüsü, Maneviyat Enstitüsü ve Yahudi çalışmaları gibi dinlerarası diyalog merkezleri, disiplinler arası çalışmak isteyenler için ilgi çekicidir.' },
    ],
    programs: [
      { level: 'Lisans', items: ['Baccalaureato in Teologia (felsefe dahil genellikle 5 yıl)', 'Baccalaureato in Filosofia (genellikle 3 yıl)', 'Kilise tarihi, sosyal bilimler ve misyoloji alanlarında birinci kademe programlar'], note: 'Bunlar papalık dereceleridir; İtalyan “laurea”sı ile aynı değildir. Tanınma için ayrı prosedür gerekir.' },
      { level: 'Yüksek lisans', items: ['Licenza in Teologia (uzmanlık alanına göre)', 'Licenza in Filosofia', 'Licenza in Diritto Canonico (kilise hukuku)', 'Kilise tarihi ve kültürel miras, misyoloji, sosyal bilimler, psikoloji ve maneviyat alanlarında licenza ve diploma programları'], note: 'Licenza genellikle 2 yıl sürer ve papalık sisteminde doktoraya geçiş için gereklidir.' },
      { level: 'Doktora', items: ['Dottorato in Teologia, Filosofia, Diritto Canonico', 'Kilise tarihi, misyoloji, sosyal bilimler ve psikoloji alanlarında doktora'] },
    ],
    admission: [
      { level: 'Birinci kademe (baccalaureato)', items: ['Kendi ülkesinde üniversiteye girişi sağlayan lise diploması', 'İtalyanca yeterlik: genellikle B1–B2; üniversite Eylül’de İtalyanca hazırlık kursu düzenler', 'Din adamları ve rahibeler için kendi dini üst makamından (piskopos veya tarikat yöneticisi) tavsiye/onay mektubu', 'Din adamı olmayan öğrenciler için genellikle bir din görevlisinden veya akademisyenden referans', 'Bazı programlarda Latince ve Yunanca bilgisi ya da hazırlık dersleri'] },
      { level: 'Licenza ve doktora', items: ['İlgili alanda baccalaureato veya eşdeğer derece (yabancı derecelerin uygunluğu dekanlıkça değerlendirilir)', 'İtalyanca ve programa göre ek dil şartları (Latince, Yunanca, İbranice veya modern diller)', 'Doktora için licenza derecesi, tez önerisi ve danışman kabulü', 'Vize için kayıt belgesi ve din adamları için üst makam onayı'] },
    ],
    costs: [
      { item: 'Yıllık öğrenim ücreti', value: 'Yaklaşık 1.500 – 3.000 €', note: 'Kademe ve programa göre değişir; güncel tarife unigre.it’de yayımlanır' },
      { item: 'Kayıt ve sınav harçları', value: 'Yaklaşık 100 – 400 €', note: 'Tez ve diploma harçları ayrıca alınır' },
      { item: 'Aylık yaşam gideri (Roma)', value: 'Yaklaşık 1.000 – 1.400 €', note: 'Konaklama dahil' },
      { item: 'Dini kolejler ve yurtlar', value: 'Aylık yaklaşık 600 – 1.000 € (yemek dahil olabilir)', note: 'Din adamları ve seminer öğrencileri genellikle kolejlerde kalır' },
      { item: 'Sağlık sigortası', value: 'Yıllık yaklaşık 150 – 700 €', note: 'Özel poliçe veya İtalyan sağlık sistemine gönüllü kayıt' },
    ],
    scholarships: [
      'Piskoposluk, tarikat ve Katolik vakıf bursları: din adamları ve seminer öğrencilerinin çoğu bu kanalla finanse edilir.',
      'Üniversitenin ihtiyaç ve başarıya dayalı kısmi ücret indirimleri; başvuru dönemlik yapılır.',
      'Gregoriana Vakfı ve uluslararası Katolik kuruluşların burs programları.',
    ],
    campus: [
      'Gregoriana’nın ana binası Roma’nın tarihi merkezinde, Quirinale tepesinin eteklerindeki Piazza della Pilotta’dadır. Trevi Çeşmesi ve Pantheon yürüme mesafesindedir. Bina, Vatikan’ın Lateran Antlaşması kapsamında ekstraterritoryal statüsüne sahip mülklerinden biridir; yine de öğrenciler günlük hayatta İtalya’nın kurallarına tabidir.',
      'Öğrenci topluluğu çok uluslararasıdır: din adamları, rahibeler, seminer öğrencileri ve din adamı olmayan öğrenciler aynı sınıfı paylaşır. Kütüphanesi ilahiyat, felsefe ve kilise tarihi alanında Roma’nın en zengin koleksiyonlarından birine sahiptir. Roma’daki diğer papalık kurumlarıyla ders ve kütüphane işbirlikleri yaygındır.',
      'Roma’ya yerleşen öğrenciler için [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir) ve [oturma izni](/bilgi-bankasi/permesso-di-soggiorno) işlemleri diğer üniversite öğrencileriyle aynıdır. Papalık üniversitelerinde vize başvurusu belgeleri farklılık gösterebilir; süreci başvuru yaptığınız İtalyan konsolosluğuyla teyit edin. [Konsolosluk ve denklik](/italyada-egitim/hizmetler/konsolosluk-ve-denklik) hizmetimiz bu adımlarda yol gösterir.',
    ],
    calendar: [
      { label: 'Kayıt dönemi', value: 'Genellikle yaz aylarından Ekim başına kadar; vize süresi düşünülerek erken başvuru önerilir' },
      { label: 'İtalyanca hazırlık kursu', value: 'Genellikle Eylül' },
      { label: 'Akademik yıl', value: 'Ekim başında başlar; ikinci dönem Şubat' },
      { label: 'Sınav dönemleri', value: 'Ocak–Şubat, Haziran ve Eylül–Ekim' },
    ],
    faqs: [
      { q: 'Gregoryen Üniversitesi diploması İtalya’da geçerli mi?', a: 'Dereceler Vatikan (Holy See) sistemine aittir. İtalya ilahiyat ve Kutsal Kitap alanındaki dereceleri Konkordato düzenlemesiyle tanır; diğer kilise disiplinleri için 2019 anlaşmasıyla kolaylaştırılmış bir tanınma prosedürü vardır. Yine de her kullanım için ayrı başvuru gerekebilir.' },
      { q: 'Gregoriana diploması YÖK tarafından tanınır mı?', a: 'Bu konuda kesin bir genelleme yapmak doğru olmaz. Katolik ilahiyatı ve kilise hukuku gibi programların Türkiye’de birebir karşılığı olmayabilir; YÖK denklik başvurusu kurumun statüsüne ve programın içeriğine göre ayrıca incelenir. Kayıt öncesi YÖK’e danışmanızı öneririz; [YÖK denkliği](/bilgi-bankasi/yok-denkligi) rehberimize bakabilirsiniz.' },
      { q: 'Katolik olmayan öğrenciler Gregoriana’da okuyabilir mi?', a: 'Evet, başvurular inanca göre sınırlanmaz ve felsefe, sosyal bilimler, kilise tarihi gibi programlarda din adamı olmayan öğrenciler de okur. Ancak müfredat Katolik geleneğine dayanır ve bu çerçeveyi kabul etmek gerekir.' },
      { q: 'Gregoriana’da eğitim dili nedir?', a: 'Eğitim ağırlıklı olarak İtalyancadır; bazı programlarda ve derslerde İngilizce seçenek vardır. Üniversite, yeni gelen öğrencilere Eylül ayında yoğun İtalyanca kursu düzenler.' },
      { q: 'Gregoryen Üniversitesi ücretleri ne kadar?', a: 'Yıllık öğrenim ücreti programa göre yaklaşık 1.500–3.000 € arasındadır; kayıt, sınav ve tez harçları ayrıca alınır. Roma’da konaklama dahil yaşam gideri ayda yaklaşık 1.000–1.400 € civarındadır.' },
    ],
  },
  // ───────────────────────── LATERANENSE ─────────────────────────
  {
    country: 'italya',
    slug: 'papalik-lateranense-universitesi',
    name: 'Papalık Lateranense Üniversitesi',
    official: 'Pontificia Università Lateranense',
    city: 'Roma',
    founded: '1773',
    type: 'Özel',
    website: 'https://www.pul.va',
    seoTitle: 'Papalık Lateranense Üniversitesi: Bölümler ve Tanınma',
    description:
      'Papalık Lateranense Üniversitesi rehberi: ilahiyat, felsefe, kilise hukuku, medeni hukuk; barış çalışmaları, ücretler, Vatikan dereceleri ve YÖK denkliği.',
    lead:
      '“Papa’nın üniversitesi” olarak anılan Lateranense, Roma Piskoposluğu’na bağlı papalık üniversitesi. San Giovanni in Laterano Bazilikası’nın yanındaki kampüsünde ilahiyat, felsefe, kilise hukuku ve medeni hukuk alanlarında eğitim verir.',
    summary:
      'Papalık Lateranense Üniversitesi, kökeni 1773’e dayanan ve doğrudan Roma Piskoposu olarak Papa’ya bağlı bir papalık üniversitesidir. İlahiyat, felsefe, kilise hukuku ve medeni hukuk fakülteleri ile pastoral, aile ve barış çalışmaları alanında birimleri vardır. Dereceleri Vatikan sistemine aittir; İtalya ve Türkiye’de tanınma ayrı prosedür ister.',
    facts: [
      { label: 'Kurum türü', value: 'Papalık üniversitesi (Holy See sistemi, Roma Piskoposluğuna bağlı)' },
      { label: 'Fakülteler', value: 'İlahiyat, Felsefe, Kilise Hukuku, Medeni Hukuk' },
      { label: 'Diğer birimler', value: 'Pastoral enstitü, evlilik ve aile bilimleri enstitüsü, barış çalışmaları programı' },
      { label: 'Eğitim dili', value: 'İtalyanca' },
      { label: 'Kampüs', value: 'Roma, Piazza San Giovanni in Laterano' },
      { label: 'Kütüphane', value: 'Pius IX Kütüphanesi (yüz binlerce cilt)' },
    ],
    intro: [
      'Lateranense’nin kökeni, Papa XIV. Clemens’in 1773’te Collegio Romano’daki ilahiyat ve felsefe eğitimini Roma piskoposluk din adamlarına devretmesine dayanır. Kurum uzun yıllar Sant’Apollinare Sarayı’nda çalıştı, 1937’de bugünkü Lateran kampüsüne taşındı ve 1959’da Papa XXIII. Ioannes tarafından papalık üniversitesi unvanını aldı. Roma Piskoposu olarak Papa’ya doğrudan bağlı olması nedeniyle “Papa’nın üniversitesi” olarak anılır.',
      'Lateranense’yi diğer papalık üniversitelerinden ayıran özellik, **iki hukuk** geleneğini bir arada yürütmesidir: kilise hukuku (kanon hukuku) ve medeni hukuk (Roma hukuku temelli devlet hukuku). Bu “utriusque iuris” geleneği, kilise ile devlet hukukunun kesiştiği alanlarda çalışmak isteyenler için ilgi çekicidir. Ayrıca pastoral çalışmalar, evlilik ve aile bilimleri ve barış çalışmaları alanında uzmanlık programları vardır.',
      'Derecelerin hukuki durumu Gregoriana ile aynıdır: baccalaureato, licenza ve dottorato Vatikan (Holy See) dereceleridir. İtalya, Konkordato kapsamında ilahiyat derecelerini tanır ve 2019 İtalya–Holy See anlaşmasıyla diğer kilise disiplinlerindeki derecelerin tanınmasını kolaylaştırmıştır. Ancak medeni hukuk dahil her derecenin İtalya’da mesleki kullanımı (ör. avukatlık sınavı) için ayrı değerlendirme gerekebilir. Türkiye’de ise YÖK denkliği programa göre ayrıca incelenir ve sonuç önceden kestirilemez.',
      'Kimin için uygun? Roma’da Katolik ilahiyatı veya kilise hukuku okumak isteyen din adamları ve seminer öğrencileri, kilise-devlet ilişkileri ve hukuk tarihi üzerine çalışmak isteyen hukukçular, felsefe ve din felsefesi alanında araştırmacılar. Türkiye’de avukatlık veya hukuk alanında kamu kariyeri hedefleyenler için uygun bir yol değildir; onlar için [İtalya’da hukuk](/italyada-egitim/bolumler/hukuk) sayfamızdaki devlet üniversitesi seçenekleri daha doğrudur.',
    ],
    strengths: [
      { title: 'İlahiyat', text: 'Dogmatik, ahlak ve pastoral ilahiyat alanlarında üç kademeli eğitim. Roma piskoposluğunun din adamı yetiştirme geleneğinin merkezidir.' },
      { title: 'Kilise hukuku ve medeni hukuk', text: 'Kanon hukuku ve medeni hukuk fakülteleri aynı çatı altındadır. Karşılaştırmalı hukuk ve hukuk tarihi çalışmaları için nadir bir ortam sunar.' },
      { title: 'Felsefe', text: 'Metafizik, antropoloji, etik ve din felsefesi alanlarında programlar; felsefe ile bilim ve teknoloji etiği arasındaki ilişkiye özel ilgi gösterilir.' },
      { title: 'Barış çalışmaları', text: 'Uluslararası işbirliği, çatışma çözümü ve insan hakları üzerine disiplinler arası bir program. Sivil toplum ve uluslararası kuruluşlarda çalışmak isteyenlere yöneliktir.' },
      { title: 'Evlilik ve aile bilimleri', text: 'Aile, evlilik ve insan bilimleri üzerine papalık enstitüsü; ilahiyat, psikoloji ve hukuku birleştiren lisansüstü programlar yürütür.' },
    ],
    programs: [
      { level: 'Lisans', items: ['Baccalaureato in Teologia', 'Baccalaureato in Filosofia', 'Medeni hukukta birinci kademe ve tek kademeli programlar', 'Barış çalışmalarında birinci kademe program'], note: 'Papalık dereceleridir; İtalyan devlet üniversitesi diplomasıyla aynı statüde değildir. Program yapısı ve süreleri pul.va’da kontrol edilmelidir.' },
      { level: 'Yüksek lisans', items: ['Licenza in Teologia (uzmanlık alanlarına göre)', 'Licenza in Filosofia', 'Licenza in Diritto Canonico', 'Evlilik ve aile bilimleri, pastoral çalışmalar ve barış çalışmalarında lisansüstü programlar'] },
      { level: 'Doktora', items: ['Dottorato in Teologia, Filosofia, Diritto Canonico', 'Utroque Iure (kilise ve medeni hukuk) doktorası', 'Evlilik ve aile bilimlerinde doktora'] },
    ],
    admission: [
      { level: 'Birinci kademe', items: ['Kendi ülkesinde üniversiteye girişi sağlayan lise diploması', 'İtalyanca yeterlik (genellikle B1–B2)', 'Din adamları ve dini topluluk üyeleri için üst makam onay mektubu', 'Din adamı olmayan öğrenciler için referans mektubu ve kimlik belgeleri', 'Programa göre Latince veya Yunanca hazırlık dersleri'] },
      { level: 'Licenza ve doktora', items: ['İlgili alanda baccalaureato veya fakültece eşdeğer kabul edilen derece', 'İtalyanca ve ek klasik dil şartları', 'Doktora için licenza, tez konusu ve danışman onayı', 'Yabancı derecelerin uygunluğu dekanlık tarafından değerlendirilir'] },
    ],
    costs: [
      { item: 'Yıllık öğrenim ücreti', value: 'Yaklaşık 1.500 – 2.500 €', note: 'Fakülte ve kademeye göre değişir; güncel tarife pul.va’da yayımlanır' },
      { item: 'Kayıt, sınav ve diploma harçları', value: 'Yaklaşık 100 – 400 €', note: 'Tez savunması ayrıca ücretlendirilir' },
      { item: 'Aylık yaşam gideri (Roma)', value: 'Yaklaşık 1.000 – 1.400 €', note: 'Konaklama dahil' },
      { item: 'Oda kirası', value: 'Yaklaşık 500 – 800 € / ay', note: 'San Giovanni ve Appio-Latino semtleri metroyla bağlantılı' },
      { item: 'Ulaşım (ATAC öğrenci aboneliği)', value: 'Aylık yaklaşık 20 – 35 €', note: 'Yaş ve gelir durumuna göre' },
    ],
    scholarships: [
      'Piskoposluk ve tarikat bursları: din adamı ve seminer öğrencilerinin çoğu kendi kiliselerinin desteğiyle okur.',
      'Üniversitenin ihtiyaç ve başarıya dayalı kısmi ücret indirimleri.',
      'Katolik vakıfların ve uluslararası kuruluşların lisansüstü bursları; başvuru dönemleri kurumlara göre değişir.',
    ],
    campus: [
      'Lateranense, Roma’nın en eski bazilikalarından San Giovanni in Laterano’nun hemen yanında, Lateran Sarayı’na komşu kampüsünde çalışır. Kampüs, Lateran Antlaşması kapsamında Vatikan’ın ekstraterritoryal mülkleri arasındadır. Metro A hattının San Giovanni istasyonu birkaç dakika uzaklıktadır ve şehir merkezine ulaşım kolaydır.',
      'Üniversitenin Pius IX Kütüphanesi, modern yedi katlı binası ve yüz binlerce ciltlik koleksiyonuyla ilahiyat, felsefe ve hukuk alanında güçlü bir araştırma kaynağıdır. Öğrenci kitlesi 100’ü aşkın ülkeden gelir ve din adamlarıyla din adamı olmayan öğrencileri bir araya getirir. Yeni öğrencilere oryantasyon programları düzenlenir.',
      'San Giovanni semti, Roma’nın merkezine göre biraz daha uygun kira seçenekleri sunan, yaşayan bir mahalledir. Roma’da konaklama ararken [konaklama](/italyada-egitim/hizmetler/konaklama) hizmetimizden ve şehre varışta [karşılama](/italyada-egitim/hizmetler/karsilama) desteğimizden yararlanabilirsiniz.',
    ],
    calendar: [
      { label: 'Ön kayıt ve kayıt', value: 'Genellikle yaz aylarından Ekim başına kadar' },
      { label: 'Akademik yıl', value: 'Ekim başlangıç; ikinci dönem Şubat–Mart' },
      { label: 'Sınav dönemleri', value: 'Kış (Ocak–Şubat), yaz (Haziran) ve sonbahar (Eylül–Ekim)' },
      { label: 'Vize planlaması', value: 'Kayıt belgesi alınır alınmaz; konsolosluk randevuları yaz aylarında yoğunlaşır' },
    ],
    faqs: [
      { q: 'Lateranense medeni hukuk diploması ile İtalya’da avukat olunur mu?', a: 'Bu otomatik değildir. Lateranense’nin dereceleri Vatikan sistemine aittir ve İtalya’da avukatlık sınavı ya da kamu görevleri için ayrı bir tanınma değerlendirmesi gerekebilir. Bu amaçla kayıt düşünüyorsanız önce güncel tanınma kurallarını kontrol etmelisiniz.' },
      { q: 'Lateranense diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği programın içeriğine, kurumun statüsüne ve öğrenim süresine göre ayrıca değerlendirilir. Katolik ilahiyatı ve kilise hukuku gibi alanların Türkiye’de birebir karşılığı olmayabilir. Kayıt öncesi YÖK’e danışmanızı öneririz; bkz. [YÖK denkliği](/bilgi-bankasi/yok-denkligi).' },
      { q: 'Lateranense ile Gregoriana arasındaki fark nedir?', a: 'İkisi de Roma’da papalık üniversitesidir. Gregoriana Cizvit geleneğine bağlıdır ve daha geniş bir fakülte yelpazesine sahiptir. Lateranense ise doğrudan Roma piskoposluğuna bağlıdır ve kilise hukuku ile medeni hukuku bir arada yürütmesiyle öne çıkar.' },
      { q: 'Lateranense’de dersler hangi dilde?', a: 'Eğitim dili İtalyancadır. Başvuru için genellikle en az B1–B2 düzeyinde İtalyanca beklenir. Dil hazırlığı için [Roma dil okulları](/yurtdisi-dil-okullari/italya/roma-dil-okullari) seçeneklerini inceleyebilirsiniz.' },
      { q: 'Lateranense’ye kimler başvurabilir?', a: 'Din adamları, rahibeler, seminer öğrencileri ve din adamı olmayan öğrenciler başvurabilir. Din adamları ve dini topluluk üyelerinden genellikle üst makamlarından onay mektubu istenir. Programa göre Latince veya Yunanca gibi klasik dil şartları da olabilir.' },
    ],
  },
  // ───────────────────────── SANTA CROCE ─────────────────────────
  {
    country: 'italya',
    slug: 'papalik-santa-croce-universitesi',
    name: 'Papalık Santa Croce Üniversitesi',
    official: 'Pontificia Università della Santa Croce',
    city: 'Roma',
    founded: '1984',
    type: 'Özel',
    website: 'https://www.pusc.it',
    seoTitle: 'Papalık Santa Croce Üniversitesi: Fakülteler ve Ücretler',
    description:
      'Santa Croce Papalık Üniversitesi Roma’da ilahiyat, felsefe, kilise hukuku ve kilise kurumsal iletişimi okutur. Ücretler, kabul ve derecelerin tanınması.',
    lead:
      'Santa Croce, Roma’nın en genç papalık üniversitelerinden biri. Piazza Navona yakınındaki Sant’Apollinare Sarayı’nda ilahiyat, felsefe ve kilise hukukunun yanında, papalık üniversiteleri arasında ayırt edici olan kilise kurumsal iletişimi fakültesiyle tanınır.',
    summary:
      'Papalık Santa Croce Üniversitesi, Opus Dei Prelatürlüğü tarafından 1984’te kurulan ve 1998’de papalık üniversitesi unvanını alan bir Katolik üniversitedir. İlahiyat, felsefe, kilise hukuku ve kilise kurumsal iletişimi fakülteleri ile bir dini bilimler enstitüsü vardır. Dereceleri Vatikan sistemine aittir; tanınma ayrı prosedür ister.',
    facts: [
      { label: 'Kurum türü', value: 'Papalık üniversitesi (Holy See sistemi, Opus Dei Prelatürlüğüne emanet)' },
      { label: 'Fakülteler', value: 'İlahiyat, Felsefe, Kilise Hukuku, Kilise Kurumsal İletişimi' },
      { label: 'Öğrenci sayısı', value: 'Yaklaşık 1.500 – 2.000 (dini bilimler enstitüsü dahil, tahmini)' },
      { label: 'Eğitim dili', value: 'İtalyanca; iletişim alanında bazı İngilizce programlar' },
      { label: 'Kampüs', value: 'Roma, Piazza di Sant’Apollinare (Piazza Navona yakını); kütüphane Via dei Farnesi’de' },
      { label: 'Diğer birimler', value: 'Apollinare Dini Bilimler Yüksek Enstitüsü (ISSR), araştırma merkezleri, yaz kursları' },
    ],
    intro: [
      'Santa Croce, Opus Dei’nin kurucusu Josemaría Escrivá’nın Roma’da bir yükseköğretim merkezi kurma fikrinden doğdu. Kurum 1984’te Centro Accademico Romano della Santa Croce adıyla açıldı, ilk yıllarında Roma’daki diğer papalık kurumlarıyla işbirliği içinde çalıştı ve 1998’de Papa II. Ioannes Paulus tarafından papalık üniversitesi unvanını aldı. Bugün Roma’nın en genç papalık üniversitelerinden biridir.',
      'Santa Croce’nin papalık üniversiteleri arasındaki en ayırt edici yanı **Kilise Kurumsal İletişimi Fakültesi**dir. Bu fakülte, kilise kurumlarında, Katolik medya kuruluşlarında ve dini kuruluşların iletişim birimlerinde çalışacak kişileri yetiştirir; gazetecilik, kurumsal iletişim, kriz iletişimi ve dijital medya derslerini ilahiyat ve etik temelle birleştirir. Bunun yanında ilahiyat, felsefe ve kilise hukuku fakülteleri klasik papalık üniversitesi yapısını tamamlar.',
      'Diğer papalık üniversiteleri gibi Santa Croce’nin dereceleri de Vatikan (Holy See) yükseköğretim sistemine aittir. İtalya, Konkordato ve 2019 İtalya–Holy See anlaşması çerçevesinde bu derecelerin tanınmasına imkân tanır; ancak süreç her derece ve amaç için ayrı yürür. Kilise kurumsal iletişimi gibi programların İtalyan devlet sistemindeki iletişim derecelerine karşılık gelip gelmediği ayrıca değerlendirilir. Türkiye’de YÖK denkliği açısından ise belirsizlik daha fazladır ve kayıt öncesinde mutlaka bilgi alınmalıdır.',
      'Kimin için uygun? Katolik din adamları, seminer öğrencileri ve dini topluluk üyeleri; kilise kurumlarında veya Katolik medyada iletişim alanında çalışmayı hedefleyenler; din felsefesi ve ahlak felsefesi üzerine araştırma yapmak isteyenler. Genel bir iletişim veya medya diploması arayan Türk öğrenciler için İtalyan devlet üniversitelerinin iletişim programları daha uygun bir seçenektir.',
    ],
    strengths: [
      { title: 'Kilise kurumsal iletişimi', text: 'Papalık üniversiteleri arasında kurumsal iletişime ayrılmış bir fakülte. Medya ilişkileri, dijital iletişim, kurumsal itibar ve gazetecilik alanlarında uygulamalı dersler; Roma’daki Vatikan medya kuruluşlarına yakınlık önemli bir avantajdır.' },
      { title: 'İlahiyat', text: 'Dogmatik, ahlak, Kutsal Kitap, liturji ve kilise tarihi alanlarında üç kademeli eğitim. Fakültenin araştırma merkezleri ilahiyat ile çağdaş kültür arasındaki diyaloga odaklanır.' },
      { title: 'Felsefe', text: 'Metafizik, etik, siyaset felsefesi ve bilim felsefesi alanlarında programlar. Felsefe ile ekonomi ve siyaset arasındaki ilişkiye ilgi gösterilir.' },
      { title: 'Kilise hukuku', text: 'Kanon hukuku, evlilik hukuku ve kilise idaresi alanlarında uzmanlaşma; kilise mahkemelerinde görev alacaklar için temel eğitim.' },
      { title: 'Dini bilimler enstitüsü (ISSR)', text: 'Din eğitimi ve dini bilimler alanında, özellikle din adamı olmayan öğrencilere yönelik programlar. Akşam ve uzaktan eğitim seçenekleri sunar.' },
    ],
    programs: [
      { level: 'Lisans', items: ['Baccalaureato in Teologia', 'Baccalaureato in Filosofia', 'Kilise Kurumsal İletişimi birinci kademe programı', 'Dini Bilimler (ISSR) birinci kademe programı'], note: 'Papalık dereceleridir; İtalyan “laurea”sıyla aynı statüde değildir.' },
      { level: 'Yüksek lisans', items: ['Licenza in Teologia (uzmanlık alanlarına göre)', 'Licenza in Filosofia', 'Licenza in Diritto Canonico', 'Kilise Kurumsal İletişimi licenza ve uzmanlık programları', 'Dini Bilimler yüksek lisansı (ISSR)'], note: 'İletişim alanındaki bazı kısa programlar ve yaz kursları İngilizce sunulabilir.' },
      { level: 'Doktora', items: ['Dottorato in Teologia, Filosofia, Diritto Canonico', 'Kilise Kurumsal İletişimi doktorası'] },
    ],
    admission: [
      { level: 'Birinci kademe', items: ['Kendi ülkesinde üniversiteye girişi sağlayan lise diploması', 'İtalyanca yeterlik (genellikle B1–B2); üniversite yaz sonunda İtalyanca kursu düzenler', 'Din adamları ve dini topluluk üyeleri için üst makam onay mektubu', 'Din adamı olmayan öğrenciler için referans mektubu', 'Felsefe ve ilahiyatta Latince ve Yunanca hazırlık dersleri'] },
      { level: 'Licenza ve doktora', items: ['İlgili alanda baccalaureato veya fakültece eşdeğer kabul edilen derece', 'İletişim fakültesinde iletişim veya ilgili alanda önceki eğitim avantaj sağlar', 'Doktora için licenza, tez önerisi ve danışman onayı', 'İtalyanca ve programa göre ek dil şartları'] },
    ],
    costs: [
      { item: 'Yıllık öğrenim ücreti', value: 'Yaklaşık 1.800 – 3.000 €', note: 'Fakülte ve kademeye göre değişir; güncel tarife pusc.it’de yayımlanır' },
      { item: 'Kayıt, sınav ve tez harçları', value: 'Yaklaşık 100 – 400 €', note: 'Diploma düzenleme harcı ayrıca alınır' },
      { item: 'Aylık yaşam gideri (Roma merkezi)', value: 'Yaklaşık 1.100 – 1.500 €', note: 'Kampüs tarihi merkezde olduğu için yakın semtlerde kira yüksektir' },
      { item: 'Dini kolejler ve yurtlar', value: 'Aylık yaklaşık 600 – 1.000 €', note: 'Din adamları ve seminer öğrencileri için; yemek dahil olabilir' },
      { item: 'Sağlık sigortası', value: 'Yıllık yaklaşık 150 – 700 €', note: 'Ayrıntılar için [sağlık sigortası](/bilgi-bankasi/saglik-sigortasi) sayfamıza bakın' },
    ],
    scholarships: [
      'Piskoposluk, tarikat ve Katolik vakıf bursları; özellikle gelişmekte olan ülkelerden gelen din adamlarına yönelik destek programları.',
      'Üniversitenin ve bağlı vakıfların kısmi ücret indirimleri ve burs programları.',
      'İletişim fakültesinde belirli uzmanlık programları için duyurulan burslar.',
    ],
    campus: [
      'Santa Croce’nin ana binası, Piazza Navona’nın hemen kuzeyindeki tarihi Sant’Apollinare Sarayı’dır. Bu bina, 18. ve 19. yüzyıllarda Roma’daki din eğitiminin önemli merkezlerinden biriydi. Kütüphane ise Campo de’ Fiori ve Piazza Farnese yakınındaki Via dei Farnesi’dedir. Her iki bina da Roma’nın tarihi merkezinde, yürüme mesafesindedir.',
      'Kampüsün şehrin tam ortasında olması, öğrencilere müzeler, kütüphaneler ve Vatikan kurumlarına kolay erişim sağlar; ancak yakın semtlerde kira oldukça yüksektir. Öğrencilerin önemli kısmı dini kolejlerde ya da metroyla bağlantılı daha uygun semtlerde yaşar. Roma’daki öğrenci hayatı hakkında genel bilgi için [öğrenci şehirleri](/italyada-egitim/rehber/ogrenci-sehirleri) rehberimize bakabilirsiniz.',
      'Roma’ya gelen öğrenciler için idari süreç diğer üniversitelerle aynıdır: [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir), sağlık sigortası ve 8 gün içinde [oturma izni](/bilgi-bankasi/permesso-di-soggiorno) başvurusu. Papalık üniversitelerinde vize belgeleri farklılık gösterebileceği için başvurudan önce konsoloslukla teyit etmenizi öneririz.',
    ],
    calendar: [
      { label: 'Kayıt dönemi', value: 'Genellikle yaz aylarından Ekim başına kadar' },
      { label: 'İtalyanca hazırlık kursu', value: 'Genellikle Eylül' },
      { label: 'Akademik yıl', value: 'Ekim başlangıç; ikinci dönem Şubat' },
      { label: 'Yaz kursları', value: 'Temmuz; özellikle iletişim ve ilahiyat alanında kısa programlar' },
    ],
    faqs: [
      { q: 'Santa Croce Üniversitesi kimin üniversitesi?', a: 'Santa Croce, Katolik Kilisesi içinde bir prelatürlük olan Opus Dei’ye emanet edilmiş bir papalık üniversitesidir. 1984’te kuruldu ve 1998’de papalık üniversitesi unvanını aldı. Öğrencileri yalnızca Opus Dei üyeleri değildir; dünyanın birçok ülkesinden din adamları ve din adamı olmayan öğrenciler okur.' },
      { q: 'Kilise kurumsal iletişimi programı ne öğretir?', a: 'Program, kilise kurumları ve dini kuruluşlar için medya ilişkileri, kurumsal iletişim, gazetecilik ve dijital iletişimi ilahiyat ve etik temelle birlikte öğretir. Mezunlar genellikle piskoposluk iletişim ofislerinde, Katolik medyada ve dini kuruluşlarda çalışır.' },
      { q: 'Santa Croce diploması YÖK’te tanınır mı?', a: 'Dereceler Vatikan (Holy See) sistemine aittir ve YÖK denkliği programın içeriğine ve kurumun statüsüne göre ayrıca değerlendirilir. Özellikle Katolik ilahiyatı ve kilise hukuku gibi alanların Türkiye’de karşılığı olmayabilir. Kayıt öncesi YÖK’e danışmanızı öneririz; bkz. [YÖK denkliği](/bilgi-bankasi/yok-denkligi).' },
      { q: 'Santa Croce’de İngilizce program var mı?', a: 'Eğitim ağırlıklı olarak İtalyancadır. İletişim fakültesinin bazı kısa programları ve yaz kursları İngilizce sunulabilir. Tam bir derece programı için genellikle İtalyanca bilmek gerekir.' },
      { q: 'Santa Croce ücretleri ne kadar?', a: 'Yıllık öğrenim ücreti programa göre yaklaşık 1.800–3.000 € arasındadır; kayıt, sınav ve tez harçları ayrıca alınır. Roma’nın tarihi merkezinde yaşam gideri konaklama dahil ayda yaklaşık 1.100–1.500 € civarındadır.' },
    ],
  },
]
