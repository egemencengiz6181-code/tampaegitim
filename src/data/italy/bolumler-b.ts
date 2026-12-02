import type { ItalyArticle } from './types'

// İtalya'da bölüm sayfaları (B grubu): mühendislik, bilgisayar, mimarlık, iç mimarlık, moda-tasarım, güzel sanatlar, müzik, gastronomi.
export const bolumlerB: ItalyArticle[] = [
  // ───────────────────────────── Mühendislik
  {
    kind: 'bolum',
    slug: 'muhendislik',
    title: 'İtalya’da Mühendislik Okumak',
    seoTitle: 'İtalya’da Mühendislik Okumak: Sınavlar ve Şartlar 2027',
    description: 'İtalya’da mühendislik 3+2 yıl sürer. TOLC-I, CEnT-S ve Polimi TOL sınavları, İngilizce programlar, Politecnico’lar, ücretler ve YÖK denkliği.',
    lead: 'İtalya’da mühendislik önce 3 yıllık laurea, ardından 2 yıllık laurea magistrale ile okunur. Girişte hangi sınava gireceğinizi seçtiğiniz okul ve programın dili belirler.',
    summary: 'İtalya’da mühendislik lisansı (laurea) 3 yıl ve 180 AKTS, yüksek lisansı (laurea magistrale) 2 yıl ve 120 AKTS’dir. İtalyanca programlara çoğunlukla TOLC-I, İngilizce programlara CEnT-S ile girilir. Devlet üniversitelerinde ücret gelire göre hesaplanır; diploma Türkiye’de YÖK denkliği ve TMMOB odası kaydıyla kullanılır.',
    facts: [
      { label: 'Süre', value: '3 yıl lisans + 2 yıl yüksek lisans' },
      { label: 'Eğitim dili', value: 'İtalyanca; bazı dallarda İngilizce' },
      { label: 'Giriş sınavı', value: 'TOLC-I · CEnT-S · Polimi TOL' },
      { label: 'Yıllık ücret', value: 'Devlette gelire göre, yaklaşık 4.000 €’ya kadar' },
      { label: 'Türkiye’de meslek', value: 'YÖK denkliği + TMMOB oda kaydı' },
    ],
    body: `## İtalya’da mühendislik eğitiminin yapısı

İtalyan üniversitelerinde mühendislik tek parça bir 4 yıllık lisans değildir. Eğitim iki ayrı diplomadan oluşur:

- **Laurea (lisans):** 3 yıl, 180 AKTS. İlk yıl analiz, fizik, kimya ve temel programlama gibi derslerle bütün dallarda birbirine benzer.
- **Laurea magistrale (yüksek lisans):** 2 yıl, 120 AKTS. Uzmanlaşma bu aşamada derinleşir; yapı, enerji, otomasyon, yapay zekâ gibi alt alanlara ayrılırsınız.

Bu 3+2 yapının pratik bir avantajı var: lisansı bir şehirde, yüksek lisansı başka bir üniversitede, hatta başka bir dilde yapabilirsiniz. İtalyanca lisans okuyup İngilizce yüksek lisansa geçen öğrenci sayısı az değildir. İtalya’da mühendis olarak çalışan mezunların büyük kısmı ikinci aşamayı da tamamlar; iş ilanlarında genellikle laurea magistrale aranır.

Süreyi gerçekçi planlamak da gerekir. Her dersin ayrı sınav oturumları vardır, bazı sınavlar sözlüdür ve ilk yıl matematik yükü ağırdır. Sınavlarını zamanında veren öğrenci 3 yılda bitirir; geride kalan dersler süreyi uzatabilir. Not sistemi ve sınav dönemleri için [notlandırma ve sınav dönemleri](/italyada-egitim/rehber/notlandirma-ve-sinav-donemleri) rehberine bakabilirsiniz.

## İtalya’da mühendislik için giriş sınavları

İtalya’da mühendislik için tek bir ulusal sınav yoktur. Sınavı hedef okul ve programın dili belirler:

- **TOLC-I:** CISIA’nın İtalyanca mühendislik sınavı. Devlet üniversitelerinin çoğu bu sınavı kullanır. Ayrıntılar [TOLC sınavı](/italyada-egitim/sinavlar/tolc) sayfasında.
- **CEnT-S:** CISIA’nın İngilizce sınavı. İngilizce TOLC’lerin yerini aldı; matematik, akıl yürütme ve fen bölümlerinden oluşur. Her üniversite hangi bölümlerin puanını sayacağını kendi ilanında yazar. Bkz. [CEnT-S](/italyada-egitim/sinavlar/cent-s).
- **Polimi TOL:** [Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi)’nun kendi mühendislik sınavı. 2026/27 girişinde Polimi, TOL’un yanında TOLC-I, CEnT-S ve SAT sonuçlarını da kabul etti; puanlar okulun dönüşüm tablosuyla karşılaştırıldı.
- **Politecnico di Torino:** 2026/27’ye kadar kendi bilgisayarlı sınavı TIL’i kullandı. [Politecnico di Torino](/universiteler/italya/torino-politeknik-universitesi), 2027/28’den itibaren CISIA’ya katılacağını açıkladı: İtalyan adaylar TOLC’ye, uluslararası adaylar CEnT-S’ye girecek. Hangi programın hangi testi istediği ve eşik puanlar 2027/28 ilanında netleşecek. Geçiş dönemini [TIL – Politecnico di Torino](/italyada-egitim/sinavlar/til-politecnico-di-torino) sayfasında takip ediyoruz.

CISIA sınavları yıl içinde birkaç dönemde yapılır ve tekrar girilebilir. Bu yüzden 2027/28 girişini hedefleyen bir öğrencinin sınava kış ya da bahar aylarında girmesi, sonucu AB dışı öğrenci başvuru dönemine yetiştirmesi açısından genellikle daha güvenlidir.

## İngilizce ve İtalyanca mühendislik programları

İngilizce mühendislik lisansı var, ama her dalda değil ve kontenjanlar dar. Doğrulayabildiğimiz örnekler:

| Okul | İngilizce lisans örnekleri | Not |
|---|---|---|
| Politecnico di Torino | Civil and Environmental, Electronic and Communications, Computer, Mechanical, Automotive Engineering | Bazıları hem İtalyanca hem İngilizce açılıyor |
| Politecnico di Milano | Civil Engineering; Engineering Science (Milano), Industrial Engineering (Piacenza), Process Engineering (Cremona) | Son üçü 2026/27’de açıldı |
| Padova Üniversitesi | Information Engineering | 2026/27’den beri CEnT-S istiyor |
| Bozen-Bolzano | Bazı mühendislik programları üç dilli | İngilizce, İtalyanca, Almanca |

Havacılık, biyomedikal, elektrik ve makine gibi dallar Polimi’de lisans düzeyinde İtalyancadır. Bu dallarda okumak isteyen öğrenci için iki gerçekçi plan var: İtalyanca öğrenip İtalyanca lisansa başvurmak ya da Türkiye’de lisansı bitirip İngilizce yüksek lisansa gelmek. İtalyanca programlara kayıtta çoğu okul B1–B2 düzeyinde belge ister; kabul edilen sertifikalar için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sayfasına bakabilirsiniz.

Yüksek lisans düzeyinde tablo tamamen değişir. Politecnico’lar, [Padova](/universiteler/italya/padova-universitesi), [Bologna](/universiteler/italya/bologna-universitesi), [Sapienza](/universiteler/italya/roma-sapienza-universitesi) ve [Trento](/universiteler/italya/trento-universitesi) onlarca İngilizce laurea magistrale açar ve kabul sınavla değil, dosya değerlendirmesiyle yapılır.

## Öne çıkan mühendislik üniversiteleri

- **Politecnico di Milano:** İtalya’nın en büyük teknik üniversitesi. Bovisa ve Leonardo kampüslerinin yanında Lecco, Como, Piacenza ve Cremona’da programlar var.
- **Politecnico di Torino:** Otomotiv, makine ve havacılıkta sanayiyle yakın çalışır; İngilizce lisans seçeneği Polimi’ye göre daha geniştir.
- **Padova, Bologna ve Sapienza:** Geniş mühendislik fakülteleri, köklü araştırma geleneği ve İtalyanca–İngilizce karışık program yelpazesi.
- **Trento ve Pisa:** Daha küçük öğrenci şehirleri; [Pisa Üniversitesi](/universiteler/italya/pisa-universitesi) özellikle bilgisayar ve havacılıkta bilinir.
- **Bari ve Marche Politeknikleri:** Güneyde ve orta İtalya’da daha sakin, yaşam maliyeti düşük alternatifler: [Bari Politeknik](/universiteler/italya/bari-politeknik-universitesi), [Marche Politeknik](/universiteler/italya/marche-politeknik-universitesi).

Petrol ve maden mühendisliği gibi niş alanlar İtalya’da yüksek lisans düzeyinde öne çıkar; Politecnico di Torino’nun Petroleum and Mining Engineering programı buna bir örnektir. Bilgisayar alanını ayrı ele aldık: [İtalya’da bilgisayar mühendisliği](/italyada-egitim/bolumler/bilgisayar-muhendisligi).

## Hangi mühendislik dalı size uygun?

Dal seçimi çoğu zaman sınavdan daha zor bir karardır. Kısa bir harita:

- **Makine ve otomotiv:** Fizik ve tasarımı birlikte sevenler için; Torino ve Emilia-Romagna sanayisiyle güçlü bağlar.
- **İnşaat ve çevre:** Yapılar, ulaştırma, su ve iklim uyumu; yüksek lisansta geniş uzmanlık seçenekleri.
- **Elektrik, elektronik ve haberleşme:** İtalya’da ayrı lisans programlarıdır; donanım ve enerji sistemlerine ilgi duyanlar için.
- **Endüstri ve yönetim:** Mühendislik ile işletme arasında kararsız kalanların en çok baktığı dal; Polimi’de Management Engineering adıyla bilinir.
- **Biyomedikal ve havacılık:** Talep yüksek, kontenjan sınırlı; lisans düzeyinde çoğunlukla İtalyanca.

İlk yılın büyük bölümü ortak olduğu için kararsız öğrenci, dersleri gördükten sonra yüksek lisansta yön değiştirebilir.

## Başvuru şartları ve takvim

Türkiye’den lisansa başvuracak öğrenci için temel şartlar şunlardır:

1. 12 yıllık eğitimi tamamlamış olmak ve lise diplomasını [CIMEA ya da DoV](/bilgi-bankasi/cimea-dov-nedir) ile belgelendirmek.
2. Hedef programın istediği sınavda (TOLC-I, CEnT-S, TOL vb.) eşik puanı geçmek.
3. Dil belgesi: İngilizce programlar için çoğunlukla B2 düzeyinde IELTS ya da TOEFL; İtalyanca programlar için İtalyanca sertifika.
4. Vize gereken öğrenciler için [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru).

AB dışı öğrenci başvuru dönemleri çoğu okulda erken açılır; birçok programda kış ve bahar aylarında birden fazla çağrı olur ve son çağrılar genellikle bahar sonunda kapanır. Diploma türünüze göre ek belgeler için [diploma türlerine göre kayıt şartları](/italyada-egitim/rehber/diploma-turlerine-gore-kayit-sartlari) sayfasına göz atın.

## İtalya’da mühendislik ücretleri

Devlet üniversitelerinde yıllık katkı payı sabit değildir; ailenin gelir ve varlık durumuna (ISEE ya da yurt dışı gelirler için ISEE parificato) göre hesaplanır. Teknik üniversitelerde üst dilim yaklaşık 4.000 € civarındadır; düşük gelirli ailelerde rakam birkaç yüz €’ya kadar iner. Bazı üniversiteler AB dışı öğrencilere, ülkeye göre belirlenen sabit bir ücret uygular. Bu yüzden tek bir rakam yerine başvuracağınız yılın ücret tablosuna birlikte bakıyoruz.

Gelir düzeyi uygun öğrenciler bölgesel burslara başvurabilir; bu burslar ücret muafiyetinin yanında nakit destek ve yurt imkânı da içerebilir. Ayrıntılar [DSU bursu ve ISEE](/bilgi-bankasi/italya-dsu-bursu-isee) sayfasında. Yaşam giderleri için [İtalya’da yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberine bakın.

## Türkiye’de denklik ve mühendislik mesleği

İtalya’dan alınan mühendislik diploması Türkiye’de YÖK’ün olağan [denklik](/bilgi-bankasi/yok-denkligi) sürecinden geçer. Mayıs 2024 düzenlemesiyle YKS başarı sırası şartı tıp, diş hekimliği, eczacılık ve hukuk için getirildi; mühendislik bu listede yer almadı. Yine de kayıt yılınızda yönetmeliğin güncel metnine bakmak gerekir.

Türkiye’de mühendis unvanıyla çalışmak için TMMOB’ye bağlı ilgili odaya kayıt gerekir ve bu kayıt denklik belgesine dayanır. Türk sistemindeki 4 yıllık lisansla karşılaştırma yapıldığında 3 yıllık laurea’nın nasıl değerlendirileceği sorusu gündeme gelebilir. Türkiye’ye dönmeyi düşünen öğrenciye laurea magistrale’yi de tamamlamasını öneriyoruz.

## Mezuniyet sonrası kariyer

İtalya’da makine, otomotiv, enerji ve endüstri mühendisliği mezunlarına kuzeydeki sanayi bölgelerinde, özellikle Lombardiya, Piemonte ve Emilia-Romagna’da talep yüksektir. Politecnico’ların şirketlerle ortak projeleri ve staj ağları, yüksek lisans sırasında iş bağlantısı kurmayı kolaylaştırır. Mezuniyet sonrası oturum ve iş arama süreci için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberine göz atabilirsiniz. Hangi dalın size uygun olduğunu, not ortalamanızı ve dil düzeyinizi birlikte değerlendirip başvuru takvimini çıkarıyoruz.`,
    unis: ['milano-politeknik-universitesi', 'torino-politeknik-universitesi', 'padova-universitesi', 'bologna-universitesi', 'roma-sapienza-universitesi', 'trento-universitesi', 'pisa-universitesi', 'bari-politeknik-universitesi', 'marche-politeknik-universitesi', 'bolzano-serbest-universitesi'],
    related: ['/italyada-egitim/sinavlar/tolc', '/italyada-egitim/sinavlar/cent-s', '/italyada-egitim/sinavlar/til-politecnico-di-torino', '/italyada-egitim/bolumler/bilgisayar-muhendisligi', '/bilgi-bankasi/yok-denkligi', '/yurtdisi-yuksek-lisans/italya'],
    faqs: [
      { q: 'İtalya’da mühendislik kaç yıl sürer?', a: 'Lisans (laurea) 3 yıl ve 180 AKTS, yüksek lisans (laurea magistrale) 2 yıl ve 120 AKTS’dir. İkisi ayrı diplomadır; yüksek lisansı başka bir üniversitede ya da başka bir dilde yapabilirsiniz.' },
      { q: 'İtalya’da mühendislik için hangi sınava girilir?', a: 'İtalyanca programlarda çoğunlukla TOLC-I, İngilizce programlarda CEnT-S istenir. Politecnico di Milano kendi sınavı TOL’un yanında başka testleri de kabul eder. Politecnico di Torino 2027/28’den itibaren TOLC ve CEnT-S’ye geçiyor.' },
      { q: 'İtalya’da İngilizce mühendislik lisansı var mı?', a: 'Var, ama her dalda değil. Politecnico di Torino’da inşaat-çevre, elektronik, bilgisayar, makine ve otomotiv; Polimi’de inşaat ve 2026/27’de açılan üç program; Padova’da Information Engineering İngilizce okunabiliyor.' },
      { q: 'İtalya’da mühendislik okumanın yıllık ücreti ne kadar?', a: 'Devlet üniversitelerinde katkı payı aile gelirine göre hesaplanır; teknik üniversitelerde üst dilim yaklaşık 4.000 € civarındadır. Bazı okullar AB dışı öğrencilere sabit ücret uygular. Gelir durumu uygun öğrenciler DSU bursuna başvurabilir.' },
      { q: 'İtalya’da sınavsız mühendislik okunabilir mi?', a: 'Kontenjan sınırı olmayan bazı programlar vardır, ama bunlarda da çoğu zaman seviye belirleme amaçlı bir TOLC istenir. Politecnico’larda geçerli bir sınav sonucu zorunludur. Sınavsız kabul vaat eden bir yolun koşullarını ilandan kontrol etmek gerekir.' },
      { q: 'İtalya’dan alınan mühendislik diploması Türkiye’de geçerli mi?', a: 'YÖK denkliğiyle geçerli olur ve TMMOB odası kaydı denklik belgesine dayanır. 2024’teki YKS sıralama şartı mühendisliği kapsamadı. Türkiye’ye dönmeyi düşünenlere 3+2 yapının ikinci aşamasını da tamamlamayı öneriyoruz.' },
      { q: 'Polimi mi Polito mu?', a: 'İkisi de güçlü teknik üniversitelerdir. Seçimi çoğu zaman dal belirler: aradığınız bölümün hangi okulda İngilizce açıldığına, sınav takvimine ve şehre bakmak gerekir. Lisans düzeyinde Polito’da İngilizce seçenek daha fazladır.' },
    ],
    updated: '2026-12-02',
  },

  // ───────────────────────────── Bilgisayar mühendisliği
  {
    kind: 'bolum',
    slug: 'bilgisayar-muhendisligi',
    title: 'İtalya’da Bilgisayar Mühendisliği Okumak',
    seoTitle: 'İtalya’da Bilgisayar Mühendisliği: İngilizce Programlar',
    description: 'İtalya’da bilgisayar mühendisliği ve Informatica farkı, İngilizce lisans programları, TOLC-I ve CEnT-S sınavları, ücretler ve Türkiye’de mühendis unvanı.',
    lead: 'İtalya’da bilgisayar okumak isteyenin önünde iki ayrı lisans vardır: mühendislik fakültesindeki Ingegneria informatica ve fen fakültesindeki Informatica. Seçim, Türkiye’deki unvanınızı da etkiler.',
    summary: 'İtalya’da bilgisayar alanı iki lisans sınıfında okunur: bilgi mühendisliği sınıfındaki Ingegneria informatica (L-8) ve bilgisayar bilimleri sınıfındaki Informatica (L-31). İkisi de 3 yıldır. İngilizce lisans seçeneği Polito, Padova ve Sapienza gibi birkaç okulda vardır; yüksek lisansta İngilizce program çok daha fazladır.',
    facts: [
      { label: 'Süre', value: '3 yıl lisans + 2 yıl yüksek lisans' },
      { label: 'Program sınıfı', value: 'Ingegneria informatica (L-8) · Informatica (L-31)' },
      { label: 'Eğitim dili', value: 'Çoğunlukla İtalyanca; birkaç İngilizce lisans' },
      { label: 'Giriş', value: 'TOLC-I, CEnT-S ya da okulun sınavı' },
      { label: 'Yüksek lisans', value: 'İngilizce seçenek çok daha geniş' },
    ],
    body: `## Ingegneria informatica ile Informatica arasındaki fark

Türkçede ikisine de "bilgisayar" deniyor, ama İtalyan sisteminde bunlar ayrı lisans sınıflarıdır ve diplomada yazan sınıf kodu ileride önemli olur.

- **Ingegneria informatica (L-8, bilgi mühendisliği):** Mühendislik fakültesinde okunur. İlk yıl diğer mühendislik dallarıyla ortaktır: analiz, fizik, elektrik devreleri, temel programlama. Donanıma, sistem tasarımına ve otomasyona daha yakındır.
- **Informatica (L-31, bilgisayar bilimleri):** Fen fakültesinde okunur. Ayrık matematik, algoritmalar, programlama dilleri ve kuram ağır basar; fizik ve elektronik dersleri azdır.

Kararı kolaylaştıran soru şu: Sizi daha çok bir sistemin nasıl kurulduğu mu ilgilendiriyor, yoksa bir problemin en verimli algoritmayla nasıl çözüldüğü mü? Programların ilk yıl ders listelerini yan yana koymak da iyi bir yöntem. Bazı okullar ara çözümler sunar; [Bologna Üniversitesi](/universiteler/italya/bologna-universitesi)’nin Cesena kampüsündeki program iki sınıfı birlikte kapsıyor ve öğrenci mezun olacağı sınıfı ilerleyen yıllarda seçebiliyor.

## İtalya’da bilgisayar mühendisliği eğitiminin yapısı

Her iki yol da 3+2 yapıdadır: 3 yıllık laurea (180 AKTS) ve 2 yıllık laurea magistrale (120 AKTS). Lisans mezunu iş hayatına girebilir, ama yazılım mimarisi, yapay zekâ ya da siber güvenlik gibi alanlarda uzmanlaşma genellikle yüksek lisansta olur. Yüksek lisans aşamasında okul ve dil değiştirmek mümkündür; bu da İtalya’daki bilgisayar eğitimini esnek kılar. Derece türlerinin genel resmi için [yüksek lisans derece türleri](/italyada-egitim/rehber/yuksek-lisans-derece-turleri) rehberine bakabilirsiniz.

## İngilizce bilgisayar lisansı veren üniversiteler

İngilizce bilgisayar lisansı az sayıda okulda var ve rekabet yoğun. Doğrulayabildiğimiz seçenekler:

| Üniversite | Program | Sınıf | Dil |
|---|---|---|---|
| Politecnico di Torino | Computer Engineering | L-8 | İtalyanca ve İngilizce |
| Padova Üniversitesi | Information Engineering | L-8 | İngilizce |
| Sapienza (Roma) | Applied Computer Science and Artificial Intelligence | L-31 | İngilizce |
| Bozen-Bolzano Özgür Üniversitesi | Computer Science | L-31 | Üç dilli (İngilizce, İtalyanca, Almanca) |
| Politecnico di Milano | Ingegneria informatica | L-8 | Lisans İtalyanca |

[Politecnico di Torino](/universiteler/italya/torino-politeknik-universitesi)’nun Computer Engineering programı okulun en çok başvuru alan bölümü; 2026/27’de başvuru sayısı 2.000’i aştı. [Padova](/universiteler/italya/padova-universitesi)’nın programı bilgisayar, elektronik ve haberleşmeyi ortak bir temelde topluyor. [Sapienza](/universiteler/italya/roma-sapienza-universitesi)’nın programı yapay zekâyı lisanstan itibaren merkeze alan nadir İngilizce seçeneklerden. [Bozen-Bolzano](/universiteler/italya/bolzano-serbest-universitesi)’da ise öğretim dillerinden en az ikisini bilmek gerekiyor.

[Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi)’nun bilgisayar mühendisliği lisansı İtalyanca. Polimi’de İngilizce okumak isteyen öğrenci için seçenek yüksek lisansta: Computer Science and Engineering programı İngilizce ve 2 yıl.

## İtalyanca programlar: seçeneği genişleten yol

İtalyanca öğrenmeyi göze alan öğrencinin önüne çok daha uzun bir liste çıkar. Neredeyse her büyük devlet üniversitesinde bilgisayar mühendisliği ya da Informatica lisansı vardır: [Milano Üniversitesi](/universiteler/italya/milano-universitesi), [Pisa](/universiteler/italya/pisa-universitesi), [Trento](/universiteler/italya/trento-universitesi), [Bologna](/universiteler/italya/bologna-universitesi) ve [Napoli Federico II](/universiteler/italya/napoli-federico-ii-universitesi) bunlardan bazıları. Pisa, İtalya’da bilgisayar bilimi eğitimine erken başlayan üniversitelerden biri olarak bilinir.

İtalyanca programlara kayıtta çoğu okul B1–B2 düzeyinde dil belgesi ister. Lise son sınıfta başlayan bir dil hazırlığı genellikle yetmez; bir yıllık plan daha gerçekçidir. Dil okulu seçenekleri için [İtalya dil okulları](/yurtdisi-dil-okullari/italya) sayfasına bakabilirsiniz.

## Sınavlar: TOLC-I, CEnT-S ve okul sınavları

Bilgisayar mühendisliği bir mühendislik programı olduğu için giriş kuralları [mühendislik](/italyada-egitim/bolumler/muhendislik) sayfasında anlattığımız düzenle aynıdır: İtalyanca programlarda [TOLC-I](/italyada-egitim/sinavlar/tolc), İngilizce programlarda [CEnT-S](/italyada-egitim/sinavlar/cent-s). Polimi 2026/27’de kendi sınavı TOL’un yanında TOLC-I, CEnT-S ve SAT kabul etti. Politecnico di Torino ise 2027/28’den itibaren kendi sınavı TIL’i bırakıp CISIA sınavlarına geçiyor.

CEnT-S’de bilgisayar programları için genellikle matematik ve akıl yürütme bölümleri belirleyicidir. Informatica programlarında durum daha dağınıktır: bazı üniversiteler TOLC-I ya da TOLC-S ister, bazıları kendi sınavını yapar, bazı programlarda sınav yalnızca seviye tespiti içindir. Her programın ilanına ayrı bakmak gerekir.

## Okul seçerken dört kontrol noktası

1. **Programın sınıfı:** İlanda L-8 mi L-31 mi yazıyor? Bu, Türkiye’deki unvanınızı doğrudan etkiler.
2. **Öğretim dili:** "İtalyanca ve İngilizce" yazan programda İngilizce kanalın her yıl açıldığından ve bütün dersleri kapsadığından emin olun.
3. **Kabul edilen sınav biçimi:** CEnT-S’yi evden (@HOME) mi yoksa yalnızca üniversitede (@UNI) mi kabul ediyorlar? Polito 2027/28 için yüz yüze sonuçlara yöneliyor.
4. **Başvuru takvimi:** AB dışı öğrenci dönemi çoğu okulda erken açılıp erken kapanır; Padova’da Information Engineering için 2026/27 dönemi ocak–mart arasındaydı.

## Lisansta mı, yüksek lisansta mı gelmeli?

Bilgisayar alanında İtalya’nın en güçlü tarafı yüksek lisans düzeyindeki İngilizce programlardır. Polimi’nin Computer Science and Engineering programı, Polito’nun Computer Engineering yüksek lisansı, Padova, Bologna, Sapienza, Pisa ve Trento’nun yapay zekâ, veri bilimi ve siber güvenlik programları İngilizce okutulur. Bu programlara kabul sınavla değil; not ortalaması, ders içerikleri, motivasyon mektubu ve bazen CV ile yapılır.

Bu yüzden iki plan da makuldür:

- **Lisanstan itibaren İtalya:** İngilizce lisans kontenjanına girmeyi hedefleyen ya da İtalyanca öğrenmeye hazır öğrenci için. İtalyanca öğrenmek seçenekleri ciddi biçimde artırır.
- **Türkiye’de lisans, İtalya’da yüksek lisans:** İngilizce lisans kontenjanları dar olduğu için çoğu zaman daha öngörülebilir bir yol. Türkiye’deki bilgisayar mühendisliği lisansı, İtalyan yüksek lisanslarının aradığı matematik ve programlama kredilerini genellikle karşılar.

Yüksek lisans başvuruları çoğu okulda kış ve bahar aylarında birkaç dönem halinde açılır. Genel çerçeve için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) sayfasına bakabilirsiniz.

## Ücretler ve burslar

Devlet üniversitelerinde yıllık katkı payı aile gelirine göre hesaplanır (ISEE ya da ISEE parificato). Düşük gelirde birkaç yüz €, üst dilimde okula göre yaklaşık 2.500–4.000 € arasında bir rakam çıkar; bazı okullar AB dışı öğrencilere sabit ücret uygular. Bozen-Bolzano gibi özel statülü bir üniversitede ücret yapısı farklıdır. Bölgesel burslar için [DSU bursu](/bilgi-bankasi/italya-dsu-bursu-isee), hükümet bursları için [hükümet bursları](/italyada-egitim/rehber/hukumet-burslari) sayfasına bakabilirsiniz.

## Türkiye’de denklik ve mühendis unvanı

İtalya’dan alınan bilgisayar diploması Türkiye’de YÖK’ün olağan [denklik](/bilgi-bankasi/yok-denkligi) sürecinden geçer; 2024’te getirilen YKS sıralama şartı bilgisayar alanını kapsamadı.

Dikkat edilmesi gereken nokta unvan. Türkiye’de "bilgisayar mühendisi" unvanı ve TMMOB’ye bağlı Elektrik Mühendisleri Odası kaydı mühendislik programı diplomasına dayanır. L-8 sınıfındaki Ingegneria informatica bu açıdan daha doğrudan bir yoldur. L-31 sınıfındaki Informatica diplomasıyla mühendis unvanı alınıp alınamayacağı denklik incelemesinin sonucuna bağlıdır. Türkiye’de mühendis unvanıyla çalışmayı planlıyorsanız programı seçerken bu farkı hesaba katın.

## Kariyer: İtalya’da ve Avrupa’da yazılım

Milano ve Torino, İtalya’daki yazılım ve teknoloji şirketlerinin yoğunlaştığı şehirlerdir; bankacılık, otomotiv ve sanayi yazılımı alanlarında yüksek lisans sırasında staj bulmak mümkündür. Bilgisayar mezunlarının İngilizce çalışabildiği uluslararası şirket sayısı da artıyor. Öğrenciyken yarı zamanlı çalışma kuralları için [öğrenciyken çalışma](/italyada-egitim/rehber/ogrenciyken-calisma) rehberine göz atın. Mezuniyetten sonra iş aramak için oturum izninin nasıl uzatılacağı ve AB içinde çalışma olanakları, bilgisayar mezunlarının en sık sorduğu konular arasında; bunları [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberinde ayrıntılı anlattık. Lisansta mı yoksa yüksek lisansta mı İtalya’ya gelmenin size uygun olduğunu, dil düzeyinizi ve bütçenizi birlikte değerlendirerek netleştiriyoruz.`,
    unis: ['torino-politeknik-universitesi', 'padova-universitesi', 'roma-sapienza-universitesi', 'bolzano-serbest-universitesi', 'milano-politeknik-universitesi', 'bologna-universitesi', 'milano-universitesi', 'pisa-universitesi', 'trento-universitesi', 'napoli-federico-ii-universitesi'],
    related: ['/italyada-egitim/bolumler/muhendislik', '/italyada-egitim/sinavlar/cent-s', '/italyada-egitim/sinavlar/tolc', '/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi', '/yurtdisi-yuksek-lisans/italya'],
    faqs: [
      { q: 'İtalya’da bilgisayar mühendisliği kaç yıl?', a: 'Lisans 3 yıl, yüksek lisans 2 yıldır. Lisans mezunu doğrudan iş hayatına girebilir ya da yüksek lisansa devam edebilir; yüksek lisansı başka bir üniversitede yapmak da mümkündür.' },
      { q: 'Ingegneria informatica ile Informatica arasındaki fark nedir?', a: 'Ingegneria informatica (L-8) mühendislik programıdır; fizik, elektronik ve donanım dersleri içerir. Informatica (L-31) fen fakültesinde okunur, matematik ve yazılım ağırlıklıdır. Türkiye’de mühendis unvanı açısından da bu fark önemlidir.' },
      { q: 'İtalya’da İngilizce bilgisayar mühendisliği okunabilir mi?', a: 'Lisans düzeyinde Politecnico di Torino’da Computer Engineering ve Padova’da Information Engineering İngilizce okunabiliyor. Bilgisayar bilimi tarafında Sapienza’nın Applied Computer Science and Artificial Intelligence programı İngilizce. Yüksek lisansta seçenek çok daha fazla.' },
      { q: 'Politecnico di Milano’da bilgisayar mühendisliği İngilizce mi?', a: 'Lisans düzeyinde hayır, Polimi’nin bilgisayar mühendisliği lisansı İtalyanca. İngilizce seçenek yüksek lisansta: Computer Science and Engineering 2 yıllık bir İngilizce programdır.' },
      { q: 'Bilgisayar mühendisliği için hangi sınava girmeliyim?', a: 'İtalyanca programlarda çoğunlukla TOLC-I, İngilizce programlarda CEnT-S istenir. Polimi bunlara ek olarak kendi sınavı TOL’u ve SAT’ı kabul ediyor. Informatica programlarında sınav kuralı üniversiteye göre değişir.' },
      { q: 'İtalya’da yapay zekâ lisansı var mı?', a: 'Sapienza’nın İngilizce Applied Computer Science and Artificial Intelligence programı lisans düzeyindedir. Çoğu okulda yapay zekâ yüksek lisansta bir uzmanlık yolu olarak sunulur; Polimi’nin Computer Science and Engineering programında yapay zekâ odaklı çalışma planı bulunur.' },
      { q: 'Informatica mezunu Türkiye’de bilgisayar mühendisi olabilir mi?', a: 'Bu, YÖK’ün denklik incelemesinin sonucuna bağlıdır. Türkiye’de mühendis unvanı ve oda kaydı mühendislik programı diplomasına dayandığı için, mühendis olarak çalışmayı planlıyorsanız L-8 sınıfındaki programlar daha doğrudan bir yoldur.' },
    ],
    updated: '2026-12-02',
  },

  // ───────────────────────────── Mimarlık
  {
    kind: 'bolum',
    slug: 'mimarlik',
    title: 'İtalya’da Mimarlık Okumak',
    seoTitle: 'İtalya’da Mimarlık Okumak: ARCHED Sınavı ve Şartlar',
    description: 'İtalya’da mimarlık 3+2 ya da 5 yıllık tek programla okunur. ARCHED sınavı, Polimi ve Polito’da İngilizce mimarlık, ücretler, YÖK denkliği ve oda kaydı.',
    lead: 'İtalya’da mimarlık toplam 5 yıl sürer: ya 3 yıllık lisans ve 2 yıllık yüksek lisans ya da tek aşamalı 5 yıllık bir program. Devlet üniversitelerine girişte çoğunlukla CISIA’nın ARCHED sınavı kullanılır.',
    summary: 'İtalya’da mimarlık 3 yıllık lisans (L-17) ve 2 yıllık yüksek lisans (LM-4) ya da 5 yıllık tek aşamalı programla okunur. Devlet üniversitelerinin çoğu ARCHED sınavıyla öğrenci alır ve sınav genellikle temmuz sonunda yapılır. İngilizce lisans Polimi ve Polito’da vardır; Türkiye’de çalışmak için YÖK denkliği ve Mimarlar Odası kaydı gerekir.',
    facts: [
      { label: 'Süre', value: '3+2 yıl ya da 5 yıl tek aşamalı' },
      { label: 'Eğitim dili', value: 'Çoğunlukla İtalyanca; Polimi ve Polito’da İngilizce' },
      { label: 'Giriş sınavı', value: 'ARCHED (CISIA)' },
      { label: 'Sınav dönemi', value: 'Genellikle temmuz sonu' },
      { label: 'Türkiye’de meslek', value: 'YÖK denkliği + Mimarlar Odası kaydı' },
    ],
    body: `## İtalya’da mimarlık eğitiminin yapısı

İtalya’da mimar olmak için iki yol vardır ve ikisinin sonunda da mimarlık yüksek lisans diplomasına ulaşırsınız:

- **Lisans + yüksek lisans (3+2):** 3 yıllık mimarlık bilimleri lisansı (L-17, 180 AKTS), ardından 2 yıllık mimarlık yüksek lisansı (LM-4, 120 AKTS). En yaygın yol budur.
- **Tek aşamalı 5 yıllık program (laurea magistrale a ciclo unico, LM-4):** Lisans ve yüksek lisans tek programda birleşir; arada ara diploma yoktur.

3+2 yapı daha esnektir. Üçüncü yılın sonunda elinizde bir lisans diploması olur; yüksek lisansı başka bir şehirde, başka bir okulda ya da İngilizce yapabilirsiniz. Tek aşamalı programda ise 5 yıl boyunca aynı okuldasınız; yüksek lisansa yeniden başvurma derdi yoktur, ama 3. yılda ara diploma da yoktur. İngilizce lisans seçenekleri 3+2 yapıda olduğu için İngilizce okumak isteyen öğrencinin yolu çoğu zaman budur.

İtalya’da mimarlık eğitimi atölye (laboratorio di progettazione) merkezlidir. Proje dersleri, teknik çizim, yapı statiği, restorasyon ve kent planlaması birlikte ilerler. Tarihi kentlerin içinde okumak, restorasyon ve mevcut yapıyı dönüştürme konularında İtalya’yı ayrıcalıklı kılar.

## ARCHED sınavı: ne soruluyor, ne zaman yapılıyor

ARCHED, CISIA’nın İtalyan mühendislik ve mimarlık fakülteleriyle birlikte hazırladığı mimarlık giriş sınavıdır. Polimi’nin açıklamasına göre sınav beş bölümden oluşur ve her bölümde yaklaşık 20 dakikada 10 soru vardır:

| Bölüm | İçerik |
|---|---|
| Metin anlama | Okuduğunu anlama ve yorum |
| Bilgi ve tarih | Okulda edinilen bilgi, tarih ve sanat tarihi |
| Mantık | Genel kültür ve mantıksal akıl yürütme |
| Çizim ve temsil | Plan, cephe ve aksonometri okuma |
| Matematik ve fizik | Lise düzeyinde temel konular |

Sınav genellikle temmuz sonunda yapılır. 2026’da [Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi)’da İngilizce oturum 23 Temmuz, İtalyanca oturum 24 Temmuz’daydı; kayıtlar haziran ortasından temmuz ortasına kadar alındı. Sınava, okumak istediğiniz programın dilinde girersiniz. 2027 tarihleri bahar aylarında açıklanır; kesin takvimi ilan yayımlanınca [mimarlık sınavı](/italyada-egitim/sinavlar/mimarlik-sinavi) sayfamızda paylaşıyoruz.

Ulusal bir geçme notu yoktur; her üniversite kendi kontenjanı için kendi sıralamasını yapar. Lisans girişinde portfolyo istenmez, kabul sınav sonucuna göre yapılır.

## İngilizce mimarlık programları

İngilizce mimarlık lisansı sınırlı sayıda okulda var:

- **Politecnico di Milano, Architectural Design:** Milano Leonardo, Piacenza ve Mantova kampüslerinde açılıyor ve İngilizce kanalı var. Girişte ARCHED’in İngilizce oturumu kullanılıyor; İngilizce program için İtalyanca şartı aranmıyor.
- **Politecnico di Torino, Architecture:** İtalyanca ve İngilizce okutuluyor. 2026/27’de mimarlık için 500 civarı yere karşı 1.800’ü aşkın sınav yapıldı ve AB dışından sınava giren aday sayısı belirgin biçimde arttı.

[Politecnico di Torino](/universiteler/italya/torino-politeknik-universitesi) 2026/27’ye kadar kendi sınavını (TIL) kampüste yaptı ve 2027/28’den itibaren CISIA sınavlarına geçeceğini açıkladı. Mimarlık için hangi CISIA testinin kullanılacağı 2027/28 ilanında netleşecek; geçiş sürecini [TIL – Politecnico di Torino](/italyada-egitim/sinavlar/til-politecnico-di-torino) sayfasında izliyoruz.

İtalyanca programlara başvuran AB dışı öğrencilerden İtalyanca belgesi istenir; Polimi’de bu, B2 düzeyinde sertifika ya da CISIA’nın uzaktan yaptığı dil sınavıyla karşılanabiliyor. Yüksek lisans düzeyinde ise İngilizce mimarlık programı çok daha fazladır ve başvuru portfolyoyla yapılır.

## Mimarlık okuyabileceğiniz üniversiteler

- **Politecnico di Milano ve Politecnico di Torino:** Türk öğrencilerin en çok baktığı iki okul; İngilizce lisans seçeneği yalnızca bu ikisinde öne çıkıyor.
- **[Venedik IUAV Üniversitesi](/universiteler/italya/venedik-iuav-universitesi):** Mimarlık, kent planlaması ve tasarıma odaklanmış bir devlet üniversitesi; Venedik’in kendisi bir restorasyon ve kent laboratuvarı.
- **[Sapienza](/universiteler/italya/roma-sapienza-universitesi):** Roma’da hem 3 yıllık lisansı hem tek aşamalı 5 yıllık programı aynı ilanla öğrenci alıyor.
- **[Bologna Üniversitesi](/universiteler/italya/bologna-universitesi):** Tek aşamalı mimarlığı Cesena kampüsünde okutuyor.
- **[Floransa](/universiteler/italya/floransa-universitesi), [Cenova](/universiteler/italya/genova-universitesi), [Napoli Federico II](/universiteler/italya/napoli-federico-ii-universitesi) ve [Camerino](/universiteler/italya/camerino-universitesi):** Mimarlık veren köklü devlet üniversiteleri; çoğunda lisans İtalyanca.

Bu okullarda öğretim dilini ve sınav tarihini her yıl ilandan kontrol etmek gerekir; bazı üniversiteler ARCHED dışında yöntem ya da farklı tarih kullanabilir.

## Mimarlık yüksek lisansı: Türkiye’de lisansı bitirenler için

Türkiye’de mimarlık lisansını bitiren biri için İtalya’daki 2 yıllık laurea magistrale (LM-4) çok daha geniş bir seçenek sunar. Politecnico di Milano’nun Architecture and Urban Design, Building and Architectural Engineering ya da Sustainable Architecture and Landscape Design gibi programları, Polito’nun Architecture for Sustainability ve Architecture Construction City programları İngilizcedir. Sapienza, IUAV ve Floransa’da da İngilizce ya da kısmen İngilizce yüksek lisanslar bulunur.

Bu düzeyde kabul sınavla değil, dosyayla yapılır. Değerlendirmede genellikle şunlara bakılır:

- Lisans not ortalaması ve ders içerikleri (proje, yapı, tarih ve teknik dersler)
- Portfolyo: seçilmiş 4–6 projenin süreçle birlikte anlatıldığı, okunaklı bir dosya
- Motivasyon mektubu ve İngilizce belgesi (çoğunlukla B2)

Türkiye’deki 4 yıllık lisans ile İtalya’daki 3 yıllık lisans arasındaki kredi farkı genellikle avantaj sağlar, ama her program eksik dersleri ayrıca inceler. Portfolyo hazırlığına başvurudan en az birkaç ay önce başlamak gerekir.

## Başvuru şartları ve takvim

1. 12 yıllık eğitimi tamamlamış olmak; lise diplomasının [CIMEA ya da DoV](/bilgi-bankasi/cimea-dov-nedir) ile belgelenmesi.
2. Programın dilinde dil belgesi: İngilizce için çoğunlukla B2, İtalyanca için B2 civarı.
3. Vize gereken öğrenciler için bahar aylarında [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru).
4. Haziran–temmuz arasında ARCHED kaydı ve temmuz sonunda sınav.

Sınav yazın, vize başvurusu ise sıralama yayımlandıktan sonra yapıldığı için takvim sıkışıktır. Belgeleri bahardan hazırlamak bu yüzden önemli; sürecin tamamı [başvuru süreci](/italyada-egitim/basvuru-sureci) sayfasında.

## İtalya’da mimarlık ücretleri

Devlet üniversitelerinde yıllık katkı payı ailenin gelir ve varlık durumuna (ISEE ya da ISEE parificato) göre hesaplanır. Politecnico’larda üst dilim yaklaşık 4.000 € civarındadır; düşük gelirde rakam belirgin biçimde düşer. Bazı üniversiteler AB dışı öğrencilere ülkeye göre sabit ücret uygular. Mimarlık öğrencisinin bütçesine maket malzemesi, baskı ve yazılım giderlerini de eklemek gerekir. Gelir düzeyi uygun öğrenciler bölgesel burslara başvurabilir: [DSU bursu ve ISEE](/bilgi-bankasi/italya-dsu-bursu-isee).

## Türkiye’de denklik ve Mimarlar Odası kaydı

İtalya’dan alınan mimarlık diploması Türkiye’de YÖK [denkliğiyle](/bilgi-bankasi/yok-denkligi) tanınır. Mayıs 2024 düzenlemesiyle YKS başarı sırası şartı tıp, diş hekimliği, eczacılık ve hukuk için getirildi; mimarlık bu listede yer almadı. Kayıt yılınızda yönetmeliğin güncel metnine yeniden bakmak gerekir.

Türkiye’de mimar olarak çalışmak için TMMOB Mimarlar Odası’na kayıt gerekir ve bu kayıt denklik belgesine dayanır. YÖK denklik incelemesinde programın içeriğine ve süresine bakar. Bu yüzden 3 yıllık lisansta durmak yerine 5 yılı tamamlamak, Türkiye’ye dönmeyi düşünen öğrenci için daha güvenli bir plandır. İtalya’da mesleki unvan için ayrıca devlet yeterlik sınavı (esame di Stato) ve İtalyan mimarlar odasına kayıt gerekir.

## Mezuniyet sonrası kariyer

İtalya’da mimarlık mezunları tasarım ofislerinde, restorasyon projelerinde, kentsel dönüşüm ve iç mekân alanlarında çalışır. Milano’daki büyük ofisler ve tasarım şirketleri uluslararası ekiplerle çalıştığı için yüksek lisans sırasında yapılan stajlar ilk iş için önemli bir kapıdır. Portfolyonuzu güçlendirmek için [tasarım portfolyosu](/italyada-egitim/rehber/tasarim-portfolyosu) rehberine, iç mekâna daha yakınsanız [iç mimarlık](/italyada-egitim/bolumler/ic-mimarlik) sayfamıza bakabilirsiniz.`,
    unis: ['milano-politeknik-universitesi', 'torino-politeknik-universitesi', 'venedik-iuav-universitesi', 'roma-sapienza-universitesi', 'bologna-universitesi', 'floransa-universitesi', 'genova-universitesi', 'napoli-federico-ii-universitesi', 'camerino-universitesi'],
    related: ['/italyada-egitim/sinavlar/mimarlik-sinavi', '/italyada-egitim/sinavlar/til-politecnico-di-torino', '/italyada-egitim/bolumler/ic-mimarlik', '/italyada-egitim/rehber/tasarim-portfolyosu', '/bilgi-bankasi/yok-denkligi'],
    faqs: [
      { q: 'İtalya’da mimarlık kaç yıl sürer?', a: 'Toplam 5 yıl. Ya 3 yıllık lisans ve 2 yıllık yüksek lisans okursunuz ya da tek aşamalı 5 yıllık bir programa girersiniz. İki yolun sonunda da mimarlık yüksek lisans diploması alınır.' },
      { q: 'İtalya’da mimarlık için hangi sınava girilir?', a: 'Devlet üniversitelerinin çoğu CISIA’nın ARCHED sınavını kullanır: beş bölüm, her bölümde 10 soru. Metin anlama, tarih ve sanat tarihi, mantık, çizim okuma ile matematik ve fizik sorulur. Politecnico di Torino 2027/28’den itibaren CISIA sınavlarına geçiyor.' },
      { q: 'ARCHED sınavı ne zaman yapılıyor?', a: 'Genellikle temmuz sonunda. 2026’da Polimi’de İngilizce oturum 23 Temmuz’da, İtalyanca oturum 24 Temmuz’da yapıldı ve kayıtlar haziran ortasında açıldı. 2027 tarihleri bahar aylarında açıklanır.' },
      { q: 'İtalya’da İngilizce mimarlık okunabilir mi?', a: 'Evet, ama seçenek az. Lisans düzeyinde Politecnico di Milano’nun Architectural Design programında ve Politecnico di Torino’nun Architecture programında İngilizce kanal var. Yüksek lisansta İngilizce seçenek çok daha fazla.' },
      { q: 'Mimarlık başvurusunda portfolyo gerekir mi?', a: 'ARCHED ile öğrenci alan lisans programlarında kabul sınav sonucuna göre yapılır, portfolyo istenmez. Yüksek lisans başvurularında ise portfolyo temel belgelerden biridir.' },
      { q: 'İtalya’dan aldığım mimarlık diplomasıyla Türkiye’de çalışabilir miyim?', a: 'Önce YÖK’ten denklik, ardından Mimarlar Odası kaydı gerekir. 2024’teki YKS sıralama şartı mimarlığı kapsamadı, ancak kayıt yılınızda güncel yönetmeliği kontrol etmek gerekir. Türkiye’ye dönmeyi düşünüyorsanız 5 yılı tamamlamak daha güvenlidir.' },
      { q: 'İtalya’da mimarlık okumanın ücreti ne kadar?', a: 'Devlet üniversitelerinde katkı payı aile gelirine göre hesaplanır; Politecnico’larda üst dilim yaklaşık 4.000 € civarındadır. Bunun üzerine maket, baskı ve yazılım giderleri eklenir.' },
    ],
    updated: '2026-12-02',
  },

  // ───────────────────────────── İç mimarlık
  {
    kind: 'bolum',
    slug: 'ic-mimarlik',
    title: 'İtalya’da İç Mimarlık Okumak',
    seoTitle: 'İtalya’da İç Mimarlık: Üniversite mi Tasarım Okulu mu?',
    description: 'İtalya’da iç mimarlık Polimi’de Interior Design lisansı ya da Marangoni, IED, NABA gibi okullarda okunur. Diploma türü, dil, TOLD, ücret ve denklik.',
    lead: 'İtalya’da iç mimarlık iki yoldan okunur: devlet üniversitesinde 3 yıllık interior design lisansı ya da özel tasarım okullarında akademik diploma. İki diplomanın Türkiye’deki karşılığı aynı değildir.',
    summary: 'İtalya’da iç mimarlık genellikle 3 yıllık "interior design" programı olarak okunur. Politecnico di Milano’da İtalyanca lisans TOLD sınavıyla, Istituto Marangoni, IED ve NABA gibi okullarda İngilizce programlar dosya ve görüşmeyle öğrenci alır. Özel okullarda MUR onaylı Diploma Accademico ile okulun kendi sertifikasını ayırt etmek gerekir.',
    facts: [
      { label: 'Süre', value: '3 yıl (180 AKTS) + isteğe bağlı master' },
      { label: 'Kurum türü', value: 'Politecnico · AFAM tasarım okulu' },
      { label: 'Eğitim dili', value: 'Polimi’de İtalyanca · özel okullarda İngilizce' },
      { label: 'Giriş', value: 'Polimi: TOLD · özel okullar: dosya ve görüşme' },
      { label: 'Özel okul ücreti', value: 'Yaklaşık 17.000–25.000 €/yıl' },
    ],
    body: `## İtalya’da iç mimarlık nasıl okunur?

Türkiye’de iç mimarlık çoğunlukla 4 yıllık bir lisanstır ve mimarlık ya da güzel sanatlar fakültesinde yer alır. İtalya’da karşılığı genellikle "interior design" adıyla okunan 3 yıllık bir tasarım programıdır. [Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi)’da bile bu program mimarlık okulunda değil, tasarım okulunda yer alır.

Programı iki tür kurum verir:

- **Üniversiteler:** Politecnico di Milano başta olmak üzere bazı devlet üniversiteleri 3 yıllık laurea verir.
- **AFAM tasarım okulları:** AFAM (Alta Formazione Artistica, Musicale e Coreutica), sanat, müzik ve tasarım eğitimini kapsayan, üniversitelerden ayrı ama Üniversite ve Araştırma Bakanlığı’na (MUR) bağlı yükseköğretim koludur. MUR’un yetkilendirdiği programlar Diploma Accademico di I livello (birinci düzey akademik diploma, 180 AKTS) verir.

İki yolun sonunda da 180 AKTS’lik bir diploma alırsınız. Fark, diplomanın adında, kurumun türünde ve başka ülkelerde nasıl değerlendirildiğindedir. Bu sayfanın asıl amacı bu farkı açıkça göstermek.

## MUR onaylı diploma mı, okul sertifikası mı?

Özel tasarım okullarında en sık yapılan hata, programın sonunda hangi belgenin verileceğini sormadan kayıt olmaktır. Aynı okul hem bakanlık onaylı akademik diploma hem de kendi sertifikasını veren programlar açabilir:

| Belge | Ne demek? | Akademik derece mi? |
|---|---|---|
| Diploma Accademico di I livello | MUR yetkili program, 180 AKTS | Evet, lisans düzeyi |
| Diploma Accademico di II livello | MUR yetkili yüksek lisans düzeyi, 120 AKTS | Evet |
| Okulun kendi diploması ("Diploma IED", "Diploma Programme" vb.) | Kurum sertifikası | Hayır |
| Kısa kurs ve yaz programı sertifikası | Katılım belgesi | Hayır |

MUR yetkisi kurumun tamamına değil, programa ve kampüse verilir. Başvurmadan önce program sayfasında "Diploma Accademico di primo livello" ya da "First Level Academic Diploma" ifadesini arayın ve okuldan yazılı teyit isteyin. İtalyan mevzuatı birinci düzey akademik diplomayı belirli bir üniversite lisans sınıfına eşdeğer sayar; ancak bu eşdeğerlik yasada özellikle kamu sınavlarına katılım için tanımlanmıştır.

## Politecnico di Milano: Interior Design lisansı

Polimi’nin Design degli Interni lisansı Milano Bovisa kampüsünde ve İtalyanca okutulur; İngilizce kanalı yoktur. Ücret aile gelirine göre hesaplandığı için özel okullara göre çok daha düşüktür, ama İtalyanca şarttır.

Giriş, Polimi’nin tasarım programları için yaptığı **TOLD** sınavıyla olur. Sınav bilgisayarda, yüz yüze yapılır; genel kültür, geometri ve temsil, tasarım ve sanat tarihi, mantık ve metin anlama bölümlerine ek olarak bir İngilizce bölümü vardır. Yanlış cevap eksi puan getirir. 2026 girişinde mart–mayıs arasında iki kayıt dönemi vardı ve iyi olan sonuç sayılıyordu. AB dışı öğrenciler, lise diploması İtalyanca değilse B2 düzeyinde İtalyanca belgesi sunar.

İngilizce okumak isteyen öğrenci için Polimi’de yol yüksek lisansta açılır; Interior and Spatial Design gibi programlar İngilizcedir ve portfolyoyla başvurulur.

## Özel tasarım okulları

İngilizce eğitim ve atölye ağırlıklı yaklaşım, özel okulları Türk öğrenciler için çekici kılar:

- **[Istituto Marangoni](/universiteler/italya/istituto-marangoni):** Milano’daki tasarım okulunda 3 yıllık Interior Design programının AFAM onaylı bir sürümü var. Akreditasyon kampüse ve kursa göre ayrı ayrı listelenir.
- **[IED – Istituto Europeo di Design](/universiteler/italya/ied-istituto-europeo-di-design):** 3 yıllık, 180 AKTS’lik Interior Design akademik diploması Floransa, Milano, Roma, Torino ve Cagliari gibi kampüslerde açılıyor. IED, ayrıca verdiği "Diploma IED"nin devletçe tanınan bir diploma olmadığını açıkça belirtiyor.
- **[NABA](/universiteler/italya/naba-universitesi):** Milano ve Roma’da tasarım lisansları MUR tanınan birinci düzey akademik diploma veriyor; iç mekân alanındaki seçenekleri her yıl güncel listeden kontrol etmek gerekir.
- **[FIDI – Florence Institute of Design](/universiteler/italya/fidi-florence-institute-of-design):** Floransa’da İngilizce interior design lisansı Goldsmiths, University of London ile ortak düzenleniyor; derece İngiliz üniversitesinin adını taşıyor.
- **[Domus Academy](/universiteler/italya/domus-academy) ve [Scuola Politecnica di Design](/universiteler/italya/scuola-politecnica-di-design):** Milano’da iç mimarlık ve mekân tasarımında daha çok master düzeyinde öne çıkıyor; Türkiye’de lisansı bitirenler için uygun.

## Yüksek lisans ve master seçenekleri

Türkiye’de iç mimarlık ya da mimarlık lisansını bitirmiş biri için İtalya’daki yol çoğu zaman lisans değil, yüksek lisans düzeyidir. Burada üç tür programla karşılaşırsınız:

- **Laurea magistrale:** Polimi’nin İngilizce Interior and Spatial Design programı gibi 2 yıllık, 120 AKTS’lik üniversite yüksek lisansı. Başvuru portfolyo ve dosyayla yapılır, ücret gelire göre hesaplanır.
- **Diploma Accademico di II livello:** AFAM okullarının MUR onaylı 2 yıllık yüksek lisans düzeyindeki diploması.
- **Akademik master ya da okul masterı:** Domus Academy ve Scuola Politecnica di Design gibi okullarda 1 yıllık, yoğun ve sektör projelerine dayalı programlar. Bazıları 60 AKTS’lik akademik master, bazıları okulun kendi belgesidir; fark burada da önemlidir.

Kısa ve uygulamaya dönük bir yıl isteyen öğrenci için 1 yıllık master, akademik kariyer ya da ileride doktora düşünen öğrenci için 2 yıllık laurea magistrale daha uygundur. Derece türlerinin karşılaştırması için [yüksek lisans derece türleri](/italyada-egitim/rehber/yuksek-lisans-derece-turleri) rehberine bakabilirsiniz.

## İç mimarlık ücretleri

Özel tasarım okullarında AB dışı öğrenci için yıllık ücret programa ve kampüse göre genellikle yaklaşık 17.000 € ile 25.000 € arasındadır; NABA 2026/27’de AB dışı lisans öğrencisi için yaklaşık 22.000 € açıkladı. Bu rakama başvuru ve kayıt ücretleri, malzeme ve bitirme projesi giderleri eklenebilir. Polimi gibi devlet üniversitelerinde ise katkı payı gelire göre hesaplanır ve üst dilim yaklaşık 4.000 € civarındadır. Kesin rakamı her yıl okuldan güncel olarak alıyoruz; genel tablo için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) sayfasına bakabilirsiniz.

## Portfolyo ve başvuru

Polimi’de lisans girişi tamamen TOLD puanına dayanır. Özel okullar ise not ortalamasının yanında motivasyon mektubu, portfolyo ve görüşmeye bakar. Lise öğrencisinden beklenen, profesyonel bir dosya değil; çizim, maket, fotoğraf ve eskizlerle düşünme biçiminizi gösteren 10–20 çalışmadır. Dosyayı nasıl kuracağınızı [tasarım portfolyosu](/italyada-egitim/rehber/tasarim-portfolyosu) rehberinde anlattık. İngilizce programlar için genellikle B2 düzeyinde [IELTS](/bilgi-bankasi/ielts) ya da eşdeğeri istenir.

## Türkiye’de denklik ve meslek icrası

Diploma denkliğini YÖK verir ve inceleme kurumun türüne, programın süresine ve içeriğine bakar. Polimi’nin laurea’sı olağan [denklik](/bilgi-bankasi/yok-denkligi) sürecine girer. Tek alanda eğitim veren AFAM okullarının akademik diplomalarının YÖK’te nasıl sonuçlandığına dair genel bir resmi açıklama bulamadık; okulun kendi sertifikası ise lisans diploması yerine geçmez.

Türkiye’deki iç mimarlık programlarının 4 yıllık olması, 3 yıllık bir İtalyan diplomasının nasıl değerlendirileceği sorusunu da gündeme getirir. İç mimar unvanıyla çalışmak ve TMMOB İçmimarlar Odası’na kaydolmak sizin için önemliyse, okulu seçmeden önce bu soruyu netleştirmek ve gerekirse yüksek lisansla tamamlamak daha güvenlidir. Kariyerini İtalya’da ya da uluslararası bir ofiste kuracak öğrenci için ise portfolyo ve staj deneyimi çoğu zaman diplomanın adından daha belirleyicidir.

## Hangi yol size uygun?

Üç soru kararı büyük ölçüde netleştirir: İtalyanca öğrenmeye hazır mısınız, yıllık bütçeniz ne kadar ve mezuniyetten sonra nerede çalışmayı düşünüyorsunuz? İtalyanca ve düşük ücret Polimi’yi, İngilizce ve atölye yoğunluğu özel okulları öne çıkarır. Yapı ve taşıyıcı sisteme daha çok ilgi duyuyorsanız [mimarlık](/italyada-egitim/bolumler/mimarlik), moda ve ürün tasarımına yakınsanız [moda ve tasarım](/italyada-egitim/bolumler/moda-ve-tasarim) sayfamız işinize yarar.`,
    unis: ['milano-politeknik-universitesi', 'istituto-marangoni', 'ied-istituto-europeo-di-design', 'naba-universitesi', 'fidi-florence-institute-of-design', 'domus-academy', 'scuola-politecnica-di-design'],
    related: ['/italyada-egitim/rehber/tasarim-portfolyosu', '/italyada-egitim/bolumler/mimarlik', '/italyada-egitim/bolumler/moda-ve-tasarim', '/fiyatlar/italya-universite-fiyatlari', '/bilgi-bankasi/yok-denkligi'],
    faqs: [
      { q: 'İtalya’da iç mimarlık kaç yıl sürer?', a: 'Lisans ya da birinci düzey akademik diploma 3 yıl ve 180 AKTS’dir. Ardından isteğe bağlı olarak 1–2 yıllık yüksek lisans ya da master yapılabilir.' },
      { q: 'İtalya’da İngilizce iç mimarlık okunabilir mi?', a: 'Özel tasarım okullarında evet: Istituto Marangoni, IED ve FIDI’nin İngilizce programları var. Politecnico di Milano’nun lisansı ise İtalyanca; Polimi’de İngilizce seçenek yüksek lisanstadır.' },
      { q: 'AFAM nedir, Diploma Accademico ne demek?', a: 'AFAM, İtalya’da sanat, müzik ve tasarım eğitimi veren, bakanlığa bağlı ayrı bir yükseköğretim koludur. MUR yetkili programlar Diploma Accademico di I livello verir; bu, lisans düzeyinde 180 AKTS’lik akademik bir derecedir.' },
      { q: 'Özel okulun kendi diploması ile akademik diploma aynı mı?', a: 'Hayır. "Diploma IED" ya da "Diploma Programme" gibi okul sertifikaları akademik derece değildir ve denklik başvurusunda lisans diploması yerine geçmez. Program sayfasında Diploma Accademico ibaresini arayın ve yazılı teyit isteyin.' },
      { q: 'Polimi iç mimarlık sınavı nasıl?', a: 'Polimi tasarım programlarına TOLD sınavıyla öğrenci alır. Sınav yüz yüze ve bilgisayarda yapılır; genel kültür, geometri ve temsil, tasarım tarihi, mantık, metin anlama ve İngilizce bölümleri vardır. Kayıt dönemleri genellikle bahar aylarındadır.' },
      { q: 'İtalya’da iç mimarlık okumak ne kadar tutar?', a: 'Özel tasarım okullarında AB dışı öğrenci için yıllık ücret genellikle yaklaşık 17.000–25.000 € arasındadır. Polimi’de ise katkı payı aile gelirine göre hesaplanır ve çok daha düşüktür.' },
      { q: 'İtalya’dan aldığım iç mimarlık diplomasıyla Türkiye’de iç mimar olabilir miyim?', a: 'Bu, diplomanın türüne ve YÖK’ün incelemesine bağlıdır. Türkiye’deki programlar 4 yıllık olduğu için 3 yıllık diplomanın değerlendirilmesi ayrıca sorulmalı. İç mimar olarak çalışmak istiyorsanız okulu seçmeden önce bunu netleştirmek gerekir.' },
    ],
    updated: '2026-12-02',
  },

  // ───────────────────────────── Moda ve tasarım
  {
    kind: 'bolum',
    slug: 'moda-ve-tasarim',
    title: 'İtalya’da Moda ve Tasarım Okumak',
    seoTitle: 'İtalya’da Moda Tasarımı Okumak: Okullar ve Ücretler',
    description: 'Milano ve Floransa’da moda ve tasarım okulları: Marangoni, NABA, IED, Polimi. MUR onaylı diploma farkı, portfolyo, ücretler 2027 ve Türkiye’de denklik.',
    lead: 'İtalya’da moda ve tasarım iki tür kurumda okunur: devlet üniversiteleri ve bakanlık yetkisiyle akademik diploma veren özel okullar. Seçimden önce alacağınız diplomanın türünü bilmek gerekir.',
    summary: 'İtalya’da moda ve tasarım lisansı 3 yıl ve 180 AKTS’dir. Politecnico di Milano’da İtalyanca programlar TOLD sınavıyla, Istituto Marangoni, NABA, IED ve Accademia Italiana gibi özel okullarda İngilizce programlar portfolyo ve görüşmeyle öğrenci alır. Özel okullarda yıllık ücret çoğunlukla 17.000–25.000 € aralığındadır.',
    facts: [
      { label: 'Süre', value: 'Lisans 3 yıl · master 1–2 yıl' },
      { label: 'Diploma', value: 'Laurea ya da AFAM Diploma Accademico' },
      { label: 'Eğitim dili', value: 'Özel okullarda İngilizce · Polimi’de İtalyanca' },
      { label: 'Giriş', value: 'Portfolyo ve görüşme · Polimi’de TOLD' },
      { label: 'Özel okul ücreti', value: 'Yaklaşık 17.000–25.000 €/yıl' },
    ],
    body: `## İtalya’da moda ve tasarım eğitimi nasıl işler?

Milano ve Floransa, moda, ürün ve iletişim tasarımı eğitiminin Avrupa’daki merkezleri arasında. Ancak okul tanıtımları birbirine çok benzer: defileler, markalarla projeler, şehir manzaraları. Asıl fark vitrinde değil, programın sonunda verilen belgededir. İtalya’da bu alanda dört tür belgeyle karşılaşırsınız:

- **Üniversite lisansı (laurea):** Devlet ya da özel üniversitenin verdiği 3 yıllık derece. En bilinen örnek [Politecnico di Milano](/universiteler/italya/milano-politeknik-universitesi)’nun tasarım okulu.
- **AFAM akademik diploması:** Sanat ve tasarım eğitimi İtalya’da AFAM adlı ayrı bir yükseköğretim kolunda düzenlenir. MUR’un yetkilendirdiği özel okullar birinci düzey (lisans, 180 AKTS) ve ikinci düzey (yüksek lisans, 120 AKTS) Diploma Accademico verebilir.
- **Yabancı üniversiteyle ortak derece:** Dersler İtalya’da verilir, derece İngiltere’deki bir üniversitenin adıyla düzenlenir.
- **Okulun kendi diploması ve kısa kurslar:** Akademik derece değildir; mesleki eğitim belgesidir.

MUR yetkisi kurumun tamamına değil programlara ve kampüslere verilir. Bu yüzden "okul tanınıyor" bilgisi yetmez; seçtiğiniz programın sayfasında "Diploma Accademico di I livello" ibaresini aramak gerekir.

## Özel moda ve tasarım okulları

Milano, Roma ve Floransa’daki özel okulların programları ve diploma türleri birbirinden farklıdır:

- **[Istituto Marangoni](/universiteler/italya/istituto-marangoni):** Milano’daki moda ve tasarım okullarında ve Floransa’da AFAM akreditasyonlu kurslar var; moda tasarımı, moda işletmesi ve stil danışmanlığı öne çıkar. Akreditasyon kampüse ve kursa göre listelenir.
- **[NABA](/universiteler/italya/naba-universitesi):** Milano ve Roma’da moda tasarımı, grafik, ürün ve medya tasarımı lisansları MUR tanınan birinci düzey akademik diploma veriyor. Okulun "Diploma Programme" adlı ayrı bir sertifika yolu da var; ikisi aynı şey değil.
- **[IED – Istituto Europeo di Design](/universiteler/italya/ied-istituto-europeo-di-design):** Milano, Roma, Floransa, Torino, Venedik ve Cagliari gibi şehirlerde 3 yıllık akademik diploma programları; moda, görsel iletişim, ürün ve iç mekân tasarımı.
- **[Accademia Italiana](/universiteler/italya/accademia-italiana-floransa):** Floransa’da sanat, moda ve tasarım enstitüsü; moda, fotoğraf ve iç mekân programları.
- **[FIDI](/universiteler/italya/fidi-florence-institute-of-design):** Floransa’da grafik ve iç mekân lisansları Goldsmiths, University of London ile ortak düzenleniyor ve İngilizce.
- **[Domus Academy](/universiteler/italya/domus-academy):** Milano’da lisansüstü düzeyde çalışır; bir yıllık akademik master (60 AKTS) ve iki yıllık Master of Arts (120 AKTS) programları var.
- **[Scuola Politecnica di Design](/universiteler/italya/scuola-politecnica-di-design):** Milano’da ürün, görsel ve iç mekân tasarımında master programlarıyla bilinir.

## Devlet üniversitesinde tasarım: Polimi ve IUAV

Politecnico di Milano’nun tasarım okulu Bovisa kampüsünde ürün, iç mekân, iletişim ve moda tasarımı lisanslarını İtalyanca açar; İngilizce lisans seçeneği oldukça sınırlıdır. Giriş **TOLD** (Test del Design) sınavıyla yapılır: geometri ve temsil, tasarım ve sanat tarihi, mantık, metin anlama ve genel kültür bölümlerinin yanında bir İngilizce bölümü vardır; yanlış cevap eksi puan getirir. Kayıt dönemleri genellikle bahar aylarındadır. İtalyanca programlar için, lise diploması İtalyanca değilse B2 düzeyinde İtalyanca belgesi istenir.

İngilizce yol yüksek lisansta açılır: Polimi’nin Design for the Fashion System yüksek lisansı İngilizcedir. Türkiye’de tasarım lisansını bitirip yüksek lisans için Polimi’yi hedeflemek bu yüzden sık konuşulan bir plan.

[Venedik IUAV Üniversitesi](/universiteler/italya/venedik-iuav-universitesi) de moda ve görsel sanatlar alanında programları olan bir devlet üniversitesidir; ücret gelire göre hesaplanır, programların çoğu İtalyancadır.

## Hangi alan: tasarım, işletme, iletişim?

"Moda okumak" tek bir bölüm değildir. Okulların program listelerinde en sık karşılaşacağınız alanlar şunlardır:

- **Moda tasarımı:** Koleksiyon geliştirme, kalıp, dikim, kumaş ve malzeme bilgisi; çizim becerisi önemlidir.
- **Moda işletmesi ve pazarlama:** Marka yönetimi, perakende, satın alma ve lüks sektör ekonomisi; çizim gerektirmez, sayısal yönü güçlüdür.
- **Moda iletişimi ve stil danışmanlığı:** Editoryal içerik, fotoğraf, styling, dijital medya ve halkla ilişkiler.
- **Ürün, grafik ve iç mekân tasarımı:** Aynı okulların tasarım bölümlerinde, moda dışındaki yaratıcı alanlar.

Lisede çizim ve el becerisi geliştirmiş öğrenci için moda tasarımı, sayısal derslere ve iş dünyasına yakın öğrenci için moda işletmesi daha doğal bir başlangıçtır. Başvuru dosyası da buna göre değişir: işletme programları portfolyo yerine çoğu zaman motivasyon mektubu ve görüşmeye ağırlık verir.

## Moda ve tasarım ücretleri 2027

| Kurum türü | Yıllık ücret (AB dışı, yaklaşık) | Not |
|---|---|---|
| Özel tasarım okulu, lisans | 17.000–25.000 € | Programa ve kampüse göre |
| NABA, lisans (2026/27) | Yaklaşık 22.000 € | Bölge vergisi dahil |
| Özel okul, master | 18.000–30.000 € | Süre 1–2 yıl |
| Polimi ya da IUAV | Gelire göre, en fazla yaklaşık 4.000 € | ISEE ya da ISEE parificato |

Özel okullarda yıllık ücrete başvuru ücreti, kayıt depozitosu, malzeme ve bitirme projesi giderleri eklenebilir; bu kalemleri yazılı olarak sormak gerekir. Okulların kendi burs yarışmaları vardır ve koşullar her yıl yeniden açıklanır. Genel fiyat tablosu için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) ve [İtalya’da burslu üniversite](/blog/italyada-burslu-universite) yazısına bakabilirsiniz.

## Portfolyo, motivasyon ve görüşme

Özel okullar not ortalamasının yanında motivasyon mektubu, portfolyo ve görüşmeye bakar. Lisansa başvuran bir lise öğrencisinden beklenen, kusursuz bitmiş işler değil; fikrin nasıl geliştiğini gösteren eskizler, kumaş ve malzeme denemeleri, fotoğraf ve çizimlerdir. Master başvurusunda ise portfolyo profesyonel düzeye yaklaşmalıdır. Dosyanın kurgusu için [tasarım portfolyosu](/italyada-egitim/rehber/tasarim-portfolyosu), mektup için [motivasyon mektubu nasıl yazılır](/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir) sayfalarına göz atın. İngilizce programlarda genellikle B2 düzeyinde dil belgesi istenir; bazı okullar kendi dil görüşmesini yapar.

Polimi’de ise portfolyo değil sınav belirleyicidir; sıralama TOLD puanına göre yapılır.

## Okul seçerken yazılı olarak sorulacaklar

1. Bu program sonunda hangi belge veriliyor: birinci düzey akademik diploma mı, ortak derece mi, okulun kendi diploması mı?
2. Program MUR yetkisi kapsamındaysa, bunu gösteren karar ya da akreditasyon sayfası hangisi?
3. Eğitim baştan sona İngilizce mi?
4. Yıllık ücrete neler dahil; bölge vergisi, malzeme ve bitirme projesi ayrı mı?
5. Staj zorunlu mu, okul staj bulmaya nasıl yardım ediyor?
6. Aynı programın başka kampüste verilen sürümü aynı diplomayı veriyor mu?

Öğrencilerimiz adına bu soruları okullara biz soruyor, yanıtları başvurudan önce birlikte okuyoruz.

## Türkiye’de denklik

YÖK, yurt dışındaki bir kurumu değerlendirirken önce o kurumun kendi ülkesinde derece vermeye yetkili olup olmadığına bakar. AFAM sisteminde akademik diploma veren okullar bu yetkiyi MUR’dan alır ve krediler AKTS ile uyumludur. Bununla birlikte tek alanda eğitim veren sanat ve tasarım okullarının akademik diplomalarının YÖK’te nasıl sonuçlandığına dair genel bir resmi açıklama bulamadık. Okulun kendi diploması ve kısa kurslar akademik derece olmadığı için [denklik](/bilgi-bankasi/yok-denkligi) başvurusunda lisans diploması yerine geçmez; ortak derecede değerlendirme ortak üniversite üzerinden yapılır. Diplomayı Türkiye’de kullanmayı planlıyorsanız, kayıttan önce programın diploma türünü birlikte kontrol edelim.

## Kariyer: moda sektörüne giriş

Moda ve tasarımda işe giriş çoğu zaman staj üzerinden olur. Milano’daki markalar, showroom’lar ve tasarım stüdyoları, okulların staj ağları sayesinde öğrencilere ilk deneyimi sunar. Mezuniyet sonrası oturum ve iş arama süreci için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer), şehirde yaşam için [Milano’da öğrenci olmak](/italyada-egitim/rehber/milanoda-ogrenci-olmak) rehberlerine bakabilirsiniz. Serbest sanat pratiğine daha yakınsanız [güzel sanatlar](/italyada-egitim/bolumler/guzel-sanatlar) sayfamız size daha uygun olabilir.`,
    unis: ['istituto-marangoni', 'naba-universitesi', 'ied-istituto-europeo-di-design', 'accademia-italiana-floransa', 'fidi-florence-institute-of-design', 'domus-academy', 'scuola-politecnica-di-design', 'milano-politeknik-universitesi', 'venedik-iuav-universitesi'],
    related: ['/italyada-egitim/rehber/tasarim-portfolyosu', '/italyada-egitim/bolumler/ic-mimarlik', '/italyada-egitim/bolumler/guzel-sanatlar', '/italyada-egitim/rehber/milanoda-ogrenci-olmak', '/fiyatlar/italya-universite-fiyatlari'],
    faqs: [
      { q: 'İtalya’da moda tasarımı nerede okunur?', a: 'Milano’da Istituto Marangoni, NABA, IED, Domus Academy ve Scuola Politecnica di Design; Floransa’da Accademia Italiana ve FIDI öne çıkan özel okullardır. Devlet tarafında Politecnico di Milano’nun tasarım okulu moda tasarımı lisansı verir.' },
      { q: 'İtalya’da moda okulları ne kadar?', a: 'Özel okullarda AB dışı öğrenci için yıllık ücret çoğunlukla yaklaşık 17.000–25.000 € arasındadır; örneğin NABA 2026/27 lisans ücretini yaklaşık 22.000 € olarak açıkladı. Devlet üniversitelerinde ücret aile gelirine göre hesaplanır ve çok daha düşüktür.' },
      { q: 'Moda okullarına başvururken portfolyo gerekir mi?', a: 'Özel okulların çoğu başvuru dosyasında portfolyo, motivasyon mektubu ve görüşme ister; kapsamı programa ve düzeye göre değişir. Politecnico di Milano’da ise giriş TOLD sınavıyla yapılır.' },
      { q: 'Özel moda okullarının diploması geçerli mi?', a: 'MUR yetkili programların verdiği birinci düzey akademik diploma İtalya’da lisans düzeyine karşılık gelir. Okulun kendi diploması ve kısa kurslar ise akademik derece değildir. Bu yüzden program sayfasında diploma türünü kontrol etmek gerekir.' },
      { q: 'İtalya’da moda tasarımı İngilizce okunabilir mi?', a: 'Özel okulların uluslararası programları çoğunlukla İngilizcedir. Politecnico di Milano’nun moda tasarımı lisansı ise İtalyancadır ve B2 düzeyinde İtalyanca belgesi ister; İngilizce seçenek yüksek lisansta açılır.' },
      { q: 'Moda ve tasarım diploması Türkiye’de denk sayılır mı?', a: 'YÖK kurumun kendi ülkesinde derece vermeye yetkili olup olmadığına ve programın içeriğine bakar. Tek alanlı sanat ve tasarım okullarının akademik diplomaları için kayıttan önce diploma türünü ve YÖK’ün kurum tanıma durumunu kontrol etmenizi öneriyoruz.' },
    ],
    updated: '2026-12-02',
  },

  // ───────────────────────────── Güzel sanatlar
  {
    kind: 'bolum',
    slug: 'guzel-sanatlar',
    title: 'İtalya’da Güzel Sanatlar Okumak',
    seoTitle: 'İtalya’da Güzel Sanatlar: Akademiler ve Giriş Sınavı',
    description: 'İtalya’da resim, heykel, grafik ve sinema güzel sanatlar akademilerinde okunur. Brera, RUFA, NABA, Accademia Italiana; giriş sınavı, dil, ücret ve diploma.',
    lead: 'İtalya’da resim, heykel ya da grafik okumak isteyen öğrenci üniversiteye değil, güzel sanatlar akademisine başvurur. Akademiler AFAM denen ayrı bir yükseköğretim kolunda yer alır.',
    summary: 'İtalya’da güzel sanatlar eğitimi AFAM sistemindeki akademilerde verilir. Üç yıllık Diploma Accademico di I livello (180 AKTS) lisans düzeyine, iki yıllık II livello yüksek lisans düzeyine karşılık gelir. Devlet akademilerinde eğitim İtalyanca ve ücret düşüktür; RUFA ve NABA gibi özel akademilerde İngilizce programlar vardır.',
    facts: [
      { label: 'Süre', value: 'I livello 3 yıl · II livello 2 yıl' },
      { label: 'Kurum türü', value: 'Güzel sanatlar akademisi (AFAM)' },
      { label: 'Eğitim dili', value: 'Devlette İtalyanca · özelde İngilizce seçenek' },
      { label: 'Giriş', value: 'Akademi sınavı, görüşme, portfolyo' },
      { label: 'Diploma', value: 'Diploma Accademico di I livello' },
    ],
    body: `## Akademi sistemi: AFAM ve Diploma Accademico

İtalya’da sanat eğitimi üniversitelerden ayrı bir kolda, AFAM (Alta Formazione Artistica, Musicale e Coreutica) çatısı altında verilir. Bu kolda devlet güzel sanatlar akademileri, müzik konservatuvarları, ISIA tasarım enstitüleri ve Roma’daki ulusal drama ve dans akademileri bulunur. Bakanlığın (MUR) yetkilendirdiği özel akademiler de devlet akademilerine denk akademik diplomalar verebilir; bu yetki dönemsel denetimle yenilenir.

Diploma yapısı üniversitelere paraleldir:

- **Diploma Accademico di I livello (triennio):** 3 yıl, 180 AKTS; lisans düzeyi.
- **Diploma Accademico di II livello (biennio):** 2 yıl, 120 AKTS; yüksek lisans düzeyi.
- **Restorasyon:** Ayrı, 5 yıllık ve tek aşamalı bir programdır.

Akademide resim, heykel, grafik sanatlar (baskı), dekorasyon, sahne tasarımı, fotoğraf, sinema ve yeni medya gibi atölyeye dayalı alanlar okunur. Sanat tarihi okumak istiyorsanız aradığınız yer akademi değil, üniversitelerin beşeri bilimler bölümleridir.

## Devlet akademileri: Brera ve diğerleri

Milano’daki [Brera Güzel Sanatlar Akademisi](/universiteler/italya/brera-guzel-sanatlar-akademisi), İtalya’nın en bilinen devlet akademilerinden biri. Birinci düzey programları üç ana bölümde toplanır:

- **Görsel sanatlar:** resim, heykel, grafik sanatlar, dekorasyon
- **Tasarım ve uygulamalı sanatlar:** sahne tasarımı, sanatta yeni teknolojiler, sinema, fotoğraf, görsel-işitsel
- **İletişim ve sanat eğitimi:** kültürel mirasın değerlendirilmesi, sanatın iletişimi ve eğitimi

Floransa, Venedik, Roma, Napoli ve Bologna’daki devlet akademileri de uzun bir geleneğe sahiptir. Devlet akademilerinde ücret gelire göre hesaplanır ve özel akademilere göre çok düşüktür, ama eğitim büyük ölçüde İtalyancadır.

Giriş, akademinin kendi sınavı ya da görüşmesiyle yapılır; yabancı öğrenciler için genellikle ayrı bir İtalyanca sınavı da vardır. Bazı akademiler bu sınavı çevrim içi bir görüşme olarak yapar, bazıları B2 belgesi olanları sınavdan muaf tutar. İtalyanca sertifikalar için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sayfasına bakabilirsiniz.

## Özel akademiler: RUFA, NABA ve Accademia Italiana

- **[RUFA – Rome University of Fine Arts](/universiteler/italya/rufa-roma-guzel-sanatlar-universitesi):** Roma’da MUR tanınan özel bir güzel sanatlar akademisi. Resim, heykel ve enstalasyon, grafik tasarım, sinema ve sürdürülebilir moda gibi programlar hem İtalyanca hem İngilizce açılıyor; fotoğraf, çizgi roman ve illüstrasyon gibi bazı programlar yalnızca İtalyanca.
- **[NABA – Nuova Accademia di Belle Arti](/universiteler/italya/naba-universitesi):** Milano ve Roma’da. Painting and Visual Arts lisansı 3 yıl ve 180 kredi; öğrenciler ilk yıldan sonra resim ya da görsel sanatlar yönünü seçiyor. İtalyanca ve İngilizce okunabiliyor.
- **[Accademia Italiana](/universiteler/italya/accademia-italiana-floransa):** Floransa’da sanat, fotoğraf, moda ve tasarım programları veren özel bir enstitü; uluslararası öğrenci oranı yüksek.

Özel akademilerin ücretleri devlet akademilerinin belirgin biçimde üzerindedir. Giriş sınavının ve başvurunun ayrı bir ücreti olabilir; bunu bütçeye eklemek gerekir.

| Kurum türü | Dil | Giriş | Yıllık ücret (yaklaşık) |
|---|---|---|---|
| Devlet akademisi (ör. Brera) | İtalyanca | Uygulama, görüşme, İtalyanca sınavı | Gelire göre, genellikle birkaç yüz € ile 2.500 € arası |
| Özel akademi (ör. RUFA, NABA) | İngilizce ve İtalyanca | Portfolyo ve görüşme | Genellikle 10.000–22.000 € |

## Portfolyo ve giriş sınavına hazırlık

Akademiler not ortalamasından çok ne ürettiğinize bakar. Giriş sınavı çoğu zaman bir uygulama (çizim, kompozisyon ya da serbest çalışma) ve görüşmeden oluşur; görüşmede portfolyonuz üzerinden konuşulur. Bitmiş işlerin yanında eskiz defterleri ve süreç çalışmaları da önemlidir, çünkü bir fikrin nasıl geliştiğini gösterirler. Dosyayı kurarken [tasarım portfolyosu](/italyada-egitim/rehber/tasarim-portfolyosu) rehberinden yararlanabilirsiniz.

İtalyanca programa başvuracaksanız dil hazırlığını portfolyo hazırlığıyla aynı anda yürütün; ikisini art arda planlamak genellikle bir yıl kaybettirir. Dil için [İtalya dil okulları](/yurtdisi-dil-okullari/italya) seçeneklerine göz atabilirsiniz.

## Lisansı Türkiye’de bitirdiyseniz: II livello

Türkiye’de güzel sanatlar fakültesini bitirmiş biri için İtalya’da ikinci düzey akademik diploma, yani iki yıllık yüksek lisans düzeyi, daha kısa bir yoldur. RUFA’nın İngilizce güzel sanatlar yüksek lisansı iki yıl ve 120 kredi; resim, heykel ve baskı resim alanlarında açılıyor. Başvuruda lisans diploması, portfolyo ve uluslararası öğrenciler için B2 düzeyinde İngilizce belgesi isteniyor. Bu düzeyde akademiler temel beceriye değil, kendi sanatsal dilinize ve çalışmak istediğiniz konuya bakar; kısa bir proje önerisiyle gelmek görüşmeyi kolaylaştırır.

## Hangi şehir, hangi akademi?

Akademi seçimi bir ölçüde şehir seçimidir; her şehrin sanat ortamı farklı bir deneyim sunar:

- **Milano:** Çağdaş sanat galerileri, tasarım haftası ve yayıncılık sektörüyle iç içe. Brera ve NABA burada; yaşam maliyeti İtalya’nın en yükseklerinden.
- **Roma:** Antik ve barok mirasla çağdaş sahne bir arada. RUFA ve NABA’nın Roma kampüsü, sinema ve sahne tasarımı için güçlü bir çevre sunar.
- **Floransa:** Rönesans sanatının merkezi; resim, restorasyon ve geleneksel teknikler için güçlü bir atmosfer. Accademia Italiana ve devlet akademisi burada.
- **Venedik:** Bienal ve uluslararası sergi ağı; çağdaş sanat ve küratörlük ilgisi olanlar için.

Şehir seçerken yalnızca akademinin adına değil, atölye olanaklarına, sınıf büyüklüğüne ve öğrenci sergilerinin sıklığına da bakmak gerekir. Şehirleri karşılaştırmak için [öğrenci şehirleri](/italyada-egitim/rehber/ogrenci-sehirleri) rehberine göz atabilirsiniz.

## Başvuru ve vize adımları

Vize gereken öğrenciler AFAM kurumlarına da üniversitelerde olduğu gibi [Universitaly](/bilgi-bankasi/universitaly-on-basvuru) üzerinden ön başvuru yapar. Ön başvuru kabul anlamına gelmez: akademi önce belgelerinizi ve giriş koşullarını inceler, vize başvurusu bu onaydan sonra yapılır. Devlet akademilerinde giriş sınavları çoğunlukla yaz sonu ile sonbahar başında yapıldığı için takvimi bahardan kurmak gerekir; özel akademilerde ise başvurular yıl boyunca dönemler halinde değerlendirilir. Vize adımları için [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) sayfamıza bakabilirsiniz.

## Türkiye’de geçerlilik

Akademi diplomasının Türkiye’de nasıl değerlendirileceği, kurumun İtalya’da akademik derece vermeye yetkili olmasına ve programın içeriğine bağlıdır. Devlet akademileri ve MUR yetkili özel akademiler bu yetkiye sahiptir. Tek alanda eğitim veren kurumların YÖK’teki sonucuna dair genel bir resmi açıklama ise bulamadık. Türkiye’de öğretmenlik ya da kamuda çalışma gibi diploma gerektiren bir hedefiniz varsa, kayıt öncesinde [YÖK denkliği](/bilgi-bankasi/yok-denkligi) açısından kurum tanıma durumunu birlikte kontrol edelim.

## Akademide bir yıl nasıl geçer?

Akademide eğitim, üniversitedeki amfi derslerinden çok farklıdır. Haftanın büyük bölümü atölyede geçer; her öğrencinin bir ana atölye hocası (docente di riferimento) vardır ve yıl boyunca bu hocayla birlikte bir çalışma dizisi üretilir. Atölye derslerinin yanında sanat tarihi, estetik, anatomi, renk kuramı ve teknik dersler yer alır.

Sınavlar da farklıdır. Atölye derslerinde sınav, yıl boyunca üretilen işlerin jüriye sunulması ve üzerine konuşulmasıdır; kuramsal derslerde ise çoğunlukla sözlü sınav yapılır. Üçüncü yılın sonunda bir bitirme projesi ve çoğu zaman bir sergiyle eğitim tamamlanır. Bu yapı, kendi işini düzenli üreten ve eleştiriye açık öğrenciler için çok verimlidir; derse devam ve atölye disiplini başarıyı doğrudan belirler.

## Kariyer ve sanat ortamı

Akademi mezunları kendi sanat pratiğinin yanında galerilerde, müzelerde, sahne ve film yapımlarında, illüstrasyon ve grafik alanında çalışır. Venedik Bienali, Milano ve Roma’daki galeri ağı, öğrencilik yıllarında sergi ve asistanlık deneyimi kazanmayı kolaylaştırır. İlginiz daha çok moda, iç mekân ya da ürün tasarımıysa [moda ve tasarım](/italyada-egitim/bolumler/moda-ve-tasarim) sayfamızdaki okullar size daha uygun olabilir; konservatuvar düşünüyorsanız [müzik](/italyada-egitim/bolumler/muzik) sayfamıza geçin.`,
    unis: ['brera-guzel-sanatlar-akademisi', 'rufa-roma-guzel-sanatlar-universitesi', 'naba-universitesi', 'accademia-italiana-floransa'],
    related: ['/italyada-egitim/rehber/tasarim-portfolyosu', '/italyada-egitim/bolumler/moda-ve-tasarim', '/italyada-egitim/bolumler/muzik', '/italyada-egitim/sinavlar/cils-celi', '/bilgi-bankasi/universitaly-on-basvuru'],
    faqs: [
      { q: 'İtalya’da güzel sanatlar nerede okunur?', a: 'Güzel sanatlar akademilerinde okunur. İtalya’da çok sayıda devlet akademisi ve bakanlığın yetkilendirdiği özel akademiler vardır. Milano’daki Brera bir devlet akademisi; Roma’daki RUFA ve Milano ile Roma’daki NABA özel akademilerdir.' },
      { q: 'Akademi eğitimi kaç yıl sürer?', a: 'Birinci düzey akademik diploma 3 yıl ve 180 AKTS’dir. Ardından 2 yıllık ikinci düzey gelir. Restorasyon gibi bazı programlar 5 yıllık tek aşamalıdır.' },
      { q: 'Diploma Accademico üniversite diplomasıyla aynı mı?', a: 'Birinci düzey akademik diploma İtalya’da lisans düzeyine karşılık gelir ve AKTS ile uyumludur. İtalyan mevzuatı bu eşdeğerliği özellikle kamu sınavları için tanımlar; her açıdan üniversite lisansıyla aynı değildir.' },
      { q: 'Güzel sanatlar akademisinde İngilizce eğitim var mı?', a: 'Devlet akademilerinde eğitim büyük ölçüde İtalyancadır ve yabancı öğrenciden dil sınavı ya da belge istenir. RUFA, NABA ve Accademia Italiana’da bazı programlar İngilizce okutulur.' },
      { q: 'Akademilere giriş sınavı nasıl?', a: 'Biçim akademiye göre değişir; genellikle bir uygulama ve portfolyo üzerinden görüşme yapılır. Devlet akademilerinde ayrıca İtalyanca sınavı olabilir. Hedeflediğiniz akademinin o yılki duyurusunu takip etmek gerekir.' },
      { q: 'İtalya’da güzel sanatlar okumak ne kadar tutar?', a: 'Devlet akademilerinde ücret gelire göre hesaplanır ve genellikle birkaç yüz € ile 2.500 € arasında kalır. Özel akademilerde yıllık ücret çoğunlukla 10.000–22.000 € aralığındadır.' },
    ],
    updated: '2026-12-02',
  },

  // ───────────────────────────── Müzik
  {
    kind: 'bolum',
    slug: 'muzik',
    title: 'İtalya’da Müzik ve Konservatuvar Eğitimi',
    seoTitle: 'İtalya’da Konservatuvar: Müzik Okumak İçin Şartlar',
    description: 'İtalya’da müzik konservatuvarlarda AFAM sistemiyle okunur. Triennio ve biennio, yetenek sınavı, İtalyanca B2 şartı, ücretler, Milano Verdi Konservatuvarı.',
    lead: 'İtalya’da profesyonel müzik eğitimi üniversitede değil, konservatuvarda verilir. Kabulü belirleyen şey not ortalaması değil, yetenek sınavındaki performansınızdır.',
    summary: 'İtalya’da konservatuvarlar AFAM sisteminin parçasıdır. Üç yıllık triennio (Diploma Accademico di I livello, 180 AKTS) lisansa, iki yıllık biennio yüksek lisansa karşılık gelir. Giriş, enstrüman ya da ses performansı ve müzik kuramı sınavıyla yapılır; yabancı öğrencilerden çoğunlukla B2 düzeyinde İtalyanca istenir. Devlet konservatuvarlarında ücret gelire göre hesaplanır.',
    facts: [
      { label: 'Süre', value: 'Triennio 3 yıl · biennio 2 yıl' },
      { label: 'Kurum türü', value: 'Konservatuvar (AFAM)' },
      { label: 'Eğitim dili', value: 'Çoğunlukla İtalyanca' },
      { label: 'Giriş', value: 'Yetenek (performans) + kuram sınavı' },
      { label: 'Dil şartı', value: 'Genellikle İtalyanca B2' },
    ],
    body: `## İtalya’da müzik eğitiminin yapısı: AFAM ve konservatuvarlar

İtalya’da enstrüman, şan, kompozisyon ve şeflik eğitimi konservatuvarlarda (Conservatorio di Musica) verilir. Konservatuvarlar, güzel sanatlar akademileriyle birlikte AFAM (Alta Formazione Artistica, Musicale e Coreutica) adlı yükseköğretim kolunun parçasıdır ve Üniversite ve Araştırma Bakanlığı’na (MUR) bağlıdır. Ülkede onlarca devlet konservatuvarı vardır; Milano, Roma, Napoli, Venedik, Parma, Torino ve Bologna gibi şehirlerin her birinde köklü bir konservatuvar bulunur.

Diploma yapısı üniversitelere paraleldir:

- **Triennio – Diploma Accademico di I livello:** 3 yıl, 180 AKTS; lisans düzeyi.
- **Biennio – Diploma Accademico di II livello:** 2 yıl, 120 AKTS; yüksek lisans düzeyi.
- **Corsi propedeutici:** Konservatuvar öncesi hazırlık kursları; akademik derece değildir, triennio’ya hazırlar.

Programlar çok çeşitlidir: piyano, yaylı ve nefesli çalgılar, gitar, arp, şan ve opera, koro ve orkestra şefliği, kompozisyon, caz, elektronik müzik, müzik teknolojisi ve erken müzik. Müzikolojiyi, yani müziğin tarihini ve kuramını akademik olarak okumak istiyorsanız aradığınız yer konservatuvar değil, üniversitelerin müzikoloji ve DAMS bölümleridir; [Bologna](/universiteler/italya/bologna-universitesi) ve Cremona’da müzikoloji bölümü bulunan [Pavia](/universiteler/italya/pavia-universitesi) buna örnektir.

## Milano Giuseppe Verdi Konservatuvarı

[Milano Giuseppe Verdi Konservatuvarı](/universiteler/italya/milano-giuseppe-verdi-konservatuvari), İtalya’nın en büyük ve en bilinen konservatuvarlarından biri. 1807’de kuruldu; bugün lisans ve yüksek lisans düzeyinde çok sayıda bölüm, iki büyük konser salonu ve kapsamlı bir müzik kütüphanesiyle çalışıyor. Konservatuvarın 2026/27 yabancı öğrenci süreci, İtalya’daki genel düzeni iyi özetliyor:

| Adım | 2026/27 örneği (Milano) |
|---|---|
| Universitaly ön başvurusu | Nisan ortasından itibaren |
| Sınav kaydı | Temmuz ortası – ağustos başı |
| İtalyanca sınavı | Eylül başı, B2 düzeyi |
| Kuram sınavı (triennio) | Eylül başı, bilgisayarda |
| Performans sınavı | Eylül ortası, yüz yüze |
| Derslerin başlaması | Kasım |

Sıralamada performans sınavı yaklaşık %80, kuram sınavı %20 ağırlığa sahip. Diğer konservatuvarlarda tarihler ve ağırlıklar farklı olabilir; 2027/28 takvimleri genellikle bahar aylarında yayımlanır.

## Yetenek sınavı: performans ve kuram

Konservatuvara kabulü belirleyen asıl unsur yetenek sınavıdır (esame di ammissione):

1. **Performans sınavı:** Bölümün ilan ettiği repertuvardan seçilmiş eserler jüri önünde çalınır ya da söylenir. Repertuvar listesi bölümden bölüme değişir; genellikle farklı dönemlerden eserler, etüt ve gam istenir. Kompozisyon adaylarından eser dosyası, şef adaylarından prova kaydı gibi ek belgeler istenebilir.
2. **Kuram sınavı:** Triennio adayları için müzik kuramı ve kulak (solfej, dikte), armoni ve analiz ile müzik tarihi sorulur.
3. **Görüşme:** Bazı bölümlerde adayın hedefleri ve müzik geçmişi üzerine kısa bir konuşma yapılır.

Ulusal bir sınav yoktur; her konservatuvar kontenjanını kendi jürisiyle doldurur. Piyano, keman ve şan gibi bölümlerde rekabet yoğundur. Sınav repertuvarını en az bir yıl önceden bir eğitmenle çalışmaya başlamak ve konservatuvarın ilan ettiği listeye birebir uymak gerekir.

## Yetenek sınavına nasıl hazırlanmalı?

Konservatuvar sınavına hazırlık, sıradan bir üniversite başvurusundan çok daha uzun bir süreçtir. Önerdiğimiz takvim kabaca şöyle:

1. **12–18 ay önce:** Hedef konservatuvarları ve bölümleri belirleyin, geçen yılın repertuvar listelerini inceleyin ve bir eğitmenle programı çalışmaya başlayın.
2. **9–12 ay önce:** İtalyanca hazırlığını başlatın; B2 düzeyine ulaşmak çoğu öğrenci için en az bir yıl alır.
3. **6 ay önce:** Kuram (solfej, armoni, müzik tarihi) eksiklerini tamamlayın; bazı konservatuvarlar örnek sorular yayımlar.
4. **Bahar:** Universitaly ön başvurusunu yapın ve konservatuvarın başvuru ilanını takip edin.
5. **Yaz:** Sınav kaydı, repertuvarın sahne provaları ve mümkünse bir ustalık sınıfına katılım.

Ustalık sınıfları ve yaz akademileri, hedef konservatuvardaki hocalarla önceden tanışmanın iyi bir yoludur. Sınav günü jüri yalnızca teknik doğruluğa değil, müzikal yorum ve sahne duruşuna da bakar. Çalacağınız eserleri birkaç kez seyirci önünde seslendirmiş olmak bu yüzden önemlidir.

## Dil şartı: İtalyanca B2

Konservatuvarlarda grup ve kuram dersleri İtalyancadır; bireysel derslerde eğitmen İngilizce konuşabilse de resmi eğitim dili İtalyancadır. Bu yüzden yabancı adaylardan çoğunlukla B2 düzeyinde İtalyanca istenir. Milano’da B2’nin altında kalan aday kabul edilmiyor; tanınan bir sertifikaya sahip olanlar sınavdan muaf tutulabiliyor. Sertifika seçenekleri için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi), dil hazırlığı için [İtalya dil okulları](/yurtdisi-dil-okullari/italya) sayfalarına bakabilirsiniz. Bazı konservatuvarlar biennio düzeyinde İngilizce programlar ya da İngilizce bireysel ders olanağı sunar; bunu her okulun ilanından kontrol etmek gerekir.

## Milano dışındaki konservatuvarlar

Milano en çok bilinen adres olsa da İtalya’nın her bölgesinde güçlü konservatuvarlar vardır ve rekabet şehirden şehre değişir. Roma’daki Santa Cecilia, Napoli’deki San Pietro a Majella, Venedik’teki Benedetto Marcello, Parma’daki Arrigo Boito ve Torino’daki Giuseppe Verdi konservatuvarları uzun geçmişleriyle öne çıkar. Daha küçük şehirlerdeki konservatuvarlarda sınıflar küçüktür, hocayla birebir çalışma süresi daha fazla olabilir ve yaşam maliyeti düşüktür.

Seçim yaparken konservatuvarın adından çok, bölümünüzdeki hocanın kim olduğu önemlidir. Birçok öğrenci, ustalık sınıfında tanıştığı ya da kayıtlarını dinlediği bir hocanın sınıfına girmek için başvurur. Şehirleri karşılaştırmak için [öğrenci şehirleri](/italyada-egitim/rehber/ogrenci-sehirleri) rehberine bakabilirsiniz.

## Konservatuvar ücretleri

Devlet konservatuvarlarında yıllık katkı payı aile gelirine göre (ISEE ya da yurt dışı gelirler için ISEE parificato) hesaplanır ve özel müzik okullarına göre düşüktür. Rakam konservatuvara ve gelir dilimine göre genellikle birkaç yüz € ile 2.000 € civarı arasında değişir. Bunun dışında küçük kalemler vardır: sınav kaydı ve dil sınavı ücretleri (Milano’da 2026/27 için her biri yaklaşık 50 €), kayıt ücreti ve bölge vergisi. Gelir düzeyi uygun öğrenciler bölgesel burslara başvurabilir: [DSU bursu ve ISEE](/bilgi-bankasi/italya-dsu-bursu-isee). Enstrüman bakımı, nota ve yarışma giderlerini de bütçeye eklemek gerekir.

## Başvuru belgeleri ve vize

Başvuru dosyasında genellikle lise diploması ve transkript ([apostil ve yeminli tercüme](/bilgi-bankasi/apostil-ve-yeminli-tercume) ile), [CIMEA ya da DoV](/bilgi-bankasi/cimea-dov-nedir), pasaport, İtalyanca belgesi ve bazı bölümlerde ön eleme için video kaydı yer alır. Vize gereken öğrenciler [Universitaly](/bilgi-bankasi/universitaly-on-basvuru) üzerinden ön başvuru yapar; konservatuvar başvuruyu inceleyip sınav takvimini bildirir, vize bu onaya göre alınır. Sınavlar eylülde yapıldığı için vize randevusunu erken planlamak önemlidir.

## Türkiye’de denklik ve meslek

Konservatuvar diploması Türkiye’de YÖK’ün olağan [denklik](/bilgi-bankasi/yok-denkligi) sürecine girer. Denklik incelemesinde kurumun İtalya’da akademik derece vermeye yetkili olması ve programın içeriği belirleyicidir; devlet konservatuvarları bu yetkiye sahiptir. Türkiye’de devlet orkestralarında, konservatuvarlarda ya da okullarda müzik öğretmeni olarak çalışmak gibi diploma gerektiren bir hedefiniz varsa, programı seçmeden önce denklik koşullarını birlikte kontrol edelim. Corsi propedeutici gibi hazırlık kursları akademik derece değildir ve denklik konusu olmaz.

## Kariyer: İtalya’da müzisyen olmak

Opera evleri, senfoni orkestraları, festival kadroları, oda müziği toplulukları ve eğitim kurumları konservatuvar mezunlarının çalıştığı başlıca alanlardır. Konservatuvarların yıl boyunca düzenlediği konser serileri, öğrencilere sahne deneyimi kazandırır. Ulusal ve uluslararası yarışmalar ile ustalık sınıfları da kariyerin önemli basamaklarıdır. Mezuniyet sonrası oturum ve çalışma seçenekleri için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer), sanat akademileri için [güzel sanatlar](/italyada-egitim/bolumler/guzel-sanatlar) sayfasına bakabilirsiniz.`,
    unis: ['milano-giuseppe-verdi-konservatuvari', 'bologna-universitesi', 'pavia-universitesi'],
    related: ['/italyada-egitim/bolumler/guzel-sanatlar', '/italyada-egitim/sinavlar/cils-celi', '/yurtdisi-dil-okullari/italya', '/bilgi-bankasi/universitaly-on-basvuru', '/bilgi-bankasi/italya-dsu-bursu-isee'],
    faqs: [
      { q: 'İtalya’da müzik nerede okunur?', a: 'Profesyonel müzik eğitimi konservatuvarlarda verilir. Konservatuvarlar AFAM sisteminin parçasıdır ve Milano Giuseppe Verdi Konservatuvarı en bilinenlerdendir. Müzikoloji okumak isteyenler ise üniversitelerin müzikoloji ve DAMS bölümlerine başvurur.' },
      { q: 'Konservatuvar eğitimi kaç yıl sürer?', a: 'Triennio (Diploma Accademico di I livello) 3 yıl ve 180 AKTS’dir, lisans düzeyine karşılık gelir. Ardından 2 yıllık biennio, yani yüksek lisans düzeyi gelir.' },
      { q: 'İtalya’da konservatuvar yetenek sınavı nasıl?', a: 'Bölümün ilan ettiği repertuvardan eserlerin jüri önünde çalındığı ya da söylendiği bir performans sınavı ve triennio adayları için müzik kuramı sınavı yapılır. Milano’da sıralamada performans yaklaşık %80, kuram %20 ağırlığa sahiptir.' },
      { q: 'Konservatuvar için İtalyanca gerekir mi?', a: 'Çoğunlukla evet. Grup ve kuram dersleri İtalyanca olduğu için yabancı adaylardan genellikle B2 düzeyinde İtalyanca istenir. Tanınan bir sertifikası olan adaylar dil sınavından muaf tutulabilir.' },
      { q: 'İtalya’da konservatuvar ücretleri ne kadar?', a: 'Devlet konservatuvarlarında katkı payı aile gelirine göre hesaplanır ve genellikle birkaç yüz € ile 2.000 € civarı arasında kalır. Sınav, dil testi ve kayıt için ayrıca küçük ücretler ödenir.' },
      { q: 'Konservatuvar sınavları ne zaman yapılır?', a: 'Takvim okula göre değişir. Milano’da 2026/27 için sınav kaydı temmuz–ağustosta alındı, dil, kuram ve performans sınavları eylülde yapıldı ve dersler kasımda başladı. Universitaly ön başvurusu bahar aylarında yapılır.' },
    ],
    updated: '2026-12-02',
  },

  // ───────────────────────────── Gastronomi
  {
    kind: 'bolum',
    slug: 'gastronomi',
    title: 'İtalya’da Gastronomi Okumak',
    seoTitle: 'İtalya’da Gastronomi Okumak: Lisans mı Aşçılık Okulu mu?',
    description: 'İtalya’da gastronomi bilimleri lisansı ile profesyonel aşçılık programı farkı. Bologna, Parma, Napoli, Pollenzo; dil şartı, ücretler, Türkiye’de denklik.',
    lead: 'İtalya’da gastronomi okumak iki şey anlamına gelebilir: üniversitede üç yıllık gastronomi bilimleri lisansı ya da mutfakta uzmanlaşan bir aşçılık programı. Önce hangisini aradığınızı netleştirmek gerekir.',
    summary: 'İtalya’da gastronomi bilimleri lisansı 3 yıldır ve L-GASTR sınıfındadır; Bologna, Parma ve Napoli Federico II gibi devlet üniversitelerinde İtalyanca okunur ve ücret gelire göre hesaplanır. Şef olmak isteyenler için profesyonel aşçılık okulları birkaç aydan bir yıla kadar süren programlar ve staj sunar; verdikleri belge mesleki sertifikadır.',
    facts: [
      { label: 'Üniversite yolu', value: 'Gastronomi bilimleri lisansı, 3 yıl' },
      { label: 'Mesleki yol', value: 'Aşçılık okulu, birkaç aydan bir yıla' },
      { label: 'Eğitim dili', value: 'Devlette İtalyanca · aşçılık okullarında İngilizce' },
      { label: 'Ücret', value: 'Devlette gelire göre · özelde 15.000 €+' },
      { label: 'Belge', value: 'Lisans diploması ya da mesleki sertifika' },
    ],
    body: `## Önce karar: bilim mi mutfak mı?

Türkiye’de gastronomi kelimesi çoğu zaman aşçılıkla birlikte anılır. İtalyan üniversitelerinde ise gastronomi bilimleri, gıdayı tarladan sofraya kadar inceleyen disiplinler arası bir alandır. Derslerde gıda kimyası, mikrobiyoloji, tarım, beslenme, gıda tarihi, gıda hukuku, ekonomi ve iletişim yan yana durur. Mutfak uygulaması derslerin yalnızca küçük bir kısmıdır.

Bu programdan mezun olan biri gıda şirketinde kalite, ürün geliştirme, pazarlama ya da yöresel ürün ve gastronomi kültürü projelerinde çalışır; şef olarak yetişmez. Şef olmak, bir restoranda ya da pastanede çalışmak istiyorsanız aradığınız yer profesyonel aşçılık okullarıdır. İki yolun süresi, bütçesi ve Türkiye’deki karşılığı tamamen farklıdır.

| | Gastronomi bilimleri lisansı | Profesyonel aşçılık programı |
|---|---|---|
| Süre | 3 yıl (180 AKTS) | Birkaç aydan yaklaşık bir yıla |
| Dil | Devlette İtalyanca | İngilizce ve İtalyanca |
| İçerik | Gıda bilimi, kültür, ekonomi | Mutfak tekniği ve restoran stajı |
| Belge | Üniversite diploması | Mesleki sertifika |
| Türkiye’de | YÖK denkliğine girer | Denklik konusu değildir |

## Üniversitede gastronomi bilimleri: yapı ve programlar

İtalya’da gastronomiye ayrılmış bir lisans sınıfı vardır: L-GASTR (Scienze, culture e politiche della gastronomia). 3 yıllık laurea’nın ardından aynı alanda ya da gıda bilimi, gıda pazarlaması gibi komşu alanlarda 2 yıllık laurea magistrale yapılabilir. Bu sınıfta program açan devlet üniversitelerinden bazıları:

- **[Bologna Üniversitesi](/universiteler/italya/bologna-universitesi):** Cesena yerleşkesinde, İtalyanca, 3 yıl. Kayıt serbest, ama TOLC sınavına girmek gerekiyor; sınav seviye tespiti amaçlı.
- **[Parma Üniversitesi](/universiteler/italya/parma-universitesi):** Gıda ve İlaç Bilimleri bölümünde, 3 yıl. Parma, İtalya’nın gıda sanayisinin merkezlerinden biri; Avrupa Gıda Güvenliği Otoritesi de bu şehirde.
- **[Napoli Federico II Üniversitesi](/universiteler/italya/napoli-federico-ii-universitesi):** Tarım alanındaki bölümünde Akdeniz gastronomisine odaklanan İtalyanca bir program.

Bu alanın ilk akla gelen kurumu ise Piemonte’de, Bra yakınlarındaki Pollenzo’da bulunan özel Università di Scienze Gastronomiche’dir. 2026/27’de lisans programında ilk yıl İngilizce, sonraki iki yıl İtalyanca okutuldu; yıllık ücret yaklaşık 15.500 € ve kontenjan sınırlıydı. Okul, yemek kültürü ve sürdürülebilir gıda üzerine yaptığı çalışmalarla tanınıyor.

## Dil koşulu ve başvuru şartları

Devlet üniversitelerindeki gastronomi programları İtalyancadır. Bu yüzden üniversite yolunu düşünen öğrencinin en büyük hazırlığı dildir. Üniversiteler yabancı öğrenciden genellikle B1–B2 düzeyinde İtalyanca yeterliliği ister; kabul edilen belgeler okul okul değişir. Lise son sınıfta başlayan bir dil hazırlığı çoğu zaman yetmez; bir yıllık dil planı daha gerçekçidir. Sertifikalar için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi), dil okulu seçenekleri için [İtalya dil okulları](/yurtdisi-dil-okullari/italya) sayfasına bakabilirsiniz.

Diğer şartlar üniversite yoluyla aynıdır: 12 yıllık eğitimin tamamlanmış olması, lise diplomasının [CIMEA ya da DoV](/bilgi-bankasi/cimea-dov-nedir) ile belgelenmesi, vize gereken öğrenciler için bahar aylarında [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru) ve programın istediği giriş testi. Serbest kayıtlı programlarda bile seviye belirleme amaçlı bir [TOLC](/italyada-egitim/sinavlar/tolc) istenebilir; eksik çıkan konular ilk yıl tamamlanır.

## Profesyonel aşçılık okulları

Mutfakta çalışmayı hedefleyen öğrenci için İtalya’da uluslararası programlar sunan aşçılık okulları vardır. Parma yakınlarındaki Colorno’da bulunan ALMA, İtalyan mutfağı eğitiminde en bilinen okullardan biridir. Uluslararası öğrencilere yönelik İtalyan mutfağı programı kabaca şöyle işler:

1. Birkaç aylık sınıf ve mutfak eğitimi (mutfak deneyimi şartı aranmıyor).
2. İleri düzey eğitim ve İtalya’daki restoranlarda zorunlu staj.
3. Bitirme sınavı ve okulun mesleki diploması ile bölgesel mesleki yeterlilik belgesi.

Tüm yol yaklaşık bir yıl sürer ve ücreti, KDV ve mutfak seti dahil yaklaşık 30.000 € civarındadır. Pastacılık, pizza ya da makarna gibi dar alanlarda daha kısa programlar da vardır. Program süreleri ve ücretleri okula ve döneme göre değiştiği için güncel bilgiyi başvuru sırasında okuldan alıyoruz.

## Derslerde neler var? Bir örnek ders planı

Gastronomi bilimleri lisansının ders yükü, beklenenden daha fazla fen ve sosyal bilim içerir. Üç yıla yayılmış tipik bir programda şu derslerle karşılaşırsınız:

- **Birinci yıl:** Genel ve gıda kimyası, biyoloji, tarım ve hayvancılığa giriş, gıda tarihi ve antropolojisi, temel ekonomi.
- **İkinci yıl:** Gıda mikrobiyolojisi, gıda teknolojisi ve işleme, beslenme bilimi, duyusal analiz, gıda hukuku.
- **Üçüncü yıl:** Gıda pazarlaması ve iletişimi, yöresel ürünler ve coğrafi işaretler, sürdürülebilir gıda sistemleri, staj ve bitirme çalışması.

Programların çoğunda üreticilere, peynir ve şarap bölgelerine ve gıda işletmelerine saha gezileri yapılır; zorunlu staj öğrencinin sektörü yakından görmesini sağlar. İtalya’nın coğrafi işaretli ürün zenginliği, bu alanda okumanın en büyük avantajlarından biridir: Parma’da prosciutto ve Parmigiano, Napoli’de Akdeniz mutfağı, Bologna’da Emilia-Romagna’nın gıda sanayisi, derslerin doğal laboratuvarıdır.

## Gastronomi eğitiminin maliyeti

İki yolun bütçesi çok farklıdır. Devlet üniversitesinde yıllık katkı payı aile gelirine göre (ISEE ya da ISEE parificato) hesaplanır; düşük gelirde birkaç yüz €, üst dilimde okula göre birkaç bin € çıkar ve 3 yıla yayılır. Gelir düzeyi uygun öğrenciler [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir. Pollenzo gibi özel bir üniversitede yıllık ücret yaklaşık 15.500 €, yani üç yılda 46.000 €’yu aşar. Aşçılık okullarında ise tek seferde yüksek bir ücret ödenir, ama süre kısadır.

Bu rakamlara konaklama ve yaşam giderleri eklenmelidir. Aşçılık programlarında staj dönemi başka bir şehirde geçebildiği için iki ayrı konaklama dönemi planlamak gerekebilir. Şehirlere göre giderler için [İtalya’da yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti), konaklama seçenekleri için [konaklama](/italyada-egitim/hizmetler/konaklama) sayfalarına bakabilirsiniz.

## Türkiye’de denklik: diploma ne işe yarar?

İki yolun en net ayrıldığı nokta burasıdır. Gastronomi bilimleri lisansı bir üniversite diplomasıdır ve Türkiye’de YÖK’ün olağan [denklik](/bilgi-bankasi/yok-denkligi) sürecine girer. Gastronomi, YÖK’ün 2024’te sıralama şartı getirdiği tıp, diş hekimliği, eczacılık ve hukuk arasında değildir.

Aşçılık okulunun verdiği belge ise mesleki bir sertifikadır. YÖK denkliği konusu değildir ve lisans diploması yerine geçmez. Değeri sektörde, yani başvurduğunuz mutfağın o okulu ve stajınızı nasıl gördüğünde ortaya çıkar. İleride yüksek lisans yapmayı ya da kamuda çalışmayı düşünüyorsanız üniversite diploması gerekir; bunu karar vermeden önce tartmak önemlidir.

## Kariyer ve hangi yolun size uygun olduğu

Gıda, tarım ve kültür arasındaki ilişkiye merak duyuyor, bir şirkette ya da kurumda çalışmayı düşünüyor ve İtalyanca öğrenmeyi göze alıyorsanız üniversite yolu mantıklıdır. Mezunlar gıda sanayisinde kalite ve ürün geliştirme, gastronomi yayıncılığı, yöresel ürün pazarlaması ve etkinlik yönetimi gibi alanlarda çalışır. Mutfağa girmek, kısa sürede meslek edinmek ve İtalyan restoranlarında staj yapmak istiyorsanız aşçılık okulu daha doğrudan bir yoldur. Bazı öğrenciler önce lisansı, ardından kısa bir mutfak programını seçiyor; bu da mümkün. Kısa bir deneme için [İtalya yaz okulları](/yurtdisi-yaz-okullari/italya) da iyi bir başlangıç olabilir.

Hangi yolu seçerseniz seçin, takvimi erken kurmak önemlidir: üniversite yolu için dil hazırlığı ve Universitaly ön başvurusu, aşçılık okulu için ise sınırlı kontenjanlar nedeniyle başvurunun aylar öncesinden yapılması gerekir. Size uygun yolu birlikte konuşmak isterseniz [başvuru](/basvuru) formunu doldurabilirsiniz.`,
    unis: ['bologna-universitesi', 'parma-universitesi', 'napoli-federico-ii-universitesi'],
    related: ['/italyada-egitim/sinavlar/cils-celi', '/yurtdisi-dil-okullari/italya', '/italyada-egitim/rehber/yasam-maliyeti', '/bilgi-bankasi/yok-denkligi', '/yurtdisi-yaz-okullari/italya'],
    faqs: [
      { q: 'İtalya’da gastronomi bölümü kaç yıl?', a: 'Üniversitedeki gastronomi bilimleri lisansı 3 yıl ve 180 AKTS’dir. Profesyonel aşçılık programları ise birkaç aydan yaklaşık bir yıla kadar sürer.' },
      { q: 'İtalya’da gastronomi İngilizce okunabilir mi?', a: 'Devlet üniversitelerindeki gastronomi lisansları İtalyancadır. Pollenzo’daki özel üniversitede 2026/27’de ilk yıl İngilizce, sonraki yıllar İtalyanca okutuldu. Aşçılık okullarında uluslararası öğrencilere yönelik İngilizce programlar bulunur.' },
      { q: 'Gastronomi bilimleri ile aşçılık aynı şey mi?', a: 'Hayır. Gastronomi bilimleri gıdanın bilimi, kültürü ve ekonomisi üzerine akademik bir programdır. Şef olmak için profesyonel aşçılık okulları daha uygun bir yoldur.' },
      { q: 'Aşçılık okulunun diploması Türkiye’de denk sayılır mı?', a: 'Aşçılık okulunun verdiği belge mesleki sertifikadır, üniversite diploması değildir; YÖK denkliği konusu olmaz. Gastronomi bilimleri lisansı ise olağan denklik sürecine girer.' },
      { q: 'Gastronomi bölümü için sınav var mı?', a: 'Üniversiteye göre değişir. Bologna’nın programı TOLC sınavına bağlı serbest kayıtla öğrenci alıyor; bazı programlarda giriş sınavı yoktur. Yabancı öğrenciden ayrıca İtalyanca yeterliliği istenir.' },
      { q: 'İtalya’da gastronomi okumak ne kadar tutar?', a: 'Devlet üniversitelerinde katkı payı gelire göre hesaplanır ve özel kurumlara göre çok düşüktür. Pollenzo’daki özel üniversitede yıllık ücret yaklaşık 15.500 €, yaklaşık bir yıllık profesyonel aşçılık programlarında toplam ücret 30.000 € civarındadır.' },
    ],
    updated: '2026-12-02',
  },
]
