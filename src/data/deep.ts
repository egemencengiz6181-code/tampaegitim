// Öncelikli anahtar kelimeler için program × ülke sayfalarına özel derin içerik.
// Metinlerde [link](/yol) ve **kalın** kullanılabilir (Rich bileşeni).
import type { Faq } from './programs'
import { ukVisa, ukWork, ukSummer, ukUcas2027, ukMaintenance, ukTuitionRange, ukRepresentationPath } from './uk'
import { site } from './site'
import { ukApplyDeadline } from './adLanding'
import { ukPriceCities, ukSummerPrices, fromPrice } from './schoolPrices'
import { languageFromByCountry } from './packages'

export type DeepSection = {
  h: string
  p?: string[]
  list?: string[]
  /** Hücrelerde de [link](/yol) kullanılabilir */
  table?: { head: string[]; rows: string[][] }
  /** Vurgulu kutu (ör. temsilcilik) */
  box?: { text: string; link: { label: string; to: string } }
  /** src/data/social.ts > universities içindeki adlar */
  logos?: string[]
}
export type Deep = {
  seoTitle: string
  description: string
  h1?: string
  lead?: string
  /** Hero altındaki özet kutusu (öne çıkan snippet için) */
  summary?: { text: string; facts: { label: string; value: string }[] }
  /** Bu programla etiketli Google yorumları gösterilir (social.ts > reviews.program) */
  reviewProgram?: string
  sections: DeepSection[]
  faqs?: Faq[]
  /** "… kısa bakış" bölümünün metni; verilirse genel ülke tanıtımı yerine geçer */
  intro?: string[]
  /** Genel bakış bölümünün başlığı (varsayılan: "<Ülke>’de <program>") */
  introTitle?: string
  /** Bu sayfada gösterilmeyecek şablon bölümleri (içerik `sections` içinde zaten varsa) */
  hide?: ('neden' | 'program' | 'sehirler' | 'belgeler')[]
  /** Önerilen rehberler (guides.ts slug'ları); verilmezse ülke + program rehberleri gösterilir */
  guideSlugs?: string[]
  /** true: SSS'ye ülke/program şablonundan soru eklenmez */
  ownFaqsOnly?: boolean
  /** "Program Seçenekleri" maddelerini bu sayfa için değiştirir (programs.ts > features yerine) */
  features?: { title: string; text: string }[]
}

const ukLanguageCityFit: Record<string, string> = {
  londra: 'Kariyer, kültür ve şehir hayatı isteyenler',
  brighton: 'Sahil şehri ve sosyal hayat arayanlar',
  oxford: 'Akademik İngilizce ve sınav hazırlığı',
  cambridge: 'Akademik atmosfer, sınav hazırlığı',
  manchester: 'Daha uygun bütçe, canlı öğrenci şehri',
  bournemouth: 'Sakin ortam, aile yanı konaklama',
}

/** Dil okulu şehir tablosu: 4 haftalık en düşük eğitim ücreti schoolPrices.ts'den. */
function ukLanguageCityRows() {
  return ukPriceCities.map((c) => {
    return [`[${c.name}](${c.path})`, `${fromPrice(c)!.toLocaleString('tr-TR')} £’dan`, ukLanguageCityFit[c.slug] ?? '']
  })
}

/** Tampa başlangıç fiyatı ile okulların liste fiyatı farkı (packages.ts > languageFromPrices) */
const ukFrom = languageFromByCountry.ingiltere
const ukFromNote = `Aynı sayfada iki farklı başlangıç rakamı görebilirsiniz: **${ukFrom.price!.toLocaleString('tr-TR')} £**, Tampa’nın ${ukFrom.weeks} haftalık dil eğitimi başlangıç fiyatıdır. Tablodaki tutarlar ise her şehirde okulların kendi yayımladığı en düşük liste fiyatıdır; okul, ders saati ve tarih değiştikçe tutar da değişir.`

