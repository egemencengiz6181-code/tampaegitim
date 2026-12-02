import type { ItalyArticle } from './types'

// İtalya’da Eğitim → Bölümler (sağlık ve sosyal bilimler, 9 sayfa)
export const bolumlerA: ItalyArticle[] = [
  {
    kind: 'bolum',
    slug: 'tip',
    title: 'İtalya’da Tıp Okumak',
    seoTitle: 'İtalya’da Tıp Okumak 2027: IMAT, Şartlar ve Ücretler',
    description: 'İtalya’da tıp okumak: 6 yıllık program, İngilizce tıpta IMAT, İtalyancada semestre filtro, devlet ve özel üniversite ücretleri, YÖK denkliği ve STS.',
    lead: 'İtalya’da tıp altı yıllık, tek aşamalı bir programdır. İngilizce okumak isteyen IMAT’a ya da özel üniversitenin kendi sınavına girer; İtalyanca yolda eleme ilk dönemin sonunda yapılır.',
    summary: 'İtalya’da tıp (Medicina e Chirurgia) 6 yıl ve 360 CFU süren tek aşamalı bir programdır. İngilizce programlara devlet üniversitelerinde IMAT ile, özel üniversitelerde kendi sınavlarıyla girilir. İtalyanca programlarda 2025/26’dan beri açık ilk dönem (semestre filtro) uygulanır. Devlette yıllık ücret birkaç bin euro, özelde yaklaşık 20.000 € ve üzeridir.',
    facts: [
      { label: 'Süre', value: '6 yıl, 360 CFU (LM-41, ciclo unico)' },
      { label: 'Dil', value: 'İngilizce ve İtalyanca' },
      { label: 'İngilizce giriş', value: 'IMAT (Eylül sonu) · özelde kendi sınavı' },
      { label: 'İtalyanca giriş', value: 'Semestre filtro + Aralık/Ocak ulusal sınavları' },
      { label: 'Yıllık ücret', value: 'Devlet: yaklaşık 150–4.000 € · Özel: yaklaşık 20.000–25.000 €' },
      { label: 'Türkiye’de', value: 'YÖK denkliği, gerekirse STS Tıp Doktorluğu' },
    ],
    body: `## İtalya’da tıp programının yapısı

İtalya’da tıbbın resmi adı **Medicina e Chirurgia** (İngilizce programlarda Medicine and Surgery). Program, lisans ve yüksek lisansın ayrılmadığı tek aşamalı bir yüksek lisanstır: **laurea magistrale a ciclo unico**, sınıf kodu LM-41. Süresi altı yıl, toplam 360 CFU (İtalya’daki AKTS karşılığı). Üç yıl sonra ara diploma alıp ayrılmak mümkün değildir; mezun olduğunuzda doğrudan yüksek lisans düzeyinde bir hekimlik diplomanız olur.

İlk iki yıl temel bilimlere ayrılır: anatomi, histoloji, biyokimya, fizyoloji, genetik ve biyofizik. Üçüncü yıldan itibaren patoloji, farmakoloji ve klinik dersler ağırlık kazanır; son üç yılda üniversite hastanelerinde rotasyonlar yapılır. 2020’den beri İtalya’da tıp diploması “abilitante”dir: altıncı yılın içindeki değerlendirmeli staj (tirocinio pratico-valutativo) başarıyla tamamlandığında diploma aynı zamanda hekimlik yetkisi verir. İtalya’da çalışmak için ayrıca tabip odasına (Ordine dei Medici) kayıt gerekir.

İtalyan eğitim sisteminin genel yapısını, CFU ve not sistemini [İtalya’da eğitim sistemi](/italyada-egitim/rehber/egitim-sistemi) rehberimizde ayrıntılı anlattık.

## İngilizce mi İtalyanca mı: iki ayrı giriş yolu

Diploma aynıdır; fark, programa nasıl girdiğinizdedir.

- **İngilizce tıp, devlet üniversitesi:** Bakanlığın (MUR) yılda bir kez yaptığı ulusal sınav IMAT ile girilir.
- **İngilizce tıp, özel üniversite:** Humanitas, Cattolica, San Raffaele ve UniCamillus gibi üniversiteler kendi sınavlarını yapar; takvim IMAT’tan aylar önce başlar.
- **İtalyanca tıp:** 2025/26’dan beri giriş sınavı yok; yerine herkese açık bir ilk dönem (**semestre filtro**) ve dönem sonunda ulusal sınavlar var.

Pratikte kararı çoğunlukla dil verir. İngilizceniz güçlü ama İtalyancanız yoksa gerçekçi seçenek İngilizce programlardır. İtalyancayı lise son sınıfta B2 düzeyine taşıyabilecek bir öğrenci için İtalyanca yol da masadadır, ancak yurt dışında yaşayan AB dışı adaylara ayrılan yer sayısı küçüktür.

## İngilizce tıpta IMAT: sınavın yapısı ve 2027 takvimi

[IMAT](/italyada-egitim/sinavlar/imat) (International Medical Admission Test), devlet üniversitelerinin İngilizce tıp, diş hekimliği ve veteriner hekimliği programları için ortak sınavdır. 2026 sınavının yapısı şöyleydi:

| Bölüm | Soru sayısı |
|---|---|
| Okuduğunu anlama ve genel bilgi | 4 |
| Mantık ve problem çözme | 5 |
| Biyoloji | 23 |
| Kimya | 15 |
| Matematik ve fizik | 13 |
| **Toplam (100 dakika)** | **60** |

Her doğru cevap +1,5, her yanlış −0,4 puan; boş bırakılan soru 0. En yüksek puan 90’dır. Puanınızı denemelerde nasıl hesaplayacağınızı [IMAT puan hesaplama](/italyada-egitim/sinavlar/imat-puan-hesaplama) sayfasında gösterdik.

2026’da kayıtlar Universitaly üzerinden 26 Ağustos–9 Eylül arasında açıktı, sınav 29 Eylül 2026’da yapıldı. Sınav ücreti yaklaşık 130 € düzeyindeydi ve sınav İtalya’nın yanı sıra yurt dışındaki merkezlerde de alınabiliyordu (2026 listesinde Türkiye de vardı). **2027/28 için IMAT tarihi henüz açıklanmadı**; bakanlık bunu her yıl yaz aylarında yayımladığı kararnameyle duyuruyor. Hazırlığı genellikle Eylül ayının ikinci yarısına göre planlamanızı öneriyoruz.

Türkiye’de yaşayan bir aday “yurt dışında yaşayan AB dışı öğrenci” kontenjanında, AB vatandaşlarından ayrı sıralanır. Bu grupta sıralamaya girmek için sıfırın üzerinde puan yeterli; AB grubunda ise en az 20 puan aranır. Bu kolaylık yanıltıcı olmamalı: asıl belirleyici, aynı üniversiteyi seçen diğer AB dışı adayların puanıdır ve popüler üniversitelerde rekabet serttir. Sonuçların ardından sıralama birkaç aşamada ilerler; yer çıktığında kayıt için verilen süre kısadır.

## İtalyanca tıpta semestre filtro: 2026/27’de nasıl işliyor

2025 reformuyla İtalyanca tıp, diş hekimliği ve veteriner hekimliğinde giriş sınavı kaldırıldı. Yerine gelen sistem 2026/27’de şöyle işliyor:

1. Yaz aylarında Universitaly üzerinden kayıt yapılır; en az on üniversite tercihi ve yerleşemezseniz devam edeceğiniz “yakın bölüm” (corso affine) tercihleri istenir.
2. Eylül’de üç ortak derse başlanır: biyoloji, kimya ve biyokimyaya giriş, fizik.
3. Her ders için ulusal sınav yapılır: 31 soru (21 çoktan seçmeli, 10 boşluk doldurma), 50 dakika. 2026/27 oturumları 10 Aralık 2026 ve 11 Ocak 2027; iki oturuma da girilebilir.
4. Bir dersin sayılması için en az 18/30 gerekir. Ulusal sıralama Ocak sonunda Universitaly’de yayımlanır; önce üç dersi de geçenler yerleşir.
5. Tıbba yerleşemeyen öğrenci, seçtiği yakın bölümde kazandığı kredilerle devam eder.

Yurt dışından katılacak AB dışı adayın vize için Universitaly ön kaydını zamanında yapması ve üniversitelerin çoğunda İtalyanca B2 belgesi sunması gerekiyor (dil sınavları için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi)). 2027/28 kuralları 2027 yazında yayımlanacak kararnamelerle kesinleşecek; ayrıntılar değişebilir.

## İngilizce tıp okutan öne çıkan üniversiteler

IMAT ile öğrenci alan devlet üniversiteleri arasında [Pavia](/universiteler/italya/pavia-universitesi), [Milano](/universiteler/italya/milano-universitesi), [Milano-Bicocca](/universiteler/italya/milano-bicocca-universitesi), [Bologna](/universiteler/italya/bologna-universitesi), [Padova](/universiteler/italya/padova-universitesi), [Roma Sapienza](/universiteler/italya/roma-sapienza-universitesi), [Roma Tor Vergata](/universiteler/italya/roma-tor-vergata-universitesi), [Napoli Federico II](/universiteler/italya/napoli-federico-ii-universitesi), [Luigi Vanvitelli](/universiteler/italya/luigi-vanvitelli-universitesi), [Torino](/universiteler/italya/torino-universitesi), [Parma](/universiteler/italya/parma-universitesi), [Bari](/universiteler/italya/bari-aldo-moro-universitesi), [Messina](/universiteler/italya/messina-universitesi), [Katanya](/universiteler/italya/katanya-universitesi), [Floransa](/universiteler/italya/floransa-universitesi), [Marche Politeknik](/universiteler/italya/marche-politeknik-universitesi) ve [Cagliari](/universiteler/italya/cagliari-universitesi) var. Liste ve kontenjanlar her yıl IMAT kararnamesiyle güncellenir.

Özel üniversitelerde İngilizce tıp veren başlıca adresler [Humanitas](/universiteler/italya/humanitas-universitesi) (Milano), [Cattolica](/universiteler/italya/cattolica-universitesi) (Roma kampüsü), [Vita-Salute San Raffaele](/universiteler/italya/vita-salute-san-raffaele-universitesi) (Milano) ve [UniCamillus](/universiteler/italya/unicamillus-universitesi) (Roma). [Campus Bio-Medico](/universiteler/italya/campus-bio-medico-universitesi) da Roma’da tıp alanında öne çıkan özel bir üniversitedir. Özel üniversitelerin başvuruları genellikle sonbaharda açılır, sınavları kış ve ilkbaharda yapılır; yani 2027/28 için karar vermek isteyen öğrencinin süreci 2026 sonunda başlatması gerekir.

| Üniversite | Tür | Giriş | Yaklaşık yıllık ücret |
|---|---|---|---|
| Pavia, Milano, Padova, Bologna, Sapienza vb. | Devlet | IMAT | Gelire (ISEE) göre ya da AB dışına sabit; örnek Padova 2.990 € |
| Humanitas | Özel | Kendi sınavı | AB dışı öğrenci için 23.206 € (2026/27) |
| Cattolica, San Raffaele, UniCamillus | Özel | Kendi sınavı | Yaklaşık 20.000–25.000 € |

## İtalya’da tıp ücretleri

Devlet üniversitelerinde tek bir ücret yoktur; her üniversite kendi katkı payı yönetmeliğini yayımlar. Ücret çoğunlukla aile gelirine göre (**ISEE** ya da yurt dışındaki gelir için **ISEE parificato**) hesaplanır ve birkaç yüz eurodan 4.000 € dolayına kadar değişir. Bazı üniversiteler yurt dışında yaşayan AB dışı öğrenciye gelirden bağımsız sabit ücret uygular; örneğin Padova 2026/27’de bilim alanlarında 2.990 € alıyor. Devlet üniversitesi öğrencileri bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) da başvurabilir; burs, katkı payı muafiyeti ve yemek–yurt desteği içerebilir.

Özel üniversitelerde ücret sabittir ve belirgin biçimde yüksektir. Humanitas’ın 2026/27 yönetmeliğine göre AB vatandaşı olmayan öğrenciler en üst gruba yerleşir ve yıllık 23.206 € öder. Üniversite bazlı döküm için [İtalya tıp fakültesi ücretleri](/fiyatlar/italya-tip-fakultesi-ucretleri) sayfasına bakabilirsiniz. Yaşam gideri buna ayrıca eklenir; Milano ve Roma diğer şehirlere göre pahalıdır.

## Kabul şartları ve gerekli belgeler

- 12 yıllık eğitimi tamamlayan lise diploması (Türkiye’deki lise diploması bu koşulu karşılar)
- Diplomanın tanınması için değer belgesi ya da [CIMEA belgesi](/bilgi-bankasi/cimea-dov-nedir); belgeler apostilli ve tercümeli olmalı
- Vize için [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru)
- İngilizce programlarda IMAT ya da özel üniversitenin sınavı; bazı özel üniversiteler İngilizce belgesi de ister
- İtalyanca yolda İtalyanca B2

Belge hazırlığını ilkbaharda başlatmak, yaz aylarındaki vize yoğunluğundan sizi korur. Vize adımları için [öğrenci vizesi hizmetimize](/italyada-egitim/hizmetler/ogrenci-vizesi) bakabilirsiniz.

## Türkiye’de denklik, STS ve uzmanlık

İtalya’da aldığınız tıp diplomasıyla Türkiye’de hekimlik yapmak için önce [YÖK denkliği](/bilgi-bankasi/yok-denkligi) gerekir. YÖK denklik sürecinde, yurt dışı tıp mezunlarından genellikle ÖSYM’nin yaptığı **Tıp Doktorluğu Seviye Tespit Sınavı (STS)** istenir; sınav yılda iki dönem yapılır.

Kayıttan önce bilinmesi gereken bir kural daha var. YÖK’ün 2024 düzenlemesine göre liseyi Türkiye’de bitirip yurt dışında tıbba kaydolan aday, kaydolduğu üniversite YÖK’ün esas aldığı dünya sıralamalarının en az ikisinde ilk 1000’de değilse, kayıt yılındaki YKS’de belirli bir başarı sırasını sağlamış olmalı (2026 kılavuzuna yansıyan eşik SAY’da ilk 50 bin). İtalya’daki büyük devlet üniversitelerinin çoğu bu listelerde ilk 1000’dedir, ancak bunu kayıt yılınızda üniversite bazında kontrol etmek gerekir. Pratik önerimiz: kayıt yılınızda YKS’ye girin ve sonuç belgenizi saklayın.

İtalya’da kalmak isteyen mezunlar uzmanlık için ulusal sınava girer ve sıralamaya göre asistanlığa yerleşir; süreci [İtalya’da tıpta uzmanlık](/italyada-egitim/rehber/tipta-uzmanlik) rehberinde anlattık. Türkiye’de uzmanlık ise TUS ile yapılır. İngilizce okusanız bile klinik yıllarda hastayla İtalyanca konuşacağınız için İtalyancaya ilk yıldan başlamanızı öneriyoruz.

## 2027/28 için yol haritası

- **Sonbahar–kış 2026/27:** Özel üniversite başvuruları ve sınavları; IMAT hazırlığının başlangıcı.
- **İlkbahar 2027:** Diploma tanıma belgeleri, pasaport, İtalyanca yolda B2 belgesi.
- **Haziran 2027:** YKS (denklik ihtimalini açık tutmak için).
- **Yaz 2027:** Universitaly ön başvurusu, IMAT kaydı ya da semestre filtro kaydı.
- **Eylül 2027:** IMAT ya da İtalyanca yolda derslerin başlaması.

İngilizce ve İtalyanca yolu, devlet ve özel seçenekleri birlikte değerlendirmek için [başvuru formunu](/basvuru) doldurabilirsiniz; tercih listenizi ve takviminizi birlikte çıkaralım.`,
    unis: ['pavia-universitesi', 'milano-universitesi', 'milano-bicocca-universitesi', 'bologna-universitesi', 'padova-universitesi', 'roma-sapienza-universitesi', 'roma-tor-vergata-universitesi', 'napoli-federico-ii-universitesi', 'humanitas-universitesi', 'cattolica-universitesi', 'vita-salute-san-raffaele-universitesi', 'unicamillus-universitesi'],
    related: ['/italyada-egitim/sinavlar/imat', '/italyada-egitim/sinavlar/imat-puan-hesaplama', '/fiyatlar/italya-tip-fakultesi-ucretleri', '/italyada-egitim/rehber/tipta-uzmanlik', '/bilgi-bankasi/avrupada-tip-egitimi'],
    faqs: [
      { q: 'İtalya’da tıp kaç yıl sürer?', a: 'Altı yıl ve 360 CFU. Program tek aşamalıdır (laurea magistrale a ciclo unico); ayrı bir lisans ve yüksek lisans yoktur. Diploma, altıncı yıldaki değerlendirmeli stajla birlikte hekimlik yetkisi de verir.' },
      { q: 'İtalya’da İngilizce tıp okumak için hangi sınava girilir?', a: 'Devlet üniversitelerinde IMAT’a, özel üniversitelerde (Humanitas, Cattolica, San Raffaele, UniCamillus) üniversitenin kendi sınavına girilir. IMAT yılda bir kez, genellikle Eylül’ün ikinci yarısında yapılır.' },
      { q: '2027 IMAT tarihi belli mi?', a: 'Henüz değil. Bakanlık tarihi her yıl yaz aylarında yayımladığı kararnameyle açıklar. 2026 sınavı 29 Eylül’de, kayıtlar 26 Ağustos–9 Eylül arasında yapıldı.' },
      { q: 'İtalyanca tıpta sınav kalktı mı?', a: 'Giriş sınavı kalktı ama eleme sürüyor. İlk dönem herkese açık; biyoloji, kimya ve fizik derslerinin Aralık ve Ocak’taki ulusal sınavlarında en az 18/30 alınan dersler sıralamada sayılıyor. Yurt dışından katılım için İtalyanca B2 genellikle şart.' },
      { q: 'İtalya’da tıp ücretleri ne kadar?', a: 'Devlet üniversitelerinde ücret gelire (ISEE) göre ya da AB dışı öğrenciye sabit olarak belirlenir; yaklaşık 150–4.000 € aralığındadır. Özel üniversitelerde yaklaşık 20.000–25.000 €; Humanitas 2026/27’de AB dışı öğrenciden 23.206 € alıyor.' },
      { q: 'İtalya’da tıp diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. Denklik sürecinde genellikle ÖSYM’nin Tıp Doktorluğu Seviye Tespit Sınavı (STS) istenir. Üniversite sıralamalarda ilk 1000’de değilse kayıt yılındaki YKS başarı sırası şartı da aranır.' },
      { q: 'Türkiye’den IMAT’a girilebilir mi?', a: 'Evet. IMAT İtalya dışındaki merkezlerde de yapılır; 2026 listesinde Türkiye’de de merkez vardı. Merkezler her yıl değişebildiği için kayıt döneminde güncel listeyi kontrol ediyoruz.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'dis-hekimligi',
    title: 'İtalya’da Diş Hekimliği Okumak',
    seoTitle: 'İtalya’da Diş Hekimliği Okumak 2027: Şartlar ve IMAT',
    description: 'İtalya’da diş hekimliği: 6 yıllık Odontoiatria programı, İngilizce programlarda IMAT, İtalyancada semestre filtro, kontenjanlar, ücretler ve YÖK denkliği.',
    lead: 'İtalya’da diş hekimliği altı yıl sürer ve tıpla aynı giriş sistemini kullanır. Farkı, İngilizce program ve AB dışı kontenjan sayısının çok küçük olmasıdır.',
    summary: 'İtalya’da diş hekimliği (Odontoiatria e Protesi Dentaria) 6 yıl ve 360 CFU süren tek aşamalı bir programdır. İngilizce programlar az sayıdadır ve IMAT ile öğrenci alır; İtalyanca programlara 2025/26’dan beri açık ilk dönem (semestre filtro) ile girilir. Diploma, program içindeki stajla birlikte meslek yetkisi verir.',
    facts: [
      { label: 'Süre', value: '6 yıl, 360 CFU (LM-46, ciclo unico)' },
      { label: 'Dil', value: 'Çoğunlukla İtalyanca · İngilizce: Sapienza, Siena' },
      { label: 'İngilizce giriş', value: 'IMAT (tıp ve veterinerlikle ortak)' },
      { label: 'İtalyanca giriş', value: 'Semestre filtro + ulusal sınavlar' },
      { label: 'AB dışı kontenjan', value: 'İngilizcede ülke genelinde yaklaşık 10 yer' },
      { label: 'Türkiye’de', value: 'YÖK denkliği; 2024 kuralı kapsamında' },
    ],
    body: `## Odontoiatria: programın yapısı

İtalya’da diş hekimliğinin resmi adı **Odontoiatria e Protesi Dentaria**. Tıp gibi tek aşamalı bir yüksek lisans programıdır (**laurea magistrale a ciclo unico**, sınıf LM-46): altı yıl, 360 CFU. Lisans ve yüksek lisans ayrı değildir; mezun olduğunuzda doğrudan meslek diploması alırsınız.

İlk iki yıl tıpla büyük ölçüde ortak temel bilimlerle geçer: anatomi, fizyoloji, biyokimya, histoloji, mikrobiyoloji. Üçüncü yıldan itibaren diş hekimliğinin kendi alanları ağırlık kazanır: protetik, ortodonti, periodontoloji, endodonti, ağız cerrahisi ve pedodonti. Son yıllar büyük ölçüde üniversite kliniklerinde, hasta başında geçer.

2021’de çıkan 163 sayılı yasayla diş hekimliği diploması “abilitante” oldu. Program içinde en az 30 CFU’luk değerlendirmeli bir staj (tirocinio pratico-valutativo) yapılıyor ve bitirme sınavı bu stajda kazanılan becerileri ölçen pratik bir bölüm içeriyor. Böylece mezuniyetten sonra ayrıca girilen devlet sınavı kalktı; İtalya’da çalışmak için yalnızca diş hekimleri siciline kayıt gerekiyor.

## İtalya’da diş hekimliğine giriş: iki yol

Giriş sistemi tıpla aynıdır. Ayrıntılı karşılaştırma için [İtalya’da tıp okumak](/italyada-egitim/bolumler/tip) sayfasına bakabilirsiniz; burada diş hekimliğine özgü farkları özetliyoruz.

- **İngilizce diş hekimliği:** Devlet üniversitelerinde [IMAT](/italyada-egitim/sinavlar/imat) ile. Sınav, tıp ve veterinerlikle aynı gün ve aynı sorularla yapılır; adaylar diş hekimliği tercihleriyle ayrı sıralanır.
- **İtalyanca diş hekimliği:** 2025 reformundan beri açık ilk dönem (semestre filtro). Eylül’de biyoloji, kimya ve fizik derslerine başlanır; Aralık ve Ocak’taki ulusal sınavların sonucuna göre ulusal sıralama yapılır.

Diş hekimliğini tıbbın “daha kolay kardeşi” gibi görmek yanıltıcıdır. IMAT’ta aynı sorulara cevap veriyorsunuz ve İngilizce diş kontenjanı tıbbınkinden çok daha küçük.

## İngilizce diş hekimliği ve kontenjanlar

İngilizce diş hekimliği programı açan devlet üniversitesi sayısı azdır. Bugün iki somut adres var:

- [Roma Sapienza](/universiteler/italya/roma-sapienza-universitesi): 2026/27 çağrısında İngilizce diş hekimliği için 19 AB ve 6 AB dışı yer vardı.
- [Siena](/universiteler/italya/siena-universitesi): İngilizce diş hekimliği programına IMAT ile öğrenci alıyor; Toskana’nın sakin, yürünebilir bir üniversite şehrinde.

2026 IMAT kararnamesinde İngilizce diş hekimliğinde yurt dışında yaşayan AB dışı öğrencilere ayrılan yer ülke genelinde 11 civarındaydı (geçici rakam). Yani her üniversitede tek haneli bir kontenjan söz konusu. Türkiye’de yaşayan aday bu ayrı kontenjanda sıralanır; sıfırın üzerinde puan sıralamaya girmeye yeter, ama yer bulmak için o yıl aynı üniversiteyi seçen birkaç adayın önüne geçmek gerekir.

Bu nedenle İngilizce diş hekimliği isteyen öğrencilerimizle hazırlığı tıp adayı gibi planlıyor, tercih listesinde tıp ve diş hekimliğini birlikte düşünmeyi öneriyoruz. IMAT’ın soru dağılımı ve puanlaması için [IMAT puan hesaplama](/italyada-egitim/sinavlar/imat-puan-hesaplama) sayfasına göz atabilirsiniz.

## İtalyanca diş hekimliği ve semestre filtro

İtalyanca diş hekimliği çok daha fazla üniversitede okutulur: [Padova](/universiteler/italya/padova-universitesi), [Milano](/universiteler/italya/milano-universitesi), [Bologna](/universiteler/italya/bologna-universitesi), [Torino](/universiteler/italya/torino-universitesi), [Pisa](/universiteler/italya/pisa-universitesi), [Napoli Federico II](/universiteler/italya/napoli-federico-ii-universitesi) ve diğerleri. Özel üniversitelerden [Campus Bio-Medico](/universiteler/italya/campus-bio-medico-universitesi) diş hekimliğini İtalyanca okutur.

2026/27’de semestre filtro şöyle işledi: kayıt yaz aylarında Universitaly üzerinden; dersler Eylül başında; her ders için 31 soruluk, 50 dakikalık ulusal sınav; oturumlar 10 Aralık 2026 ve 11 Ocak 2027. Sıralamaya girmek için derslerden en az 18/30 almak gerekiyor; ulusal sıralama Ocak sonunda açıklanıyor. Diş hekimliğine yerleşemeyen öğrenci, kayıtta seçtiği yakın bölümde devam ediyor.

AB dışı kontenjan burada da dardır; örneğin Padova’nın 2026/27 tablosunda diş hekimliği için 25 AB’ye karşılık 2 AB dışı yer vardı. Yurt dışından katılım için Universitaly ön başvurusu ve üniversitelerin çoğunda İtalyanca B2 belgesi gerekiyor. 2027/28 kuralları 2027 yazındaki kararnamelerle kesinleşecek.

## Kabul şartları ve başvuru adımları

1. **Hedef listesi:** İngilizce yol mu, İtalyanca yol mu, ya da tıp + diş hekimliği birlikte mi, kararı erken verin.
2. **Belgeler:** Lise diploması ve transkript, apostil ve yeminli tercüme, diplomanın tanınması için değer belgesi ya da [CIMEA belgesi](/bilgi-bankasi/cimea-dov-nedir).
3. **Universitaly ön başvurusu:** Vize için zorunlu; genellikle ilkbahar–yaz aylarında açılır. Ayrıntılar: [Universitaly ön başvuru](/bilgi-bankasi/universitaly-on-basvuru).
4. **Sınav kaydı:** IMAT için yaz sonunda (2026’da 26 Ağustos–9 Eylül), semestre filtro için yaz başında.
5. **Sıralama ve kayıt:** Sonuçlardan sonra sıralama aşama aşama ilerler; yer çıktığında birkaç gün içinde kayıt ve ödeme yapılır.
6. **Vize ve oturum:** Kabulden sonra konsolosluk randevusu, İtalya’ya varışta oturum izni başvurusu.

## Diş hekimliği ücretleri

| Seçenek | Giriş | Yaklaşık yıllık ücret |
|---|---|---|
| Sapienza, Siena (İngilizce, devlet) | IMAT | Gelire (ISEE) göre ya da AB dışı sabit ücret; genellikle birkaç bin euroyu geçmez |
| İtalyanca devlet programları | Semestre filtro | ISEE’ye göre; örnek Padova AB dışı sabit 2.990 € |
| Özel üniversiteler (İtalyanca) | Kendi usulü | Devletten belirgin biçimde yüksek, sabit |

Devlet üniversitelerinde katkı payı aile gelirine göre hesaplanır; yurt dışındaki gelir için ISEE parificato belgesi hazırlanır. Gelir düzeyi uygun öğrenciler bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir. Diş hekimliğine özgü bir kalem de var: bazı üniversitelerde klinik yıllarda kişisel malzeme ve ekipman masrafı öğrenciye düşer. Bütçeyi yalnızca harç üzerinden kurmayın; şehir bazında yaşam giderleri için [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberine bakabilirsiniz.

## Türkiye’de denklik ve meslek icrası

İtalya’da aldığınız diş hekimliği diplomasıyla Türkiye’de çalışmak için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) gerekir. Denklik mezuniyetten sonra bireysel değerlendirilir; YÖK, programın içeriğini Türkiye’deki diş hekimliği programıyla karşılaştırır ve eksik gördüğünde sınav ya da tamamlama isteyebilir.

Diş hekimliği, YÖK’ün 2024’te özel kurala bağladığı dört alandan biridir (tıp, eczacılık ve hukukla birlikte). Liseyi Türkiye’de bitirip yurt dışında diş hekimliğine kaydolan aday, üniversite YÖK’ün esas aldığı sıralamaların en az ikisinde ilk 1000’de değilse, kayıt yılındaki YKS’de belirli bir başarı sırasını sağlamış olmalıdır (2026’da SAY’da ilk 80 bin olarak uygulandı). Sapienza ve Padova gibi büyük devlet üniversiteleri bu listelerde üst sıralardadır, ancak her üniversite için kayıt yılında ayrıca kontrol etmek gerekir. Önerimiz değişmiyor: kayıt yılınızda YKS’ye girin ve sonucu saklayın.

## Roma mı Siena mı: şehir seçimi

İngilizce diş hekimliğinde seçenek iki şehirle sınırlı olduğu için şehir seçimi de kararın parçası. Roma büyük bir başkent: Sapienza Avrupa’nın en kalabalık üniversitelerinden biri, klinik çeşitlilik yüksek, ulaşım ve sosyal hayat zengin. Karşılığında konaklama pahalı ve şehir temposu yoğun. Siena ise Toskana’da küçük, tarihi ve yürünebilir bir şehir; öğrenci nüfusu şehir nüfusuna oranla büyük, kira ve günlük giderler Roma’ya göre daha makul. Sınıflar küçük olduğu için öğretim üyeleriyle temas daha yakın olur.

İtalyanca yolda ise Kuzey İtalya’daki Padova ve Milano, Orta İtalya’daki Bologna ve Pisa, güneyde Napoli gibi çok farklı ortamlar arasında seçim yaparsınız. Tercih listesini kurarken yalnızca kontenjana değil, yaşam maliyetine ve şehrin size uygunluğuna da bakın. Konaklama seçenekleri için [konaklama hizmetimiz](/italyada-egitim/hizmetler/konaklama) fikir verir.

## Mezuniyet sonrası kariyer

İtalya’da mezunlar diş hekimleri siciline kaydolduktan sonra serbest muayenehanede, özel kliniklerde ya da kamu sağlık hizmetinde çalışabilir. Ortodonti, ağız cerrahisi ve pedodonti gibi alanlarda üç yıllık uzmanlık okulları (scuole di specializzazione) ulusal sınavla öğrenci alır. Serbest çalışmak isteyenlerin vergi kaydını anlamak için [partita IVA](/italyada-egitim/rehber/partita-iva) rehberi işinize yarayabilir.

İngilizce okusanız bile klinik yıllarda hastalarla İtalyanca konuşacaksınız; İtalya’da çalışmak için de iyi düzeyde İtalyanca fiilen şarttır. Dil öğrenimini ilk yıldan başlatmak, iki ülkede de seçeneklerinizi açık tutar. Kendi durumunuzu konuşmak için [başvuru formunu](/basvuru) doldurabilirsiniz.`,
    unis: ['roma-sapienza-universitesi', 'siena-universitesi', 'padova-universitesi', 'milano-universitesi', 'bologna-universitesi', 'torino-universitesi', 'pisa-universitesi', 'napoli-federico-ii-universitesi', 'campus-bio-medico-universitesi'],
    related: ['/italyada-egitim/bolumler/tip', '/italyada-egitim/sinavlar/imat', '/italyada-egitim/sinavlar/imat-puan-hesaplama', '/bilgi-bankasi/yok-denkligi', '/fiyatlar/italya-universite-fiyatlari'],
    faqs: [
      { q: 'İtalya’da diş hekimliği kaç yıl sürer?', a: 'Altı yıl ve 360 CFU. Program tek aşamalıdır; ayrı lisans ve yüksek lisans yoktur. 2021’den beri bitirme sınavı, program içindeki stajla birlikte meslek yetkisi de veriyor.' },
      { q: 'İtalya’da İngilizce diş hekimliği hangi üniversitelerde var?', a: 'Bugün iki somut adres var: Roma Sapienza ve Siena. İkisi de IMAT ile öğrenci alıyor. Sapienza 2026/27’de 6 AB dışı yer ayırdı; liste ve kontenjanlar her yıl kararnameyle değişebiliyor.' },
      { q: 'Diş hekimliği için ayrı bir sınav var mı?', a: 'Hayır. İngilizce programlarda IMAT tıp, diş hekimliği ve veteriner hekimliği için ortak sınavdır; sıralama tercihlerinize göre ayrı yapılır. İtalyanca programlarda da tıpla aynı semestre filtro uygulanır.' },
      { q: 'İtalya’da diş hekimliği ücretleri ne kadar?', a: 'Devlet üniversitelerinde ücret gelire (ISEE) göre ya da AB dışı öğrenciye sabit olarak belirlenir ve genellikle birkaç bin euroyu geçmez. Özel üniversitelerde ücret belirgin biçimde yüksektir; malzeme masraflarını da bütçeye ekleyin.' },
      { q: 'İtalya’da diş hekimliği diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. Diş hekimliği 2024 kuralı kapsamındadır: üniversite sıralamalarda ilk 1000’de değilse kayıt yılındaki YKS başarı sırası şartı aranır. Denklikte YÖK sınav ya da tamamlama isteyebilir.' },
      { q: 'Yerleşemezsem ne olur?', a: 'İngilizce yolda IMAT’a bir sonraki yıl tekrar girebilirsiniz. İtalyanca yolda kayıtta seçtiğiniz yakın bölümde, ilk dönemde kazandığınız kredilerle devam edersiniz.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'eczacilik',
    title: 'İtalya’da Eczacılık Okumak',
    seoTitle: 'İtalya’da Eczacılık Okumak 2027: CEnT-S ve Şartlar',
    description: 'İtalya’da eczacılık: 5 yıllık Farmacia programı, Tor Vergata ve Bologna’da İngilizce seçenek, CEnT-S ile giriş, ücretler, staj ve Türkiye’de YÖK denkliği.',
    lead: 'İtalya’da eczacılık beş yıllık, tek aşamalı bir programdır. İngilizce okumak isteyen için iki somut seçenek var: Roma Tor Vergata ve Bologna’nın Rimini kampüsü.',
    summary: 'İtalya’da eczacılık (Farmacia) 5 yıl ve 300 CFU süren tek aşamalı bir programdır. IMAT ve semestre filtro eczacılığı kapsamaz; her üniversite kendi kabul usulünü uygular. İngilizce programlar Roma Tor Vergata ve Bologna’dadır; Bologna CEnT-S puanı ister. Diploma, program içindeki 30 CFU’luk stajla meslek yetkisi verir.',
    facts: [
      { label: 'Süre', value: '5 yıl, 300 CFU (LM-13, ciclo unico)' },
      { label: 'İngilizce program', value: 'Roma Tor Vergata · Bologna (Rimini)' },
      { label: 'Giriş', value: 'Bologna: CEnT-S · Tor Vergata: kendi seçimi' },
      { label: 'Staj', value: 'En az 30 CFU, program içinde' },
      { label: 'Yıllık ücret', value: 'Devlet: ISEE’ye göre, genellikle birkaç bin euroyu geçmez' },
      { label: 'Türkiye’de', value: 'YÖK denkliği; 2024 kuralı kapsamında' },
    ],
    body: `## Farmacia: programın yapısı

İtalya’da eczacılık **Farmacia** adıyla okunur (İngilizce programlarda Pharmacy). Program, tek aşamalı bir yüksek lisanstır (**laurea magistrale a ciclo unico**, sınıf LM-13): beş yıl, 300 CFU. Üç yıllık bir ara diploma yoktur; mezun olduğunuzda doğrudan yüksek lisans düzeyinde diploma alırsınız.

Aynı sınıfta ikinci bir program daha bulunur: **Chimica e Tecnologia Farmaceutiche (CTF)**. Farmacia eczane ve hasta odaklıyken CTF ilaç geliştirme, sentez ve endüstri tarafına ağırlık verir. İkisi de eczacı olma yolunu açar; hangisini seçeceğiniz, eczanede mi yoksa ilaç sektöründe mi çalışmak istediğinize bağlıdır.

İlk yıllar genel ve inorganik kimya, organik kimya, biyoloji, fizik, matematik ve anatomi ile geçer. Orta yıllarda biyokimya, farmakoloji, farmasötik kimya ve teknoloji, mikrobiyoloji gelir; son yıllarda toksikoloji, farmakognozi, eczacılık mevzuatı ve staj ağırlık kazanır.

## İtalya’da eczacılığa giriş: tıp sisteminin dışında

Eczacılık çoğu zaman tıpla birlikte düşünülür, oysa giriş sistemi farklıdır. [IMAT](/italyada-egitim/sinavlar/imat) eczacılığı kapsamaz; 2025’te tıp ve diş hekimliğine gelen semestre filtro da eczacılığa uygulanmaz. Her üniversite kendi kabul usulünü kendi çağrısında (bando) duyurur: bir kısmı CISIA sınavlarını kullanır, bir kısmı kendi sınavını ya da dosya değerlendirmesini yapar.

Bunun iki sonucu var. Tek bir sınav gününe bağlı değilsiniz ve bazı programlar kabulü yılın erken aylarında sonuçlandırır. Öte yandan her üniversitenin takvimini ayrı izlemek gerekir; özellikle İngilizce programların takvimi ilkbahara kaymıştır.

## İngilizce eczacılık veren iki üniversite

**Roma Tor Vergata — Pharmacy.** [Roma Tor Vergata](/universiteler/italya/roma-tor-vergata-universitesi) 2026/27 çağrısında toplam 80 yer açtı: 60’ı AB vatandaşları ve İtalya’da yaşayanlar için, 20’si vize gerektiren, yurt dışında yaşayan AB dışı öğrenciler için. Seçim üniversitenin kendi usulüyle tek aşamada yapıldı. Derslere ve laboratuvarlara devam zorunlu; dersler Ekim’de başlıyor. Kampüs Roma’nın güneydoğusunda, geniş ve yeşil bir alanda.

**Bologna, Rimini kampüsü — Pharmacy.** [Bologna](/universiteler/italya/bologna-universitesi) 2026/27 için 100 yer açtı ve bunları iki başvuru dönemine böldü. AB dışı yerlerin çoğu (35 yer) birinci dönemde dağıtıldı; 2026’da bu dönemin başvuruları Mart–Nisan arasındaydı ve en geç Mart sonuna kadar alınmış bir [CEnT-S](/italyada-egitim/sinavlar/cent-s) puanı gerekiyordu. Puanı üniversite doğrudan CISIA’dan çekiyor. Rimini, Adriyatik kıyısında, Bologna’ya trenle yaklaşık bir saat uzaklıkta, Bologna’dan daha uygun yaşam maliyetli bir şehir.

| Program | Şehir | Giriş | 2026/27 kontenjan | Başvuru dönemi |
|---|---|---|---|---|
| Pharmacy (Tor Vergata) | Roma | Kendi seçimi | 80 (20 AB dışı) | İlkbahar |
| Pharmacy (Bologna) | Rimini | CEnT-S | 100 (birinci dönemde 35 AB dışı) | Mart–Nisan (1. dönem) |
| Farmacia / CTF (İtalyanca) | Pek çok şehir | Üniversiteye göre | Üniversiteye göre | Genellikle yaz |

## CEnT-S: İngilizce eczacılığın sınavı

CISIA, Kasım 2025’te alana göre ayrılmış İngilizce TOLC sınavlarını (eczacılık için TOLC-F dahil) kaldırdı ve yerine tek bir sınav getirdi: **CEnT-S**. Sınav 55 soru ve 110 dakikadır; matematik, metin ve veri üzerinde akıl yürütme, biyoloji, kimya ve fizik bölümlerinden oluşur. Üniversitede (@UNI) ya da evden çevrim içi (@CASA) alınabilir.

Her üniversite hangi bölümleri değerlendireceğini ve kaç puanı yeterli saydığını kendisi belirler. Eczacılıkta kimya ve biyolojinin ağırlığı yüksektir; hazırlığı buna göre kurmak gerekir. CISIA sınavı yıl içinde birkaç dönemde yapar ve her dönemde bir kez girilebilir. 2027/28’i hedefleyen bir öğrencinin, Bologna’nın birinci başvuru dönemine yetişmek için CEnT-S’e 2026 sonu ile 2027’nin ilk aylarında girmesi en güvenli yoldur. Sınavın ayrıntıları [CEnT-S](/italyada-egitim/sinavlar/cent-s) sayfamızda, İtalyanca programlarda kullanılan TOLC sınavları [TOLC](/italyada-egitim/sinavlar/tolc) sayfamızda.

## İtalyanca eczacılık

Farmacia ve CTF, İtalya’daki devlet üniversitelerinin çoğunda okutulur: [Padova](/universiteler/italya/padova-universitesi), [Milano](/universiteler/italya/milano-universitesi), [Roma Sapienza](/universiteler/italya/roma-sapienza-universitesi), [Pisa](/universiteler/italya/pisa-universitesi), [Torino](/universiteler/italya/torino-universitesi), [Napoli Federico II](/universiteler/italya/napoli-federico-ii-universitesi), [Parma](/universiteler/italya/parma-universitesi) ve daha birçoğu. İngilizce programlara göre yer sayısı geniştir.

Yurt dışında yaşayan AB dışı öğrencilere ayrılan kontenjan yine sınırlıdır ve İtalyanca yeterliği belgelemek ya da üniversitenin dil sınavını geçmek gerekir. Eczane hastayla konuşulan bir meslek olduğu için, İtalya’da çalışmayı düşünen öğrenciye İtalyanca yolu daha uygun buluyoruz. Dil belgesi için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sınavlarına bakabilirsiniz.

## Kabul şartları ve belgeler

- 12 yıllık eğitimi tamamlayan lise diploması ve transkript
- Diplomanın tanınması için değer belgesi ya da [CIMEA belgesi](/bilgi-bankasi/cimea-dov-nedir); apostil ve yeminli tercüme
- İngilizce programlarda CEnT-S puanı (Bologna) ya da üniversitenin seçim usulü (Tor Vergata) ve İngilizce yeterlik
- Vize için [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru)
- İtalyanca programlarda İtalyanca yeterlik

## Staj artık programın içinde

2021’de çıkan 163 sayılı yasa eczacılık diplomasını meslek yetkisi veren diploma yaptı ve yeni düzen 2023/24’ten beri uygulanıyor. Program içinde en az 30 CFU’luk bir eczane stajı var; bitirme sınavında bu stajda kazanılan beceriler pratik bir sınavla ölçülüyor. Böylece mezuniyet sonrası ayrı bir devlet sınavı zorunluluğu kalktı. İtalya’da eczacı olarak çalışmak için yine de eczacılar odasına (Ordine dei Farmacisti) kayıt gerekir.

## Ücretler ve burs

Tor Vergata ve Bologna devlet üniversitesidir. Yıllık katkı payını her biri kendi yönetmeliğinde yayımlar; ücret aile gelirine göre (yurt dışındaki gelir için ISEE parificato) hesaplanır ve genellikle birkaç bin euroyu geçmez. Bazı devlet üniversiteleri yurt dışında yaşayan AB dışı öğrenciye sabit ücret uygular; örneğin Padova’da 2026/27’de bilim alanları için bu tutar 2.990 €. Gelir durumu uygun öğrenciler bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir. Şehirlere göre güncel tablo için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) sayfasına bakabilirsiniz.

## Türkiye’de denklik ve eczacılık yapmak

Türkiye’de eczacı olarak çalışmak için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) gerekir. Denklik mezuniyetten sonra bireysel değerlendirilir; YÖK, dersleri ve staj sürelerini Türkiye’deki eczacılık programıyla karşılaştırır, eksik gördüğünde sınav ya da tamamlama isteyebilir.

Eczacılık, YÖK’ün 2024’te özel kurala bağladığı dört alandan biridir. Liseyi Türkiye’de bitirip yurt dışında eczacılığa kaydolan aday, üniversite YÖK’ün esas aldığı sıralamaların en az ikisinde ilk 1000’de değilse, kayıt yılındaki YKS’de belirli bir başarı sırasını sağlamış olmalıdır (2026’da SAY’da ilk 100 bin olarak uygulandı). Bologna ve Tor Vergata gibi üniversitelerin durumunu kayıt yılınızda birlikte kontrol ediyoruz; en güvenli yol, kayıt yılınızda YKS’ye girip sonucu saklamaktır.

## Eczacılık mı tıp mı?

Sağlık alanına ilgi duyan birçok öğrenci tıp ile eczacılık arasında kalır. İki program arasındaki fark yalnızca süre değildir. Tıpta İngilizce yol tek bir sınav gününe (IMAT) ve küçük AB dışı kontenjanlara bağlıdır; İtalyanca yolda ise semestre filtro ve ulusal sıralama vardır. Eczacılıkta her üniversite kendi takvimini ve usulünü uygular, başvurular ilkbaharda sonuçlanabilir ve tek bir sınava bağlı kalmazsınız.

İçerik olarak eczacılık kimya ağırlıklıdır: organik kimya, analitik kimya ve farmasötik kimya programın omurgasıdır. Hasta başında tanı ve tedaviden çok, ilacın kendisiyle, etkileşimleriyle ve doğru kullanımıyla ilgilenirsiniz. Kimyayı seven, laboratuvarda çalışmaktan keyif alan ve ilaç sektörünü de bir seçenek olarak gören öğrenci için eczacılık güçlü bir alternatiftir. Tıp tarafını incelemek isterseniz [İtalya’da tıp okumak](/italyada-egitim/bolumler/tip) sayfamıza bakabilirsiniz.

## Mezuniyet sonrası kariyer

Mezunlar topluluk eczanesinde, hastane eczanesinde, ilaç endüstrisinde (üretim, kalite güvencesi, ruhsatlandırma, klinik araştırma), kozmetik ve gıda takviyesi sektöründe ya da akademide çalışabilir. İtalya’nın güçlü ilaç sanayisi özellikle Lombardiya, Lazio ve Toskana’da yoğunlaşır. Uzmanlaşmak isteyenler için hastane eczacılığı uzmanlık okulları ve endüstriye yönelik ikinci düzey master programları vardır. Mezuniyet sonrası seçenekler için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberine bakabilirsiniz.

İki İngilizce program ve İtalyanca seçenekler arasında karar vermek için [başvuru formunu](/basvuru) doldurabilirsiniz; CEnT-S takvimini ve belge hazırlığını birlikte planlayalım.`,
    unis: ['roma-tor-vergata-universitesi', 'bologna-universitesi', 'padova-universitesi', 'milano-universitesi', 'roma-sapienza-universitesi', 'pisa-universitesi', 'torino-universitesi', 'napoli-federico-ii-universitesi', 'parma-universitesi'],
    related: ['/italyada-egitim/sinavlar/cent-s', '/italyada-egitim/sinavlar/tolc', '/italyada-egitim/bolumler/tip', '/bilgi-bankasi/yok-denkligi', '/fiyatlar/italya-universite-fiyatlari'],
    faqs: [
      { q: 'İtalya’da eczacılık kaç yıl sürer?', a: 'Beş yıl ve 300 CFU. Program tek aşamalıdır (LM-13); mezun olduğunuzda doğrudan yüksek lisans düzeyinde diploma alırsınız. Aynı sınıfta ilaç endüstrisine yönelik CTF programı da vardır.' },
      { q: 'İtalya’da İngilizce eczacılık var mı?', a: 'Var, iki devlet üniversitesinde: Roma Tor Vergata ve Bologna’nın Rimini kampüsü. 2026/27’de Tor Vergata 80, Bologna 100 öğrenci aldı; ikisi de yurt dışında yaşayan AB dışı öğrencilere ayrı yer ayırıyor.' },
      { q: 'Eczacılık için IMAT gerekir mi?', a: 'Hayır. IMAT yalnızca tıp, diş hekimliği ve veteriner hekimliği içindir. Bologna’nın İngilizce programı CEnT-S puanı ister; Tor Vergata kendi seçim usulünü uygular. İtalyanca programlarda giriş üniversiteye göre değişir.' },
      { q: 'İngilizce eczacılık başvuruları ne zaman?', a: 'Erken. Bologna’nın AB dışı yerlerinin çoğu Mart–Nisan’daki birinci dönemde dağıtılıyor ve CEnT-S puanının bundan önce alınmış olması gerekiyor. 2027/28 için sınava 2026 sonu ya da 2027 başında girmeyi planlayın.' },
      { q: 'İtalya’da eczacılık diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. Eczacılık 2024 kuralının kapsamındadır: üniversite sıralamalarda ilk 1000’de değilse kayıt yılındaki YKS başarı sırası şartı aranır. Denklikte sınav ya da tamamlama istenebilir.' },
      { q: 'Mezuniyetten sonra devlet sınavı var mı?', a: '2023/24’ten beri yok. Staj programın içinde ve bitirme sınavı pratik bir değerlendirme içeriyor; diploma meslek yetkisi veriyor. İtalya’da çalışmak için eczacılar odasına kayıt ve iyi düzeyde İtalyanca gerekir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'hemsirelik',
    title: 'İtalya’da Hemşirelik Okumak',
    seoTitle: 'İtalya’da Hemşirelik Okumak 2027: Sınav ve Şartlar',
    description: 'İtalya’da hemşirelik: 3 yıllık meslek yetkili lisans, Eylül’deki giriş sınavı, Sapienza, Palermo ve UniCamillus’ta İngilizce program, ücretler ve denklik.',
    lead: 'İtalya’da hemşirelik üç yıllık, mezuniyette meslek yetkisi veren bir lisans programıdır. Programların çoğu İtalyanca; İngilizce okutan üniversite sayısı birkaç taneyle sınırlı.',
    summary: 'İtalya’da hemşirelik (Infermieristica) 3 yıl ve 180 CFU süren, meslek yetkisi veren bir lisanstır. Giriş, her yıl Eylül’de üniversitelerin bakanlık çerçevesinde yaptığı 60 soruluk sınavla olur; IMAT ve semestre filtro uygulanmaz. İngilizce programlar Sapienza, Palermo ve UniCamillus’tadır; klinik staj büyük ölçüde İtalyanca yürür.',
    facts: [
      { label: 'Süre', value: '3 yıl, 180 CFU (L/SNT1)' },
      { label: 'Dil', value: 'Çoğunlukla İtalyanca · İngilizce: Sapienza, Palermo, UniCamillus' },
      { label: 'Giriş', value: 'Eylül’de üniversite sınavı (60 soru, 100 dakika)' },
      { label: 'Diploma', value: 'Meslek yetkisi veren lisans (laurea abilitante)' },
      { label: 'Yıllık ücret', value: 'Devlet: ISEE’ye göre · Özel: daha yüksek, sabit' },
      { label: 'Türkiye’de', value: 'YÖK denkliği (olağan süreç)' },
    ],
    body: `## Infermieristica: programın yapısı

İtalya’da hemşirelik **Infermieristica** adıyla okunur (İngilizce programlarda Nursing). Tıbbın alt dalı değil, “sağlık meslekleri” (professioni sanitarie) adı verilen ayrı bir grubun lisans programıdır: sınıf **L/SNT1**, üç yıl, 180 CFU. Lisans düzeyindeki bir **laurea triennale** olduğu halde diploma doğrudan meslek yetkisi verir; üniversiteler bu programları “laurea abilitante” diye tanımlar.

Program teori ve klinik uygulamanın iç içe geçtiği bir yapıdadır. Toplam kredinin önemli bir kısmı (genellikle 60 CFU civarı) hastane ve toplum sağlığı birimlerindeki stajlara ayrılır. Dersler anatomi, fizyoloji, biyokimya, mikrobiyoloji ve farmakolojiden başlar; hemşirelik bilimi, iç hastalıkları ve cerrahi hemşireliği, pediatri, ruh sağlığı, acil bakım ve halk sağlığıyla devam eder. Bitirme sınavında pratik bir değerlendirme ve tez savunması yapılır.

Lisanstan sonra iki yıllık **laurea magistrale** (LM/SNT1, Scienze Infermieristiche e Ostetriche) ile yönetim, eğitim ve araştırma yoluna devam etmek mümkündür. Ayrıca belirli klinik alanlarda birinci düzey master programları vardır.

## İtalya’da hemşireliğe giriş sınavı

Hemşirelik tıptan farklı bir giriş sistemine sahiptir: [IMAT](/italyada-egitim/sinavlar/imat) yoktur ve 2025’te tıbba gelen semestre filtro hemşireliği kapsamaz. Her yıl Eylül’de üniversiteler, bakanlığın kararnameyle belirlediği çerçevede kendi giriş sınavlarını yapar. 2026/27’de bu çerçeveyi Ağustos 2026’da yayımlanan kararname çizdi: **60 çoktan seçmeli soru, 100 dakika**.

Palermo’nun 2026/27 çağrısındaki dağılım ağırlığın nerede olduğunu gösteriyor:

| Bölüm | Soru sayısı |
|---|---|
| Okuduğunu anlama ve genel bilgi | 4 |
| Mantık ve problem çözme | 5 |
| Biyoloji | 23 |
| Kimya | 15 |
| Fizik ve matematik | 13 |

Sınav, İngilizce programlarda İngilizce, İtalyanca programlarda İtalyanca yapılır. Yurt dışında yaşayan AB dışı adaylar için ayrı kontenjan ve ayrı sıralama vardır. Hazırlıkta lise biyoloji ve kimyasını sağlamlaştırmak en verimli yatırımdır.

## İngilizce hemşirelik programları

İngilizce hemşirelikte seçenek azdır ve her yıl değişebilir. 2026/27 için doğrulayabildiğimiz programlar:

- [Roma Sapienza](/universiteler/italya/roma-sapienza-universitesi): İngilizce Nursing programına kabul çağrısı yayımladı; sınav kaydı için küçük bir katkı payı (2026’da 35 €) alındı.
- [Palermo](/universiteler/italya/palermo-universitesi): İngilizce Nursing için AB ve İtalya’da yaşayanlara 36, ikinci bir gruba 26 yer ayırdı (bakanlık onayına kadar geçici). Sınav Eylül ortasında yapıldı. Sicilya’da yaşam maliyeti kuzeye göre belirgin biçimde düşüktür.
- [UniCamillus](/universiteler/italya/unicamillus-universitesi) (Roma, özel): BSc Nursing programının dersleri İngilizce; üniversite stajların İtalyanca yürütüldüğünü açıkça belirtiyor.

Napoli’deki [Luigi Vanvitelli Üniversitesi](/universiteler/italya/luigi-vanvitelli-universitesi) de 2025/26’da 20 kişilik (10 AB, 10 AB dışı) İngilizce hemşirelik programına öğrenci aldı; 2027/28 durumunu çağrı yayımlandığında kontrol ediyoruz.

| Üniversite | Tür | Şehir | Dil | Not |
|---|---|---|---|---|
| Sapienza | Devlet | Roma | İngilizce | Eylül sınavı |
| Palermo | Devlet | Palermo | İngilizce | Ayrı AB dışı grup |
| UniCamillus | Özel | Roma | İngilizce (staj İtalyanca) | Sabit ücret |
| Luigi Vanvitelli | Devlet | Napoli | İngilizce | 2025/26’da 20 yer |
| Humanitas, Milano, Padova vb. | Devlet/Özel | Çeşitli | İtalyanca | Geniş kontenjan |

## Klinik staj ve dil gerçeği

Hemşirelik programının en ağır kısmı hastanede geçer. UniCamillus, bitirme sınavına girebilmek için toplam yaklaşık 4.600 saatlik teorik ve uygulamalı çalışma gerektiğini yazıyor. Bu saatlerin önemli bölümü İtalyan hastalarla ve İtalyanca konuşan ekiplerle geçer.

Bu yüzden İngilizce program seçen öğrenciye de İtalyancaya ilk günden başlamasını öneriyoruz. İtalyancayı B1–B2’ye taşıyabilecek bir öğrenci için İtalyanca programlar hem çok daha fazla üniversite hem daha geniş kontenjan demektir. Dil belgesi için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sınavlarına bakabilirsiniz; İtalya’da dil hazırlığı yapmak isteyenler için [İtalya dil okulları](/yurtdisi-dil-okullari/italya) seçeneği de var.

## İtalyanca hemşirelik

Infermieristica neredeyse her devlet üniversitesinde, birçok şehirde ve hastane kampüsünde okutulur: [Milano](/universiteler/italya/milano-universitesi), [Padova](/universiteler/italya/padova-universitesi), [Bologna](/universiteler/italya/bologna-universitesi), [Torino](/universiteler/italya/torino-universitesi) ve diğerleri. Özel üniversitelerden [Humanitas](/universiteler/italya/humanitas-universitesi) hemşireliği İtalyanca okutur. Giriş sınavı İngilizce programlarla aynı ulusal çerçevede, İtalyanca yapılır. Yurt dışında yaşayan AB dışı öğrenciler için ayrı kontenjan vardır ve İtalyanca yeterliği belgelemek ya da üniversitenin dil sınavını geçmek gerekir.

## Hemşirelik öğrencisinin üç yılı

Birinci yıl temel bilimler ağırlıklıdır: anatomi, fizyoloji, biyokimya, mikrobiyoloji ve hemşireliğe giriş. Bu yılın sonunda ilk klinik staj başlar; öğrenci hasta bakımının temel uygulamalarını (yaşam bulguları, hijyen, hasta güvenliği) bir sorumlu hemşirenin gözetiminde öğrenir.

İkinci yıl iç hastalıkları, cerrahi, farmakoloji ve patoloji dersleriyle geçer; stajlar dahiliye ve cerrahi servislerine kayar ve süreleri uzar. Üçüncü yılda yoğun bakım, acil, pediatri, ruh sağlığı ve toplum sağlığı gibi alanlarda rotasyonlar yapılır; öğrenci giderek daha bağımsız çalışır. Son dönemde tez hazırlanır ve bitirme sınavındaki pratik değerlendirmeye girilir.

Stajlar vardiyalı çalışma düzenine göre planlanabilir; bu da yarı zamanlı iş bulmayı zorlaştırır. Bütçeyi buna göre kurmak gerekir. Öğrenciyken çalışma kuralları için [öğrenciyken çalışma](/italyada-egitim/rehber/ogrenciyken-calisma) rehberine bakabilirsiniz.

## Başvuru takvimi ve belgeler

Hemşirelikte takvim yaz aylarına sıkışır. Çağrılar genellikle Temmuz–Ağustos’ta yayımlanır, sınav Eylül ortasında yapılır, kayıtlar Eylül sonunda kapanır. AB dışı adayın bundan önce vize için [Universitaly ön başvurusunu](/bilgi-bankasi/universitaly-on-basvuru) tamamlamış olması gerekir. Bu kadar dar bir pencerede hazırlıksız yakalanmamak için belgeleri ilkbaharda tamamlamanızı öneriyoruz:

- 12 yıllık eğitimi gösteren lise diploması ve transkript (Türkiye’deki lise diploması bu koşulu karşılar)
- Diplomanın tanınması için değer belgesi ya da [CIMEA belgesi](/bilgi-bankasi/cimea-dov-nedir)
- [Apostil ve yeminli tercüme](/bilgi-bankasi/apostil-ve-yeminli-tercume)
- İngilizce programlarda İngilizce, İtalyanca programlarda İtalyanca yeterlik
- Pasaport ve vize belgeleri

## Hemşirelik ücretleri

Devlet üniversitelerinde katkı payı aile gelirine göre hesaplanır (yurt dışındaki gelir için ISEE parificato) ve genellikle yıllık birkaç yüz eurodan birkaç bin euroya kadar değişir. Bazı üniversiteler yurt dışında yaşayan AB dışı öğrenciye sabit ücret uygular; örneğin Padova’da 2026/27’de bilim alanları için bu tutar 2.990 €. Gelir durumu uygun öğrenciler bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir. Özel üniversitelerde ücret daha yüksektir ve sabittir; UniCamillus’un güncel tutarını başvuru döneminde yönetmelikten kontrol ediyoruz.

## İtalya’da çalışmak ve Türkiye’de denklik

İtalya’da hemşire olarak çalışmak için diplomanın yanında hemşireler odasına (**OPI**, Ordine delle Professioni Infermieristiche) kayıt gerekir. İtalya’da ve genel olarak Avrupa’da hemşire açığı bilinen bir konudur; bu, mezunlar için iş bulma açısından olumlu bir tablo yaratır. Ancak hastane ortamında iyi düzeyde İtalyanca fiilen şarttır. AB içinde başka bir ülkede çalışmak isteyenler için hemşirelik, mesleki tanınmanın Avrupa direktifiyle düzenlendiği mesleklerden biridir.

Türkiye’de çalışmak için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) gerekir. Hemşirelik, YÖK’ün 2024’te YKS başarı sırası şartına bağladığı dört alan (tıp, diş hekimliği, eczacılık, hukuk) arasında değildir; olağan denklik sürecine tabidir. Dikkat edilmesi gereken nokta süre farkıdır: İtalyan programı üç yıl, Türkiye’deki hemşirelik lisansı dört yıl. YÖK dersleri ve uygulama saatlerini karşılaştırır, eksik gördüğünde sınav ya da tamamlama isteyebilir. Kurallar değişebildiği için kayıttan önce güncel durumu birlikte kontrol ediyoruz.

## Tıp mı hemşirelik mi?

İki programın yapısı çok farklıdır. Tıp altı yıl sürer ve iki giriş yolunda da kontenjan dardır; ayrıntılar [İtalya’da tıp okumak](/italyada-egitim/bolumler/tip) sayfasında. Hemşirelik üç yıldır, giriş her üniversitenin Eylül sınavıyla yapılır ve mezun olduğunuz gün meslek yetkiniz olur. İki meslek birbirinin yedeği değildir; ancak sağlık alanında daha kısa bir eğitimle mesleğe başlamak isteyen öğrenci için hemşirelik ciddi bir seçenektir. Hangi programın size uyduğunu konuşmak için [başvuru formunu](/basvuru) doldurabilirsiniz.`,
    unis: ['roma-sapienza-universitesi', 'palermo-universitesi', 'unicamillus-universitesi', 'luigi-vanvitelli-universitesi', 'humanitas-universitesi', 'milano-universitesi', 'padova-universitesi', 'bologna-universitesi', 'torino-universitesi'],
    related: ['/italyada-egitim/bolumler/tip', '/italyada-egitim/sinavlar/cils-celi', '/bilgi-bankasi/yok-denkligi', '/italyada-egitim/hizmetler/universite-kayit', '/fiyatlar/italya-universite-fiyatlari'],
    faqs: [
      { q: 'İtalya’da hemşirelik kaç yıl sürer?', a: 'Üç yıl ve 180 CFU. Program lisans düzeyindedir ve diploma doğrudan meslek yetkisi verir. İsteyen sonrasında iki yıllık yüksek lisansa (LM/SNT1) devam edebilir.' },
      { q: 'İtalya’da İngilizce hemşirelik okunur mu?', a: 'Okunur ama seçenek az. 2026/27 için doğruladığımız İngilizce programlar Sapienza, Palermo ve UniCamillus’ta; Luigi Vanvitelli de 2025/26’da İngilizce program açtı. Klinik stajlarda İtalyanca her durumda gerekecek.' },
      { q: 'Hemşirelik için hangi sınava girilir?', a: 'IMAT değil. Her üniversite Eylül’de, bakanlığın belirlediği ulusal çerçevede bir sınav yapar: 60 soru, 100 dakika; ağırlık biyoloji ve kimyada. İngilizce programlarda sınav İngilizcedir.' },
      { q: 'İtalya’da hemşirelik başvuruları ne zaman?', a: 'Çağrılar genellikle Temmuz–Ağustos’ta yayımlanır, sınav Eylül ortasında yapılır. Yurt dışından başvuranların vize için Universitaly ön başvurusunu da yapması gerektiğinden hazırlığa ilkbaharda başlamak gerekir.' },
      { q: 'İtalya’da hemşirelik diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. Hemşirelik YKS sıralama şartı aranan dört alandan biri değildir. Program üç yıl olduğu için YÖK ders ve uygulama saatlerini karşılaştırır, eksik görürse sınav ya da tamamlama isteyebilir.' },
      { q: 'Mezun olunca İtalya’da çalışabilir miyim?', a: 'Diploma meslek yetkisi verir; çalışmak için hemşireler odasına (OPI) kayıt ve iyi düzeyde İtalyanca gerekir. Oturum ve çalışma izni koşulları vatandaşlığınıza göre ayrıca değerlendirilir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'veterinerlik',
    title: 'İtalya’da Veterinerlik Okumak',
    seoTitle: 'İtalya’da Veterinerlik Okumak 2027: IMAT ve Şartlar',
    description: 'İtalya’da veterinerlik: 5 yıllık tek aşamalı program, Bologna’da İngilizce bölüm ve IMAT, İtalyancada semestre filtro, ücretler ve Türkiye’de YÖK denkliği.',
    lead: 'İtalya’da veteriner hekimlik beş yıl sürer ve lisansla yüksek lisansı tek programda birleştirir. İngilizce program Bologna’dadır ve IMAT ile öğrenci alır; İtalyanca yolda eleme ilk dönemin sonunda yapılır.',
    summary: 'İtalya’da veterinerlik (Medicina Veterinaria) 5 yıl ve 300 CFU süren tek aşamalı bir programdır. Tamamen İngilizce tek program Bologna Üniversitesi’nde açıldı ve IMAT ile öğrenci alıyor. İtalyanca programlara 2025/26’dan beri semestre filtro ile girilir. Diploma, program içindeki stajla birlikte meslek yetkisi verir.',
    facts: [
      { label: 'Süre', value: '5 yıl, 300 CFU (LM-42, ciclo unico)' },
      { label: 'İngilizce program', value: 'Bologna (Ozzano dell’Emilia kampüsü)' },
      { label: 'İngilizce giriş', value: 'IMAT (tıp ve diş hekimliğiyle ortak)' },
      { label: 'İtalyanca giriş', value: 'Semestre filtro + Aralık/Ocak ulusal sınavları' },
      { label: 'Yıllık ücret', value: 'Devlet: ISEE’ye göre, genellikle birkaç bin euroyu geçmez' },
      { label: 'Türkiye’de', value: 'YÖK denkliği (YKS şartı olan dört alandan değil)' },
    ],
    body: `## Medicina Veterinaria: programın yapısı

İtalya’da veteriner hekimlik **Medicina Veterinaria** adıyla okunur. Program, lisans ve yüksek lisansın ayrılmadığı tek aşamalı bir yüksek lisanstır (**laurea magistrale a ciclo unico**, sınıf LM-42): beş yıl, 300 CFU. Üç yıl sonra ara diploma alıp ayrılmak mümkün değildir.

İlk yıllar temel bilimlere, hayvan anatomisi, histoloji ve fizyolojisine ayrılır. Orta yıllarda patoloji, mikrobiyoloji, parazitoloji, farmakoloji ve hayvan besleme gelir. Son yıllarda küçük ve büyük hayvan kliniği, cerrahi, üreme, enfeksiyon hastalıkları, hayvancılık ve gıda güvenliği (et, süt ve gıda denetimi) ağırlık kazanır. Öğrenciler üniversite veteriner hastanesinde, çiftliklerde ve mezbahalarda uygulama yapar. Program yoğundur ve devam ister; laboratuvar ve klinik derslerinde devam zorunluluğu genellikle sıkı biçimde uygulanır.

İtalyan veteriner fakültelerinin önemli bir bölümü Avrupa Veteriner Eğitim Kurumları Birliği’nin (EAEVE) değerlendirme sistemine tabidir; bu, Avrupa içinde mesleki tanınma açısından bakılması gereken bir göstergedir. Programı seçerken fakültenin güncel EAEVE durumunu kontrol etmenizi öneriyoruz.

## İtalya’da veterinerliğe iki giriş yolu

- **İngilizce veterinerlik:** [Bologna Üniversitesi](/universiteler/italya/bologna-universitesi), İtalya’daki ilk tamamen İngilizce veterinerlik programını 2025/26’da başlattı. Öğrenci seçimi [IMAT](/italyada-egitim/sinavlar/imat) ile yapılıyor.
- **İtalyanca veterinerlik:** 2025 reformundan beri açık ilk dönem (semestre filtro). Kayıt yaz aylarında, eleme Aralık–Ocak’taki ulusal sınavlarla.

Hangisinin size uyduğu büyük ölçüde İtalyanca düzeyinize bağlıdır. İtalyancanız yoksa ya da bir yılda üniversite düzeyine çıkaramayacaksanız gerçekçi yol İngilizce programdır; bunun bedeli tek bir üniversite ve çok küçük bir kontenjandır.

## İngilizce veterinerlik: Bologna ve IMAT

Bologna’nın İngilizce programı, şehre yaklaşık 15 kilometre uzaklıktaki **Ozzano dell’Emilia** kampüsünde yürütülüyor; burada üniversitenin veteriner hastanesi ve uygulama çiftlikleri de bulunuyor. Dersler 2025/26’da Ekim’de başladı; ilk yıl için açıklanan toplam kontenjan 50 kişiydi.

Giriş sınavı IMAT; yani İngilizce veterinerliğe hazırlanırken tıp adaylarıyla aynı sınava çalışırsınız, ama sıralamaya veterinerlik tercihinizle girersiniz. Sınav 60 soru ve 100 dakikadır; ağırlık biyoloji (23 soru) ve kimyadadır (15 soru). 2026’da sınav 29 Eylül’de yapıldı; 2027/28 tarihi yaz aylarında yayımlanacak kararnameyle belli olacak.

Yurt dışında yaşayan AB dışı adaylar ayrı kontenjanda ve ayrı sıralamada değerlendirilir. 2026 IMAT kararnamesinde İngilizce veterinerlik için bu gruba ayrılan yer yalnızca birkaç kişilikti (geçici rakamla 7). Sıralamaya girmek için sıfırın üzerinde puan yeterli olsa da bu kadar küçük bir kontenjanda yüksek puan hedeflemek gerekir. Denemelerde kendi puanınızı [IMAT puan hesaplama](/italyada-egitim/sinavlar/imat-puan-hesaplama) sayfasıyla takip edebilirsiniz.

## İtalyanca veterinerlik ve semestre filtro

İtalyanca veterinerlik çok daha fazla üniversitede okutulur. Öne çıkan fakülteler:

| Üniversite | Kampüs | Dil | Giriş |
|---|---|---|---|
| Bologna | Ozzano dell’Emilia | İngilizce + İtalyanca | IMAT / semestre filtro |
| Padova | Legnaro | İtalyanca | Semestre filtro |
| Milano | Lodi | İtalyanca | Semestre filtro |
| Torino | Grugliasco | İtalyanca | Semestre filtro |
| Pisa | Pisa | İtalyanca | Semestre filtro |
| Napoli Federico II | Napoli | İtalyanca | Semestre filtro |
| Parma, Perugia, Bari, Messina, Sassari, Teramo, Camerino | Çeşitli | İtalyanca | Semestre filtro |

2026/27’de sistem şöyle işledi: Universitaly üzerinden kayıt Temmuz–Ağustos başında; dersler Eylül başında; ortak dersler fizik, kimya ve biyokimyaya giriş, biyoloji. Her ders için 31 soruluk ulusal sınav (21 çoktan seçmeli, 10 kısa yanıtlı); oturumlar 10 Aralık 2026 ve 11 Ocak 2027. İki oturuma da girilebiliyor; her derste iyi olan not sayılıyor, ama sayılması için en az 18/30 gerekiyor. Kayıtta en az on üniversite ve yerleşemezseniz devam edebileceğiniz yakın bölümler seçiliyor; ilk dönem için bir katılım ücreti (2026/27’de 250 €) alınıyor. Kötü senaryoda dönem boşa gitmiyor, ama veterinerlikte yer bulmak da kesinleşmiş olmuyor.

Yurt dışında yaşayan AB dışı adaylar için kontenjan sınırlıdır; vize için Universitaly ön başvurusu ve üniversitelerin çoğunda İtalyanca B2 belgesi gerekir. Dil belgesi için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sınavlarına bakabilirsiniz.

## Kampüs hayatı ve şehir seçimi

Veteriner fakültelerinin çoğu, hastane ve çiftlik alanına ihtiyaç duydukları için şehir merkezinin dışındaki kampüslerdedir: Bologna’nın fakültesi Ozzano dell’Emilia’da, Padova’nınki Legnaro’da, Milano’nunki Lodi’de, Torino’nunki Grugliasco’da. Bu, günlük hayatı doğrudan etkiler. Bazı öğrenciler büyük şehirde oturup her gün trenle ya da otobüsle kampüse gider; bazıları kampüse yakın küçük bir kasabada yaşamayı seçer. İlki sosyal hayat, ikincisi zaman ve kira açısından avantajlıdır.

Klinik yıllarda gece nöbetleri ve büyük hayvan uygulamaları da programın parçasıdır; bu nedenle ulaşım planını erken yapmak gerekir. Konaklama arayışı için [konaklama hizmetimiz](/italyada-egitim/hizmetler/konaklama) ve [yurt başvurusu](/italyada-egitim/hizmetler/yurt-basvurusu) sayfalarımız fikir verir. Hangi şehirlerin öğrenci hayatı açısından öne çıktığını [öğrenci şehirleri](/italyada-egitim/rehber/ogrenci-sehirleri) rehberinde anlattık.

## Kabul şartları ve başvuru adımları

1. 12 yıllık eğitimi tamamlayan lise diploması ve transkript.
2. Diplomanın tanınması için değer belgesi ya da [CIMEA belgesi](/bilgi-bankasi/cimea-dov-nedir); apostil ve yeminli tercüme.
3. Vize için [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru).
4. İngilizce yolda IMAT kaydı (genellikle Ağustos sonu–Eylül başı); İtalyanca yolda semestre filtro kaydı (genellikle Temmuz).
5. Sıralama sonrası kayıt, ardından konsolosluk randevusu ve İtalya’da [oturum izni](/italyada-egitim/hizmetler/oturum-izni).

## Veterinerlik ücretleri ve burs

İtalya’da veteriner fakültelerinin tamamına yakını devlet üniversitelerindedir. Katkı payı aile gelirine göre hesaplanır (yurt dışındaki gelir için ISEE parificato) ve genellikle yıllık birkaç yüz eurodan birkaç bin euroya kadar değişir. Bazı üniversiteler yurt dışında yaşayan AB dışı öğrenciye sabit ücret uygular; örneğin Padova’nın 2026/27 tablosunda bilim alanları için bu tutar 2.990 €. Gelir durumu uygun öğrenciler bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir. Fakültelerin çoğu şehir merkezinin dışındaki kampüslerde olduğu için ulaşım ve konaklamayı da bütçeye ekleyin; şehir bazında giderler için [yaşam maliyeti](/italyada-egitim/rehber/yasam-maliyeti) rehberine bakabilirsiniz.

## Mezuniyetten sonra İtalya’da çalışmak

2021’de çıkan 163 sayılı yasayla veterinerlik diploması “abilitante” oldu: bitirme sınavını geçen kişi ayrı bir devlet sınavına girmeden meslek yetkisi alıyor. Yeni düzen 2023/24’ten beri uygulanıyor. Yasa en az 30 CFU’luk değerlendirmeli bir stajın programın içinde yapılmasını istiyor; bitirme sınavı tez savunmasından önce bir uygulama sınavı içeriyor. Staj; küçük hayvan kliniği, büyük hayvan ve çiftlik hekimliği ile gıda hijyeni ve denetimi gibi alanlara bölünür, yani son yılda farklı ortamlarda çalışarak mesleğin bütün yüzlerini görürsünüz. İtalya’da çalışmak için veteriner hekimler odasına (Ordine dei Medici Veterinari) kayıt gerekir.

Mezunlar küçük hayvan kliniklerinde, çiftlik hayvanları hekimliğinde, kamu sağlık birimlerinde (gıda güvenliği ve hayvan sağlığı denetimi), ilaç ve yem sektöründe ya da araştırmada çalışabilir. Uzmanlık okulları ve Avrupa uzmanlık kurulları (European Colleges) daha ileri bir kariyer yolu sunar. İngilizce programda okusanız bile stajda hayvan sahipleriyle ve çiftliklerde İtalyanca konuşacağınızı unutmayın.

## Türkiye’de denklik

İtalya’da aldığınız veterinerlik diplomasıyla Türkiye’de çalışmak için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) gerekir. YÖK’ün 2024’te getirdiği YKS başarı sırası şartı bugün tıp, diş hekimliği, eczacılık ve hukuk için geçerlidir; veterinerlik bu dört alan arasında değildir. Denklik mezuniyetten sonra bireysel değerlendirilir; YÖK programın içeriğini Türkiye’deki beş yıllık veteriner fakültesi programıyla karşılaştırır ve eksik görürse sınav ya da tamamlama isteyebilir. Kurallar son yıllarda birkaç kez değiştiği için kayıt yılınızdaki güncel duruma birlikte bakıyoruz.

Hangi yolun size uyduğunu konuşmak için [başvuru formunu](/basvuru) doldurabilirsiniz; IMAT hazırlığını ve İtalyanca planını birlikte kuralım.`,
    unis: ['bologna-universitesi', 'padova-universitesi', 'milano-universitesi', 'torino-universitesi', 'pisa-universitesi', 'napoli-federico-ii-universitesi', 'parma-universitesi', 'perugia-universitesi', 'bari-aldo-moro-universitesi', 'messina-universitesi', 'sassari-universitesi', 'teramo-universitesi'],
    related: ['/italyada-egitim/sinavlar/imat', '/italyada-egitim/bolumler/tip', '/italyada-egitim/sinavlar/cils-celi', '/bilgi-bankasi/yok-denkligi', '/fiyatlar/italya-universite-fiyatlari'],
    faqs: [
      { q: 'İtalya’da veterinerlik kaç yıl sürer?', a: 'Beş yıl ve 300 CFU. Program tek aşamalıdır (LM-42); mezun olduğunuzda doğrudan yüksek lisans düzeyinde diploma alırsınız ve 2023/24’ten beri bu diploma meslek yetkisi de verir.' },
      { q: 'İtalya’da İngilizce veterinerlik var mı?', a: 'Var. Bologna Üniversitesi 2025/26’da Ozzano dell’Emilia kampüsünde İtalya’nın ilk tamamen İngilizce veterinerlik programını açtı. Giriş IMAT ile; AB dışı kontenjan birkaç kişilik.' },
      { q: 'Veterinerlik için hangi sınava girilir?', a: 'İngilizce programda tıp ve diş hekimliğiyle ortak olan IMAT’a. İtalyanca programlarda giriş sınavı yok; ilk dönem herkese açık ve fizik, kimya, biyoloji derslerinin Aralık–Ocak ulusal sınavlarına göre sıralama yapılıyor.' },
      { q: 'İtalya’da veterinerlik ücretleri ne kadar?', a: 'Veteriner fakültelerinin tamamına yakını devlet üniversitelerindedir. Ücret aile gelirine (ISEE) göre ya da AB dışı öğrenciye sabit olarak belirlenir ve genellikle yıllık birkaç bin euroyu geçmez. DSU bursu da mümkündür.' },
      { q: 'İtalya’da veterinerlik diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. Veterinerlik, YKS başarı sırası şartı aranan dört alandan biri değildir. Denklik mezuniyetten sonra bireysel değerlendirilir; eksik görülürse sınav ya da tamamlama istenebilir.' },
      { q: 'İtalyanca bilmeden veterinerlik okunur mu?', a: 'Yalnızca Bologna’nın İngilizce programında. Ancak klinik stajlarda ve çiftliklerde İtalyanca konuşacağınız için dili ilk yıldan öğrenmeye başlamanızı öneriyoruz.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'psikoloji',
    title: 'İtalya’da Psikoloji Okumak',
    seoTitle: 'İtalya’da Psikoloji Okumak 2027: İngilizce Programlar',
    description: 'İtalya’da psikoloji: 3+2 yıllık sistem, Padova ve Cattolica’da İngilizce lisans, İngilizce yüksek lisanslar, ücretler, psikolog olma yolu ve YÖK denkliği.',
    lead: 'İtalya’da psikoloji üç yıllık lisans ve iki yıllık yüksek lisans olarak okunur. Padova ve Milano’daki Cattolica İngilizce lisans veriyor; psikolog olarak çalışmak için yüksek lisans şart.',
    summary: 'İtalya’da psikoloji 3 yıllık lisans (L-24, 180 CFU) ve 2 yıllık yüksek lisans (LM-51, 120 CFU) olarak okunur. Tamamen İngilizce lisans Padova (devlet) ve Cattolica Milano’da (özel) var; yüksek lisansta İngilizce seçenek daha geniş. 2023/24’ten beri LM-51 yüksek lisansı stajla birlikte psikologluk yetkisi veriyor.',
    facts: [
      { label: 'Süre', value: '3 yıl lisans (L-24) + 2 yıl yüksek lisans (LM-51)' },
      { label: 'İngilizce lisans', value: 'Padova · Cattolica (Milano)' },
      { label: 'Giriş', value: 'Üniversitenin kendi sınavı · İngilizce B2' },
      { label: 'Yıllık ücret', value: 'Padova: en fazla 2.900 € · Cattolica: daha yüksek' },
      { label: 'Psikolog olmak', value: 'LM-51 yüksek lisansı ve program içi staj' },
      { label: 'Türkiye’de', value: 'YÖK denkliği (olağan süreç)' },
    ],
    body: `## İtalya’da psikoloji eğitiminin yapısı: 3+2

İtalya’da psikoloji, Bologna sürecinin iki aşamalı modeliyle okunur:

- **Laurea triennale** — Scienze e tecniche psicologiche, sınıf **L-24**: üç yıl, 180 CFU.
- **Laurea magistrale** — Psicologia, sınıf **LM-51**: iki yıl, 120 CFU.

Lisans tek başına sizi psikolog yapmaz. İtalya’da psikolog unvanına giden yol LM-51 yüksek lisansından geçer. 2021’de çıkan 163 sayılı yasa bu yolu değiştirdi: yüksek lisans artık “abilitante”, yani meslek yetkisini de veren bir program. Öğrenci, program içinde en az 30 CFU’luk değerlendirmeli bir staj (tirocinio pratico-valutativo) ve sonunda bir değerlendirme sınavı yaparak psikologlar odasının (Ordine degli Psicologi) A bölümüne kaydolabiliyor; ayrı bir devlet sınavı gerekmiyor. Yeni düzen 2023/24’ten beri uygulanıyor. Yalnızca lisans mezunları ise B bölümüne yazılabiliyor; bu, bir psikoloğun denetiminde çalışmayı öngören daha sınırlı bir statü.

Psikoterapist olmak isteyenler için yol daha uzun: yüksek lisans ve meslek kaydının ardından dört yıllık, bakanlıkça tanınan bir psikoterapi okulu gerekir. Derece türleri için [İtalya’da yüksek lisans derece türleri](/italyada-egitim/rehber/yuksek-lisans-derece-turleri) rehberine bakabilirsiniz.

## İngilizce psikoloji lisansı: Padova ve Cattolica

Tamamen İngilizce lisans için iki somut seçenek var.

**Padova Üniversitesi — Psychological Science.** [Padova](/universiteler/italya/padova-universitesi), İtalya’nın psikolojide en köklü merkezlerinden biri. Üç yıllık, yüz yüze program; ilk yıl akademik İngilizce, beyin ve davranış, gelişim psikolojisi, sosyal psikoloji ve araştırma yöntemleriyle başlıyor; ikinci yılda istatistik, klinik psikoloji ve çalışma psikolojisi geliyor. 2026/27’de yurt dışında yaşayan AB dışı adaylar için 45, diğer adaylar için 55 yer vardı. Padova’nın büyük bölümü çevrim içi yürüyen ikinci bir İngilizce lisansı da var (Techniques and Methods in Psychological Science); öğrenci vizesi açısından nasıl değerlendirildiğini başvurudan önce netleştirmek gerekiyor.

**Cattolica — Psychology (Milano).** [Cattolica](/universiteler/italya/cattolica-universitesi) özel bir üniversite; programın resmî sınıfı L-24. Bilişsel ve gelişim psikolojisi, nörobilim, klinik ve sosyal psikoloji ile nicel yöntemleri birleştiriyor. Milano’nun büyük şehir avantajı, staj ve iş bağlantısı aramak isteyenler için belirgin.

| Program | Üniversite | Tür | Dil | Giriş | Yaklaşık yıllık ücret |
|---|---|---|---|---|---|
| Psychological Science (L-24) | Padova | Devlet | İngilizce | Kendi İngilizce sınavı + B2 | Gelire göre, en fazla 2.900 € |
| Psychology (L-24) | Cattolica, Milano | Özel | İngilizce | Online sınav + B2 | Devletten yüksek, gelire göre kademeli |
| Scienze e tecniche psicologiche | Çok sayıda devlet üniversitesi | Devlet | İtalyanca | Üniversiteye göre | ISEE’ye göre |

## Başvuru takvimi ve giriş sınavı

İngilizce psikoloji programları erken başvuru alır; lise son sınıfın ortasında hazır olmanız gerekebilir.

- **Padova:** 2026/27 için AB dışı adayların başvurusu Ocak–Mart 2026 arasındaydı. Lise diploması, B2 İngilizce belgesi ve İngilizce giriş sınavı isteniyor. 2027/28 tarihleri henüz açıklanmadı; önceki yılın düzeni başvurunun yine kış aylarında olacağını gösteriyor.
- **Cattolica:** Başvurular sonbaharda açılıyor ve birkaç sınav dönemine bölünüyor. Sınav online ve İngilizce. İlk sınav dönemine girebilmek için lise ortalamanızın 10 üzerinden en az 7,5’e karşılık gelmesi ve B2 İngilizce isteniyor.

İngilizce belgesi iki programda da giriş sınavından ayrı bir koşul. Hangi belgelerin kabul edildiğini [İngilizce programlar ve dil belgesi](/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi) rehberinde anlattık; [IELTS](/bilgi-bankasi/ielts) ve [TOEFL](/bilgi-bankasi/toefl) en yaygın seçenekler. İki üniversitenin takvimi örtüşmediği için ikisine birden başvurmak mümkün.

## İngilizce psikoloji yüksek lisansı

Yüksek lisans aşamasında İngilizce seçenek çok daha geniştir. Lisansı Türkiye’de bitirip yüksek lisans için İtalya’yı düşünenler için öne çıkan programlar:

- **Padova:** LM-51 sınıfında üç İngilizce program: Clinical, Social and Intercultural Psychology; Cognitive Neuroscience and Clinical Neuropsychology; Applied Child and Adolescent Psychology.
- **Roma Sapienza:** [Sapienza](/universiteler/italya/roma-sapienza-universitesi) bünyesinde İngilizce Cognitive Neuroscience yüksek lisansı.
- **Milano-Bicocca:** [Milano-Bicocca](/universiteler/italya/milano-bicocca-universitesi) bünyesinde İngilizce Applied Experimental Psychological Sciences.
- **Trento:** [Trento](/universiteler/italya/trento-universitesi) Rovereto’daki beyin bilimleri merkeziyle bilinir; İngilizce Cognitive Science yüksek lisansı sunar (LM-51 değil, bilişsel bilim odaklı).

Yüksek lisans başvuruları dosya üzerinden değerlendirilir: lisans transkripti, belirli psikoloji alanlarında asgari kredi (çoğu programda psikoloji derslerinden belirli sayıda CFU), İngilizce belgesi, motivasyon mektubu ve bazen mülakat. Türkiye’deki dört yıllık psikoloji lisansı genellikle bu koşulları karşılar, ancak her program kredi dağılımını ayrıca kontrol eder. Genel çerçeve için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) sayfasına bakabilirsiniz.

## İtalyanca psikoloji okumak

İtalyanca psikoloji lisansı devlet üniversitelerinin çoğunda vardır: [Bologna](/universiteler/italya/bologna-universitesi), [Milano-Bicocca](/universiteler/italya/milano-bicocca-universitesi), Sapienza, Padova, Torino, Floransa ve daha birçoğu. İngilizce programlara göre yer sayısı belirgin biçimde fazladır. Karşılığında derslerin, sınavların ve stajın dili İtalyancadır. İtalya’da psikolog olarak çalışmayı hedefliyorsanız bu uzun vadede avantaja dönüşür, çünkü danışanlarla İtalyanca çalışacaksınız. Giriş biçimi ve kontenjan her üniversitenin kendi çağrısında yazar; bazıları TOLC-PSI gibi CISIA sınavlarını kullanır ([TOLC sınavları](/italyada-egitim/sinavlar/tolc)).

## Hangi yol size uygun?

Üç tipik öğrenci profili için önerimiz farklı:

- **Lise mezunu, İngilizcesi güçlü, İtalyancası yok:** Padova ve Cattolica’nın İngilizce lisansları. Başvuru kışın ve sonbaharda olduğu için İngilizce belgenizi lise son sınıfın başında hazırlayın. Bu sırada İtalyancaya başlamak, yüksek lisans ve staj döneminde işinizi kolaylaştırır.
- **Lise mezunu, İtalyancayı B2’ye taşıyabilecek:** İtalyanca lisans programları çok daha geniş kontenjan ve şehir seçeneği sunar; İtalya’da psikolog olarak çalışmayı düşünüyorsanız en doğal yol budur.
- **Türkiye’de psikoloji lisansını bitirmiş ya da bitirmek üzere:** Doğrudan İngilizce yüksek lisansa başvurmak genellikle en verimli plandır. Türkiye’deki lisansınızla kurduğunuz temel korunur, İtalya’da uzmanlaşırsınız. Bu profilde başvurular genellikle kış ve ilkbaharda açılır; transkript, ders içerikleri ve İngilizce belgesini erkenden hazırlamak, burs başvurularına da yetişmenizi sağlar.

## Psikoloji ücretleri ve burs

Devlet üniversitesinde katkı payı aile gelirine göre hesaplanır. Padova’nın 2026/27 bilgi notunda Psychological Science için yıllık ücret en fazla 2.900 € (taksitli) olarak geçiyor; uluslararası öğrenciler için burs ve ücret muafiyeti imkânları da var. Gelir durumu uygun öğrenciler bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir. Cattolica özel bir üniversitedir; ücret gelire göre kademelidir ama devlet üniversitelerinin belirgin biçimde üzerindedir. Güncel rakamı başvuru döneminde birlikte kontrol ediyoruz.

## Türkiye’de psikolog olmak ve denklik

Türkiye’de klinik psikolog tanımı 1219 sayılı Kanun’un ek 13. maddesinde yer alır: psikoloji lisansının üzerine klinik ortamda uygulama içeren bir klinik psikoloji yüksek lisansı yapmış kişi. Yani terapi ve psikolojik değerlendirme yapmayı hedefliyorsanız Türkiye’de de lisans yetmez; yüksek lisans gerekir.

İtalya’da aldığınız diplomayla Türkiye’de çalışmak için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) gerekir. Psikoloji, YKS başarı sırası şartı aranan dört alandan biri değildir. Dikkat edilmesi gereken nokta süre farkıdır: İtalyan lisansı üç yıl, Türkiye’deki psikoloji lisansı dört yıl. Denklik başvurusunda dersler tek tek karşılaştırılır ve eksik görülen dersler için ek koşul istenebilir. İtalya’da 3+2 yolunu tamamlayan bir mezunun durumu genellikle daha güçlüdür. Türkiye’ye dönmeyi düşünüyorsanız bunu program seçmeden önce konuşmak en sağlıklısıdır.

## Kariyer ve mezuniyet sonrası

Psikoloji mezunları klinik ve sağlık alanının yanında insan kaynakları, kullanıcı deneyimi (UX) araştırması, pazar araştırması, eğitim, sosyal hizmetler ve akademide çalışır. Bilişsel bilim ve nörobilim yüksek lisansları doktoraya ve araştırma kariyerine güçlü bir zemin hazırlar ([doktora](/italyada-egitim/rehber/doktora) rehberimiz). İtalya’da mezuniyet sonrası iş arama izni ve kariyer seçenekleri için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberine bakabilirsiniz.

Hangi programın size uyduğunu konuşmak için [başvuru formunu](/basvuru) doldurabilirsiniz; İngilizce belge ve sınav takvimini birlikte planlayalım.`,
    unis: ['padova-universitesi', 'cattolica-universitesi', 'roma-sapienza-universitesi', 'milano-bicocca-universitesi', 'trento-universitesi', 'bologna-universitesi'],
    related: ['/yurtdisi-yuksek-lisans/italya', '/italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi', '/italyada-egitim/sinavlar/tolc', '/bilgi-bankasi/yok-denkligi', '/lisans-programlari/italya'],
    faqs: [
      { q: 'İtalya’da psikoloji kaç yıl sürer?', a: 'Lisans üç yıl (L-24, 180 CFU), yüksek lisans iki yıl (LM-51, 120 CFU). Psikolog olarak çalışmak için iki aşamanın da tamamlanması gerekir.' },
      { q: 'İtalya’da İngilizce psikoloji lisansı nerede var?', a: 'Tamamen İngilizce yüz yüze lisans için iki somut seçenek var: Padova Üniversitesi’nin Psychological Science programı ve Cattolica’nın Milano’daki Psychology programı. İkisi de B2 İngilizce ve giriş sınavı istiyor.' },
      { q: 'Padova psikoloji başvuruları ne zaman?', a: '2026/27 için AB dışı adayların başvurusu Ocak–Mart 2026 arasındaydı. 2027/28 tarihleri henüz açıklanmadı; başvurunun yine kış aylarında, lise son sınıfın ortasında olması bekleniyor.' },
      { q: 'İtalya’da psikoloji ücretleri ne kadar?', a: 'Padova’da Psychological Science için yıllık ücret gelire göre hesaplanıyor ve en fazla 2.900 €. Cattolica özel bir üniversite; ücret gelire göre kademeli ama devlet üniversitelerinin belirgin biçimde üzerinde.' },
      { q: 'İtalya’da psikolog olmak için devlet sınavı var mı?', a: '2023/24’ten beri ayrı bir devlet sınavı yok. LM-51 yüksek lisansı program içi staj ve değerlendirme sınavıyla birlikte meslek yetkisi veriyor; ardından psikologlar odasına kayıt yapılıyor.' },
      { q: 'İtalya’da psikoloji diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. Psikoloji YKS şartı olan alanlardan değil, ama İtalyan lisansı üç yıl olduğu için dersler karşılaştırılır ve ek koşul istenebilir. Türkiye’de klinik psikolog olmak için ayrıca klinik psikoloji yüksek lisansı gerekir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'hukuk',
    title: 'İtalya’da Hukuk Okumak',
    seoTitle: 'İtalya’da Hukuk Okumak 2027: Giurisprudenza ve Denklik',
    description: 'İtalya’da hukuk: 5 yıllık İtalyanca Giurisprudenza, Bocconi Global Law, ücretler, İtalya’da avukatlık yolu ve Türkiye’de denklik, HMGS ve staj gerçeği.',
    lead: 'İtalya’da hukuk beş yıllık, tek aşamalı ve İtalyanca bir programdır. İngilizce lisans seçeneği sınırlıdır ve Türkiye’de avukatlık için ek adımlar gerekir.',
    summary: 'İtalya’da hukuk (Giurisprudenza) 5 yıl ve 300 CFU süren tek aşamalı bir programdır (LMG/01) ve İtalyanca okutulur. İngilizce lisans için en bilinen seçenek Bocconi’nin üç yıllık Global Law programıdır. Türkiye’de avukatlık için YÖK denkliği, eksik ders sınavları, HMGS ve bir yıllık staj gerekir.',
    facts: [
      { label: 'Süre', value: '5 yıl, 300 CFU (LMG/01, ciclo unico)' },
      { label: 'Dil', value: 'İtalyanca · İngilizce lisans: Bocconi Global Law (3 yıl)' },
      { label: 'Giriş', value: 'Devlette çoğunlukla serbest kayıt + seviye testi' },
      { label: 'Yıllık ücret', value: 'Devlet: ISEE’ye göre · Bocconi: 17.700 € (2027/28)' },
      { label: 'Türkiye’de avukatlık', value: 'Denklik + eksik dersler + HMGS + 1 yıl staj' },
      { label: 'YKS şartı', value: 'Var (üniversite ilk 1000’de değilse)' },
    ],
    body: `## Giurisprudenza: İtalya’da hukuk programının yapısı

İtalya’da hukukun resmi adı **Giurisprudenza**. Program, lisans ve yüksek lisansın ayrılmadığı tek aşamalı bir yüksek lisanstır (**laurea magistrale a ciclo unico**, sınıf **LMG/01**): beş yıl, 300 CFU. Üç yıl sonra ara diploma alıp ayrılmak yoktur. İtalya’da hâkim, savcı, noter ya da avukat olmanın akademik yolu bu programdır.

Müfredat Roma hukuku ve hukuk tarihiyle başlar; anayasa hukuku, medeni hukuk (özel hukuk), ceza hukuku, idare hukuku, ticaret hukuku, iş hukuku, AB hukuku, uluslararası hukuk, medeni ve ceza usul hukuku ile devam eder. Son yıllarda seçmeli derslerle şirketler hukuku, vergi hukuku ya da uluslararası hukuk gibi alanlarda yoğunlaşmak mümkündür.

İtalyan üniversitelerinde sınavların çoğu **sözlüdür**; hukukta bu neredeyse kuraldır. Hocanın karşısında bir konuyu İtalyanca ve hukuk terminolojisiyle anlatabilmek gerekir. Sınav dönemleri ve not sistemi için [notlandırma ve sınav dönemleri](/italyada-egitim/rehber/notlandirma-ve-sinav-donemleri) rehberine bakabilirsiniz.

## İtalyanca hukuk: kabul şartları ve dil

Devlet üniversitelerinin çoğunda Giurisprudenza **serbest kayıtlıdır** (accesso libero), yani kontenjan sınırı yoktur. Bunun yerine birçok üniversite başlangıçta hazırlık düzeyini ölçen bir test yapar; eksik çıkan öğrenciye ilk yıl tamamlaması gereken ek yükümlülükler (OFA) verilir. Örneğin [Modena ve Reggio Emilia](/universiteler/italya/modena-ve-reggio-emilia-universitesi) her yeni öğrenciye tarih, İtalyan anayasasının temelleri, İtalyanca ve mantıktan 20 soruluk bir değerlendirme yapıyor; [Milano-Bicocca](/universiteler/italya/milano-bicocca-universitesi) da programı açık erişimli tanımlıyor ama bazı öğrenci gruplarına hazırlık kontrolü uyguluyor.

Yurt dışında yaşayan AB dışı adaylar içinse süreç biraz farklıdır: Universitaly ön başvurusu, AB dışı öğrencilere ayrılan kontenjan ve İtalyanca yeterlik. Asıl eşik dildir. Anayasa, medeni ve ceza hukuku gibi temel dersler İtalyanca okunur; İtalyanca konuşmada rahat değilseniz ilk yıl zor geçer. Üniversitelerin çoğu en az B2 ister, ama hukukta C1’e yakın bir düzeyle başlamak çok daha gerçekçidir. Dil belgeleri için [CILS ve CELI](/italyada-egitim/sinavlar/cils-celi) sayfamıza, İtalya’da dil hazırlığı için [İtalya dil okulları](/yurtdisi-dil-okullari/italya) sayfasına bakabilirsiniz.

Giurisprudenza okutan öne çıkan devlet üniversiteleri arasında [Bologna](/universiteler/italya/bologna-universitesi) (Avrupa’nın en eski hukuk geleneğine sahip üniversitesi), [Roma Sapienza](/universiteler/italya/roma-sapienza-universitesi), [Padova](/universiteler/italya/padova-universitesi), [Milano](/universiteler/italya/milano-universitesi), [Milano-Bicocca](/universiteler/italya/milano-bicocca-universitesi), [Genova](/universiteler/italya/genova-universitesi) ve Modena ve Reggio Emilia var.

## İngilizce seçenek: Bocconi Global Law

[Bocconi Üniversitesi](/universiteler/italya/bocconi-universitesi)’nin **Global Law** lisansı üç yıl, 180 CFU ve tamamen İngilizcedir. Program uluslararası hukuk hizmetleri, karşılaştırmalı hukuk, hukuk ve teknoloji ile iş hukuku etrafında kuruludur; mezunlar giriş düzeyinde hukuk ve uyum (compliance) alanlarında çalışabilir ya da yüksek lisansa (LLM) devam eder.

Dürüst olmak gerekirse Global Law, beş yıllık Giurisprudenza’nın İngilizce karşılığı değildir. İtalya’da avukatlık stajı ve sınavı için beş yıllık LMG/01 diploması aranır. Türkiye’de de hukuk fakültesi dört yıldır; üç yıllık bir lisansın denklik sürecinde nasıl değerlendirileceğini başvurmadan önce mutlaka sormak gerekir.

Bocconi lisans başvurularında kendi online testini ya da SAT/ACT puanını kullanır ve lisenin son iki yılının notlarına bakar. Testin yapısı için [Bocconi testi](/italyada-egitim/sinavlar/bocconi-test) sayfamıza bakabilirsiniz. Uluslararası adaylar için 2027/28 dönemine ait online test 2026 yazından Ocak 2027’ye kadar alınabiliyor; yani bu yıl başvuracaksanız süreç şu an açık.

| Program | Üniversite | Dil | Süre | Giriş | Yaklaşık yıllık ücret |
|---|---|---|---|---|---|
| Giurisprudenza (LMG/01) | Bologna, Sapienza, Padova, Milano, Genova vb. | İtalyanca | 5 yıl | Serbest kayıt + seviye testi | ISEE’ye göre; örnek Genova 0–3.000 € |
| Global Law | Bocconi (Milano) | İngilizce | 3 yıl | Bocconi testi / SAT | 17.700 € (2027/28, indirimsiz) |
| Giurisprudenza | Bocconi (Milano) | İtalyanca | 5 yıl | Bocconi testi / SAT | Bocconi tarifesine göre |

## Hukuk okumanın ücretleri

Devlet üniversitelerinde katkı payı aile gelirine göre hesaplanır (yurt dışındaki gelir için ISEE parificato). Örneğin Genova Üniversitesi Giurisprudenza için yıllık ücreti 0 ile 3.000 € arasında gösteriyor. Gelir durumu uygun öğrenciler bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir. Bocconi’de 2027/28 için ilk yıl tam ücret 17.700 €; öğrencinin mali durumuna göre dört indirim kademesi var: 14.160 €, 10.620 €, 7.080 € ve 3.540 €. Genel karşılaştırma için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) sayfasına bakabilirsiniz.

## İtalya’da avukat olmak

İtalya’da avukatlığın yolu, Türkiye’dekine benzer biçimde üç aşamalıdır. 247/2012 sayılı avukatlık yasasına göre Giurisprudenza mezunu önce baronun stajyer siciline kaydolur, 18 ay bir avukatın yanında staj yapar (**pratica forense**) ve ardından devlet sınavına (**esame di abilitazione**) girer. Staj boyunca duruşmalara katılmak ve zorunlu eğitimleri tamamlamak gerekir. Hâkimlik ve savcılık için ayrı bir ulusal yarışma sınavı (concorso in magistratura) vardır; noterlik de kendi sınavıyla girilen bir meslektir.

Bu yolun her adımı İtalyancadır: dilekçe yazmak, duruşmada konuşmak, sınava girmek. Global Law mezunları için bu yol doğrudan açık değildir.

## Türkiye’de avukat olmak istiyorsanız

Bu sayfanın en önemli bölümü bu. İtalya’da hukuk okuyup Türkiye’de avukatlık yapmak mümkündür, ama doğrudan değil. Adımlar sırasıyla:

1. **YKS şartı:** YÖK’ün 2024 düzenlemesine göre liseyi Türkiye’de bitirip yurt dışında hukuka kaydolan aday, üniversite YÖK’ün esas aldığı dünya sıralamalarının en az ikisinde ilk 1000’de değilse, kayıt yılındaki YKS’de belirli bir başarı sırasını sağlamış olmalıdır (2026’da eşit ağırlıkta ilk 100 bin olarak uygulandı).
2. **Denklik ve eksik dersler:** Avukatlık Kanunu’nun 3. maddesi, yabancı hukuk fakültesi mezunlarından Türk hukuk fakültelerinin programına göre eksik kalan derslerden sınav vermiş olmalarını ister. İtalyan programında Türk medeni, ceza, borçlar ya da usul hukuku olmadığı için eksik listesinin uzun olacağını beklemek gerçekçidir.
3. **HMGS:** Avukatlık stajına başlamak için Hukuk Mesleklerine Giriş Sınavı’nda başarılı olmak gerekir.
4. **Staj:** Avukatlık stajı bir yıldır; ilk altı ay mahkemelerde, kalan altı ay bir avukatın yanında yapılır.

Bu yüzden asıl hedefiniz Türkiye’de avukatlıksa, İtalya’da hukuk lisansı kestirme bir yol değildir. Türkiye’de lisans okuyup yüksek lisansı İtalya’da yapmak çoğu durumda daha düz bir plandır. Denklik sürecinin genel adımları için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) sayfasına bakabilirsiniz.

## Türkiye’de hukuk okuyup İtalya’da LLM

Türkiye’de hukuk fakültesini bitirenler için İtalya’daki İngilizce yüksek lisans ve LLM programları ayrı bir seçenektir. Bu yolda Türkiye’deki avukatlık hakkınız etkilenmez; İtalya’daki program uluslararası hukuk, AB hukuku, ticaret ve şirketler hukuku, insan hakları ya da hukuk ve teknoloji gibi bir alanda uzmanlaşma sağlar. Bocconi başta olmak üzere birçok büyük üniversitede İngilizce hukuk yüksek lisansları ve ikinci düzey master programları bulunur; program listesini her yıl güncel çağrılardan çıkarıyoruz. Başvuru dosya üzerinden değerlendirilir; genel çerçeve için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) sayfasına bakabilirsiniz.

## İtalyanca hazırlığı nasıl planlanır?

Giurisprudenza düşünen bir öğrenci için dil hazırlığı, sınav hazırlığından daha belirleyicidir. Lise son sınıfta B1 düzeyindeyseniz, başvurudan önce İtalya’da birkaç aylık yoğun bir dil programı düşünebilirsiniz; bu hem B2 belgesini almanızı hem de sözlü sınav kültürüne alışmanızı kolaylaştırır. İlk yıl derslerinde hukuk terminolojisine özel bir sözlük tutmak, ders notlarını sesli tekrar etmek ve İtalyan arkadaşlarla çalışma grupları kurmak, sözlü sınavlarda en çok işe yarayan yöntemlerdir.

## Kimler için mantıklı?

İtalya’da hukuk okumak en çok, kariyerini İtalya’da ya da AB içinde kurmak isteyenlere uyar: İtalyan hukuku diplomasıyla İtalya’da staj ve meslek sınavı yolu açıktır; AB hukuku, şirketler hukuku ve uluslararası kuruluşlar doğal devam alanlarıdır. İngilizce bir ortamda hukuk temeli kurup ardından uluslararası bir LLM yapmak istiyorsanız Global Law daha uygundur. Hukukla siyaset ve ekonomiyi birlikte okumak isteyenler için [uluslararası ilişkiler](/italyada-egitim/bolumler/uluslararasi-iliskiler) sayfasındaki programlar da bakılmaya değer. Kendi hedefinizi konuşmak için [başvuru formunu](/basvuru) doldurabilirsiniz.`,
    unis: ['bocconi-universitesi', 'bologna-universitesi', 'roma-sapienza-universitesi', 'padova-universitesi', 'milano-universitesi', 'milano-bicocca-universitesi', 'genova-universitesi', 'modena-ve-reggio-emilia-universitesi'],
    related: ['/italyada-egitim/sinavlar/bocconi-test', '/yurtdisi-yuksek-lisans/italya', '/bilgi-bankasi/yok-denkligi', '/italyada-egitim/sinavlar/cils-celi', '/italyada-egitim/bolumler/uluslararasi-iliskiler'],
    faqs: [
      { q: 'İtalya’da hukuk kaç yıl sürer?', a: 'Beş yıl ve 300 CFU. Giurisprudenza tek aşamalı bir programdır (LMG/01); ara diploma yoktur. Bocconi’nin İngilizce Global Law programı ise üç yıllık bir lisanstır.' },
      { q: 'İtalya’da İngilizce hukuk okunur mu?', a: 'Lisans düzeyinde en bilinen seçenek Bocconi’nin üç yıllık Global Law programıdır. Beş yıllık Giurisprudenza İtalyancadır. Yüksek lisans ve LLM düzeyinde İngilizce seçenek daha geniştir.' },
      { q: 'İtalya’da hukuk için sınav var mı?', a: 'Devlet üniversitelerinin çoğunda kontenjan sınırı yoktur; başlangıçta bir seviye testi yapılır ve eksik çıkan öğrenciye ek yükümlülük verilir. Bocconi kendi testini ya da SAT/ACT puanını kullanır.' },
      { q: 'İtalya’da hukuk okuyup Türkiye’de avukat olunur mu?', a: 'Olunur ama doğrudan değil. YÖK denkliği, Türk hukukuna göre eksik derslerden sınav, HMGS ve bir yıllık avukatlık stajı gerekir. Üniversite sıralamalarda ilk 1000’de değilse kayıt yılındaki YKS başarı sırası şartı da aranır.' },
      { q: 'Bocconi Global Law ücreti ne kadar?', a: '2027/28 için ilk yıl tam ücret 17.700 €. Gelir durumuna göre 14.160 €, 10.620 €, 7.080 € ve 3.540 € olmak üzere dört indirim kademesi vardır.' },
      { q: 'İtalya’da hukuk için ne düzeyde İtalyanca gerekir?', a: 'Üniversitelerin çoğu en az B2 ister. Ancak sınavların çoğu sözlü olduğu ve hukuk terminolojisi ağır olduğu için C1’e yakın bir düzeyle başlamak çok daha gerçekçidir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'isletme-ve-ekonomi',
    title: 'İtalya’da İşletme ve Ekonomi Okumak',
    seoTitle: 'İtalya’da İşletme ve Ekonomi Okumak 2027: Okullar',
    description: 'İtalya’da işletme ve ekonomi: İngilizce lisans ve yüksek lisans, Bocconi, Luiss, Ca’ Foscari, Bologna, CEnT-S ve SAT ile giriş, ücretler ve denklik.',
    lead: 'İtalya’da işletme ve ekonomi lisansı üç yıl sürer ve birçok üniversitede baştan sona İngilizce okunabilir. Asıl karar, hangi sınava gireceğiniz ve devlet mi özel mi okuyacağınızdır.',
    summary: 'İtalya’da işletme (L-18) ve ekonomi (L-33) lisansı 3 yıl ve 180 CFU, yüksek lisans 2 yıl ve 120 CFU sürer. Bocconi, Luiss, Ca’ Foscari, Bologna ve Tor Vergata gibi üniversitelerde tamamen İngilizce programlar var. Giriş CEnT-S, SAT ya da okulun kendi testiyle olur; devlette ücret gelire göre, Bocconi’de 17.700 €’dur.',
    facts: [
      { label: 'Süre', value: 'Lisans 3 yıl (180 CFU) · yüksek lisans 2 yıl' },
      { label: 'Derece sınıfı', value: 'L-18 işletme · L-33 ekonomi · LM-77 / LM-56' },
      { label: 'Dil', value: 'İngilizce ve İtalyanca' },
      { label: 'Giriş', value: 'CEnT-S, TOLC-E, SAT · Bocconi ve Luiss’te kendi testleri' },
      { label: 'Yıllık ücret', value: 'Devlet: ISEE’ye göre · Bocconi: 17.700 € (2027/28)' },
      { label: 'Türkiye’de', value: 'YÖK denkliği (olağan süreç)' },
    ],
    body: `## İtalya’da işletme ve ekonomi programlarının yapısı

İtalyan sisteminde iki ayrı lisans sınıfı vardır: işletme **L-18** (Scienze dell’economia e della gestione aziendale) ve ekonomi **L-33** (Scienze economiche). İkisi de üç yıl ve 180 CFU sürer. Yüksek lisans düzeyinde işletme **LM-77**, ekonomi **LM-56** sınıfındadır; iki yıl, 120 CFU.

İşletme programları muhasebe, pazarlama, finans, organizasyon ve yönetim derslerine ağırlık verir. Ekonomi programlarında matematik, istatistik, ekonometri ve ekonomi teorisi daha geniş yer tutar. Uygulamada çizgi çoğu zaman bulanıklaşır: [Roma Tor Vergata](/universiteler/italya/roma-tor-vergata-universitesi)’nın İngilizce Business Administration and Economics programı iki sınıfı birlikte kapsar; [Ca’ Foscari](/universiteler/italya/ca-foscari-universitesi) ise işletme sınıfında Business Administration and Management, ekonomi sınıfında Economics and Business adıyla iki ayrı İngilizce program açar. Karar verirken programın adına değil, üç yılın ders listesine ve son yılın uzmanlık seçeneklerine bakmanızı öneriyoruz.

Lisanstan sonra iki yıllık yüksek lisansla uzmanlaşmak İtalya’da olağan yoldur; lisans tek başına çoğu zaman “ilk adım” olarak görülür.

## Hangi sınava girmelisiniz?

Sınavı okul seçer, siz değil. Önce hedef listenizi çıkarıp her okulun kabul ettiği testleri yan yana koymak gerekir.

- **[CEnT-S](/italyada-egitim/sinavlar/cent-s):** CISIA’nın İngilizce sınavı; Kasım 2025’te İngilizce TOLC sınavlarının yerini aldı. 55 soru, 110 dakika; matematik, metin ve veri üzerinde akıl yürütme, biyoloji, kimya ve fizik. İşletme ve ekonomide çoğu üniversite yalnızca matematik ve akıl yürütme bölümlerine bakar. Üniversitede ya da evden çevrim içi alınabilir.
- **[TOLC-E](/italyada-egitim/sinavlar/tolc):** İtalyanca ekonomi programlarının CISIA sınavı.
- **[SAT](/bilgi-bankasi/sat-act):** Bocconi ve Luiss gibi özel üniversitelerde, Ca’ Foscari ve Bologna gibi bazı devlet üniversitelerinde kabul edilir.
- **[Bocconi testi](/italyada-egitim/sinavlar/bocconi-test):** Bocconi’nin kendi çevrim içi sınavı.
- **Luiss Test:** Mantık, problem çözme ve matematik ağırlıklı, gözetimli çevrim içi sınav.

GMAT lisans başvurusunda istenmez; bazı yüksek lisans programlarında karşınıza çıkar. Puan barajları okul okul değişir; örneğin Tor Vergata 2026/27 çağrısında CEnT-S’in matematik ve metin-veri bölümlerinde asgari normalize puan istedi, barajı geçenler mülakata çağrıldı.

## Devlet üniversitelerinde İngilizce programlar

Devlet üniversiteleri İngilizce işletme ve ekonomi programlarını kontenjanla açar ve vize gereken öğrencilere ayrı yer ayırır. Türkiye’den başvuracak öğrenci için asıl rakam bu ayrılmış kontenjandır.

- **Ca’ Foscari (Venedik):** Business Administration and Management için 2026/27’de vize gereken öğrencilere 70 yer ayrıldı. Başvuru sırasında resmî sınav sonucu (SAT, CEnT-S ya da İtalyanca TOLC-E) isteniyor; CEnT-S ile başvuranlar ayrıca mülakata çağrılabiliyor.
- **Roma Tor Vergata:** Business Administration and Economics programında 200 yerin 10’u yurt dışında yaşayan ve vize gereken öğrencilere ayrıldı; bu öğrenciler yalnızca birinci başvuru dönemine girebiliyor.
- **Bologna:** İngilizce Business and Economics (CLaBE) programı Türk öğrencilerin sık sorduğu seçeneklerden; SAT ya da CISIA sınavıyla başvurulabiliyor.

Devlet üniversitelerinde ücret aile gelirine göre (yurt dışındaki gelir için ISEE parificato) hesaplanır ve genellikle yıllık birkaç bin euroyu geçmez. Gelir durumu uygun öğrenciler bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilir.

## Bocconi, Luiss ve diğer özel üniversiteler

**Bocconi (Milano).** [Bocconi](/universiteler/italya/bocconi-universitesi) ekonomi, işletme ve finansa odaklanan, İtalya’nın en bilinen özel üniversitesi. Uluslararası adaylardan SAT, ACT ya da Bocconi testinden birini ve lisenin son iki yılının notlarını istiyor. Başvurular birkaç döneme bölünüyor; ilk dönemler sonbahar ve kış aylarında. 2027/28 için ilk yıl ücreti 17.700 €; gelire göre indirim uygulandığında ödenen tutar yüzde 20 indirimde 14.160 €, yüzde 80 indirimde 3.540 €. 1 Eylül 2027’de 17 yaşını doldurmamış, İtalya dışında yaşayan adaylar başvuramıyor.

**Luiss Guido Carli (Roma).** [Luiss](/universiteler/italya/luiss-guido-carli-universitesi)’in İngilizce Economics and Business ve Management and AI gibi programları var. AB dışı adaylar için 2027/28 başvuruları Ekim 2026’da açıldı ve Şubat 2027’ye kadar sürüyor; Luiss Test Şubat sonunda yapılıyor.

**John Cabot University (Roma).** [John Cabot](/universiteler/italya/john-cabot-universitesi) ABD sistemine göre dört yıllık lisans veren bir üniversite; ABD’de Middle States Commission on Higher Education tarafından akredite, işletme okulu AACSB akreditasyonuna sahip.

**Cattolica (Milano).** [Cattolica](/universiteler/italya/cattolica-universitesi) ekonomi ve işletme alanında İtalyanca programlarının yanında İngilizce seçenekler de sunar.

| Üniversite | Tür | Dil | Giriş | Yaklaşık yıllık ücret |
|---|---|---|---|---|
| Bocconi | Özel | İngilizce / İtalyanca | Bocconi testi, SAT, ACT | 17.700 € (indirimle 3.540 €’ya kadar) |
| Luiss | Özel | İngilizce / İtalyanca | Luiss Test (SAT seçeneği çağrıya göre) | Gelire göre kademeli |
| Ca’ Foscari | Devlet | İngilizce | SAT, CEnT-S, TOLC-E | ISEE’ye göre |
| Bologna | Devlet | İngilizce | SAT, CISIA sınavı | ISEE’ye göre |
| Tor Vergata | Devlet | İngilizce | CEnT-S + mülakat | ISEE’ye göre |
| John Cabot | Özel (ABD tipi) | İngilizce | Dosya | Devletten belirgin biçimde yüksek |

## İşletme ve ekonomi yüksek lisansı

Lisansı Türkiye’de bitirip yüksek lisans için İtalya’ya gelmek sık seçilen bir yoldur. Devlet üniversitelerinin İngilizce yüksek lisanslarında (finans, uluslararası işletme, pazarlama, ekonometri, sürdürülebilirlik ekonomisi) başvuru dosya üzerinden değerlendirilir: transkript, belirli alanlarda asgari kredi, İngilizce belgesi, motivasyon mektubu ve bazen GMAT/GRE. [Bologna](/universiteler/italya/bologna-universitesi), [Padova](/universiteler/italya/padova-universitesi), [Milano](/universiteler/italya/milano-universitesi), Ca’ Foscari ve Tor Vergata öne çıkan devlet seçenekleridir. Bocconi ve Luiss’in yüksek lisansları ise daha seçici ve daha pahalıdır. [Rome Business School](/universiteler/italya/rome-business-school) ağırlıklı olarak master ve MBA programları sunar. Genel çerçeve için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) sayfasına bakabilirsiniz.

## Devlet mi özel mi: nasıl karar verilir?

Devlet üniversitelerinin en büyük avantajı maliyettir: gelire göre hesaplanan katkı payı ve DSU bursu imkânıyla toplam bütçe özel üniversitelerin çok altında kalabilir. Karşılığında AB dışı kontenjan dardır, sınıflar kalabalık olabilir ve kariyer hizmetleri üniversiteden üniversiteye değişir.

Bocconi ve Luiss gibi özel üniversiteler daha yüksek ücret alır, ama küçük sınıflar, güçlü şirket bağlantıları, staj ve değişim ağları sunar. Bocconi’de gelire göre indirim ve burs imkânları da olduğu için ilk bakışta pahalı görünen seçeneğin net maliyeti düşebilir. Kararı verirken yalnızca yıllık ücrete değil, şehirdeki yaşam maliyetine, burs ihtimaline ve mezuniyet sonrası hedefinize birlikte bakmanızı öneriyoruz. Burs seçenekleri için [İtalya’da burslu üniversite](/blog/italyada-burslu-universite) yazımıza göz atabilirsiniz.

## Başvuru takvimi

Vize gereken öğrenci için takvim, İtalya’daki öğrenciye göre daha erken kapanır. Bocconi ve Luiss’in ilk başvuru dönemleri sonbahar–kış aylarında; devlet üniversitelerinin AB dışı başvuruları genellikle kış ve ilkbaharda. Pratikte bu, CEnT-S ya da SAT’a lise son sınıfın ilk yarısında girmek demektir. Kabulden sonra [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru) ve vize adımları gelir; ön başvuru kendi başına kabul anlamına gelmez, üniversite belgelerinizi inceledikten sonra onaylar. Birden fazla okula başvuracaksanız takvimleri tek tabloda toplamakta fayda var.

## Türkiye’de denklik ve kariyer

YÖK’ün 2024’te getirdiği YKS başarı sırası şartı yalnızca tıp, diş hekimliği, eczacılık ve hukuk için geçerlidir. İşletme ve ekonomi diplomaları olağan denklik sürecinden geçer: YÖK, diplomayı veren kurumun tanınıp tanınmadığına ve programın içeriğine bakar. İtalyan lisansının üç yıl olduğunu, Türkiye’deki karşılığının dört yıl olduğunu unutmayın; kamu sektöründe çalışmayı düşünüyorsanız bu konuyu baştan konuşmak gerekir. ABD sistemine göre diploma veren okullarda durum farklı olabilir. Ayrıntılar: [YÖK denkliği](/bilgi-bankasi/yok-denkligi).

Mezunlar danışmanlık, bankacılık ve finans, denetim, pazarlama, lojistik, moda ve lüks tüketim yönetimi ile girişimcilik alanlarında çalışır. Milano İtalya’nın finans ve iş merkezidir; Roma kamu ve uluslararası kuruluşlara yakınlığıyla öne çıkar. Mezuniyet sonrası iş arama ve oturum seçenekleri için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberine bakabilirsiniz. Hangi okulların size uygun olduğunu birlikte konuşmak için [başvuru formunu](/basvuru) doldurabilirsiniz.`,
    unis: ['bocconi-universitesi', 'luiss-guido-carli-universitesi', 'ca-foscari-universitesi', 'bologna-universitesi', 'roma-tor-vergata-universitesi', 'john-cabot-universitesi', 'cattolica-universitesi', 'padova-universitesi', 'milano-universitesi', 'rome-business-school'],
    related: ['/italyada-egitim/sinavlar/bocconi-test', '/italyada-egitim/sinavlar/cent-s', '/yurtdisi-yuksek-lisans/italya', '/lisans-programlari/italya', '/fiyatlar/italya-universite-fiyatlari'],
    faqs: [
      { q: 'İtalya’da işletme kaç yıl sürer?', a: 'Lisans üç yıl ve 180 CFU (işletme L-18, ekonomi L-33). Yüksek lisans iki yıl ve 120 CFU. ABD sistemine göre eğitim veren John Cabot gibi okullarda lisans dört yıldır.' },
      { q: 'İtalya’da İngilizce işletme hangi üniversitelerde var?', a: 'Özelde Bocconi, Luiss ve John Cabot; devlette Ca’ Foscari, Bologna ve Roma Tor Vergata öne çıkan seçeneklerdir. Devlet üniversiteleri vize gereken öğrencilere ayrı ve sınırlı kontenjan ayırır.' },
      { q: 'İtalya’da işletme için hangi sınav gerekir?', a: 'Okula göre değişir: devlet üniversitelerinde CEnT-S, SAT ya da İtalyanca TOLC-E; Bocconi’de Bocconi testi, SAT veya ACT; Luiss’te Luiss Test. Lisans başvurusunda GMAT istenmez.' },
      { q: 'Bocconi ücreti ne kadar?', a: '2027/28 için ilk yıl tam ücret 17.700 €. Gelire göre indirim kademeleriyle ödenen tutar 14.160 € ile 3.540 € arasına inebiliyor. Yaşam gideri buna ayrıca eklenir.' },
      { q: 'Devlet üniversitesinde işletme ücretleri ne kadar?', a: 'Devlet üniversitelerinde katkı payı aile gelirine (ISEE parificato) göre hesaplanır ve genellikle yıllık birkaç bin euroyu geçmez. Gelir durumu uygun öğrenciler DSU bursuna başvurabilir.' },
      { q: 'İtalya’da işletme diploması Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. İşletme ve ekonomi YKS şartı aranan alanlardan değildir; olağan denklik sürecinde kurum ve program içeriği değerlendirilir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'bolum',
    slug: 'uluslararasi-iliskiler',
    title: 'İtalya’da Uluslararası İlişkiler Okumak',
    seoTitle: 'İtalya’da Uluslararası İlişkiler Okumak 2027: Okullar',
    description: 'İtalya’da uluslararası ilişkiler: Bologna, Milano ve Roma’da İngilizce lisans ve yüksek lisans, CEnT-S ile giriş, devlet ve özel ücretler, denklik.',
    lead: 'İtalya’da uluslararası ilişkiler ve siyaset bilimi üç yıllık lisans, ardından iki yıllık yüksek lisans olarak okunur. Bologna, Milano ve Roma’da tamamen İngilizce programlar var.',
    summary: 'İtalya’da uluslararası ilişkiler siyaset bilimi lisans sınıfı L-36 (3 yıl, 180 CFU) ve yüksek lisans sınıfı LM-52 (2 yıl, 120 CFU) içinde okunur. Bologna, Milano, Tor Vergata gibi devlet üniversitelerinde CEnT-S ile, Luiss, Cattolica, John Cabot gibi özel üniversitelerde kendi usulleriyle İngilizce okunabilir. Devlette ücret gelire göre belirlenir.',
    facts: [
      { label: 'Süre', value: '3 yıl lisans (L-36) + 2 yıl yüksek lisans (LM-52)' },
      { label: 'Dil', value: 'İngilizce ve İtalyanca' },
      { label: 'Giriş', value: 'Devlette kontenjan ve sınav (CEnT-S, TOLC) · özelde dosya/sınav' },
      { label: 'İngilizce düzeyi', value: 'Çoğu programda B2' },
      { label: 'Yıllık ücret', value: 'Devlet: ISEE’ye göre · Özel: daha yüksek' },
      { label: 'Türkiye’de', value: 'YÖK denkliği (olağan süreç)' },
    ],
    body: `## İtalya’da uluslararası ilişkiler programlarının yapısı

İtalya’da uluslararası ilişkiler ayrı bir lisans sınıfı değil; siyaset bilimi ve uluslararası ilişkiler sınıfı **L-36** içinde okunur. Süre üç yıl, 180 CFU. Yüksek lisans düzeyinde uluslararası ilişkiler sınıfı **LM-52**, Avrupa çalışmaları **LM-90**, siyaset bilimi **LM-62**; hepsi iki yıl, 120 CFU.

Programların ortak çekirdeği siyaset bilimi, uluslararası ilişkiler kuramı, kamu hukuku ve uluslararası hukuk, ekonomi, çağdaş tarih ve sosyolojidir. Fark, üniversitenin hangisine ağırlık verdiğindedir: bazı programlar ekonomi ağırlıklı, bazıları hukuk ya da güvenlik çalışmalarına yakındır. Program seçerken ders listesine bakmak, isimden çok daha fazlasını anlatır; ekonomi derslerinden hoşlanmıyorsanız ekonomi ağırlıklı bir programda zorlanabilirsiniz.

## Devlet üniversitelerinde İngilizce lisans programları

**Bologna — International Studies.** [Bologna Üniversitesi](/universiteler/italya/bologna-universitesi)’nin Forlì kampüsünde, tamamen İngilizce üç yıllık lisans. 2026/27’de kontenjan 180 kişiydi ve giriş sınavla yapıldı. Aynı kampüsteki International Relations and Diplomatic Affairs programı İtalyancadır; isimler benzediği için karıştırmamak gerekir. Forlì, Bologna’ya trenle yarım saat kadar uzaklıkta, sakin ve görece uygun maliyetli bir üniversite şehri.

**Milano — International Politics, Law and Economics (IPLE).** [Milano Üniversitesi](/universiteler/italya/milano-universitesi)’nin İngilizce, kontenjanlı programı: 125 yer ve buna ek olarak yurt dışında yaşayan AB dışı adaylara ayrılan kontenjan. İki müfredatı var: ekonomi ağırlıklı International Politics and Economics ve hukuk ağırlıklı International Politics and Law. 2026/27’den itibaren giriş sınavı [CEnT-S](/italyada-egitim/sinavlar/cent-s); yalnızca matematik ve metin-veri üzerinde akıl yürütme bölümleri dikkate alınıyor. Son üç yıl içinde alınmış B2 İngilizce belgesi isteniyor.

**Roma Tor Vergata — Global Governance.** [Roma Tor Vergata](/universiteler/italya/roma-tor-vergata-universitesi)’nın İngilizce Global Governance lisansı siyaset, ekonomi, hukuk ve bilimi disiplinler arası bir yaklaşımla birleştirir.

[Padova](/universiteler/italya/padova-universitesi)’nın siyaset bilimi, uluslararası ilişkiler ve insan hakları lisansı İtalyancadır; Padova İngilizce okumak isteyenler için daha çok yüksek lisans aşamasında devreye girer.

## Roma ve Milano’daki özel seçenekler

- **Luiss Guido Carli (Roma):** [Luiss](/universiteler/italya/luiss-guido-carli-universitesi)’in İngilizce Politics, Philosophy and Economics lisansı ve uluslararası ilişkiler alanında İngilizce yüksek lisansları var. Giriş Luiss Test ile; AB dışı adayların başvuruları sonbaharda açılır.
- **Cattolica (Milano):** [Cattolica](/universiteler/italya/cattolica-universitesi)’nın International Relations and Global Affairs (IRGA) programı, üç yıllık İngilizce bir L-36 lisansı.
- **John Cabot (Roma):** [John Cabot](/universiteler/italya/john-cabot-universitesi) ABD tipi bir liberal arts üniversitesi; International Affairs ve Political Science adıyla iki ayrı lisans programı var. Lisans dört yıl; ABD’deki Middle States Commission on Higher Education tarafından akredite.
- **Link Campus (Roma):** [Link Campus](/universiteler/italya/link-campus-universitesi)’ün siyaset bilimi ve uluslararası ilişkiler lisansı (L-36) içinde İngilizce bir müfredat var: International Politics and Crisis Management; odak güvenlik ve kriz yönetimi.

| Program | Üniversite | Tür | Dil | Giriş |
|---|---|---|---|---|
| International Studies | Bologna (Forlì) | Devlet | İngilizce | Sınav, 180 kişilik kontenjan |
| IPLE | Milano | Devlet | İngilizce | CEnT-S + B2 |
| Global Governance | Tor Vergata | Devlet | İngilizce | Üniversitenin seçimi |
| Politics, Philosophy and Economics | Luiss | Özel | İngilizce | Luiss Test |
| IRGA | Cattolica (Milano) | Özel | İngilizce | Üniversitenin seçimi |
| International Affairs | John Cabot | Özel (ABD tipi) | İngilizce | Dosya |

## Yüksek lisans: diplomasi ve uluslararası kuruluşlar için

Uluslararası ilişkiler, yüksek lisansın ağırlık taşıdığı bir alandır; diplomasi, uluslararası kuruluşlar ve araştırma tarafında çoğu ilan yüksek lisans ister.

- **LUMSA (Roma):** [LUMSA](/universiteler/italya/lumsa-universitesi)’nın International Relations yüksek lisansı (LM-52) iki yıl ve 120 CFU; İtalyanca ve İngilizce yolu var. İngilizce yol için B2.2 düzeyi (en az FCE, IELTS 6.5 ya da TOEFL 80) isteniyor. 2026/27 çağrısında 130 yerin 30’u İtalya dışında yaşayan yabancı öğrencilere ayrılmıştı.
- **Padova:** Siyaset bilimi bölümü European and Global Studies ve Human Rights and Multi-Level Governance adlı iki İngilizce yüksek lisans yürütüyor.
- **Johns Hopkins SAIS Europe (Bologna):** [Johns Hopkins SAIS Bologna](/universiteler/italya/johns-hopkins-sais-bologna), uluslararası ilişkiler ve uluslararası ekonomi alanında ABD tipi, seçici ve ücretli bir yüksek lisans seçeneği.
- **Bologna, Milano ve Luiss:** Uluslararası ilişkiler, Avrupa çalışmaları ve küresel yönetişim alanlarında İngilizce yüksek lisanslar sunar.

Yüksek lisans başvuruları dosya üzerinden değerlendirilir: transkript, belirli alanlarda (siyaset bilimi, hukuk, ekonomi, tarih) asgari kredi, İngilizce belgesi, [motivasyon mektubu](/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir) ve [referans mektupları](/bilgi-bankasi/referans-mektubu). Genel çerçeve için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) sayfasına bakabilirsiniz.

## Kabul şartları ve başvuru takvimi

Lisans için genellikle şunlar istenir:

1. 12 yıllık eğitimi tamamlayan lise diploması ve transkript; diploma tanıma için değer belgesi ya da [CIMEA belgesi](/bilgi-bankasi/cimea-dov-nedir).
2. B2 İngilizce belgesi ([IELTS](/bilgi-bankasi/ielts), [TOEFL](/bilgi-bankasi/toefl) ya da Cambridge).
3. Devlet üniversitelerinde CEnT-S ya da üniversitenin belirlediği sınav; özel üniversitelerde kendi testleri ya da dosya değerlendirmesi.
4. Vize için [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru).

Devlet üniversitelerinin AB dışı başvuruları genellikle kış ve ilkbaharda, özel üniversitelerinkiler sonbaharda başlar. CEnT-S yıl içinde birkaç dönemde yapıldığı için sınava lise son sınıfın ilk yarısında girmek en rahat yoldur.

## Devlet mi, özel mi: ücretler

Devlet üniversitelerinin İngilizce programlarında yer sayısı sınırlı ve giriş sınavı var; buna karşılık ücret aile gelirine göre (yurt dışındaki gelir için ISEE parificato) hesaplanır, genellikle yıllık birkaç bin euroyu geçmez ve bölgesel [DSU bursuna](/bilgi-bankasi/italya-dsu-bursu-isee) başvurabilirsiniz. Özel üniversitelerde başvuru çoğunlukla dosya ya da kendi sınavı üzerinden ilerler ve takvim daha esnektir; ücret ise belirgin biçimde yüksektir. John Cabot’un ABD tipi yapısı ayrıca düşünülmesi gereken bir nokta: lisans dört yıl sürüyor ve diploma İtalyan üç yıllık sisteminden farklı bir yapıda. Kararı verirken bütçe, sınav hazırlığına ayırabileceğiniz zaman ve mezuniyetten sonra hangi ülkede çalışmak istediğiniz sorularını birlikte sormak işe yarar.

## Kariyer: diploma tek başına yetmez

Uluslararası ilişkiler bir meslek lisansı değildir; diploma size bir kapı açmaz, birçok kapıya başvurma imkânı verir. Mezunlar kamu kurumlarında, uluslararası kuruluşlarda, sivil toplumda, şirketlerin dış ilişkiler ve risk birimlerinde, medyada ya da akademide çalışır. Bu alanlarda fark yaratan şey genellikle ikinci ve üçüncü yabancı dil, staj deneyimi ve yüksek lisanstır.

İtalya’da okumanın somut bir yararı burada çıkar: Roma’da FAO, IFAD ve Dünya Gıda Programı gibi BM kuruluşları bulunur; Floransa’da [Avrupa Üniversitesi Enstitüsü](/universiteler/italya/avrupa-universitesi-enstitusu-eui) var. İngilizce okurken İtalyanca öğrenmek ve [Erasmus](/italyada-egitim/rehber/erasmus) ya da staj programlarıyla Avrupa kurumlarına yakın bir ortamda deneyim kazanmak, baştan planlanırsa üç yılı çok daha verimli kılar.

## Dil planı: İngilizce okurken İtalyanca

Uluslararası ilişkilerde ikinci ve üçüncü yabancı dil, çoğu zaman diplomadan daha fazla fark yaratır. İngilizce bir programda okurken İtalyancayı B2’ye taşımak hem staj seçeneklerinizi hem de İtalya’daki kurumlarda çalışma şansınızı artırır. Birçok üniversite yabancı öğrencilere ücretsiz ya da düşük ücretli İtalyanca kursları açar; bunları ilk yıldan değerlendirmenizi öneriyoruz. Fransızca, Almanca, Arapça ya da Rusça gibi bir dili seçmeli derslerle eklemek de Avrupa kurumlarına başvurularda belirgin avantaj sağlar.

## Türkiye’de denklik

Uluslararası ilişkiler, YÖK’ün YKS başarı sırası şartı aradığı dört alandan (tıp, diş hekimliği, eczacılık, hukuk) biri değildir; diploma olağan denklik sürecinden geçer. İtalyan devlet üniversitelerinin lisansı üç yıl, Türkiye’deki karşılığı dört yıldır; denklikte dersler tek tek karşılaştırılır. Kamu sektöründe ya da Dışişleri sınavlarında yurt dışı diplomasını kullanmayı düşünüyorsanız bu konuyu program seçmeden önce konuşmak en sağlıklısıdır. Ayrıntılar: [YÖK denkliği](/bilgi-bankasi/yok-denkligi). Size uyan programları birlikte değerlendirmek için [başvuru formunu](/basvuru) doldurabilirsiniz.`,
    unis: ['bologna-universitesi', 'milano-universitesi', 'roma-tor-vergata-universitesi', 'padova-universitesi', 'luiss-guido-carli-universitesi', 'cattolica-universitesi', 'john-cabot-universitesi', 'link-campus-universitesi', 'lumsa-universitesi', 'johns-hopkins-sais-bologna', 'avrupa-universitesi-enstitusu-eui'],
    related: ['/italyada-egitim/sinavlar/cent-s', '/yurtdisi-yuksek-lisans/italya', '/italyada-egitim/bolumler/hukuk', '/italyada-egitim/bolumler/isletme-ve-ekonomi', '/lisans-programlari/italya'],
    faqs: [
      { q: 'İtalya’da uluslararası ilişkiler kaç yıl sürer?', a: 'Lisans üç yıl ve 180 CFU (siyaset bilimi sınıfı L-36), yüksek lisans iki yıl ve 120 CFU (LM-52). John Cabot gibi ABD tipi okullarda lisans dört yıldır.' },
      { q: 'İtalya’da İngilizce uluslararası ilişkiler nerede okunur?', a: 'Devlette Bologna’nın Forlì kampüsündeki International Studies, Milano Üniversitesi’nin IPLE ve Tor Vergata’nın Global Governance programları; özelde Luiss, Cattolica, John Cabot ve Link Campus öne çıkar.' },
      { q: 'Hangi sınava girmem gerekir?', a: 'Devlet üniversitelerinde çoğunlukla CEnT-S ya da üniversitenin belirlediği sınav; Milano IPLE 2026/27’den beri CEnT-S istiyor. Özel üniversitelerde kendi testleri ya da dosya değerlendirmesi uygulanır. Çoğu programda B2 İngilizce şarttır.' },
      { q: 'İtalya’da uluslararası ilişkiler ücretleri ne kadar?', a: 'Devlet üniversitelerinde katkı payı aile gelirine (ISEE) göre hesaplanır ve genellikle yıllık birkaç bin euroyu geçmez. Özel üniversitelerde ücret belirgin biçimde yüksektir; güncel rakamları başvuru döneminde çağrılardan kontrol ediyoruz.' },
      { q: 'Lisansı Türkiye’de bitirdim, İtalya’da yüksek lisans yapabilir miyim?', a: 'Evet. LUMSA, Padova, Bologna, Milano ve Luiss’te İngilizce yüksek lisanslar var. Başvuru dosya üzerinden değerlendirilir: transkript, alan kredileri, İngilizce belgesi ve motivasyon mektubu.' },
      { q: 'Diploma Türkiye’de geçerli mi?', a: 'YÖK denkliği alınırsa geçerli olur. Uluslararası ilişkiler YKS şartı aranan alanlardan değildir; ancak İtalyan lisansı üç yıl olduğu için dersler karşılaştırılır ve ek koşul istenebilir.' },
    ],
    updated: '2026-12-02',
  },
]