export const deep: Record<string, Deep> = {
  'yaz:ingiltere': {
    seoTitle: 'İngiltere Yaz Okulu ve Yaz Kampı 2027 | 7–17 Yaş | Tampa',
    description: 'İngiltere yaz okulları ve yaz kampları: 7–17 yaş, kampüs konaklamalı, 7/24 gözetimli programlar. 2027 fiyatları, şehirler, vize ve kayıt takvimi.',
    h1: 'İngiltere Yaz Okulu ve Yaz Kampı 2027',
    lead: '7–17 yaş arası öğrenciler için İngilizce dersleri, aktiviteler ve gezilerle dolu, 7/24 gözetimli yaz programları. Londra’dan Oxford’a, Cambridge’den Brighton’a 2027 yazı için kayıtlar açık.',
    summary: {
      text: `İngiltere yaz okulları, ${ukSummer.ages} arası öğrenciler için ${ukSummer.season.toLocaleLowerCase('tr')} döneminde ${ukSummer.duration} süren, kampüs konaklamalı ve ${ukSummer.supervision}li İngilizce ve aktivite programlarıdır.`,
      facts: [
        { label: 'Yaş', value: ukSummer.ages },
        { label: 'Süre', value: ukSummer.duration },
        { label: 'Dönem', value: ukSummer.season },
        { label: 'Fiyat', value: ukSummer.priceRange },
        { label: 'Önerilen son kayıt', value: `${ukSummer.registrationDeadline} (vize için)` },
      ],
    },
    reviewProgram: 'Yaz okulu',
    sections: [
      {
        h: 'İngiltere yaz okulu nedir, kimler için uygundur?',
        p: [
          `**İngiltere yaz okulları**, yaz tatilinde ${ukSummer.duration} süren, İngilizce dil eğitimini spor, sanat ve kültürel gezilerle birleştiren yatılı programlardır. Öğrenciler üniversite veya yatılı okul kampüslerinde konaklar, dünyanın dört bir yanından gelen yaşıtlarıyla aynı sınıfları ve aktiviteleri paylaşır.`,
          'Yurt dışında ilk deneyimini yaşayacak ortaokul ve lise öğrencileri, İngilizce konuşma özgüvenini artırmak isteyenler ve ileride yurt dışında lise veya üniversite okumayı düşünenler için İngiltere yaz kampları güvenli ve verimli bir başlangıçtır. Yaş, şehir ve kampüs farkları için [İngiltere yaz okulu rehberi](/blog/ingiltere-yaz-okulu-rehberi), okula sormanız gerekenler için [İngiltere yaz okulu nasıl seçilir?](/blog/ingiltere-yaz-okulu-secerken-sorulacak-sorular) yazımıza bakabilirsiniz.',
        ],
      },
      {
        h: 'Yaz okulu mu, yaz kampı mı? Farkı ne?',
        p: ['Türkiye’de iki ifade çoğu zaman aynı anlamda kullanılır. Okulların program adlarında ise ağırlık farkı vardır: yaz okulunda İngilizce dersi, yaz kampında aktivite ve özel ilgi alanı öne çıkar. Çoğu programda ikisi bir arada bulunur.'],
        table: {
          head: ['', 'Yaz okulu', 'Yaz kampı'],
          rows: [
            ['Odak', 'İngilizce dersi + aktivite', 'Aktivite, spor veya özel ilgi alanı + İngilizce'],
            ['Ders yoğunluğu', 'Genellikle haftada 15–20 ders saati', 'Daha az ders, daha çok aktivite'],
            ['Konaklama', 'Kampüs, bazı programlarda aile yanı', 'Çoğunlukla kampüs'],
            ['Kimler için?', 'İngilizcesini belirgin şekilde ilerletmek isteyenler', 'İlk deneyim, spor veya hobi odaklı öğrenciler'],
          ],
        },
      },
      {
        h: 'Yaşa göre seçim',
        // Sayfadaki tek yaş tablosu. Genel aralık ukSummer.ages (7–17); şehir kartlarında ayrı yaş yazılmaz.
        // TODO(Tampa): partner kampüslerin kesin yaş aralıklarını teyit edin (ör. Oxford/Cambridge kampüsleri 12 mi 13 yaştan mı başlıyor?)
        table: {
          head: ['Yaş grubu', 'Önerilen program', 'Öne çıkan özellik'],
          rows: [
            ['7–12 yaş', 'Kırsal veya kapalı kampüs programları', 'Oyun temelli İngilizce, yüksek gözetmen oranı'],
            ['13–15 yaş', 'Kampüs + şehir gezileri', 'Proje çalışmaları, haftada 1–2 tam gün gezi'],
            ['16–17 yaş', 'Londra, Oxford ve Cambridge şehir kampüslerinde akademik programlar', 'Akademik İngilizce, liderlik, sınav ve üniversite hazırlığı'],
            ['18 yaş ve üzeri', 'Yetişkin dil okulları / Her Şey Dahil Londra paketi', 'Esnek süre, şehir hayatı'],
          ],
        },
        p: ['Yaş gruplarına göre program farkları ve küçük yaştaki çocuklar için veli hazırlığı [İngiltere yaz okulu rehberimizde](/blog/ingiltere-yaz-okulu-rehberi). 18 yaş üstü katılımcılar için [İngiltere dil okulları](/yurtdisi-dil-okullari/ingiltere) ve [Her Şey Dahil Londra paketimiz](/her-sey-dahil-paketler/londra) daha uygundur.'],
      },
      {
        h: 'Şehre göre seçim',
        // TODO(Tampa): partner kampüs / okul adları (gerçek adlar gelince şehir maddelerine ve uk.ts > ukProgramBlocks.yaz.cities'e ekleyin)
        p: ['Her şehirdeki kampüslerin kabul ettiği yaş aralığı farklıdır; yukarıdaki yaş tablosuna göre çocuğunuza uygun kampüsü birlikte seçiyoruz.'],
        list: [
          '**Londra:** Müzeler, tarihi yapılar ve şehir enerjisi; daha büyük yaş grupları için uygun. Ayrıntılar: [Londra yaz okulları](/blog/londra-yaz-okullari)',
          '**Oxford ve Cambridge:** Tarihi kolej binalarında konaklama, akademik ağırlıklı programlar. Ayrıntılar: [Oxford ve Cambridge yaz okulları](/blog/oxford-cambridge-yaz-okulu)',
          '**Brighton ve Bournemouth:** Sahil kenarında daha sakin ve sosyal programlar.',
          '**Kırsal kampüsler:** Geniş spor alanları; küçük yaş grupları için korunaklı, kapalı ortam.',
        ],
      },
      {
        h: 'Özel ilgi kampları',
        p: ['Bazı kampüsler İngilizce derslerinin yanında ya da yerine yoğun bir ilgi alanı programı sunar. Bu programlar genellikle ek ücretlidir; yaş sınırı ve içerik kampüse göre değişir.'],
        list: ['**Futbol ve tenis:** Lisanslı antrenörlerle günlük antrenman', '**Binicilik:** Seviyeye göre gruplarla at binme dersleri', '**Kodlama ve robotik:** Proje tabanlı teknoloji atölyeleri', '**Liderlik ve münazara:** Sunum, takım çalışması ve tartışma becerileri', '**Sanat, drama ve müzik:** Gösteriyle biten yaratıcı atölyeler'],
      },
      {
        h: 'İngiltere yaz okulu fiyatları 2027',
        p: [
          'Fiyatlar kampüs, şehir, süre ve özel ilgi programına göre değişir. Standart programlarda genellikle İngilizce dersleri, tam pansiyon kampüs konaklaması, aktivite ve akşam programları, programda belirtilen geziler, 7/24 gözetim ve seviye sertifikası fiyata dahildir. Uçak bileti, vize, sigorta ve harçlık genellikle ayrıca hesaplanır.',
          'Aşağıdaki tablo, dört okulun yayımladığı liste fiyatlarını gösterir. Çocuğunuzun yaşına ve tarihinize uygun kampüslerin güncel fiyatını ücretsiz ön görüşmede yazılı olarak paylaşıyoruz. Fiyatı belirleyen kalemler: [İngiltere yaz okulu fiyatları](/blog/ingiltere-yaz-okulu-fiyatlari).',
        ],
        table: {
          head: ['Okul', 'Şehir', 'Yaş', 'Fiyat', 'Dahil olanlar'],
          rows: ukSummerPrices.map((x) => [x.school, x.city, x.age, x.price, x.includes]),
        },
      },
      {
        h: 'İngiltere yaz okulunda bir gün',
        list: [
          '**08.00 – 09.00:** Kahvaltı',
          // TODO(Tampa): haftalık ders saatini teyit edin (sayfada tek ifade: "haftada 15–20 ders saati")
          '**09.00 – 12.30:** Seviyeye göre İngilizce dersleri (kampüse göre haftada 15–20 ders saati)',
          '**12.30 – 13.30:** Öğle yemeği',
          '**13.30 – 17.30:** Spor, sanat, drama, proje atölyeleri veya yarım gün gezi',
          '**18.00 – 19.00:** Akşam yemeği',
          '**19.30 – 21.30:** Disko, yetenek gecesi, quiz, film geceleri',
          '**Hafta sonu:** Londra, Oxford, Cambridge, Bath veya Brighton’a tam gün gezi',
        ],
      },
      {
        h: 'Güvenlik: velilerin en çok sorduğu konu',
        p: ['Önerdiğimiz kampüslerde belirli sayıda öğrenciye bir grup lideri düşer, kampüs girişleri kontrol edilir, gece yoklamaları yapılır ve 7/24 ulaşılabilen acil durum hattı bulunur. Program boyunca okulla ve ailenizle düzenli iletişimde kalıyoruz. Ayrıntılar: [yaz okullarında program güvenliği](/bilgi-bankasi/yaz-okulu-guvenlik).'],
      },
      {
        h: 'İzmir’den refakatli grup',
        // TODO: Tampa'dan teyit: 2027 grup tarihleri, kampüs, refakatçi ve uçuş bilgileri
        p: ['Uygun dönemlerde İzmir’den refakatçi eşliğinde grup uçuşu düzenliyoruz. Refakatçi, öğrencilerle birlikte uçar ve kampüse yerleşmelerine eşlik eder; ilk kez yurt dışına çıkacak çocuklar için velilerin en çok tercih ettiği seçenektir. 2027 grup tarihleri ve kontenjan bilgisi için ön kayıt formunu doldurabilirsiniz. Grup programlarının genel işleyişi: [grup yaz okulu](/bilgi-bankasi/grup-yaz-okulu).'],
      },
      {
        h: 'İngiltere yaz okulu vizesi ve 2027 kayıt takvimi',
        p: [
          `${ukVisa.summer} Tüm belgeler için [İngiltere yaz okulu vize rehberimize](/blog/ingiltere-yaz-okulu-vize) bakın.`,
          'Popüler kampüsler ocak – mart arasında dolar. 2027 yazı için en geç nisan ayında kayıt, mayıs ayında vize başvurusu öneriyoruz: [2027 kayıt takvimi](/blog/ingiltere-yaz-okulu-kayit-takvimi).',
        ],
      },
      {
        h: 'Neden Tampa ile İngiltere yaz okulu?',
        // TODO: Tampa'dan teyit: yaz okuluna gönderilen öğrenci sayısı ve çalışılan kampüsler
        list: [
          `${site.experienceYears} yıllık tecrübe ve ${site.studentCount} öğrenci`,
          'Çocuğunuzun yaşına, İngilizce seviyesine ve karakterine göre kampüs seçimi',
          'Muvafakatname, vize ve uçuş sürecinin tek elden yönetimi',
          'İzmir ve Aydın ofislerinde yüz yüze veli görüşmesi',
          'Program boyunca okul ve veliyle düzenli iletişim',
        ],
      },
    ],
    faqs: [
      { q: 'İngiltere yaz okulları kaç yaşından itibaren uygundur?', a: `İngiltere yaz okulları genellikle ${ukSummer.ages} arası öğrencileri kabul eder. Yaş gruplarına göre ayrı sınıflar, yatakhaneler ve aktivite programları düzenlenir.` },
      { q: 'İngiltere yaz okulu kaç hafta sürer?', a: `Programlar ${ukSummer.duration} arasında seçilebilir. İlk deneyim için 2–3 hafta, İngilizcede belirgin ilerleme için 3–4 hafta öneriyoruz.` },
      { q: 'İngiltere yaz okulu için vize gerekiyor mu?', a: `Evet. ${ukVisa.summer} Dosyayı birlikte hazırlıyoruz.` },
      { q: 'İngiltere yaz okulları ne zaman başlar?', a: 'Programlar genellikle haziran sonundan ağustos sonuna kadar, çoğu kampüste her pazar veya pazartesi yeni girişlerle devam eder.' },
      { q: 'Çocuğum yalnız uçabilir mi?', a: 'Havayollarının refakatsiz çocuk hizmeti kullanılabilir veya uygun dönemlerde refakatli grup uçuşlarımıza katılabilir. Okullar öğrenciyi havalimanında karşılar.' },
    ],
  },

  'dil:ingiltere': {
    seoTitle: 'İngiltere Dil Okulları 2027 | Londra, Brighton, Oxford',
    description: 'İngiltere dil okulları: Londra, Brighton, Oxford ve Manchester’da akredite okullar. Genel İngilizce, IELTS hazırlık, konaklama, vize ve 2027 fiyatları.',
    h1: 'İngiltere Dil Okulları',
    lead: 'İngilizceyi doğduğu yerde, British Council akreditasyonlu okullarda öğrenin. 1 haftadan 1 yıla, haftada 15–30 ders saatiyle Londra’dan Bournemouth’a geniş okul seçenekleri.',
    hide: ['neden', 'program'],
    sections: [
      {
        h: 'Neden İngiltere’de dil okulu?',
        p: ['İngiltere, dil okulları için en köklü akreditasyon sistemine sahip ülkelerden biridir. British Council tarafından denetlenen okullarda öğretmen yeterliliği, ders kalitesi ve öğrenci hizmetleri düzenli olarak kontrol edilir. Ders dışında da İngilizceyi gündelik hayatın her anında kullanırsınız; bu da öğrenme hızını belirgin şekilde artırır.'],
        list: [
          '**Esnek süre:** 1 haftadan 1 yıla kadar dilediğiniz süreyi, haftada 15–30 ders arasında yoğunluğu seçebilirsiniz.',
          '**Sınav hazırlığı:** IELTS ve Cambridge modülleri üniversite veya kariyer hedefinize göre programa eklenir.',
          '**Çok kültürlü sınıflar:** Başta Londra olmak üzere okullarda dünyanın birçok ülkesinden öğrenci bir araya gelir.',
        ],
      },
      {
        h: 'Program seçenekleri',
        p: ['Genel İngilizce programları çoğunlukla her pazartesi başlar ve 16 yaş üzeri katılımcılara açıktır.'],
        table: {
          head: ['Program', 'Haftalık ders', 'Kimler için?'],
          rows: [
            ['Genel İngilizce', '15–20 ders saati', 'Konuşma becerisini geliştirmek isteyen herkes'],
            ['Yoğun İngilizce', '25–30 ders saati', 'Kısa sürede hızlı ilerlemek isteyenler'],
            ['IELTS / Cambridge hazırlık', '20–30 ders saati', 'Üniversite veya vize için sınav hedefleyenler'],
            ['İş İngilizcesi', '20–30 ders saati', 'Profesyoneller'],
            ['30 yaş üstü', '15–25 ders saati', 'Yetişkin katılımcılar'],
            ['Birebir dersler', 'Esnek', 'Belirli bir hedefe yönelik özel ders isteyenler'],
            ['Akademik yıl', '24–52 hafta', 'Üniversite öncesi uzun dönem hazırlık'],
          ],
        },
      },
      {
        h: 'Şehir karşılaştırması: hangi şehir kime uygun?',
        table: { head: ['Şehir', '4 hafta eğitim', 'Kime uygun?'], rows: ukLanguageCityRows() },
        p: [
          ukFromNote,
          'Tablodaki tutarlar yalnızca eğitim ücretidir; konaklama ayrıca hesaplanır. Okul okul karşılaştırma için [İngiltere dil okulları fiyat listesine](/ingiltere-dil-okullari-fiyat-listesi), şehir seçimi için [İngiltere’de dil okulu için hangi şehir?](/blog/ingilterede-dil-okulu-sehir-secimi) yazımıza bakın.',
        ],
      },
      {
        h: 'Konaklama',
        p: ['Aile yanı konaklama dil pratiği için en etkili seçenektir; öğrenci rezidansları ise daha bağımsız bir yaşam sunar. [Her Şey Dahil Londra paketimizde](/her-sey-dahil-paketler/londra) tek kişilik, özel banyolu yurt odası fiyata dahildir.'],
      },
    ],
    faqs: [
      { q: 'İngiltere dil okulu için en kısa süre ne kadar?', a: 'Programlar 1 haftadan başlar. Her Şey Dahil Londra paketimiz 2 haftadan itibaren planlanabilir.' },
      { q: 'İngiltere’de dil okulunda çalışabilir miyim?', a: `Hayır. ${ukWork.visitor} Çalışarak dil öğrenmek isteyenler İrlanda veya Malta gibi ülkeleri değerlendirebilir.` },
      { q: 'İngiltere dil okulları her hafta mı başlıyor?', a: 'Genel İngilizce programlarında başlangıç genellikle her pazartesidir. Sınav hazırlık programlarının belirli başlangıç tarihleri vardır.' },
    ],
  },

  'lisans:ingiltere': {
    seoTitle: 'İngiltere’de Üniversite: Kayıt, Şartlar ve Ücretler 2027 | Tampa',
    description: 'İngiltere’de üniversite kaydı: UCAS başvurusu, Foundation yılı, IELTS şartları, ücretler ve burslar. İzmir’deki İngiltere Üniversite Temsilciliğimizle.',
    h1: 'İngiltere’de Üniversite Okumak ve Kayıt Süreci',
    lead: 'YKS’siz, 3 yılda tamamlanan lisans programları: Foundation, UCAS başvurusu, IELTS şartları ve Student vizesi. İngiltere üniversite kayıt sürecinizi İzmir’den yönetiyoruz.',
    sections: [
      {
        h: 'İngiltere’de lisans eğitimi',
        p: ['İngiltere’de lisans programları genellikle 3 yıl (İskoçya’da 4 yıl) sürer ve öğrenciler ilk yıldan itibaren seçtikleri alanda uzmanlaşır. Bazı programlar staj yılı (placement year) veya yurt dışında bir yıl seçenekleri sunar. **İngiltere üniversite başvurusu** YKS puanı istemez; lise notlarınız, İngilizce seviyeniz ve kişisel beyanınız değerlendirilir.'],
      },
      {
        h: 'Ücretsiz başvuru hizmetimiz neleri kapsar?',
        // TODO(Tampa): ücretsiz başvuru hizmetinin kesin kapsamını teyit edin (kişisel beyan desteği, CAS ve vize dosyası dahil mi?)
        list: [
          '**Profil analizi:** Notlarınız, İngilizce seviyeniz, hedef bölümünüz ve bütçenizle birebir değerlendirme',
          '**Bölüm ve üniversite seçimi:** İngiltere, İskoçya, Galler ve Kuzey İrlanda’dan size uygun listeyi birlikte çıkarıyoruz',
          '**Başvuru:** UCAS veya üniversiteye doğrudan başvurunun yapılması ve kabul sürecinin takibi; başvuru sürecinin her adımında yanınızdayız',
          '**Burslar:** Üniversitelerin mevcut burs ve harç indirimlerine başvuru',
          '**Konaklama:** Kabul sonrası yurt ve öğrenci rezidansı seçenekleri',
        ],
        p: [`Bu hizmet için sizden danışmanlık ücreti almıyoruz. UCAS’ın kendi başvuru ücreti öğrenci tarafından ödenir; IELTS, vize ve sağlık katkı payı (IHS) gibi resmi ücretler de başvuru sahibine aittir. 2027 girişi için Tampa üzerinden son başvuru günü **${ukApplyDeadline}**.`],
      },
      {
        h: 'İsteğe bağlı: ücretli mentörlük paketi',
        // TODO(Tampa): mentörlük paketinin kapsamını ve İngiltere başvurusuyla ilişkisini teyit edin
        p: ['Ücretsiz başvuru hizmetine ek olarak, daha yoğun birebir destek isteyen öğrenciler için ayrı ve ücretli bir mentörlük paketimiz var: her üniversiteye özel motivasyon mektubu, referans mektubu içerik desteği, uluslararası formatta CV, portfolyo düzenleme ve mülakat provaları. Paket, birden fazla ülkeye başvuracak öğrenciler için de kurgulanır. İngiltere üniversitelerine başvurmak için bu paketi almanız gerekmez. Ayrıntılar: [Üniversite Başvuru ve Mentörlük Paketi](/tampa-yurtdisi-egitim-universite-basvuru-ve-mentorluk-paketi).'],
      },
      {
        h: 'Türk lise mezunu için 3 yol',
        table: {
          head: ['Yol', 'Kimler için?', 'Süre', 'Nasıl işler?'],
          rows: [
            ['Foundation', 'Türk lise diplomasıyla başvuranların çoğu', '1 yıl + 3 yıl lisans', 'Üniversiteye hazırlık yılı; gerekli notu alanlar anlaşmalı üniversitede lisansa geçer.'],
            ['IB / A-Level ile doğrudan', 'IB Diploma veya A-Level sahipleri', '3 yıl', 'UCAS üzerinden doğrudan 1. sınıfa başvuru.'],
            ['International Year One', 'Notları güçlü, foundation’a ihtiyaç duymayan öğrenciler', '1 yıl + 2 yıl', 'Lisansın 1. yılı ek akademik destekle okunur; başarılı öğrenci 2. sınıfa geçer.'],
          ],
        },
        p: [
          '**UCAS mı, doğrudan başvuru mu?** Lisansın 1. sınıfına (IB, A-Level veya güçlü bir lise diplomasıyla doğrudan giriş) başvurular UCAS üzerinden yapılır. Ayrı bir hazırlık yılı olarak okunan Foundation ve International Year One programlarına ise çoğunlukla UCAS’a girmeden, doğrudan üniversitenin ya da iş birliği yaptığı hazırlık kurumunun sistemi üzerinden başvurulur; tarihleri de bu yüzden daha esnektir. Yalnızca “foundation year dahil” 4 yıllık lisans programları UCAS’tan seçilir. Hangi yolda olursanız olun başvuruyu sizin için biz yürütürüz.',
          'Bazı üniversiteler yüksek not ortalaması ve AP gibi ek sınavlarla Türk lise diplomasını doğrudan kabul edebilir. Hangi yolun size uygun olduğunu notlarınıza ve hedef bölümünüze göre birlikte belirliyoruz. Foundation hakkında ayrıntılar: [Foundation nedir?](/bilgi-bankasi/foundation-nedir) ve şartlar, ücretler ve geçiş koşullarıyla [İngiltere foundation programı](/blog/ingilterede-foundation-programi) rehberimiz.',
        ],
      },
      {
        h: 'İngiltere üniversite şartları',
        list: [
          '**Lise diploması ve transkript:** Bölüme göre değişen not ortalaması',
          '**İngilizce:** Çoğu lisans programı için IELTS 6.0–6.5; ayrıntılar: [IELTS kaç puan gerekir?](/blog/ielts-kac-puan-gerekir)',
          '**Kişisel beyan (personal statement):** Bölümü neden seçtiğinizi anlatan metin',
          '**Referans:** Okulunuzdan bir akademik referans',
          '**Bazı bölümlerde:** Portfolyo, mülakat veya giriş sınavı',
        ],
      },
      {
        h: 'Başvuru takvimi (2027 girişi)',
        // TODO(Tampa): 31 Ocak 2027'nin kapsamını teyit edin. UCAS'ın eşit değerlendirme tarihi 13 Ocak 2027 18.00 (ukUcas2027.equalConsideration);
        // sayfada "son gün" olarak yalnızca 31 Ocak gösteriliyor, 13 Ocak doğrudan UCAS başvuruları için hedef tarih olarak anılıyor.
        list: [
          `**${ukUcas2027.opens}:** 2027 girişi için başvurular açıldı`,
          `**${ukApplyDeadline}:** Tampa üzerinden 2027 girişi için son başvuru günü`,
          '**Şubat – mayıs:** Üniversitelerden koşullu veya koşulsuz kabul teklifleri',
          '**Haziran – ağustos:** Koşulların tamamlanması, CAS ve Student vizesi başvurusu',
          '**Eylül 2027:** Dersler başlar',
          `**Oxford, Cambridge, tıp, diş hekimliği ve veterinerlik:** 2027 girişi için başvurular ${ukUcas2027.earlyDeadline}’de kapandı. 2028 girişi için erken planlamaya şimdiden başlıyoruz.`,
        ],
        p: [`IB veya A-Level ile UCAS üzerinden doğrudan 1. sınıfa başvuracak öğrencilerin dosyasını, UCAS’ın eşit değerlendirme tarihi olan 13 Ocak’tan önce göndermeyi hedefliyoruz. Foundation başvurularında tarihler daha esnektir. UCAS adımlarının ayrıntısı: [İngiltere’de üniversite okumak](/blog/ingilterede-universite-okumak).`],
      },
      {
        h: 'Ücretler ve yaşam maliyeti',
        p: [
          ukTuitionRange
            ? `Uluslararası öğrenciler için yıllık lisans harcı genellikle ${ukTuitionRange} arasındadır; tıp ve bazı laboratuvar ağırlıklı bölümlerde daha yüksektir.`
            : 'Uluslararası öğrenciler için yıllık harç üniversiteye ve bölüme göre belirgin şekilde değişir; tıp ve laboratuvar ağırlıklı bölümler daha yüksektir. Hedef bölümleriniz için güncel harçları yazılı olarak paylaşıyoruz.',
          `Student vizesinde yaşam gideri için ${ukMaintenance.from} ve sonrasındaki başvurularda Londra’da aylık ${ukMaintenance.london.toLocaleString('tr-TR')} £, Londra dışında aylık ${ukMaintenance.outside.toLocaleString('tr-TR')} £ (en fazla ${ukMaintenance.months} ay) gösterilmesi gerekir. Şehirlere göre bütçe: [İngiltere’de öğrenci yaşam maliyeti](/blog/ingilterede-ogrenci-yasam-maliyeti).`,
          'Üniversitelerin uluslararası öğrencilere sunduğu burslar çoğunlukla harçtan indirim şeklindedir; başarıya göre verilir ve başvuru döneminde açıklanır.',
        ],
      },
      {
        h: 'YKS’siz İngiltere’de üniversite ve denklik',
        p: ['YKS, İngiltere üniversitelerine kabul için gerekmez; ancak Türkiye’de diploma denkliği (YÖK) için bölüme ve üniversiteye göre YKS şartı aranabildiğinden, bölümü seçmeden önce bunu birlikte kontrol ediyoruz.'],
      },
      {
        h: 'İngiltere Üniversite Temsilciliği ile neler değişir?',
        box: {
          text: 'İzmir Karşıyaka ofisimizdeki İngiltere Üniversite Temsilciliği, İngiltere üniversitelerine başvuru, bilgilendirme ve kabul süreçlerini yüz yüze yürütür. Program seçiminden CAS ve vizeye kadar tek bir danışmanla ilerlersiniz.',
          link: { label: 'İngiltere Üniversite Temsilciliği', to: ukRepresentationPath },
        },
      },
      // Çözüm ortağı logoları hero'nun altına taşındı (src/data/adLanding.ts > logos).
      // TODO(Tampa): İngiltere üniversitesine giden öğrenci/veli yorumu yok. Gerçek yorumlar gelince social.ts > reviews'e
      // program: 'Üniversite', country: 'İngiltere' ile ekleyip burada reviewProgram: 'Üniversite' açın.
    ],
    features: [
      { title: 'Ücretsiz başvuru', text: 'Birleşik Krallık üniversitelerine başvurunuzu danışmanlık ücreti almadan yapıyoruz. UCAS’ın kendi başvuru ücreti öğrenci tarafından ödenir.' },
      { title: 'Profil analizi', text: 'Notlarınıza, İngilizce seviyenize ve hedeflerinize göre bölüm ve üniversiteyi birlikte seçiyoruz.' },
      { title: 'Foundation ve International Year One', text: 'Türk lise diplomasıyla doğrudan kabul alamayan öğrenciler için hazırlık yılı seçenekleri.' },
      { title: 'Burslar', text: 'Üniversitelerin uluslararası öğrencilere sunduğu mevcut burs ve harç indirimlerinden faydalandırıyoruz.' },
      { title: 'Konaklama', text: 'Üniversite yurdu ve özel öğrenci rezidansı seçenekleri.' },
      { title: 'Ücretli mentörlük paketi (isteğe bağlı)', text: 'Motivasyon mektubu, CV, portfolyo ve mülakat provasında yoğun birebir destek isteyenler için ayrı paket.' },
    ],
    faqs: [
      { q: 'İngiltere üniversite başvurusu ücretli mi?', a: 'Tampa, Birleşik Krallık üniversitelerine başvuru için danışmanlık ücreti almaz. UCAS’ın kendi başvuru ücreti ile IELTS, vize ve sağlık katkı payı gibi resmi ücretler öğrenci tarafından ödenir.' },
      { q: 'İngiltere üniversiteleri için son başvuru tarihi ne zaman?', a: `2027 girişi için Tampa üzerinden son başvuru günü ${ukApplyDeadline}. Oxford, Cambridge ve tıp başvuruları ${ukUcas2027.earlyDeadline}’de kapandı; bu programlar için 2028 girişini planlıyoruz.` },
      { q: 'YKS puanı gerekiyor mu?', a: 'YKS, İngiltere üniversitelerine kabul için gerekmez; ancak Türkiye’de diploma denkliği (YÖK) için bölüme ve üniversiteye göre YKS şartı aranabildiğinden bunu bölüm seçmeden önce birlikte kontrol ediyoruz.' },
    ],
  },

  // Ücretler: prices/anglo-avrupa.ts > ingiltere-universite-fiyatlari tablolarıyla aynı tutulmalı.
  'yuksek-lisans:ingiltere': {
    seoTitle: 'İngiltere Yüksek Lisans 2027: Şartlar ve Ücretler | Tampa',
    description: 'İngiltere’de yüksek lisans kaç yıl, şartları ve ücreti ne? 2:1 ve 2:2 not karşılıkları, IELTS, 2026-27 ücret tablosu, burslar, vize ve başvuru takvimi.',
    h1: 'İngiltere’de Yüksek Lisans: Şartlar, Ücretler ve Burslar',
    lead: 'Bir yıllık master programlarında kabul, bütçe, burs ve vize adımları.',
    summary: {
      text: 'İngiltere’de ders ağırlıklı yüksek lisans çoğunlukla 12 ay sürer. Programların çoğu, 4’lük sistemde yaklaşık 2.50–2.80 ve üzeri not ortalaması ile IELTS Academic 6.5–7.0 ister. Eğitim ücreti 2026-27’de çoğunlukla 16.000–45.000 £ arasındadır; MBA programları daha pahalıdır. Konaklama, yaşam ve vize giderleri bu tutara dahil değildir.',
      facts: [
        { label: 'Süre', value: 'Çoğunlukla 12 ay' },
        { label: 'Not ortalaması', value: '2:2 için 2.50, 2:1 için 2.80’den' },
        { label: 'IELTS', value: 'Genellikle 6.5–7.0' },
        { label: 'Ücret (2026-27)', value: 'Çoğunlukla 16.000–45.000 £' },
      ],
    },
    introTitle: 'İngiltere’de master neden bir yıl sürüyor?',
    intro: [
      'Ders ağırlıklı MSc ve MA programları eylülde başlar, dersler mayıs–haziran gibi biter, yaz aylarında tez (dissertation) yazılır ve program eylül sonunda tamamlanır. İki yıllık bir programa göre hem bir yıl daha erken iş hayatına dönersiniz hem de bir yıllık yaşam giderinden tasarruf edersiniz.',
      'Kısa sürenin karşılığı yoğun tempodur: ödev ve okuma yükü ilk haftadan başlar. Akademik İngilizcesi zayıf olan öğrenciler için ilk dönem zorlayıcı olabilir. Queen Mary University of London, Manchester Metropolitan ve Liverpool gibi çözüm ortaklarımız arasından profilinize uygun programı birlikte belirliyoruz.',
    ],
    hide: ['neden', 'program', 'sehirler', 'belgeler'],
    guideSlugs: ['yuksek-lisans-basvurusu', 'mba-rehberi', 'pre-master-programlari', 'motivasyon-mektubu-nasil-yazilir', 'referans-mektubu', 'yurtdisi-burs-rehberi'],
    ownFaqsOnly: true,
    sections: [
      {
        h: 'Taught ve research yüksek lisans farkı',
        table: {
          head: ['Tür', 'Dereceler', 'Süre', 'Kimler için?'],
          rows: [
            ['Taught (ders ağırlıklı)', 'MSc, MA, LLM, MBA', 'Çoğunlukla 12 ay', 'Kariyer odaklı, belirli bir alanda uzmanlaşmak isteyenler'],
            ['Research (araştırma ağırlıklı)', 'MRes, MPhil', '1–2 yıl', 'Doktoraya hazırlanan, akademik kariyer düşünenler'],
            ['Doktora', 'PhD', 'Genellikle 3–4 yıl', 'Araştırma projesi ve danışmanı belli olanlar'],
          ],
        },
        p: ['MRes, taught programlar ile doktora arasında bir köprüdür: ders yükü azdır, uzun bir araştırma projesi vardır. MBA ise çoğunlukla birkaç yıllık iş deneyimi ister ve ücreti belirgin şekilde yüksektir; ayrıntılar [MBA rehberimizde](/bilgi-bankasi/mba-rehberi).'],
      },
      {
        h: 'İngiltere’de yüksek lisans şartları',
        table: {
          head: ['Şart', 'Genel beklenti', 'İstisna ve notlar'],
          rows: [
            ['Lisans diploması ve transkript', 'İngilizce tercümeli; çoğunlukla 2:1 veya 2:2 karşılığı ortalama', 'Bazı programlar yakın bir lisans alanı arar; conversion programları farklı alanlardan kabul eder'],
            ['İngilizce', 'IELTS Academic 6.5–7.0, alt bantlarda 6.0–6.5', 'Programa göre değişir: [IELTS kaç puan gerekir?](/blog/ielts-kac-puan-gerekir)'],
            ['Motivasyon mektubu', 'Programa özel yazılmış mektup', 'Aynı metni bütün başvurularda kullanmayın: [motivasyon mektubu nasıl yazılır?](/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir)'],
            ['Referans', 'İki mektup, genellikle akademik', 'Alan değiştirenlerde işyerinden bir referans da işe yarar'],
            ['CV', 'Eğitim, staj ve iş deneyimi', 'Bazı programlarda portfolyo, yazı örneği veya araştırma önerisi de istenir'],
            ['GRE / GMAT', 'Çoğu programda zorunlu değil', 'MBA ve bazı finans programları isteyebilir'],
            ['İş deneyimi', 'Çoğu programda şart değil', 'MBA ve bazı yönetim programlarında genellikle 2–3 yıl'],
          ],
        },
      },
      {
        h: 'Türk diplomasında 2:1 ve 2:2 kaç ortalamaya karşılık gelir?',
        p: ['İngiliz üniversiteleri lisans derecelerini First, 2:1 (upper second) ve 2:2 (lower second) olarak sınıflandırır ve giriş şartını çoğu zaman bu terimlerle yazar. University of Warwick’in Türkiye sayfasındaki asgari karşılıklar şöyledir:'],
        table: {
          head: ['İngiltere sınıfı', '4’lük sistemde yaklaşık karşılık'],
          rows: [['First', '3.30 ve üzeri'], ['2:1', '2.80–3.29'], ['2:2', '2.50–2.79']],
        },
      },
      {
        h: 'Ortalamanız veya lisans alanınız uymuyorsa',
        p: [
          '[University of Manchester](/universiteler/ingiltere/university-of-manchester), Türkiye sayfasında saygın bir üniversiteden 2.8 (veya %65) ortalamayı genel asgari şart olarak gösteriyor; hukuk fakültesi gibi bazı bölümler 3.0 istiyor. Bunlar alt sınırlardır. Rekabetçi programlarda, özellikle Londra’daki seçkin kurumlarda daha yüksek ortalama beklenir ve mezun olduğunuz üniversite de değerlendirmeye girer.',
          'Ortalamanız ya da İngilizceniz yetmiyorsa [pre-master programları](/bilgi-bankasi/pre-master-programlari) bir veya iki dönemlik hazırlıkla yüksek lisansa geçiş sağlar. Farklı bir alana geçmek istiyorsanız [alan dışı yüksek lisans](/blog/ingilterede-alan-disi-yuksek-lisans) yazımızda conversion programlarını ve hangi bölümlerde mümkün olduğunu anlattık.',
        ],
      },
      {
        h: 'İngiltere yüksek lisans ücretleri (2026-27)',
        p: ['Ders ağırlıklı yüksek lisans ücretleri 2026-27’de çoğunlukla 16.000–45.000 £ arasındadır; MBA ve bazı finans programları bu aralığın üzerine çıkar. Aşağıdaki tutarlar uluslararası öğrenciler için yaklaşık eğitim ücretleridir.'],
        table: {
          head: ['Program', 'Yaklaşık eğitim ücreti', 'Not'],
          rows: [
            ['İşletme, ekonomi ve finans', '18.000–50.000 £', 'Finans ve iş analitiği genelde en pahalı grupta'],
            ['Bilgisayar ve veri bilimi', '20.000–45.000 £', 'Yapay zekâ ve veri bilimi üst bantta'],
            ['Mühendislik', '20.000–45.000 £', 'Laboratuvar ağırlıklı programlar daha pahalı'],
            ['Hukuk (LLM)', '18.000–40.000 £', ''],
            ['Mimarlık', '20.000–40.000 £', ''],
            ['Psikoloji ve sosyal bilimler', '17.000–35.000 £', 'Psikolojide BPS akreditasyonuna bakın'],
            ['Sanat, tasarım ve moda', '20.000–35.000 £', 'Malzeme ve sergi giderleri ayrıca hesaplanır'],
            ['Medya, iletişim ve film', '18.000–30.000 £', ''],
            ['Araştırma yüksek lisansı / doktora', 'Yaklaşık 20.000–35.000 £', 'Yıllık; fen ve laboratuvar alanlarında üst bant'],
            ['MBA', '35.000–125.000 £', 'Program toplamı'],
          ],
        },
      },
      {
        h: 'Bir yıllık bütçeye eklenecek giderler',
        p: ['Üniversite ve şehir bazında örnek bütçeler için [İngiltere üniversite fiyatları](/fiyatlar/ingiltere-universite-fiyatlari) sayfamıza bakabilirsiniz.'],
        table: {
          head: ['Gider', 'Yaklaşık tutar', 'Not'],
          rows: [
            ['Yaşam gideri, Londra', 'Aylık 1.300–2.400 £', 'Konaklama dahil'],
            ['Yaşam gideri, diğer şehirler', 'Aylık 850–1.900 £', 'Şehre ve oda tipine göre'],
            ['Başvuru ücreti', 'Program başına 0–150 £', 'Bazı üniversitelerde ücretsiz'],
            ['Kabul depozitosu', 'Genellikle 2.000–5.000 £', 'Eğitim ücretinden düşülür'],
            ['Student vizesi', '558 £', 'Türkiye’den başvuruda'],
            ['Sağlık katkı payı (IHS)', 'Bir yıllık program için yaklaşık 1.164 £', 'Vize başvurusunda peşin ödenir'],
          ],
        },
      },
      {
        h: 'Program seçerken nelere bakmalısınız?',
        p: ['Aynı adı taşıyan iki MSc programının içeriği ve mezunlarının gittiği işler çok farklı olabilir. Listenizdeki programları şu başlıklarda karşılaştırın:'],
        list: [
          '**Modüller:** Zorunlu ve seçmeli dersler hedeflediğiniz işle örtüşüyor mu?',
          '**Tez veya proje:** Akademik tez mi, şirketle ortak uygulamalı proje mi?',
          '**Akreditasyon:** Mühendislik, psikoloji ve muhasebe gibi alanlarda meslek kuruluşu onayı var mı?',
          '**Kariyer desteği:** Mezunlar hangi sektörlerde çalışıyor, kariyer merkezi uluslararası öğrencilere ne sunuyor?',
          '**Şehir:** Londra’da iş bağlantıları güçlü ama yaşam pahalıdır. Manchester, Leeds ve Birmingham daha uygun bütçeyle güçlü iş piyasaları sunar.',
          '**Üniversite grubu:** Russell Group üyeliği tek başına program kalitesini göstermez: [Russell Group nedir?](/bilgi-bankasi/russell-group-nedir)',
        ],
      },
      {
        h: 'Başvuru ne zaman yapılır?',
        p: [
          'Yüksek lisans başvuruları UCAS üzerinden değil, doğrudan üniversitenin kendi portalından yapılır. Eylül girişi için başvurular genellikle bir önceki yılın ekim–kasım aylarında açılır. Birçok program başvuruları geliş sırasına göre değerlendirir ve kontenjan dolunca kapanır.',
          'Eylül 2027 girişi için başvurunuzu ocak–mart 2027 arasında tamamlamak güvenli bir hedeftir. Popüler işletme, veri bilimi ve finans programlarında aşamalı son tarihler olabilir; bazı programlarda ocak girişi de vardır. Başvuru dosyanızı İzmir’deki [İngiltere Üniversite Temsilciliği](/ingiltere-universite-temsilciligi) ofisimizde veya online birlikte hazırlayabiliriz.',
        ],
      },
      {
        h: 'İngiltere yüksek lisans bursları',
        p: [
          '**Chevening**, İngiliz hükümetinin tam burslu yüksek lisans programıdır ve Türkiye vatandaşları başvurabilir. 2027/2028 dönemi başvuruları 6 Ekim 2026’da kapandı; dönemler genellikle ağustosta açılıp ekim başında kapanır. Lisans mezuniyetinden sonra en az 2.800 saat (yaklaşık iki yıl) iş deneyimi, burs sonrasında en az iki yıl Türkiye’ye dönme taahhüdü ve üç uygun programa başvurup birinden belirlenen tarihe kadar koşulsuz kabul almak gerekir.',
          '**GREAT Scholarships**, British Council ve İngiliz üniversitelerinin ortak programıdır. 2026-27 için Türk vatandaşlarına bir yıllık ders ağırlıklı yüksek lisans ücretinde en az 10.000 £ katkı sağlar; katılan üniversiteler her yıl değişir ve başvuru üniversite üzerinden yapılır.',
          '**Jean Monnet Burs Programı**, kamu ve özel sektör çalışanlarına, akademik personele ve son sınıf öğrencilerine AB ile ilgili alanlarda yüksek lisans ve araştırma bursu verir. 2027–2028 başvuruları 27 Ekim 2026’da sona erdi. Hangi ülkelerdeki üniversitelerin uygun sayıldığı her yılın duyurusunda belirtilir; İngiltere’yi hedefliyorsanız güncel duyuruyu kontrol edin.',
          '**Üniversite bursları** çoğunlukla başarıya göre verilen harç indirimleridir. Tüm seçenekler için [yurt dışı burs rehberimize](/bilgi-bankasi/yurtdisi-burs-rehberi) bakabilirsiniz.',
        ],
      },
    ],
    faqs: [
      { q: 'İngiltere’de yüksek lisans kaç yıl sürüyor?', a: 'Ders ağırlıklı MSc, MA ve LLM programlarının çoğu bir yıl (12 ay) sürer. Araştırma ağırlıklı MRes ve MPhil 1–2 yıl, doktora genellikle 3–4 yıldır.' },
      { q: 'İngiltere’de yüksek lisans ücreti ne kadar?', a: 'Ders ağırlıklı programların ücreti 2026-27’de çoğunlukla 16.000–45.000 £ arasındadır. MBA programlarında program toplamı 35.000–125.000 £’dur. Yaşam gideri, vize ve sağlık katkı payı ayrıca hesaplanır.' },
      { q: 'İngiltere’de yüksek lisans için kaç ortalama gerekir?', a: 'Programların çoğu 2:1 veya 2:2 ister. Warwick’in Türkiye sayfasına göre 4’lük sistemde 2:1 yaklaşık 2.80–3.29, 2:2 yaklaşık 2.50–2.79’a karşılık gelir; Manchester genel asgari şart olarak 2.8 gösterir.' },
      { q: 'Not ortalamam düşükse kabul alabilir miyim?', a: 'Mümkün. Ortalama önemli bir kriterdir ama iş deneyimi, güçlü bir motivasyon mektubu ve referanslar dosyayı dengeleyebilir. Pre-master programları da yüksek lisansa geçiş için bir başka yoldur.' },
      { q: 'İngiltere’de yüksek lisans için ALES veya GRE gerekiyor mu?', a: 'İngiliz üniversiteleri ALES istemez. GRE ve GMAT de çoğu programda zorunlu değildir; MBA ve bazı finans programları isteyebilir.' },
      { q: 'Türk vatandaşları Chevening bursuna başvurabilir mi?', a: 'Evet. 2027/2028 dönemi başvuruları 6 Ekim 2026’da kapandı; dönemler genellikle ağustosta açılır.' },
      { q: 'Yüksek lisans öğrencisi eşini İngiltere’ye götürebilir mi?', a: 'Ders ağırlıklı yüksek lisans öğrencileri 2024’ten bu yana eş ve çocuklarını bağımlı olarak getiremez. Bu hak doktora ve araştırma ağırlıklı yüksek lisans öğrencileri ile devlet burslu öğrencilerle sınırlıdır.' },
      { q: 'Mezun olunca İngiltere’de çalışabilir miyim?', a: 'Evet. Programı başarıyla bitirenler iş teklifi olmadan Graduate Route’a başvurabilir. 1 Ocak 2027 ve sonrasındaki başvurularda süre 18 aydır. Ayrıntılar: [İngiltere’de mezuniyet sonrası çalışma](/blog/ingiltere-mezuniyet-sonrasi-calisma).' },
    ],
  },

  'lise:ingiltere': {
    seoTitle: 'İngiltere’de Lise Eğitimi: Yatılı Okullar ve A-Level',
    description: 'İngiltere’de lise eğitimi: yatılı okullar, GCSE ve A-Level programları, giriş sınavları, vasi zorunluluğu, öğrenci vizesi ve üniversiteye geçiş.',
    h1: 'İngiltere’de Lise Eğitimi',
    sections: [
      { h: 'GCSE ve A-Level', p: ['14–16 yaşta GCSE, 16–18 yaşta A-Level programı takip edilir. A-Level sonuçlarıyla İngiltere’deki üniversitelere doğrudan başvurulabilir. Geçiş zamanı, ders seçimi ve yıllık maliyet: [İngiltere’de A-Level okumak](/blog/ingilterede-a-level-okumak). Program farkları için [IB, A-Level ve AP](/bilgi-bankasi/ib-a-level-ap) rehberimize bakın.'] },
      { h: 'Yatılı okul deneyimi', p: ['İngiliz yatılı okulları disiplinli akademik programları ve geniş spor, sanat ve kulüp imkânlarıyla bilinir. [Boarding school nedir?](/bilgi-bankasi/boarding-school-nedir)'] },
      { h: 'Başvuru ve giriş', p: ['Popüler okullar için başvurunun 9–12 ay önceden yapılması önerilir. Çoğu okul son iki yılın karnelerini, okulun giriş sınavını veya İngilizce seviye testini, çoğunlukla online yapılan bir mülakatı ve öğretmen referanslarını ister.', '18 yaş altı uluslararası öğrencilerin İngiltere’de, tatillerde ve acil durumlarda sorumluluğu üstlenen bir vasisi (guardian) olması genellikle zorunludur.'] },
      { h: 'Yaz okuluyla başlamak', p: ['Yatılı okul öncesinde kampüs hayatını tanımak için [İngiltere yaz okulları](/yurtdisi-yaz-okullari/ingiltere) iyi bir başlangıçtır.'] },
    ],
  },
}

/** Ülke sayfaları için ek içerik */
export const countryDeep: Record<string, Deep> = {
  ingiltere: {
    seoTitle: 'İngiltere’de Yurt Dışı Eğitim: Dil Okulu, Yaz Okulu, Master',
    description: 'İngiltere’de yurt dışı eğitim: dil okulları, 7–17 yaş yaz okulları, yatılı liseler, üniversite ve yüksek lisans. Vize, şehirler, maliyet ve başvuru.',
    h1: 'İngiltere’de Yurt Dışı Eğitim',
    sections: [
      {
        h: 'İngiltere’de hangi program size uygun?',
        list: [
          '**7–17 yaş:** [İngiltere yaz okulları](/yurtdisi-yaz-okullari/ingiltere): dil, aktivite ve gezilerle yaz programları',
          '**14–18 yaş:** [İngiltere’de lise](/yurtdisi-lise-egitimi/ingiltere): yatılı okullar ve A-Level',
          '**Lise mezunları:** [İngiltere’de üniversite](/lisans-programlari/ingiltere): Foundation ve UCAS',
          '**Üniversite mezunları:** [İngiltere’de yüksek lisans](/yurtdisi-yuksek-lisans/ingiltere): 12 aylık master',
          '**Her yaş:** [İngiltere dil okulları](/yurtdisi-dil-okullari/ingiltere) ve [Her Şey Dahil Londra paketi](/her-sey-dahil-paketler/londra)',
        ],
      },
      {
        h: 'İngiltere yurt dışı eğitim rehberleri',
        p: ['Karar vermeden önce okumanızı önerdiğimiz yazılar: [İngiltere’de yurt dışı eğitim rehberi](/blog/ingilterede-yurt-disi-egitim-rehberi), [İngiltere yaz okulu rehberi 2027](/blog/ingiltere-yaz-okulu-rehberi), [İngiltere öğrenci vizesi](/blog/ingiltere-ogrenci-vizesi-rehberi) ve [İngiltere’de öğrenci olarak yaşamak](/blog/ingilterede-ogrenci-yasam-maliyeti).'],
      },
    ],
  },
  'lisans:japonya': {
    seoTitle: 'Japonya’da Üniversite: Japonca Hazırlık ve Lisans Başvurusu',
    description: 'Japonya’da üniversite okumak: Japonca dil okulunda hazırlık, İngilizce lisans programları, EJU ve JLPT, öğrenci vizesi ve başvuru süreci.',
    lead: 'Japonca hazırlık programından lisans başvurusuna kadar Japonya’da üniversite yolculuğunuzu birlikte planlıyoruz.',
    sections: [
      {
        h: 'Japonya’da üniversiteye giden iki yol',
        list: [
          '**Japonca hazırlık + Japonca lisans:** Japonya’da bir dil okulunda 1–2 yıl Japonca eğitimi, ardından Japonca eğitim veren bölümlere başvuru',
          '**İngilizce lisans programları:** Seçili üniversitelerin İngilizce yürütülen bölümlerine IELTS/TOEFL ile doğrudan başvuru',
        ],
      },
      {
        h: 'Başvuruda neler istenir?',
        list: ['Lise diploması ve transkript', 'Dil yeterliliği: JLPT (Japonca bölümler) veya IELTS/TOEFL (İngilizce bölümler)', 'Birçok üniversitede EJU (Examination for Japanese University Admission) sonuçları', 'Motivasyon mektubu ve gerekirse mülakat'],
      },
    ],
  },
  'lisans:kore': {
    seoTitle: 'Güney Kore’de Üniversite: Korece Hazırlık, TOPIK ve Burslar',
    description: 'Güney Kore’de üniversite okumak: üniversite dil enstitülerinde Korece hazırlık, TOPIK şartı, İngilizce programlar, GKS bursu ve D-2 öğrenci vizesi.',
    lead: 'Üniversite dil enstitüsünde Korece hazırlıktan lisans başvurusuna ve D-2 öğrenci vizesine kadar Güney Kore’de üniversite sürecinizi yönetiyoruz.',
    sections: [
      {
        h: 'Güney Kore’de lisans eğitimi nasıl işler?',
        list: [
          '**Korece hazırlık:** Üniversitelerin dil enstitülerinde dönemlik yoğun Korece programları (D-4 vizesi)',
          '**Korece lisans:** Çoğu bölüm için TOPIK 3 veya üzeri seviye',
          '**İngilizce lisans:** Seçili bölümlerde IELTS/TOEFL ile başvuru',
          '**Burslar:** GKS (Kore Hükümeti Bursu) ve üniversitelerin başarı bursları',
        ],
      },
    ],
  },
  'lisans:dubai': {
    seoTitle: 'Dubai’de Üniversite: İngilizce Lisans ve Uluslararası Kampüsler',
    description: 'Dubai’de üniversite okumak: İngiliz, Amerikan ve Avustralya üniversitelerinin Dubai kampüsleri, İngilizce lisans programları, foundation ve öğrenci oturum izni.',
    lead: 'Dünyaca tanınan üniversitelerin Dubai kampüslerinde İngilizce lisans eğitimi; Türkiye’ye 4,5 saat uzaklıkta, güvenli ve uluslararası bir şehirde.',
    sections: [
      {
        h: 'Dubai’de lisans eğitiminin öne çıkan yanları',
        list: [
          'İngiliz, Amerikan ve Avustralya üniversitelerinin Dubai kampüslerinde, çoğu programda ana kampüsle aynı diploma',
          'Tüm eğitim İngilizce; yeterli seviyesi olmayan öğrenciler için foundation (hazırlık) programları',
          'İşletme, mühendislik, bilgisayar bilimleri, medya ve turizm işletmeciliği gibi popüler bölümler',
          'Okul sponsorluğunda öğrenci oturum izni',
        ],
      },
    ],
  },
  'lisans:arjantin': {
    seoTitle: 'Arjantin’de Üniversite: İspanyolca Hazırlık ve Lisans Eğitimi',
    description: 'Arjantin’de üniversite okumak: Buenos Aires ve Córdoba’da İspanyolca hazırlık programları, lisans başvurusu, denklik ve öğrenci oturum izni.',
    lead: 'İspanyolca hazırlık programıyla başlayıp Arjantin’de üniversite eğitimine geçiş; okul seçiminden kayda ve oturum iznine kadar yanınızdayız.',
    sections: [
      {
        h: 'Hazırlıktan üniversiteye adım adım',
        list: [
          '**İspanyolca hazırlık:** Üniversitede derslere katılabilecek akademik İspanyolca seviyesine ulaşmak için yoğun dil programı',
          '**Üniversite başvurusu:** Lise diploması denkliği, İspanyolca yeterliliği ve okulun istediği belgelerle başvuru',
          '**Oturum izni:** Kabul belgesiyle öğrenci oturum izni (residencia) başvurusu',
        ],
      },
    ],
  },
  'dil:arjantin': {
    seoTitle: 'Arjantin’de İspanyolca Dil Okulları ve Üniversite Hazırlık',
    description: 'Arjantin’de İspanyolca eğitimi: Buenos Aires’te kısa süreli dil kursları ve üniversiteye hazırlık programları, konaklama ve vize bilgileri.',
    lead: 'Buenos Aires’te İspanyolca: kısa süreli dil kurslarından üniversiteye hazırlık programlarına kadar.',
    sections: [],
  },
}
