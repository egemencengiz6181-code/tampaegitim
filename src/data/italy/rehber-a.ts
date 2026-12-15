import type { ItalyArticle } from './types'

// İtalya rehber yazıları, grup A: eğitim sistemi, notlar, kayıt şartları, dil, lise, takvim, yüksek lisans, doktora.
export const rehberA: ItalyArticle[] = [
  {
    kind: 'rehber',
    slug: 'egitim-sistemi',
    title: 'İtalya’da Eğitim Sistemi: Laurea, CFU ve Kurum Türleri',
    seoTitle: 'İtalya’da Eğitim Sistemi: Laurea, CFU, AFAM Rehberi',
    description: 'İtalya’da eğitim sistemi nasıl işler? Laurea, laurea magistrale, ciclo unico, CFU kredisi, AFAM ve ITS Academy farkları ile devlet ve özel üniversiteler.',
    lead: 'İtalya’da üniversite okumayı düşünüyorsanız önce sistemin dilini öğrenmek gerekir. Laurea, CFU, ciclo unico gibi terimleri bu rehberde sade bir dille açıklıyoruz.',
    summary: 'İtalya’da yükseköğretim Bologna sürecine göre üç kademelidir: 3 yıllık laurea (180 CFU), 2 yıllık laurea magistrale (120 CFU) ve doktora. Tıp, hukuk, eczacılık gibi alanlar 5–6 yıllık ciclo unico programlarla okunur. Üniversitelerin yanında sanat ve müzik için AFAM kurumları, mesleki eğitim için ITS Academy bulunur.',
    facts: [
      { label: 'Lisans', value: 'Laurea, 3 yıl, 180 CFU' },
      { label: 'Yüksek lisans', value: 'Laurea magistrale, 2 yıl, 120 CFU' },
      { label: 'Bütünleşik', value: 'Ciclo unico, 5–6 yıl' },
      { label: '1 CFU', value: 'Yaklaşık 25 saat öğrenci emeği' },
      { label: 'Lise süresi', value: '5 yıl (toplam 13 yıl okul)' },
    ],
    body: `## İtalya’da eğitim sisteminin genel yapısı

İtalya’da okul hayatı 6 yaşında başlar. Öğrenciler 5 yıl ilkokul (scuola primaria), 3 yıl ortaokul (scuola secondaria di primo grado) ve 5 yıl lise (scuola secondaria di secondo grado) okur. Yani bir İtalyan öğrenci toplam 13 yıllık okul eğitiminin ardından, lise bitirme sınavı olan Maturità ile üniversiteye hazır hâle gelir.

Lise kademesinde üç ana yol vardır: akademik ağırlıklı liceo (klasik, bilimsel, dil, sanat, beşerî bilimler gibi kollar), teknik okullar (istituto tecnico) ve meslek okulları (istituto professionale). Bu ayrım, Türkiye’deki Anadolu lisesi, fen lisesi ve meslek lisesi ayrımına kabaca benzer. Lise yapısını ve bitirme sınavını [İtalyan lisesi ve Maturità rehberimizde](/italyada-egitim/rehber/italyan-lisesi-ve-maturita) ayrıntılı anlattık.

Yükseköğretimde ise İtalya, Bologna sürecinin kurucu ülkelerinden biridir. Bu sayede İtalyan diplomaları Avrupa genelinde aynı kademe mantığıyla okunur ve krediler ECTS ile uyumludur.

## Laurea, laurea magistrale ve ciclo unico

İtalyan üniversitelerinde üç temel derece vardır. Aşağıdaki tablo, Türkiye’deki karşılıklarıyla birlikte özetliyor:

| Derece | Süre | Kredi | Türkiye’deki karşılığı |
|---|---|---|---|
| Laurea (laurea triennale) | 3 yıl | 180 CFU | Lisans |
| Laurea magistrale | 2 yıl | 120 CFU | Tezli yüksek lisans |
| Laurea magistrale a ciclo unico | 5–6 yıl | 300–360 CFU | Bütünleşik lisans ve yüksek lisans |
| Dottorato di ricerca | En az 3 yıl | Kredi yerine araştırma | Doktora |

Laurea, Türkiye’deki 4 yıllık lisansa göre bir yıl kısadır. Bunun nedeni İtalyan lisesinin 5 yıl sürmesi ve öğrencinin üniversiteye bir yıl daha fazla okul eğitimiyle gelmesidir. Laurea mezunu iş hayatına girebilir ya da laurea magistrale ile devam edebilir.

Ciclo unico programlar, mesleği doğrudan yasayla düzenlenen alanlarda kullanılır. Tıp ve diş hekimliği 6 yıl, eczacılık, veterinerlik, hukuk ve mimarlığın bir kısmı 5 yıl sürer. Bu programlardan mezun olan kişi doğrudan yüksek lisans düzeyinde diploma alır. [Tıp](/italyada-egitim/bolumler/tip), [diş hekimliği](/italyada-egitim/bolumler/dis-hekimligi) ve [hukuk](/italyada-egitim/bolumler/hukuk) sayfalarımızda bu programların giriş koşullarını bulabilirsiniz.

## CFU nedir, nasıl hesaplanır?

CFU (credito formativo universitario), İtalya’nın üniversite kredisidir ve ECTS ile birebir eşleşir. Bir CFU, ders saati, kendi kendine çalışma, laboratuvar ve sınav hazırlığı dahil yaklaşık 25 saatlik öğrenci emeğini ifade eder. Tam zamanlı bir öğrenciden yılda ortalama 60 CFU tamamlaması beklenir.

Her dersin bir CFU değeri vardır; örneğin 6, 9 ya da 12 CFU. Dersin sınavını geçtiğinizde CFU’yu kazanırsınız. Mezuniyet için tüm zorunlu ve seçmeli dersleri, staj kredilerini ve bitirme çalışmasının (prova finale ya da tesi) kredisini tamamlamanız gerekir.

CFU sisteminin pratik bir sonucu daha vardır: Burs ve yurt hakkınızı korumak için her yıl belirli sayıda kredi kazanmanız istenir. Bölgesel burslarda bu eşik genellikle ilk yılın sonunda 20 CFU civarından başlar ve sonraki yıllarda artar. Ayrıntılar için [DSU bursu ve ISEE](/bilgi-bankasi/italya-dsu-bursu-isee) yazımıza bakabilirsiniz.

## Üniversite dışındaki yükseköğretim kurumları: AFAM ve ITS Academy

İtalya’da yükseköğretim yalnızca üniversitelerden ibaret değildir.

**AFAM (Alta Formazione Artistica, Musicale e Coreutica)** sanat, müzik ve dans alanındaki kurumları kapsar: güzel sanatlar akademileri (Accademia di Belle Arti), konservatuvarlar, dans ve drama akademileri ile bazı tasarım okulları. AFAM kurumları da 3 yıllık diploma accademico di primo livello ve 2 yıllık diploma accademico di secondo livello verir. Bu diplomalar yasal olarak laurea ve laurea magistrale ile aynı kademededir. [Güzel sanatlar](/italyada-egitim/bolumler/guzel-sanatlar) ve [müzik](/italyada-egitim/bolumler/muzik) sayfalarımızda AFAM yolunu anlattık.

**ITS Academy (Istituti Tecnologici Superiori)** ise sanayiyle iç içe, 2 ya da 3 yıllık yükseköğretim düzeyinde mesleki programlardır. Mekatronik, enerji, lojistik, otelcilik ve konaklama yönetimi, moda üretimi, dijital teknolojiler gibi alanlarda eğitim verir. Derslerin önemli bir kısmı şirketlerde staj olarak geçer. Türkiye’deki meslek yüksekokullarına benzetilebilir, ancak sanayi ortaklığı çok daha güçlüdür. Uluslararası öğrenci kabulü kuruma göre değişir ve programların neredeyse tamamı İtalyancadır.

## Devlet, özel ve telematik üniversiteler

İtalyan üniversiteleri hukuki statülerine göre üç gruba ayrılır:

| Tür | Özellik | Yıllık ücret (yaklaşık) |
|---|---|---|
| Devlet üniversitesi (statale) | Çoğunluk bu gruptadır; katkı payı aile gelirine göre belirlenir | Gelire göre birkaç yüz € ile birkaç bin € arası |
| Özel üniversite (non statale) | Devletçe tanınır, aynı diplomayı verir; ücretleri kendisi belirler | Genellikle 6.000 € ile 20.000 € üzeri |
| Telematik üniversite | Uzaktan eğitim; diploma tanınır ama öğrenci vizesi için genellikle uygun değildir | Programa göre değişir |

Devlet üniversitelerinde ücret, ailenin gelir ve varlıklarını gösteren ISEE (yurt dışından gelen öğrenciler için ISEE parificato) üzerinden hesaplanır. Bazı üniversiteler ise AB dışından gelen öğrencilere gelirden bağımsız sabit bir ücret uygular. Güncel rakamlar için [İtalya üniversite fiyatları](/fiyatlar/italya-universite-fiyatlari) sayfamıza göz atın.

Özel üniversiteler arasında Bocconi, Cattolica, LUISS, Humanitas ve San Raffaele gibi tanınmış kurumlar vardır. Diplomaları devlet üniversitelerinin diplomalarıyla aynı yasal değere sahiptir.

Telematik üniversiteler İtalya’da hızla büyüdü. Ancak derslerin çevrim içi yürütülmesi nedeniyle öğrenci vizesi ve oturum izni açısından sorun çıkabilir. Türkiye’den İtalya’ya taşınarak okumak isteyenlere bu yolu önermiyoruz.

## Kamu tanınırlığı ve YÖK denkliği

İtalya’da diplomanın geçerliliği, kurumun ve programın MUR (Üniversite ve Araştırma Bakanlığı) tarafından tanınmasına ve ANVUR akreditasyonuna bağlıdır. Tanınmış bir kurumdan alınan laurea ya da laurea magistrale, Türkiye’de YÖK denklik başvurusunda genellikle sorunsuz değerlendirilir. Yine de bazı alanlarda (özellikle tıp, diş hekimliği ve hukuk) Türkiye’de ek sınav ya da tamamlama şartları olabilir. Konuyu [YÖK denkliği](/bilgi-bankasi/yok-denkligi) yazımızda ayrıca ele aldık.

## Serbest ve sınırlı kontenjanlı bölümler

İtalyan üniversitelerinde bölümler kabul biçimine göre ikiye ayrılır. **Accesso libero** (serbest giriş) bölümlerde kontenjan sınırı yoktur; öğrenci çoğu zaman yalnızca bir yeterlilik testine girer. Bu testte düşük puan alırsa kaydı yapılır ama ilk yıl içinde tamamlaması gereken ek yükümlülükler (OFA) verilir. Örnek bölümler: [İtalya’da sınavsız üniversite](/blog/italyada-sinavsiz-universite).

**Accesso programmato** (sınırlı kontenjan) bölümlerde ise yerler sınırlıdır ve sıralama bir giriş sınavına göre yapılır. Tıp, diş hekimliği, veterinerlik, mimarlık ve sağlık meslekleri ulusal düzeyde sınırlı kontenjanlıdır. Bunların yanında birçok üniversite mühendislik, ekonomi veya psikoloji gibi popüler bölümlerde kendi kontenjanını uygular.

AB dışından gelen öğrenciler için ayrıca her yıl ayrı bir kontenjan belirlenir. Bu kontenjan bölüm bazında açıklanır ve bazı popüler programlarda birkaç kişiyle sınırlı olabilir. Hangi sınavın hangi bölüm için gerektiğini [sınavlar sayfamızda](/italyada-egitim/sinavlar) topladık.

## Türk öğrenciler için 10 maddede İtalyan yükseköğretimi

1. Lisans 3 yıldır, bu yüzden toplam süre Türkiye’ye göre kısadır.
2. Krediler CFU olarak hesaplanır ve ECTS ile birebir uyumludur.
3. Tıp, diş hekimliği, eczacılık ve hukuk ciclo unico olarak okunur.
4. Devlet üniversitelerinde ücret aile gelirine göre belirlenir.
5. Başvurular [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru) ile başlar.
6. Türk lise diploması için YKS’ye girmiş olmak gerekir.
7. Birçok bölümde [TOLC](/italyada-egitim/sinavlar/tolc) gibi giriş sınavları vardır.
8. Sınavların çoğu sözlüdür ve 30 üzerinden notlandırılır.
9. Bölgesel burslar ve yurtlar aile gelirine göre dağıtılır.
10. Sanat ve müzik için AFAM kurumları ayrı bir seçenektir.

Hangi kurum türünün size uygun olduğunu birlikte değerlendirmek isterseniz [başvuru sürecimizi](/italyada-egitim/basvuru-sureci) inceleyebilir ya da [bizimle iletişime geçebilirsiniz](/iletisim).`,
    unis: ['bologna-universitesi', 'roma-sapienza-universitesi', 'milano-politeknik-universitesi', 'bocconi-universitesi', 'brera-guzel-sanatlar-akademisi'],
    related: ['/italyada-egitim', '/italyada-egitim/basvuru-sureci', '/italyada-egitim/rehber/notlandirma-ve-sinav-donemleri', '/fiyatlar/italya-universite-fiyatlari', '/universiteler/italya'],
    faqs: [
      { q: 'İtalya’da lisans kaç yıl sürer?', a: 'Laurea adı verilen lisans programları 3 yıl sürer ve 180 CFU’dan oluşur. Tıp, diş hekimliği, eczacılık, veterinerlik ve hukuk gibi alanlar ise 5–6 yıllık ciclo unico programlarla okunur.' },
      { q: 'CFU ile ECTS aynı şey mi?', a: 'Evet. 1 CFU, 1 ECTS kredisine eşittir ve yaklaşık 25 saatlik öğrenci emeğini ifade eder. Tam zamanlı bir öğrenci yılda ortalama 60 CFU tamamlar.' },
      { q: '3 yıllık İtalyan lisans diploması Türkiye’de geçerli mi?', a: 'Tanınmış bir İtalyan üniversitesinden alınan laurea, YÖK denklik başvurusunda değerlendirilir. Süre farkı tek başına ret nedeni değildir, ancak bazı meslekler için ek şartlar çıkabilir. Başvuru öncesinde güncel YÖK kurallarını kontrol etmenizi öneririz.' },
      { q: 'AFAM diploması üniversite diplomasıyla eşdeğer mi?', a: 'Yasal olarak AFAM kurumlarının birinci ve ikinci düzey diplomaları, laurea ve laurea magistrale ile aynı kademededir. Türkiye’deki denklik süreci ise alan ve kuruma göre ayrıca değerlendirilir.' },
      { q: 'Özel üniversite diploması devlet üniversitesinden farklı mı?', a: 'Hayır. MUR tarafından tanınan özel üniversitelerin diplomaları devlet üniversitelerininkiyle aynı yasal değere sahiptir. Fark ücret, sınıf büyüklüğü ve başvuru takviminde ortaya çıkar.' },
      { q: 'Telematik üniversiteyle öğrenci vizesi alınabilir mi?', a: 'Telematik üniversiteler uzaktan eğitim verdiği için öğrenci vizesi ve oturum izni açısından genellikle uygun görülmez. İtalya’da yaşayarak okumak isteyenler için yüz yüze eğitim veren kurumları öneriyoruz.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'notlandirma-ve-sinav-donemleri',
    title: 'İtalya’da Not Sistemi ve Sınav Dönemleri: 30 e Lode, 110 e Lode',
    seoTitle: 'İtalya’da Not Sistemi: 30 e Lode ve Sınav Dönemleri',
    description: 'İtalyan üniversitelerinde notlar 30 üzerinden verilir. 30 e lode, 110 e lode mezuniyet puanı, appello ve sessione kavramları ve sözlü sınavlar bu rehberde.',
    lead: 'İtalya’da sınavlar Türkiye’den oldukça farklıdır: not 30 üzerinden verilir, sınavın çoğu sözlüdür ve aynı derse yılda birkaç kez girebilirsiniz.',
    summary: 'İtalyan üniversitelerinde dersler 30 üzerinden notlandırılır; geçme notu 18’dir, en yüksek not 30 e lode’dir. Mezuniyet puanı ise 110 üzerinden hesaplanır ve en yüksek derece 110 e lode’dir. Sınavlar yılda üç ana dönemde (sessione) yapılır ve her dönemde bir ya da birkaç sınav tarihi (appello) bulunur.',
    facts: [
      { label: 'Ders notu', value: '18–30 arası, en yüksek 30 e lode' },
      { label: 'Geçme notu', value: '18/30' },
      { label: 'Mezuniyet puanı', value: '66–110, en yüksek 110 e lode' },
      { label: 'Sınav dönemleri', value: 'Kış, yaz, sonbahar' },
      { label: 'Sınav türü', value: 'Çoğunlukla sözlü veya yazılı + sözlü' },
    ],
    body: `## İtalyan üniversitelerinde notlar nasıl verilir?

İtalyan üniversitelerinde her dersin sınavı 30 üzerinden notlandırılır. Dersi geçmek için en az 18 almanız gerekir. 18’in altındaki performans not olarak karneye yazılmaz; sınavda başarısız olursanız transkriptinize hiçbir şey işlenmez ve dersi bir sonraki sınav tarihinde yeniden denersiniz.

En yüksek not 30’dur. Hoca, olağanüstü bir performans gösterdiğinizi düşünürse 30’a "lode" (övgü) ekler ve notunuz **30 e lode** olur. Bu not transkriptte genellikle 30L olarak görünür. Çoğu üniversitede mezuniyet ortalaması hesaplanırken 30 e lode yine 30 sayılır, ancak bazı üniversiteler bunu 31 ya da 33 gibi değerlerle hesaba katar.

| Not aralığı | İtalyanca karşılığı | Anlamı |
|---|---|---|
| 30 e lode | Eccellente con lode | Olağanüstü |
| 28–30 | Ottimo | Çok iyi |
| 25–27 | Buono | İyi |
| 22–24 | Discreto | Orta |
| 18–21 | Sufficiente | Yeterli |
| 18’in altı | Insufficiente | Başarısız, not işlenmez |

## Notu reddetme hakkı

İtalyan sisteminin Türk öğrencileri en çok şaşırtan özelliklerinden biri, verilen notu reddedebilmenizdir. Örneğin sınavdan 20 aldınız ve ortalamanızı düşürmek istemiyorsunuz. Bu durumda notu kabul etmeyip (rifiutare il voto) aynı dersin sınavına bir sonraki tarihte yeniden girebilirsiniz. Notu kabul ettiğinizde ise kesinleşir ve transkripte işlenir.

Bu esneklik avantajlıdır ama dikkatli kullanılmalıdır. Not reddetmek, krediyi o dönem kazanamamanız anlamına gelir. Bölgesel burs ve yurt hakkını korumak için her yıl belirli sayıda CFU toplamanız gerektiğinden, sürekli not reddetmek bursunuzu riske atabilir. Burs koşulları için [DSU bursu ve ISEE](/bilgi-bankasi/italya-dsu-bursu-isee) yazımıza bakabilirsiniz.

## Sessione ve appello: sınav dönemleri nasıl işler?

İtalya’da sınavlar Türkiye’deki gibi dönem sonunda tek seferde yapılmaz. Akademik yıl içinde sınav dönemleri (sessione d’esame) vardır ve her dönemde bir derse ait bir ya da birkaç sınav tarihi (appello) açılır.

| Dönem | Genellikle hangi aylarda? | Kapsam |
|---|---|---|
| Kış dönemi (sessione invernale) | Ocak – Şubat | Birinci dönem dersleri |
| Yaz dönemi (sessione estiva) | Haziran – Temmuz | İkinci dönem dersleri ve tekrarlar |
| Sonbahar dönemi (sessione autunnale) | Eylül | Tüm dersler için ek fırsat |

Bazı üniversiteler ayrıca nisan ya da kasım aylarında ara sınav tarihleri (appello straordinario) açar. Dolayısıyla bir dersi ocakta geçemezseniz şubatta, haziranda, temmuzda ya da eylülde tekrar deneyebilirsiniz. Her appello için üniversitenin çevrim içi sisteminden önceden kayıt yaptırmanız gerekir; kayıt yaptırmadan sınava giremezsiniz.

Bu sistem öğrenciye kendi takvimini kurma özgürlüğü verir. Ancak bu özgürlük, disiplinsiz öğrencilerin sınavları ertelemesine ve mezuniyetin uzamasına da yol açabilir. Akademik yıl ve tatil dönemleri için [akademik takvim rehberimize](/italyada-egitim/rehber/akademik-takvim-ve-tatiller) bakabilirsiniz.

## Sözlü sınavlar: neye hazırlanmalısınız?

İtalyan üniversitelerinde sözlü sınav (esame orale) çok yaygındır. Özellikle hukuk, beşerî bilimler, ekonomi ve tıbbın teorik derslerinde sınav tamamen sözlü olabilir. Mühendislik ve sayısal derslerde ise genellikle önce yazılı sınav yapılır, yazılıyı geçenler sözlüye çağrılır.

Sözlü sınavda hoca ya da asistanı size dersin farklı bölümlerinden sorular sorar ve 10–30 dakika süren bir konuşma yapılır. Sınavlar genellikle açık yapılır, yani diğer öğrenciler de dinleyebilir. Bu ilk başta stresli görünse de başkalarının sınavını izlemek, hocanın soru tarzını öğrenmenin en iyi yoludur.

Sözlü sınava hazırlanırken şunlar işe yarar:

- Konuları ezberlemek yerine kendi cümlelerinizle anlatma pratiği yapın.
- Ders programındaki (programma d’esame) tüm başlıkları kapsayın; hoca her yerden sorabilir.
- Daha önce aynı hocanın sınavına girmiş öğrencilerden soru tarzını öğrenin.
- İtalyanca programdaysanız terminolojiyi önceden çalışın; İngilizce programlarda da akıcı anlatım önemlidir.

## Mezuniyet puanı: 110 ve 110 e lode

Mezuniyet puanı (voto di laurea) 110 üzerinden hesaplanır. Önce ders notlarınızın CFU ağırlıklı ortalaması alınır, bu ortalama 110’luk sisteme çevrilir (ortalama × 110 / 30). Ardından bitirme çalışmanıza veya tezinize komisyonun verdiği ek puanlar eklenir. Bazı üniversiteler zamanında mezuniyet, Erasmus deneyimi ya da lode sayısı için de ek puan verir.

Mezun olmak için en düşük puan 66’dır. En yüksek puan 110’dur ve komisyon oybirliğiyle karar verirse **110 e lode** derecesi verilir. Bu derece, yüksek lisans ve doktora başvurularında güçlü bir referans kabul edilir.

## Yazılı sınav türleri ve ara sınavlar

Yazılı sınavlar da derse göre farklı biçimler alır. Sayısal derslerde problem çözme ağırlıklı klasik sınavlar yaygındır. Bazı derslerde çoktan seçmeli testler, kısa cevaplı sorular ya da proje teslimi kullanılır. Mühendislik ve tasarım derslerinde dönem boyunca hazırlanan bir proje, sınav notunun önemli bir bölümünü oluşturabilir.

Bazı hocalar dönem içinde ara sınavlar (prove in itinere veya esonero) yapar. Ara sınavları geçen öğrenci, final sınavında yalnızca kalan konulardan sorumlu olur ya da finalden tamamen muaf tutulur. Bu sınavlar zorunlu değildir, ancak yükü dağıttığı için öğrencilere büyük kolaylık sağlar. Derse kayıtlı olmanın yanında derslere düzenli devam etmek de ara sınav hakkı için şart olabilir.

## Bitirme çalışması ve tez

Laurea programlarının sonunda kısa bir bitirme çalışması (prova finale) bulunur. Bu çalışma birkaç CFU değerindedir ve bir rapor, küçük bir araştırma ya da staj raporu şeklinde olabilir. Laurea magistrale programlarında ise daha kapsamlı bir yüksek lisans tezi hazırlanır ve bir komisyon önünde savunulur.

Mezuniyet günü (seduta di laurea) İtalya’da önemli bir törendir. Komisyon tezi dinledikten sonra mezuniyet puanını açıklar; aile ve arkadaşlar da törene katılır. Mezun olan öğrencinin başına defne yaprağından bir taç (corona d’alloro) takılması geleneği hâlâ yaşar.

## Türk not sistemine kabaca dönüşüm

İtalyan notlarını Türkiye’deki 4’lük veya 100’lük sisteme çevirmenin tek resmi formülü yoktur. YÖK, denklik ve yüksek lisans başvurularında kendi dönüşüm tablosunu kullanır; üniversiteler de farklı tablolar uygulayabilir. Aşağıdaki tablo yalnızca fikir vermek içindir:

| İtalyan notu (30) | 100’lük yaklaşık | 4’lük yaklaşık |
|---|---|---|
| 30 / 30 e lode | 95–100 | 4,00 |
| 27–29 | 85–94 | 3,50–3,90 |
| 24–26 | 75–84 | 3,00–3,40 |
| 21–23 | 65–74 | 2,50–2,90 |
| 18–20 | 55–64 | 2,00–2,40 |

Resmi bir işlem için mutlaka ilgili kurumun güncel dönüşüm tablosunu esas alın. Mezuniyet sonrası denklik süreci için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) yazımızı okuyabilirsiniz.

## Sık yapılan hatalar

- **Appello kaydını kaçırmak:** Kayıt süresi genellikle sınavdan birkaç gün önce kapanır.
- **Tüm sınavları eylüle bırakmak:** Sonbahar dönemi kısa ve yoğundur.
- **Not reddini plansız kullanmak:** Burs için gereken CFU’yu tehlikeye atar.
- **Sözlüye yalnızca yazılı not ile hazırlanmak:** Sözlüde anlatım ve bağlantı kurma becerisi ölçülür.

İtalyan eğitim sisteminin genel yapısını merak ediyorsanız [eğitim sistemi rehberimizle](/italyada-egitim/rehber/egitim-sistemi) devam edebilirsiniz.`,
    unis: ['bologna-universitesi', 'padova-universitesi', 'milano-universitesi'],
    related: ['/italyada-egitim/rehber/egitim-sistemi', '/italyada-egitim/rehber/akademik-takvim-ve-tatiller', '/bilgi-bankasi/italya-dsu-bursu-isee', '/bilgi-bankasi/yok-denkligi'],
    faqs: [
      { q: 'İtalya’da geçme notu kaçtır?', a: 'Dersler 30 üzerinden notlandırılır ve geçme notu 18’dir. 18’in altındaki sonuç transkripte işlenmez; dersi bir sonraki sınav tarihinde tekrar denersiniz.' },
      { q: '30 e lode ne demek?', a: '30 e lode, 30 tam notun üstüne verilen övgüdür ve olağanüstü performansı gösterir. Transkriptte genellikle 30L olarak yazılır.' },
      { q: '110 e lode nedir?', a: 'Mezuniyet puanı 110 üzerinden hesaplanır. En yüksek puan olan 110’a komisyon oybirliğiyle lode eklerse 110 e lode derecesi verilir. Bu, en yüksek mezuniyet derecesidir.' },
      { q: 'Aldığım notu reddedebilir miyim?', a: 'Evet. Çoğu derste verilen notu kabul etmeyip sınava bir sonraki appello’da yeniden girebilirsiniz. Ancak bu, kredinin o dönem kazanılmaması anlamına gelir ve burs için gereken CFU eşiğini etkileyebilir.' },
      { q: 'Bir derse yılda kaç kez girebilirim?', a: 'Üniversiteye ve derse göre değişir, ancak yılda genellikle 5–8 sınav tarihi açılır. Kış, yaz ve sonbahar dönemlerinin her birinde bir veya birkaç appello bulunur.' },
      { q: 'İtalyan notlarını 4’lük sisteme nasıl çeviririm?', a: 'Tek bir resmi formül yoktur. Kabaca 27–30 arası notlar 3,5–4,0 aralığına denk gelir. Resmi başvurularda YÖK’ün veya başvurduğunuz kurumun güncel dönüşüm tablosunu kullanın.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'diploma-turlerine-gore-kayit-sartlari',
    title: 'Diploma Türlerine Göre İtalya’da Üniversiteye Kayıt Şartları',
    seoTitle: 'İtalya’da Üniversiteye Kayıt Şartları: Diploma ve YKS',
    description: 'Türk lise diploması, YKS şartı, IB, A-level, AP, meslek lisesi ve açık lise ile İtalya’da üniversiteye kayıt şartları. 12 yıl kuralı ve CIMEA belgeleri.',
    lead: 'İtalyan üniversiteleri lise diplomanızı, mezun olduğunuz ülkenin sistemine göre değerlendirir. Türk lise diploması, IB ya da A-level sahiplerinin şartları birbirinden farklıdır.',
    summary: 'İtalya’da lisansa başvurmak için en az 12 yıllık okul eğitimiyle alınmış bir lise diploması gerekir. Türk lise diploması sahiplerinden ayrıca başvuru yılında YKS’ye (TYT ve AYT) girdiklerini gösteren ÖSYM belgesi istenir. IB, A-level ve AP gibi uluslararası diplomalarda ders sayısı ve not şartları aranır.',
    facts: [
      { label: 'Temel kural', value: 'En az 12 yıllık okul eğitimi' },
      { label: 'Türk lisesi', value: 'Diploma + başvuru yılına ait YKS belgesi' },
      { label: 'Denklik belgesi', value: 'CIMEA veya dichiarazione di valore' },
      { label: 'IB', value: 'Tam diploma (sertifika yetmez)' },
      { label: 'A-level', value: 'Genellikle en az 3 ders' },
    ],
    body: `## İtalya’da lise diploması neden ayrıca değerlendirilir?

İtalya’da lise eğitimi 5 yıl sürer ve İtalyan öğrenciler üniversiteye toplam 13 yıllık okul eğitimiyle gelir. Yabancı diplomalar için ise MUR (Üniversite ve Araştırma Bakanlığı) her yıl yayımladığı uluslararası öğrenci kurallarında asgari bir çerçeve belirler: Lise diploması en az 12 yıllık okul eğitimi sonunda alınmış olmalı ve diplomanın verildiği ülkede üniversiteye girişe imkân tanımalıdır.

2026/27 akademik yılından itibaren bu kurallar iki yıllık geçerlilikle yayımlanmaya başladı; yani 2026/27 ve 2027/28 başvuruları aynı genel çerçeveye tabidir. Yine de her üniversite kendi şartlarını ekleyebilir. Başvurmadan önce tercih ettiğiniz üniversitenin "titolo di studio estero" sayfasını mutlaka kontrol edin.

## Türk lise diploması ile başvuru ve YKS şartı

Türkiye’de lise 4 yıl sürer, ancak ilk ve ortaokulla birlikte toplam okul süresi 12 yıldır. Bu nedenle Türk lise diploması 12 yıl kuralını karşılar. Ek olarak İtalya, Türkiye’de üniversiteye girişin bir sınava bağlı olduğunu dikkate alır ve Türk adaylardan YKS’ye girmiş olmalarını ister.

Türkiye’deki İtalyan temsilciliklerinin 2026 yılında yayımladığı öğrenci vizesi belgelerine göre lisans ve ciclo unico başvurularında şunlar isteniyor:

- En az 12 yıllık eğitimle alınmış lise diplomasının apostilli, İtalyancaya tercüme edilmiş ve tercümesi de apostillenmiş kopyası,
- Başvuru yapılan yıl içinde YKS’ye (TYT ve AYT oturumları) girildiğini gösteren ÖSYM belgesi,
- CIMEA’dan alınan karşılaştırılabilirlik ve doğrulama belgeleri ya da temsilcilikten alınan dichiarazione di valore.

Daha önceki bir yılda YKS’ye girip Türkiye’de bir üniversiteye kayıt yaptırmış adaylar, YKS sonuç belgesini ve apostilli öğrenci belgesini sunabiliyor. Önceki yıllarda sınava girmiş ama hiçbir yere kayıt yaptırmamış adayların durumu daha sorunludur; bu adaylara genellikle yeniden YKS’ye girmelerini öneriyoruz. Geçmişte belirli bir puan barajı da aranıyordu; güncel belgelerde asgari puan yer almıyor, ancak kurallar yıldan yıla değişebildiği için başvuru yılında yeniden kontrol edilmelidir.

Pratik sonuç şu: İtalya’ya gitmeyi planlayan bir öğrenci de YKS’ye başvurmalı ve hem TYT hem AYT oturumuna girmelidir. Belgelerin hazırlanması için [apostil ve yeminli tercüme](/bilgi-bankasi/apostil-ve-yeminli-tercume) ile [CIMEA ve DOV](/bilgi-bankasi/cimea-dov-nedir) yazılarımıza bakabilirsiniz.

## YKS nedir ve İtalya başvurusunda rolü ne?

Yükseköğretim Kurumları Sınavı (YKS), ÖSYM’nin her yıl genellikle haziran ayında yaptığı üniversite giriş sınavıdır. Üç oturumdan oluşur: Temel Yeterlilik Testi (TYT), Alan Yeterlilik Testi (AYT) ve Yabancı Dil Testi (YDT). İtalya başvurusunda istenen TYT ve AYT’dir; YDT zorunlu değildir.

YKS başvuruları genellikle şubat ayında açılır. Sonuçlar temmuz ayında açıklanır. İtalyan üniversitelerinin ön başvuru takvimi ise çoğu zaman sonuçlardan önce başlar. Bu nedenle ÖSYM sınava giriş belgesinin ve sonuç belgesinin zamanında hazırlanması, vize randevusunun da buna göre planlanması gerekir. [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru) yazımızda bu takvimi adım adım anlattık.

## Uluslararası diplomalar: IB, A-level ve AP

| Diploma | Genel şart | Dikkat edilecek nokta |
|---|---|---|
| IB Diploma | Tam IB diploması (en az 24 puan) | Yalnızca IB sertifikası (course certificate) yeterli sayılmaz |
| A-level (İngiltere, Galler, K. İrlanda) | Genellikle en az 3 A-level | AS-level’lar tek başına yetmez; bazı üniversiteler ders alanına bakar |
| İskoçya | Advanced Higher ve Higher kombinasyonu | Üniversiteye göre değişir |
| ABD lise diploması | Diploma + genellikle 3 AP sınavında başarı | Bazı üniversiteler SAT veya 1 yıl üniversite eğitimi kabul eder |
| Avrupa Bakaloryası | Doğrudan kabul görür | AB ortak sistemi |

IB diploması İtalya’da çok iyi tanınır. Ancak IB programını tamamlayıp diploma alamayan, yalnızca ders sertifikası olan öğrenciler başvuru yapamaz. A-level ve AP’de istenen ders sayısı ve not şartı üniversiteye göre farklılaşabilir. Bölüme ilgisi olan derslerin (örneğin mühendislik için matematik ve fizik) seçilmiş olması avantaj sağlar. ABD sistemi için [SAT ve ACT](/bilgi-bankasi/sat-act) yazımız da yardımcı olabilir.

## Meslek lisesi, açık lise ve diğer durumlar

**Meslek lisesi ve teknik lise:** Türkiye’deki meslek ve teknik Anadolu liseleri 12 yıl kuralını karşılar ve YKS şartı onlar için de geçerlidir. Bazı İtalyan üniversiteleri meslek lisesi mezunlarından ek bir eğitim yılı ya da bölümle uyumlu dersler isteyebilir. Başvurudan önce üniversitenin ülke bazlı tablosunu kontrol etmek gerekir.

**Açık lise:** Açık öğretim lisesi diploması da resmi bir lise diplomasıdır ve 12 yıllık okul süresini tamamlamış adaylar için genellikle kabul edilir. YKS şartı aynı şekilde aranır. Diplomanın tüm resmi onaylardan geçmiş olması önemlidir.

**Yurt dışında liseyi bitirenler:** Liseyi üçüncü bir ülkede bitiren öğrenciler o ülkenin kurallarına tabidir. O ülkede üniversiteye giriş sınavı varsa genellikle onun sonucu da istenir.

**İtalyan lisesi mezunları:** Türkiye’deki İtalyan devlet okullarından alınan İtalyan diploması, öğrenciye İtalyan öğrencilerle aynı koşullarda başvuru imkânı sağlar. Ayrıntılar için [İtalyan lisesi ve Maturità](/italyada-egitim/rehber/italyan-lisesi-ve-maturita) rehberimize bakabilirsiniz.

## Diploma uygunsa sonraki adım: sınav ve kontenjan

Diplomanızın kabul edilmesi, bölüme doğrudan kayıt hakkı vermez. Lise denkliği yalnızca başvuru yapabilmenin ön koşuludur. Bunun ardından iki aşama daha vardır.

Birincisi giriş sınavıdır. Mühendislik, ekonomi ve fen bölümlerinde çoğu zaman [TOLC](/italyada-egitim/sinavlar/tolc) veya üniversitenin kendi sınavı, İngilizce tıp programlarında [IMAT](/italyada-egitim/sinavlar/imat), mimarlıkta ayrı bir [mimarlık sınavı](/italyada-egitim/sinavlar/mimarlik-sinavi) istenir. Bazı özel üniversiteler ise sınav yerine lise notları, motivasyon mektubu ve mülakatla değerlendirme yapar.

İkincisi kontenjandır. AB dışından gelen öğrenciler için her bölümde ayrı bir kontenjan açıklanır. Sınavı geçmek, bu kontenjanda sıralamaya girmek anlamına gelir. Kontenjanın dolması hâlinde sınavı geçen bir aday da yer alamayabilir.

Bu nedenle başvuru planında tek bir programa bağlı kalmamak, iki veya üç alternatif belirlemek gerekir. Lise not ortalamanızın da bazı üniversitelerde sıralamaya etki ettiğini unutmayın; son iki yılın notları özellikle önemlidir.

## Yüksek lisans başvurusunda diploma şartı

Laurea magistrale başvurusunda en az 3 yıllık bir lisans diploması gerekir. Türkiye’deki 4 yıllık lisans diploması bu şartı karşılar. Üniversiteler ayrıca transkript, diploma eki (diploma supplement) ve bazen belirli derslerden belirli kredi sayısını ister. Derece türleri için [yüksek lisans derece türleri rehberimize](/italyada-egitim/rehber/yuksek-lisans-derece-turleri) bakabilirsiniz.

## Başvuru öncesi kontrol listesi

1. Diplomanız 12 yıllık eğitimin sonunda mı alındı?
2. Başvuru yılında YKS’ye (TYT ve AYT) girdiniz mi?
3. Diploma ve transkriptiniz apostilli ve tercümeli mi?
4. CIMEA belgesi mi yoksa dichiarazione di valore mi isteniyor?
5. Bölümün giriş sınavı ([TOLC](/italyada-egitim/sinavlar/tolc), [IMAT](/italyada-egitim/sinavlar/imat) gibi) var mı?
6. Dil belgeniz programın istediği seviyede mi?

Belgelerinizi birlikte gözden geçirmek için [üniversite kayıt hizmetimizi](/italyada-egitim/hizmetler/universite-kayit) inceleyebilirsiniz.`,
    unis: ['padova-universitesi', 'bologna-universitesi', 'ca-foscari-universitesi', 'torino-universitesi'],
    related: ['/bilgi-bankasi/cimea-dov-nedir', '/bilgi-bankasi/universitaly-on-basvuru', '/bilgi-bankasi/apostil-ve-yeminli-tercume', '/italyada-egitim/basvuru-sureci', '/italyada-egitim/hizmetler/universite-kayit'],
    faqs: [
      { q: 'İtalya’da okumak için YKS’ye girmek zorunlu mu?', a: 'Türk lise diplomasıyla lisans veya ciclo unico programına başvuranlardan, başvuru yılında YKS’nin TYT ve AYT oturumlarına girdiklerini gösteren ÖSYM belgesi isteniyor. Bu nedenle YKS’ye başvurmanızı ve her iki oturuma girmenizi öneriyoruz.' },
      { q: 'YKS’de belirli bir puan almam gerekiyor mu?', a: 'Güncel temsilcilik belgelerinde asgari puan şartı yer almıyor; sınava girmiş olmak isteniyor. Geçmiş yıllarda baraj puanı aranmıştı. Kurallar değişebildiği için başvuru yılında yeniden kontrol edilmelidir.' },
      { q: 'Geçen yıl YKS’ye girdim, yeniden girmem gerekir mi?', a: 'Önceki yılki sınavla Türkiye’de bir üniversiteye kayıt yaptırdıysanız sonuç belgesi ve apostilli öğrenci belgesiyle başvurabilirsiniz. Hiçbir yere kayıt yaptırmadıysanız genellikle yeniden sınava girmeniz gerekir.' },
      { q: 'IB sertifikasıyla başvurabilir miyim?', a: 'Hayır. İtalyan üniversiteleri tam IB diploması ister. Yalnızca ders sertifikası olan adaylar lise denkliği şartını karşılamaz.' },
      { q: 'Açık lise diploması kabul ediliyor mu?', a: 'Açık öğretim lisesi diploması resmi bir lise diplomasıdır ve 12 yıllık eğitimi tamamlamış adaylar için genellikle kabul edilir. YKS şartı burada da geçerlidir.' },
      { q: 'CIMEA belgesi mi, dichiarazione di valore mi almalıyım?', a: 'Çoğu üniversite artık CIMEA karşılaştırılabilirlik belgesini kabul ediyor, bazıları ise temsilcilikten dichiarazione di valore istiyor. Hangisinin gerektiğini üniversitenin başvuru sayfası belirler.' },
      { q: 'Meslek lisesi mezunu İtalya’da üniversite okuyabilir mi?', a: 'Evet, Türk meslek ve teknik lise diplomaları 12 yıl kuralını karşılar. Bazı üniversiteler ek şart koyabildiği için başvurmadan önce üniversitenin ülke bazlı tablosunu kontrol etmek gerekir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'ingilizce-programlar-ve-dil-belgesi',
    title: 'İtalya’da İngilizce Programlar ve Dil Belgesi Şartları',
    seoTitle: 'İtalya’da İngilizce Bölümler ve Dil Belgesi Şartları',
    description: 'İtalya’da İngilizce eğitim veren bölümler, kabul edilen IELTS, TOEFL ve Cambridge seviyeleri, muafiyet koşulları ve İtalyanca öğrenmenin değeri.',
    lead: 'İtalya’da İtalyanca bilmeden üniversite okumak artık mümkün. Mühendislikten tıbba, ekonomiden tasarıma kadar birçok alanda İngilizce program var; ama dil belgesi şartını doğru planlamak gerekiyor.',
    summary: 'İtalyan üniversiteleri, özellikle yüksek lisans düzeyinde yüzlerce İngilizce program sunar. Bu programlar genellikle en az B2 seviyesinde İngilizce ister ve IELTS Academic, TOEFL iBT veya Cambridge sınavlarını kabul eder. Bazı üniversiteler kendi dil testini yapar ya da İngilizce eğitimli liseden mezun olanları muaf tutar.',
    facts: [
      { label: 'Asgari seviye', value: 'Genellikle B2 (bazı programlarda C1)' },
      { label: 'IELTS', value: 'Çoğunlukla 5.5–6.5 Academic' },
      { label: 'TOEFL iBT', value: 'Çoğunlukla 72–90' },
      { label: 'Muafiyet', value: 'Üniversiteye göre, ana dil veya İngilizce eğitim' },
      { label: 'İtalyanca', value: 'İngilizce programda zorunlu değil, günlük yaşamda önemli' },
    ],
    body: `## İtalya’da İngilizce programlar ne kadar yaygın?

Son on yılda İtalyan üniversiteleri uluslararası öğrenci çekmek için İngilizce program sayısını hızla artırdı. Bugün Universitaly portalında yüzlerce İngilizce program listeleniyor. Bu programların büyük çoğunluğu laurea magistrale (yüksek lisans) düzeyindedir; lisans düzeyinde sayı daha sınırlı olsa da her yıl artıyor.

İngilizce programların yoğunlaştığı alanlar şunlardır:

- **Mühendislik ve bilgisayar:** Milano Politeknik, Torino Politeknik, Padova, Bologna ve Trento başta olmak üzere birçok üniversitede İngilizce mühendislik var. Ayrıntılar için [mühendislik](/italyada-egitim/bolumler/muhendislik) ve [bilgisayar mühendisliği](/italyada-egitim/bolumler/bilgisayar-muhendisligi) sayfalarımıza bakabilirsiniz.
- **Ekonomi ve işletme:** Bocconi, Ca’ Foscari, Bologna ve LUISS gibi kurumlarda lisans ve yüksek lisans düzeyinde İngilizce seçenekler bulunur.
- **Tıp ve sağlık:** İngilizce tıp programları, ortak IMAT sınavı ya da üniversitelerin kendi sınavlarıyla öğrenci alır. Bkz. [İtalya’da tıp](/italyada-egitim/bolumler/tip).
- **Mimarlık ve tasarım:** Politeknik üniversiteleri ve özel tasarım okulları İngilizce programlar sunar.
- **Uluslararası ilişkiler ve siyaset bilimi:** Özellikle Roma, Bologna ve Milano’daki üniversitelerde yaygındır.

## İngilizce mühendislik eğitimi artık neden mümkün?

Birkaç yıl öncesine kadar İtalya’da lisans düzeyinde mühendislik okumak için İtalyanca neredeyse zorunluydu. Bugün durum farklı: Milano Politeknik ve Torino Politeknik başta olmak üzere birçok üniversite, lisans düzeyinde de İngilizce mühendislik programları açtı. Bu programlara giriş genellikle [TOLC](/italyada-egitim/sinavlar/tolc) sınavları veya üniversitenin kendi testi ([TIL Politecnico di Torino](/italyada-egitim/sinavlar/til-politecnico-di-torino) gibi) ile yapılır.

Yüksek lisans düzeyinde ise seçenek çok daha geniştir: makine, elektrik, inşaat, yazılım, yapay zekâ, enerji, biyomedikal ve otomotiv mühendisliği gibi alanlarda İngilizce laurea magistrale programları bulunur.

## İngilizce bölümlerde dil belgesi neden istenir?

İngilizce programlarda dil belgesi iki ayrı nedenle istenir. Birincisi akademik: dersleri takip edebilmek, raporları yazabilmek ve sözlü sınavlarda kendinizi anlatabilmek için belirli bir seviye gerekir. İkincisi resmî: MUR kuralları ve Türkiye’deki İtalyan temsilciliklerinin vize belgeleri, İngilizce program için en az B2 seviyesinde, uluslararası kabul gören bir kurumdan alınmış ya da dört beceriyi (dinleme, okuma, konuşma, yazma) ölçen bir belge istiyor.

Bu nedenle dil belgesi yalnızca üniversite kabulü için değil, vize dosyası için de önemlidir. Üniversite sizi belgesiz koşullu kabul etse bile, vize başvurusunda belgenin bulunması beklenir.

## Kabul edilen sınavlar ve tipik seviyeler

| Sınav | B2 için tipik puan | C1 için tipik puan |
|---|---|---|
| IELTS Academic | 5.5–6.0 | 6.5–7.0 |
| TOEFL iBT | 72–87 | 95 ve üzeri |
| Cambridge (B2 First / C1 Advanced) | B2 First geçer not | C1 Advanced geçer not |
| PTE Academic | Yaklaşık 59 | Yaklaşık 76 |
| Duolingo English Test | Bazı üniversitelerce kabul edilir | Üniversiteye göre |

Bu değerler yaklaşıktır; her üniversite ve hatta her program kendi eşiğini belirler. Örneğin bazı politeknik programları belirli bir IELTS puanının yanında her alt beceride asgari puan ister. Bazı ekonomi ve işletme programları ise C1 seviyesine yakın puan bekler. Sınavların yapısı için [IELTS](/bilgi-bankasi/ielts) ve [TOEFL](/bilgi-bankasi/toefl) yazılarımıza göz atabilirsiniz.

TOEFL ITP, kurum içi sınavlar ve evde online yapılan bazı sınavlar her üniversitede kabul edilmez. Sınava kayıt yaptırmadan önce hedef üniversitenin listesini kontrol edin. Aynı üniversitede bile lisans ve yüksek lisans programlarının istediği puanlar farklı olabilir; bu yüzden program sayfasını tek tek incelemek en doğrusudur.

## Dil belgesinden muafiyet

Bazı durumlarda dil belgesi istenmeyebilir. Üniversiteye göre değişen yaygın muafiyet koşulları şunlardır:

- Ana dili İngilizce olan bir ülkenin vatandaşı olmak,
- Lise ya da lisansı tamamen İngilizce eğitim veren bir programda bitirmiş olmak (çoğu zaman okuldan alınacak resmi bir yazıyla),
- IB diplomasını İngilizce almış olmak,
- Üniversitenin kendi düzenlediği dil testini veya mülakatı geçmek.

Türkiye’de İngilizce eğitim veren bir üniversiteden mezun olanlar yüksek lisans başvurusunda muafiyet talep edebilir, ancak her üniversite bunu kabul etmez. Vize aşamasında da belge istenebileceği için geçerli bir sınav sonucuna sahip olmak en güvenli yoldur.

## İngilizce programlarda kabul ve giriş sınavları

Dil belgesi, İngilizce programa kabul için gerekli ama yeterli değildir. Lisans düzeyinde çoğu program ayrıca bir giriş sınavı ister. Mühendislik ve fen bölümlerinde İngilizce TOLC sürümleri (TOLC-I, TOLC-E gibi) yaygındır. Bocconi gibi bazı özel üniversiteler kendi testlerini yapar veya SAT puanı kabul eder; bkz. [Bocconi testi](/italyada-egitim/sinavlar/bocconi-test).

Yüksek lisans düzeyinde ise kabul çoğunlukla belge üzerinden yapılır. Komisyon lisans derslerinizi, not ortalamanızı, motivasyon mektubunuzu ve bazen GMAT veya GRE sonucunu değerlendirir. Ekonomi ve işletme programlarında GMAT/GRE istenmesi daha yaygındır.

## İngilizce programlar daha mı pahalı?

Devlet üniversitelerinde İngilizce programların ücreti genellikle İtalyanca programlarla aynıdır ve aile gelirine göre belirlenir. Yani İngilizce okumak, devlet üniversitesinde kendi başına ek maliyet getirmez. Özel üniversitelerde ise İngilizce programlar zaten üst ücret aralığında yer alır.

Asıl fark rekabettedir. İngilizce programlar dünyanın her yerinden başvuru aldığı için AB dışı kontenjanları hızla dolar. Başvuru dönemini kaçırmamak ve erken açılan başvuru dönemlerinde dosya göndermek bu yüzden önemlidir.

## İtalyanca öğrenmenin değeri

İngilizce bir programda okusanız bile İtalyanca öğrenmek size ciddi avantaj sağlar:

- **Günlük yaşam:** Ev kiralamak, belediye ve emniyet işlemleri, doktora gitmek çoğu zaman İtalyanca yürür.
- **Yarı zamanlı iş:** Öğrenci işlerinin büyük bölümü İtalyanca bilen adayları tercih eder. Bkz. [öğrenciyken çalışma](/italyada-egitim/rehber/ogrenciyken-calisma).
- **Staj ve kariyer:** İtalya’da kalıp çalışmak isteyenler için İtalyanca neredeyse şarttır.
- **Akademik avantaj:** Bazı seçmeli dersler, stajlar ve yerel projeler yalnızca İtalyanca yürütülür.

Birçok üniversite uluslararası öğrencilere ücretsiz veya düşük ücretli İtalyanca kursları sunar. Gitmeden önce temel seviyeye ulaşmak isterseniz [İtalya dil okulları](/yurtdisi-dil-okullari/italya) seçeneklerimizi inceleyebilirsiniz. İtalyanca programlara başvuracaklar için ise [CILS ve CELI sınavları](/italyada-egitim/sinavlar/cils-celi) önemlidir.

## Doğru planlama için öneriler

1. Hedef programların dil şartını başvuru açılmadan önce listeleyin.
2. Dil sınavına başvuru takviminden en az 3–4 ay önce girin; gerekirse tekrar edebilmek için zaman bırakın.
3. Alt beceri puanlarını kontrol edin; tek bir düşük puan başvurunuzu engelleyebilir.
4. Vize dosyası için belgenin geçerlilik süresine (çoğu sınavda 2 yıl) dikkat edin.
5. Sınav sonucunun üniversiteye doğrudan gönderilmesi gerekiyorsa bu adımı başvuru tarihinden önce tamamlayın.

Unutmayın: Bir programın İngilizce olması, sınıfta yalnızca uluslararası öğrencilerin bulunacağı anlamına gelmez. İtalyan öğrenciler de bu programları yoğun biçimde tercih eder; bu da hem dil hem kültür açısından zengin bir ortam yaratır.

İngilizce programlara başvuru sürecinizi birlikte planlamak için [başvuru sayfamızdan](/basvuru) bize ulaşabilirsiniz.`,
    unis: ['milano-politeknik-universitesi', 'torino-politeknik-universitesi', 'bocconi-universitesi', 'padova-universitesi', 'trento-universitesi', 'ca-foscari-universitesi'],
    related: ['/bilgi-bankasi/ielts', '/bilgi-bankasi/toefl', '/italyada-egitim/sinavlar/cils-celi', '/italyada-egitim/bolumler/muhendislik', '/lisans-programlari/italya'],
    faqs: [
      { q: 'İtalya’da İtalyanca bilmeden üniversite okunur mu?', a: 'Evet. Özellikle yüksek lisans düzeyinde yüzlerce İngilizce program var ve lisans düzeyinde de seçenek giderek artıyor. Günlük yaşam ve iş bulmak için yine de temel İtalyanca öğrenmenizi öneriyoruz.' },
      { q: 'İngilizce programlar için hangi seviye gerekiyor?', a: 'Çoğu program en az B2 seviyesi ister. Bu, IELTS Academic’te genellikle 5.5–6.5, TOEFL iBT’de 72–90 aralığına denk gelir. Bazı programlar C1 bekleyebilir.' },
      { q: 'Dil belgesi olmadan başvurabilir miyim?', a: 'Bazı üniversiteler belgeyi sonradan teslim etmenize izin verir ya da kendi testini yapar. Ancak vize başvurusunda dil belgesi istendiği için geçerli bir sınav sonucuna sahip olmak en güvenli yoldur.' },
      { q: 'Türkiye’de İngilizce lisans okudum, muaf olur muyum?', a: 'Bazı üniversiteler İngilizce eğitimli bir lisanstan mezun olanları muaf tutar; bunun için resmi bir yazı istenir. Her üniversite kabul etmediği için hedef programın kurallarını kontrol etmek gerekir.' },
      { q: 'Duolingo English Test kabul ediliyor mu?', a: 'Bazı İtalyan üniversiteleri Duolingo’yu kabul ediyor, ancak yaygın değil. Vize dosyası için de uygunluğu değişebilir. IELTS Academic veya TOEFL iBT daha güvenli seçeneklerdir.' },
      { q: 'İngilizce mühendislik lisansı hangi üniversitelerde var?', a: 'Milano Politeknik ve Torino Politeknik başta olmak üzere birçok üniversitede İngilizce mühendislik lisansı bulunur. Program listesi her yıl değiştiği için başvuru döneminde güncel listeyi birlikte kontrol ediyoruz.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'italyan-lisesi-ve-maturita',
    title: 'Türkiye’deki İtalyan Liseleri ve Maturità Diploması',
    seoTitle: 'İtalyan Lisesi ve Maturità Diploması: Sınav Yapısı',
    description: 'Türkiye’deki İtalyan liseleri, Maturità sınavının yapısı ve puanlaması, İtalyan diplomasıyla İtalya’da üniversiteye İtalyan öğrenciler gibi başvuru hakkı.',
    lead: 'Türkiye’de İtalyan lisesinde okumak, İtalya’da üniversite yolunu en kısa hâle getiren seçeneklerden biridir. Bu rehberde okulları, Maturità sınavını ve diplomanın sağladığı avantajları anlatıyoruz.',
    summary: 'Maturità, İtalyan lise eğitiminin sonunda yapılan ulusal bitirme sınavıdır ve 100 üzerinden puanlanır. Türkiye’de bu diplomayı veren İtalyan okulları bulunur. İtalyan okullarından alınan diploma, İtalya’da üniversiteye başvururken öğrenciye İtalyan öğrencilerle aynı koşullarda başvuru hakkı tanır.',
    facts: [
      { label: 'Sınavın adı', value: 'Esame di Maturità (Esame di Stato)' },
      { label: 'Puanlama', value: '100 üzerinden, en az 60 ile geçilir' },
      { label: 'Bölümler', value: 'İki yazılı sınav + sözlü sınav' },
      { label: 'Okul kredisi', value: 'Son 3 yıldan en fazla 40 puan' },
      { label: 'Avantaj', value: 'İtalya’da İtalyan öğrencilerle aynı koşullarda başvuru' },
    ],
    body: `## Türkiye’de İtalyan liseleri

Türkiye’de İtalyan eğitim geleneği Osmanlı dönemine kadar uzanır. İstanbul’da İtalyan topluluğunun çocukları için açılan okullar zamanla Türk öğrencileri de kabul etmeye başladı ve bugün köklü yabancı okullar arasında yer alıyor. Bunların en bilineni, İtalyan devletine bağlı statüsünü koruyan **Özel İtalyan Lisesi**dir. İstanbul’daki **Özel Galileo Galilei İtalyan Lisesi** de İtalyanca eğitim veren okullar arasında sayılabilir.

Bu okullarda eğitim, İtalyanca hazırlık sınıfıyla başlar ve dersler büyük ölçüde İtalyanca verilir. Fen ve matematik ağırlıklı bir müfredat izlenir. Okullar hem Türk hem İtalyan eğitim sistemine uygun bir yapı kurar; öğrencilerin hangi diplomaya hak kazanacağı okulun statüsüne ve izlenen programa göre değişir.

Okullara giriş genellikle ortaokul ve lise düzeyinde ayrı ayrı yapılır. Bazı okullar Türkiye’deki merkezi sınav sonuçlarını, bazıları kendi değerlendirmelerini esas alır. Kayıt koşulları, kontenjan ve ücretler için doğrudan okulların kendileriyle iletişime geçmenizi öneriyoruz. Bu rehberde okul seçimi yerine, İtalyan diplomasının İtalya’da üniversite yolunda ne anlama geldiğine odaklanıyoruz.

## Maturità nedir?

Maturità, İtalya’da 5 yıllık lise eğitiminin sonunda yapılan ulusal bitirme sınavıdır. Resmî adı uzun süre "Esame di Stato conclusivo del secondo ciclo di istruzione" olarak geçti; 2025’te yapılan düzenlemeyle yeniden "esame di maturità" adı kullanılmaya başlandı. Sınavı geçen öğrenci "diploma di maturità" alır ve bu diploma İtalya’da üniversiteye girişin temel şartıdır.

Sınav her yıl haziran ayında, ülke genelinde aynı gün başlar. Yazılı sınavlar ulusal olarak hazırlanır; sözlü sınav ise okul içindeki komisyon tarafından yapılır. Komisyonun bir kısmı okul dışından gelen üyelerden oluşur.

## Maturità sınavının yapısı

| Bölüm | İçerik | En yüksek puan |
|---|---|---|
| Okul kredisi (credito scolastico) | Son 3 yıldaki not ortalamaları | 40 |
| Birinci yazılı sınav | İtalyanca: metin analizi, tartışmacı yazı veya güncel konu yazısı | 20 |
| İkinci yazılı sınav | Lise türüne özgü ana ders (ör. bilimsel lisede matematik veya fizik, klasik lisede Latince veya Eski Yunanca) | 20 |
| Sözlü sınav (colloquio) | Belirlenen derslerde komisyonla görüşme | 20 |
| **Toplam** | | **100** |

Sınavı geçmek için en az 60 puan gerekir. 100 puan alan ve belirli koşulları sağlayan öğrencilere komisyon "lode" (övgü) ekleyebilir.

**Birinci yazılı sınav** tüm lise türlerinde ortaktır ve İtalyanca yazma becerisini ölçer. Öğrenci edebî metin analizi, tartışmacı metin ya da güncel bir konu üzerine yazı gibi seçenekler arasından birini seçer.

**İkinci yazılı sınav** lise türüne göre değişir. Bilimsel lisede (liceo scientifico) matematik ya da fizik, klasik lisede (liceo classico) Latince ya da Eski Yunanca, dil lisesinde yabancı dil sınavı yapılır. Teknik ve meslek okullarında ise alanla ilgili ders sınavı vardır.

**Sözlü sınav** son düzenlemelerle yeniden şekillendi: Bakanlık her yıl, öğretim yılının ortasında, sözlüde ele alınacak dersleri açıklıyor. Sözlüde ayrıca okul-iş deneyimleri ve vatandaşlık eğitimi konuları da değerlendirilebiliyor. Sözlü sınava bilerek katılmayan ya da sınavı boş geçiren öğrencinin başarısız sayılacağı da yeni düzenlemeyle açıkça belirtildi. Sınav kuralları zaman zaman değiştiği için öğrencilerin okullarının ve İtalyan Eğitim Bakanlığı’nın (MIM) güncel duyurularını takip etmesi gerekir.

## İtalyan diplomasının İtalya’da sağladığı avantaj

İtalya’nın yabancılar mevzuatı, yurt dışındaki İtalyan okullarından ve tanınmış belirli okullardan diploma alan yabancı öğrencilere, İtalya’da üniversiteye **İtalyan öğrencilerle aynı koşullarda** erişim hakkı tanır. Uygulamada bu şu anlama gelir:

- **Kontenjan:** Öğrenci, AB dışı öğrencilere ayrılan sınırlı kontenjan yerine İtalyan ve AB vatandaşı adaylarla aynı kontenjandan başvurabilir. Tıp gibi rekabetin yüksek olduğu bölümlerde bu önemli bir farktır.
- **Denklik belgesi:** Diploma zaten İtalyan diploması olduğu için CIMEA veya dichiarazione di valore süreci genellikle gerekmez.
- **YKS:** Türk lise diplomasına uygulanan YKS şartı, İtalyan diploması için aranmaz.
- **Dil:** İtalyanca eğitim almış olmak, İtalyanca programlarda dil belgesi ihtiyacını çoğu zaman ortadan kaldırır.

Bu avantajın kapsamı, okulun İtalya tarafından nasıl tanındığına bağlıdır. Her okulun statüsü aynı değildir. Başvuru öncesinde diplomanın türünü ve okulun statüsünü hedef üniversitenin uluslararası ofisiyle teyit etmenizi öneriyoruz. Öğrenci vizesi ve oturum izni ise vatandaşlığa bağlı olduğundan, Türk vatandaşı bir öğrenci yine [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) almak zorundadır.

## Türk lise diploması ile Maturità arasındaki farklar

| Konu | Türk lise diploması | Maturità |
|---|---|---|
| Okul süresi | 12 yıl | 13 yıl |
| İtalya başvurusunda ek şart | Başvuru yılına ait YKS belgesi | Gerekmez |
| Denklik belgesi | CIMEA veya dichiarazione di valore | Genellikle gerekmez |
| Kontenjan | AB dışı öğrenci kontenjanı | İtalyan ve AB adaylarıyla aynı |

Türk lise diplomasıyla başvuru koşullarını [diploma türlerine göre kayıt şartları](/italyada-egitim/rehber/diploma-turlerine-gore-kayit-sartlari) rehberimizde ayrıntılı anlattık.

## İtalyan lisesi mi, Türk lisesi mi? Karar verirken

Çocuğunun ileride İtalya’da okumasını düşünen aileler için İtalyan lisesi cazip bir seçenektir. Yine de kararı yalnızca İtalya hedefiyle vermek doğru olmaz. Dikkate alınması gereken başlıca noktalar şunlardır:

- **Dil yükü:** Hazırlık sınıfından sonra derslerin önemli kısmı İtalyanca verilir. Öğrencinin dil öğrenmeye yatkın olması önemlidir.
- **Türkiye seçeneği:** Öğrenci ileride Türkiye’de üniversite okumaya karar verirse YKS’ye ayrıca hazırlanması gerekir. Okulların bu konudaki desteğini önceden sormak gerekir.
- **Sınav kültürü:** Maturità, Türk sınav sisteminden farklı olarak yazılı anlatım ve sözlü savunmaya dayanır. Bu beceriler İtalyan üniversitelerindeki sözlü sınavlara iyi bir hazırlık sağlar.
- **Avrupa’da diğer ülkeler:** İtalyan diploması yalnızca İtalya’da değil, AB ülkelerinin çoğunda da tanınır.

Okul ücretleri, ulaşım ve okulun konumu da ailenin uzun vadeli bütçesini etkileyen konulardır. Liseyi Türkiye’de Türk müfredatıyla bitiren öğrenciler de İtalya’da üniversite okuyabilir; yalnızca başvuru koşulları farklıdır. Kısacası İtalyan lisesi bir zorunluluk değil, belirli avantajlar sunan bir yoldur. Türk lisesinden gelen öğrenciler de doğru planlama, iyi bir dil hazırlığı ve zamanında hazırlanmış belgelerle İtalya’daki iyi üniversitelere kabul alabilir. Ailelerin okul seçiminde çocuğun ilgi alanlarını ve uzun vadeli planını birlikte değerlendirmesini öneriyoruz.

## İtalyan lisesi öğrencileri için üniversite yolu

İtalyan lisesinde okuyan öğrenciler, İtalya’daki bölümlerin çoğunda İtalyan öğrencilerle aynı sınavlara girer. Mühendislik ve fen için [TOLC](/italyada-egitim/sinavlar/tolc), tıp için İtalyanca programlarda ulusal düzenleme, İngilizce tıp programları için [IMAT](/italyada-egitim/sinavlar/imat) gibi sınavlar söz konusu olabilir. Başvuru tarihleri de İtalyan öğrencilerle aynı takvime göre işler; bu takvim AB dışı öğrencilerin ön başvuru takviminden farklı olabilir.

İtalyan lisesinden mezun olacak öğrencilerin bölüm seçimi, sınav hazırlığı ve konaklama planını birlikte yapmak için [İtalya’da eğitim hizmetlerimizi](/italyada-egitim/hizmetler) inceleyebilirsiniz.`,
    unis: ['milano-politeknik-universitesi', 'bologna-universitesi', 'roma-sapienza-universitesi', 'padova-universitesi'],
    related: ['/italyada-egitim/rehber/diploma-turlerine-gore-kayit-sartlari', '/italyada-egitim/rehber/egitim-sistemi', '/italyada-egitim/sinavlar/tolc', '/italyada-egitim/hizmetler/universite-kayit'],
    faqs: [
      { q: 'Maturità kaç puan üzerinden değerlendirilir?', a: 'Maturità 100 puan üzerinden değerlendirilir: okul kredisi en fazla 40, iki yazılı sınav ve sözlü sınav ise 20’şer puandır. Geçmek için en az 60 puan gerekir.' },
      { q: 'Maturità sınavı ne zaman yapılır?', a: 'Sınav her yıl haziran ayında, İtalya genelinde ve yurt dışındaki İtalyan okullarında aynı takvimle başlar. Kesin tarihleri İtalyan Eğitim Bakanlığı her yıl açıklar.' },
      { q: 'İtalyan lisesi mezunu İtalya’da AB vatandaşı gibi mi başvurur?', a: 'Yurt dışındaki İtalyan okullarından ve tanınmış belirli okullardan diploma alanlar, İtalya’da üniversiteye İtalyan öğrencilerle aynı koşullarda başvurabilir. Bu, kontenjan açısından AB vatandaşı adaylarla aynı havuzda olmak anlamına gelir. Okulun statüsünü hedef üniversiteyle teyit etmek gerekir.' },
      { q: 'İtalyan lisesi mezununun YKS’ye girmesi gerekir mi?', a: 'Hayır. YKS şartı Türk lise diplomasıyla başvuranlar içindir. Maturità diplomasıyla başvuranlardan YKS belgesi istenmez.' },
      { q: 'İtalyan diploması olan Türk öğrenci vize almak zorunda mı?', a: 'Evet. Diploma başvuru koşullarını değiştirir, ancak vatandaşlığı değiştirmez. Türk vatandaşı öğrenciler İtalya’da okumak için öğrenci vizesi ve oturum izni almak zorundadır.' },
      { q: 'Maturità sınavında hangi dersler var?', a: 'İtalyanca yazılı sınav tüm okullarda ortaktır. İkinci yazılı sınav lise türüne göre değişir; bilimsel lisede matematik veya fizik, klasik lisede Latince veya Eski Yunanca olabilir. Sözlü sınavın dersleri her yıl Bakanlık tarafından açıklanır.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'akademik-takvim-ve-tatiller',
    title: 'İtalya’da Akademik Takvim, Sınav Dönemleri ve Tatiller',
    seoTitle: 'İtalya’da Akademik Takvim ve Resmî Tatiller 2027',
    description: 'İtalyan üniversitelerinde dönemler ne zaman başlar, sınavlar hangi aylarda? Resmî tatiller, Noel ve Paskalya araları, ağustos kapanışı ve azizler günü.',
    lead: 'İtalya’ya giderken uçak biletinizi, ev sözleşmenizi ve aile ziyaretlerinizi doğru planlamak için akademik takvimi ve tatil dönemlerini önceden bilmek gerekir.',
    summary: 'İtalyan üniversitelerinde akademik yıl genellikle eylül sonu veya ekim başında başlar. Birinci dönem dersleri aralığa, ikinci dönem dersleri şubat sonundan mayıs veya hazirana kadar sürer. Sınavlar ocak–şubat, haziran–temmuz ve eylülde yapılır. Noel ve Paskalya’da kısa tatiller, ağustosta ise genel bir kapanış dönemi vardır.',
    facts: [
      { label: 'Yıl başlangıcı', value: 'Eylül sonu – ekim başı' },
      { label: '1. dönem dersleri', value: 'Ekim – aralık / ocak' },
      { label: '2. dönem dersleri', value: 'Şubat sonu – mayıs / haziran' },
      { label: 'Sınav dönemleri', value: 'Ocak–şubat, haziran–temmuz, eylül' },
      { label: 'Uzun kapanış', value: 'Ağustos ortası (Ferragosto)' },
    ],
    body: `## İtalyan üniversitelerinde akademik yıl nasıl işler?

İtalya’da akademik yıl (anno accademico) iki ders dönemine (semestre) ayrılır. Her dönemin sonunda bir sınav dönemi gelir ve yılın sonunda eylül ayında ek bir sınav dönemi bulunur. Türkiye’deki sistemden temel farkı, ders dönemleriyle sınav dönemlerinin daha belirgin biçimde ayrılmış olması ve aynı dersin sınavına yılda birkaç kez girilebilmesidir.

Takvim her üniversitede, hatta aynı üniversitenin farklı fakültelerinde bile birkaç hafta farklı olabilir. Aşağıdaki tablo genel bir çerçeve sunar:

| Dönem | Genellikle | Ne olur? |
|---|---|---|
| Hoş geldin haftaları | Eylül | Oryantasyon, kayıt işlemleri, dil kursları |
| 1. ders dönemi | Eylül sonu / ekim başı – aralık | Birinci dönem dersleri |
| Noel arası | Aralık sonu – 6 ocak | Ders yapılmaz |
| Kış sınav dönemi | Ocak – şubat | Birinci dönem sınavları |
| 2. ders dönemi | Şubat sonu / mart başı – mayıs veya haziran | İkinci dönem dersleri |
| Paskalya arası | Mart sonu veya nisan | Birkaç günlük ara |
| Yaz sınav dönemi | Haziran – temmuz | İkinci dönem sınavları |
| Ağustos | Ağustos başı – ortası | Üniversite ofisleri büyük ölçüde kapalı |
| Sonbahar sınav dönemi | Eylül | Tüm dersler için ek sınav fırsatı |

Sınavların işleyişini, not sistemini ve appello kavramını [notlandırma ve sınav dönemleri](/italyada-egitim/rehber/notlandirma-ve-sinav-donemleri) rehberimizde anlattık.

## İlk yıl öğrencileri için takvim

İlk kez İtalya’ya gidecek bir öğrenci için en kritik aylar ağustos ve eylüldür. Vizenin çıkması, konaklamanın ayarlanması ve kayıt işlemlerinin tamamlanması bu dönemde yoğunlaşır. Ancak ağustos ayında İtalya’da birçok ofis kapalıdır; bu da bazı işlemlerin eylüle kalmasına yol açabilir.

Öneri olarak:

- Konaklamanızı en geç temmuz ayında netleştirin. Bkz. [konaklama hizmetimiz](/italyada-egitim/hizmetler/konaklama).
- Eylülün ilk yarısında İtalya’da olmaya çalışın; oryantasyon ve kayıt haftalarını kaçırmayın.
- Varışınızdan sonraki 8 iş günü içinde [oturum izni](/bilgi-bankasi/permesso-di-soggiorno) başvurusu yapmanız gerektiğini unutmayın.
- İlk haftalarda [codice fiscale](/bilgi-bankasi/codice-fiscale-nedir), banka hesabı ve telefon hattı işlemlerini tamamlayın.

## Haftalık ders düzeni ve devam zorunluluğu

İtalyan üniversitelerinde ders programı genellikle dönem başında yayımlanır ve aynı ders haftada iki ya da üç kez, 1,5–2 saatlik bloklar hâlinde yapılır. Dersler sabah 8.30 civarında başlar, akşam 18.30’a kadar sürebilir. Büyük şehirlerde fakülte binaları dağınık olduğu için iki ders arasında bina değiştirmek gerekebilir.

Devam zorunluluğu bölüme göre değişir. Beşerî bilimler ve hukukta derslere devam çoğu zaman zorunlu değildir; öğrenci "non frequentante" olarak kayıtlı kalıp sınava girebilir, ancak bu durumda okuma listesi daha uzun olabilir. Tıp, diş hekimliği, sağlık bilimleri, mimarlık ve laboratuvar ağırlıklı derslerde ise yüzde 65–75 civarında devam şartı yaygındır. Devamsızlık sınırını aşan öğrenci o dersin sınavına giremeyebilir.

Dönem içinde resmî bir ara tatil bulunmaz, ancak bazı fakülteler ara sınav haftalarında dersleri durdurur. Akademik takvimde "sospensione della didattica" olarak geçen bu günler, yoğun çalışma dönemleridir. Ders programınızı dönem başında çıkarıp sınav kayıt tarihleriyle birlikte tek bir takvimde toplamak, ilk yılda en çok işe yarayan alışkanlıklardan biridir.

## İtalya’da resmî tatiller

İtalya’da ulusal resmî tatil günlerinde üniversiteler, kamu daireleri ve birçok işyeri kapalıdır. Aşağıdaki liste ulusal tatilleri gösterir:

| Tarih | Tatil | Not |
|---|---|---|
| 1 Ocak | Yılbaşı (Capodanno) | |
| 6 Ocak | Epifania | Noel arasının resmî sonu |
| Paskalya Pazartesisi | Pasquetta | Tarih her yıl değişir |
| 25 Nisan | Kurtuluş Günü (Festa della Liberazione) | |
| 1 Mayıs | Emek ve İşçi Bayramı | |
| 2 Haziran | Cumhuriyet Bayramı (Festa della Repubblica) | |
| 15 Ağustos | Ferragosto | Yaz kapanışının zirvesi |
| 4 Ekim | Assisili Aziz Francesco günü | 2026’dan itibaren yeniden ulusal tatil |
| 1 Kasım | Tüm Azizler Günü (Ognissanti) | |
| 8 Aralık | Immacolata | Noel süslerinin açıldığı gün |
| 25 Aralık | Noel | |
| 26 Aralık | Santo Stefano | |

4 Ekim, 2025’te çıkarılan bir yasayla yeniden ulusal tatil hâline geldi. 2026’da pazar gününe denk geldiği için ilk fiilî tatil 2027’de yaşanacak. Tatil bir hafta sonuna yakın düştüğünde İtalyanlar araya kalan günü de izin olarak kullanır; buna "ponte" (köprü) denir. Bu günlerde ders yapılsa da kampüs belirgin biçimde sakinleşir.

## Noel ve Paskalya araları

**Noel arası** genellikle aralığın son haftasından 6 Ocak’a (Epifania) kadar sürer. Bu dönemde dersler ve sınavlar yapılmaz, ancak kütüphanelerin bir kısmı kısıtlı saatlerle açık kalır. Türkiye’ye dönecek öğrencilerin bu dönemde bilet fiyatlarının yükseldiğini hesaba katması gerekir. Ocak başında sınav dönemi başladığı için Noel arası aslında yoğun bir çalışma dönemidir.

**Paskalya arası** daha kısadır; genellikle Paskalya’dan önceki perşembe gününden sonraki salıya kadar birkaç gün sürer. Tarihi her yıl değiştiği için akademik takvimde ayrıca belirtilir.

## Ağustos kapanışı

İtalya’da ağustos, özellikle 15 Ağustos Ferragosto haftası, ülkenin neredeyse durduğu dönemdir. Üniversite sekreterlikleri (segreteria studenti), uluslararası ofisler ve birçok kamu kurumu bu dönemde kapalı ya da çok kısıtlı çalışır. Büyük şehirlerde bazı dükkân ve restoranlar da birkaç haftalığına kapanır.

Bu yüzden ağustos ayına bir işlem bırakmamak gerekir. Belge teslimi, burs başvurusu ya da kayıt adımı varsa temmuz sonuna kadar tamamlamak en güvenli yoldur. Bölgesel burs ve yurt başvuruları da çoğu zaman yaz aylarında kapanır; bkz. [yurt başvurusu](/italyada-egitim/hizmetler/yurt-basvurusu).

## Yerel azizler günü (santo patrono)

Her İtalyan şehrinin bir koruyucu azizi vardır ve o azizin günü şehirde yerel tatil olarak kutlanır. Bu günlerde o şehirdeki üniversite ve kamu kurumları genellikle kapalıdır. Bazı örnekler:

| Şehir | Koruyucu aziz | Tarih |
|---|---|---|
| Milano | Sant’Ambrogio | 7 Aralık |
| Roma | San Pietro e Paolo | 29 Haziran |
| Torino, Floransa, Cenova | San Giovanni Battista | 24 Haziran |
| Bologna | San Petronio | 4 Ekim |
| Venedik | San Marco | 25 Nisan |
| Napoli | San Gennaro | 19 Eylül |
| Padova | Sant’Antonio | 13 Haziran |

Milano’da 7 Aralık ve 8 Aralık art arda geldiği için şehirde uzun bir hafta sonu oluşur. Okuyacağınız şehrin yerel tatilini akademik takviminizden kontrol edin. Bu günler genellikle şehirde festival, pazar kurulması ve dinî törenlerle kutlanır; şehri ve yerel kültürü tanımak için iyi bir fırsattır. Şehir seçenekleri için [öğrenci şehirleri](/italyada-egitim/rehber/ogrenci-sehirleri) rehberimize göz atabilirsiniz.

## Takvimi planlarken dikkat edilecekler

- Akademik takvimi (calendario accademico) üniversitenizin sitesinden indirip telefonunuza kaydedin.
- Sınav kayıtlarının sınavdan birkaç gün önce kapandığını unutmayın.
- Uçak biletlerini Noel ve yaz dönemleri için erkenden alın. Bu dönemlerde İstanbul ve İzmir çıkışlı İtalya uçuşlarının fiyatı belirgin biçimde artar.
- Oturum izni yenileme tarihinizi ağustos kapanışıyla çakışmayacak biçimde planlayın.

İtalya’ya varıştan sonraki ilk haftaları birlikte planlamak için [karşılama hizmetimizi](/italyada-egitim/hizmetler/karsilama) inceleyebilirsiniz.`,
    unis: ['milano-universitesi', 'bologna-universitesi', 'roma-sapienza-universitesi', 'floransa-universitesi'],
    related: ['/italyada-egitim/rehber/notlandirma-ve-sinav-donemleri', '/italyada-egitim/rehber/ogrenci-sehirleri', '/bilgi-bankasi/permesso-di-soggiorno', '/italyada-egitim/hizmetler/karsilama'],
    faqs: [
      { q: 'İtalya’da üniversiteler ne zaman başlar?', a: 'Akademik yıl genellikle eylül sonu veya ekim başında başlar. Bazı fakülteler eylülün ortasında oryantasyon ve dil kursları düzenler. Kesin tarih üniversitenin akademik takviminde yer alır.' },
      { q: 'İtalya’da sınav dönemleri hangi aylarda?', a: 'Ana sınav dönemleri ocak–şubat, haziran–temmuz ve eylül aylarıdır. Bazı üniversiteler nisan veya kasımda ek sınav tarihleri de açar.' },
      { q: 'Noel tatili ne kadar sürer?', a: 'Noel arası genellikle aralığın son haftasından 6 Ocak Epifania’ya kadar yaklaşık iki hafta sürer. Ocak başında sınav dönemi başladığı için bu dönem çoğu öğrenci için çalışma dönemidir.' },
      { q: 'Ağustosta üniversite ofisleri açık mı?', a: 'Ağustos, özellikle 15 Ağustos Ferragosto haftası, birçok üniversite ofisinin kapalı veya kısıtlı çalıştığı dönemdir. Kayıt ve belge işlemlerini temmuz sonuna kadar bitirmenizi öneriyoruz.' },
      { q: 'Yerel azizler günü nedir?', a: 'Her İtalyan şehrinin bir koruyucu azizi vardır ve o günün şehirde yerel tatil olarak kutlanır. Örneğin Milano’da 7 Aralık, Roma’da 29 Haziran’dır. Bu günlerde üniversiteler genellikle kapalıdır.' },
      { q: '4 Ekim İtalya’da tatil mi?', a: 'Evet. 2025’te çıkarılan bir yasayla 4 Ekim, Assisili Aziz Francesco günü olarak yeniden ulusal tatil oldu. 2026’da pazara denk geldiği için ilk fiilî tatil 2027’de olacak.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'yuksek-lisans-derece-turleri',
    title: 'İtalya’da Yüksek Lisans Derece Türleri: Laurea Magistrale, Master ve MBA',
    seoTitle: 'Laurea Magistrale mı, Master mı? İtalya’da Derece Türleri',
    description: 'İtalya’da laurea magistrale ile Master di I ve II livello arasındaki fark, MBA programları, YÖK denkliği açısından önemi ve doğru dereceyi seçme rehberi.',
    lead: 'İtalya’da "master" kelimesi Türkiye’deki anlamından farklı kullanılır. Yanlış dereceyi seçmek, denklik ve doktora yolunda ciddi sorun yaratabilir.',
    summary: 'İtalya’da Türkiye’deki yüksek lisansın karşılığı, 2 yıllık ve 120 CFU’luk laurea magistrale’dir. Master di primo ve secondo livello ise genellikle 1 yıllık, 60 CFU’luk mesleki uzmanlık programlarıdır ve doktoraya giriş hakkı vermez. MBA programları da çoğunlukla bu kategoride yer alır.',
    facts: [
      { label: 'Laurea magistrale', value: '2 yıl, 120 CFU, akademik derece' },
      { label: 'Master di I livello', value: 'Lisans sonrası, genellikle 1 yıl, 60 CFU' },
      { label: 'Master di II livello', value: 'Laurea magistrale sonrası, 60 CFU' },
      { label: 'Doktora hakkı', value: 'Yalnızca laurea magistrale verir' },
      { label: 'MBA', value: 'Çoğunlukla master universitario statüsünde' },
    ],
    body: `## İtalya’da yüksek lisans neden kafa karıştırır?

Türkiye’de "master" ve "yüksek lisans" kelimeleri çoğu zaman aynı anlamda kullanılır. İtalya’da ise durum farklıdır. Türkiye’deki tezli yüksek lisansın karşılığı **laurea magistrale**dir. İtalyanların "master" dediği programlar ise ayrı bir kategoridir: Master universitario di primo livello ve di secondo livello. Bu programlar daha kısa, daha uygulamalı ve daha pahalıdır; en önemlisi, yasal olarak aynı akademik kademede yer almazlar.

Bu ayrımı bilmeden program seçmek, mezuniyet sonrası denklik, doktora başvurusu ve kamu kariyeri açısından sorun yaratabilir. İtalya’da yüksek lisans seçeneklerinin genel tablosu ve ücretleri için [İtalya’da yüksek lisans](/yurtdisi-yuksek-lisans/italya) sayfamıza bakabilirsiniz. Bu rehberde derece türlerini karşılaştırıyoruz.

## Laurea magistrale: akademik yüksek lisans

Laurea magistrale, Bologna sürecinin ikinci kademesidir. 2 yıl sürer, 120 CFU’dan oluşur ve bir yüksek lisans tezi (tesi di laurea magistrale) ile tamamlanır. Mezun olan kişi "dottore magistrale" unvanını alır.

Laurea magistrale’nin öne çıkan özellikleri:

- Doktoraya (dottorato di ricerca) başvuru hakkı verir.
- Devlet üniversitelerinde ücret aile gelirine göre belirlenir; bu nedenle maliyeti genellikle düşüktür.
- Bölgesel burslardan (DSU) yararlanılabilir.
- Başvurular Universitaly ön başvurusu ve üniversitenin kendi portalı üzerinden yapılır.
- Kabul, lisans derslerinizin içeriği (belirli alanlarda belirli CFU) ve not ortalamanız üzerinden değerlendirilir.

## Master di primo livello ve di secondo livello

Master universitario, İtalyan üniversitelerinin verdiği mesleki uzmanlık programıdır. İki türü vardır:

- **Master di primo livello:** Lisans (laurea) mezunlarına açıktır.
- **Master di secondo livello:** Laurea magistrale veya ciclo unico mezunlarına açıktır.

Her ikisi de en az 60 CFU’dur ve genellikle 1 yıl sürer. Programların önemli bir kısmı staj içerir ve sektörle iş birliği içinde yürütülür. Ücretler üniversite ve alana göre çok değişir; birkaç bin euro ile 20.000 € üzeri arasında olabilir. Bu programlar ISEE’ye göre indirimli değildir ve bölgesel burs sistemine dahil değildir.

Master programları, doktoraya başvuru hakkı vermez ve laurea magistrale yerine geçmez. Ancak belirli bir sektörde hızla uzmanlaşmak ya da kariyer değiştirmek isteyenler için çok değerli olabilir.

## Karşılaştırma tablosu

| Özellik | Laurea magistrale | Master di I livello | Master di II livello | MBA |
|---|---|---|---|---|
| Ön koşul | Lisans | Lisans | Laurea magistrale | Lisans + iş deneyimi |
| Süre | 2 yıl | Genellikle 1 yıl | Genellikle 1 yıl | 1–2 yıl |
| Kredi | 120 CFU | En az 60 CFU | En az 60 CFU | Programa göre |
| Doktora hakkı | Var | Yok | Yok | Genellikle yok |
| Ücret | Devlette gelire göre | Sabit, genellikle yüksek | Sabit, genellikle yüksek | Yüksek |
| Bölgesel burs | Var | Yok | Yok | Yok |
| Türkiye’de yaygın algı | Tezli yüksek lisans | Uzmanlık programı | Uzmanlık programı | Yönetim programı |

## MBA programları

İtalya’da MBA programları genellikle iş okulları ve üniversitelerin işletme okulları tarafından verilir. SDA Bocconi, MIP Politecnico di Milano ve LUISS Business School gibi okullar bu alanda tanınmıştır. Programların çoğu birkaç yıllık iş deneyimi ister ve GMAT ya da GRE puanı talep edebilir.

İtalya’daki birçok MBA, hukuki olarak master universitario statüsündedir. Bu, programın kariyer açısından değerini azaltmaz; ancak akademik bir yüksek lisans derecesi olarak değil, mesleki bir program olarak görülmesi anlamına gelir. MBA’ye başvurmadan önce programın akreditasyonlarını (AACSB, EQUIS, AMBA gibi) ve diplomanın hukuki statüsünü kontrol etmenizi öneriyoruz. İşletme alanındaki diğer seçenekler için [işletme ve ekonomi](/italyada-egitim/bolumler/isletme-ve-ekonomi) sayfamıza bakabilirsiniz.

## Laurea magistrale başvurusunda ön koşul dersler ve takvim

Laurea magistrale başvurusunda en sık karşılaşılan sorun, lisans derslerinin programın ön koşullarıyla örtüşmemesidir. İtalyan üniversiteleri her program için belirli alanlarda (settore scientifico-disciplinare) asgari CFU ister. Örneğin bir veri bilimi programı matematik, istatistik ve bilgisayar alanlarında belirli kredi sayısı arayabilir. Türkiye’deki derslerinizin bu alanlara nasıl eşleşeceğini başvurudan önce kontrol etmek gerekir.

Başvuru takvimi de üniversiteye göre farklıdır. AB dışı adaylar için birçok üniversite başvuruları genellikle kasım ile nisan arasında birkaç dönem hâlinde açar. Erken dönemlerde başvuranlar hem kontenjanda daha fazla şansa sahip olur hem de vize için daha uzun süre kazanır. Kabulün ardından [Universitaly ön başvurusu](/bilgi-bankasi/universitaly-on-basvuru) ve vize süreci başlar.

Master universitario programlarında ise takvim daha esnektir; başvurular çoğu zaman programın başlangıcından birkaç ay öncesine kadar açık kalır. Ancak bu programlar için öğrenci vizesi koşulları da ayrıca kontrol edilmelidir. Programın süresi, ders saatleri ve staj yapısı, vize ve oturum izni açısından belirleyici olabilir.

## YÖK açısından önemi

Türkiye’de çalışmayı veya akademide kariyer yapmayı düşünenler için derece türü özellikle önemlidir. YÖK, yurt dışında alınan yüksek lisans diplomalarını değerlendirirken programın ülkesindeki yasal statüsüne, süresine ve kredisine bakar. Laurea magistrale, yapısı itibarıyla Türkiye’deki yüksek lisansla örtüşür ve denklik başvurusunda bu kapsamda değerlendirilir.

Master universitario ve birçok MBA ise İtalya’da bile ikinci kademe akademik derece sayılmadığı için Türkiye’de yüksek lisans denkliği alamayabilir. Kamu sektöründe kadro, akademik unvan veya doktora başvurusu hedefleyenlerin laurea magistrale’yi tercih etmesi daha güvenlidir. Denklik süreci için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) yazımıza bakabilirsiniz. YÖK kuralları zaman zaman güncellendiği için başvuru öncesinde güncel mevzuatı kontrol etmek gerekir.

## Kabul sözü veren vaatlere dikkat

Yüksek lisans başvurularında kabulü önceden söz veren vaatlerle karşılaşabilirsiniz. İtalyan devlet üniversitelerinde laurea magistrale kabulünü yalnızca üniversitenin akademik komisyonu verir. Kabul, lisans dersleriniz, notlarınız, dil belgeniz ve bazen mülakat ya da GMAT/GRE sonucu üzerinden değerlendirilir. Hiçbir danışmanlık şirketi bu kararı önceden veremez. Özel üniversitelerde ve bazı master programlarında kabul süreci daha hızlı işleyebilir, ancak orada da karar kurumun kendi değerlendirmesine bağlıdır. Size kabul sözü verilmesi karşılığında ödeme istenirse bunu ciddi bir uyarı işareti olarak görün.

Bizim yaptığımız iş, profilinize uygun programları seçmek, ön koşul derslerinizi kontrol etmek, [motivasyon mektubunuzu](/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir) ve [referans mektuplarınızı](/bilgi-bankasi/referans-mektubu) güçlendirmek ve başvuru takvimini doğru yönetmektir. Bu sayede başvurunuzun güçlü olmasını sağlarız; kararı ise üniversite verir.

## Hangi dereceyi seçmelisiniz?

- **Akademik kariyer, doktora veya Türkiye’de kamu kadrosu hedefliyorsanız:** Laurea magistrale.
- **Belirli bir sektörde hızlı uzmanlaşmak istiyorsanız:** Master di primo veya secondo livello.
- **Birkaç yıllık iş deneyiminiz varsa ve yöneticiliğe geçmek istiyorsanız:** Akredite bir MBA.
- **Bütçeniz sınırlıysa:** Devlet üniversitelerinde laurea magistrale ve bölgesel burslar.

Burs seçenekleri için [hükümet bursları](/italyada-egitim/rehber/hukumet-burslari) ve [bölgesel burs kurumları](/italyada-egitim/rehber/bolgesel-burs-kurumlari) rehberlerimize, doktoraya devam etmeyi düşünenler için [doktora rehberimize](/italyada-egitim/rehber/doktora) göz atabilirsiniz.`,
    unis: ['bocconi-universitesi', 'milano-politeknik-universitesi', 'luiss-guido-carli-universitesi', 'bologna-universitesi', 'padova-universitesi'],
    related: ['/yurtdisi-yuksek-lisans/italya', '/italyada-egitim/rehber/doktora', '/bilgi-bankasi/yok-denkligi', '/italyada-egitim/bolumler/isletme-ve-ekonomi', '/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir'],
    faqs: [
      { q: 'İtalya’da yüksek lisansın karşılığı nedir?', a: 'Türkiye’deki tezli yüksek lisansın karşılığı laurea magistrale’dir. 2 yıl sürer, 120 CFU’dan oluşur ve doktoraya başvuru hakkı verir.' },
      { q: 'Master di primo livello ile laurea magistrale aynı mı?', a: 'Hayır. Master di primo livello, lisans sonrası alınan, genellikle 1 yıllık mesleki uzmanlık programıdır. Laurea magistrale ise akademik ikinci kademe derecedir. Master programları doktoraya giriş hakkı vermez.' },
      { q: 'İtalya’da aldığım master diploması YÖK’ten denklik alır mı?', a: 'Laurea magistrale, yapısı gereği yüksek lisans denkliği kapsamında değerlendirilir. Master universitario programları İtalya’da akademik ikinci kademe sayılmadığı için yüksek lisans denkliği alamayabilir. Başvuru öncesinde güncel YÖK kurallarını kontrol edin.' },
      { q: 'İtalya’da MBA yapmak mantıklı mı?', a: 'Birkaç yıllık iş deneyiminiz varsa ve yönetim kariyeri hedefliyorsanız akredite bir MBA değerli olabilir. Ancak birçok İtalyan MBA’i master universitario statüsündedir ve akademik derece yerine mesleki program olarak görülür.' },
      { q: 'Kabulü önceden söz verilen bir yüksek lisans programı var mı?', a: 'İtalyan üniversitelerinde kabul kararını yalnızca üniversitenin akademik komisyonu verir. Kabulü önceden vaat eden açıklamalara itibar etmeyin. Biz başvurunuzu güçlendirmeye odaklanırız, kararı üniversite verir.' },
      { q: 'Laurea magistrale ücretleri ne kadar?', a: 'Devlet üniversitelerinde ücret aile gelirine (ISEE parificato) göre belirlenir ve genellikle birkaç yüz euro ile birkaç bin euro arasındadır. Bazı üniversiteler AB dışı öğrencilere sabit ücret uygular. Özel üniversitelerde ücretler daha yüksektir.' },
    ],
    updated: '2026-12-02',
  },
  {
    kind: 'rehber',
    slug: 'doktora',
    title: 'İtalya’da Doktora: Dottorato di Ricerca, Burslar ve Başvuru',
    seoTitle: 'İtalya’da Doktora: Burslu PhD, Bando ve Başvuru Süreci',
    description: 'İtalya’da doktora (dottorato di ricerca) nasıl yapılır? Burslu PhD sistemi, bando ilanları, başvuru belgeleri, burs tutarı ve akademik kariyer olanakları.',
    lead: 'İtalya, doktora öğrencilerine burs ödeyen ve öğrenim ücreti almayan sistemiyle akademik kariyer düşünenler için güçlü bir seçenek. Başvurular ise kendine özgü bir ilan (bando) sistemiyle yürür.',
    summary: 'İtalya’da doktora, dottorato di ricerca adıyla en az 3 yıl süren bir araştırma programıdır. Kadroların büyük kısmı burslu olup ulusal asgari burs tutarı brüt 16.243 €’dur; birçok üniversite bu tutarı 18.000 € civarına çıkarmıştır. Başvurular üniversitelerin yılda bir veya birkaç kez yayımladığı bando ilanlarıyla yapılır.',
    facts: [
      { label: 'Süre', value: 'En az 3 yıl' },
      { label: 'Ön koşul', value: 'Laurea magistrale veya eşdeğer yüksek lisans' },
      { label: 'Ulusal asgari burs', value: 'Brüt 16.243 €/yıl' },
      { label: 'Yurt dışı dönem', value: 'Burs genellikle %50 artırılır' },
      { label: 'Başvuru', value: 'Bando ilanı, genellikle bahar–yaz' },
    ],
    body: `## İtalya’da doktora nedir?

İtalya’da doktora, **dottorato di ricerca** olarak adlandırılır ve Bologna sürecinin üçüncü kademesidir. Program en az 3 yıl sürer; bazı alanlarda ve sanayi ortaklı programlarda 4 yıla uzayabilir. Doktora öğrencisi (dottorando) bir danışmanın (supervisor/tutor) yönetiminde araştırma yapar, doktora okulunun derslerine ve seminerlerine katılır, yurt dışında araştırma dönemi geçirebilir ve sonunda tezini (tesi di dottorato) savunur.

İtalya’da doktora, Türkiye’deki gibi ders ağırlıklı bir aşamayla başlamaz. İlk yıldan itibaren araştırma ön plandadır. Dersler ve seminerler genellikle doktora okulunun (scuola di dottorato) sunduğu tamamlayıcı eğitimlerdir.

## Burslu PhD sistemi nasıl işler?

İtalyan doktorasını cazip kılan en önemli özellik, kadroların büyük çoğunluğunun burslu olmasıdır. Burslu kadroya kabul edilen öğrenci:

- Öğrenim ücreti ödemez (bazı üniversitelerde küçük bir bölgesel vergi ve sigorta ücreti alınır),
- Üç yıl boyunca aylık burs alır,
- Yurt dışı araştırma dönemlerinde burs artışı alır,
- Araştırma giderleri için ek bir bütçeden yararlanır.

Doktora bursunun ulusal asgari tutarı, 2022’de yayımlanan bakanlık kararıyla yıllık **brüt 16.243 €** olarak belirlendi. Bu tutardan sosyal güvenlik kesintileri (INPS gestione separata) yapılır; elinize geçen aylık tutar asgari bursta yaklaşık 1.200 € civarındadır. Birçok üniversite son yıllarda bursu kendi kaynaklarıyla artırdı ve 42. döngü (2026/27) için bazı üniversitelerde brüt tutar 18.000 € civarına çıktı. Kesin tutarı başvurduğunuz üniversitenin bando metninden kontrol edin.

Yurt dışında geçirilen araştırma dönemlerinde burs genellikle %50 artırılır. Ayrıca her doktora öğrencisine araştırma ve konferans giderleri için ayrı bir bütçe ayrılır.

Bursuz kadrolar (posti senza borsa) da vardır. Bu kadrolarda öğrenci doktora yapma hakkı kazanır ancak burs almaz. Türkiye’den başvuracak bir öğrenci için bursuz kadro, yaşam masraflarını karşılamak açısından genellikle uygun değildir. Ayrıca PNRR, sanayi ortaklı (dottorato industriale) ve dış kaynaklı burslar gibi özel kadrolar da bulunur.

| Kadro türü | Burs | Kimler için uygun? |
|---|---|---|
| Burslu kadro (con borsa) | Var, asgari brüt 16.243 € | Çoğu uluslararası aday |
| Bursuz kadro (senza borsa) | Yok | Kendi geliri olanlar |
| Sanayi ortaklı doktora | Var, şirket katkılı | Sektörle çalışmak isteyenler |
| Proje ya da dış kaynaklı burs | Var, projeye bağlı | Belirli konuda araştırma yapacaklar |
| Yabancılara ayrılmış kadro | Bazı programlarda | Yurt dışında diploma almış adaylar |

## Bando nedir, nasıl takip edilir?

İtalya’da doktora başvuruları, üniversitelerin yayımladığı resmi ilanlarla (bando di concorso) yapılır. Her bando, o döngüdeki doktora programlarını, burslu ve bursuz kadro sayılarını, başvuru belgelerini, seçim kriterlerini ve tarihleri içerir.

Üniversitelerin çoğu bandoyu genellikle bahar veya yaz aylarında yayımlar; başvuru süresi çoğu zaman bir ay civarındadır. Bazı üniversiteler, özellikle uluslararası adaylar için kışın ayrı bir bando açar. Programlar genellikle ekim veya kasım ayında başlar.

Bando metinleri İtalyanca ve İngilizce yayımlanır. Metindeki en önemli bölümler şunlardır:

- **Posti con borsa / senza borsa:** Kaç burslu, kaç bursuz kadro olduğu,
- **Requisiti di ammissione:** Diploma ve dil şartları,
- **Modalità di selezione:** Belge değerlendirmesi, araştırma önerisi ve mülakat ağırlıkları,
- **Scadenza:** Son başvuru tarihi ve saati (İtalya saatiyle).

## Başvuru belgeleri ve seçim süreci

Doktora başvurusu için genellikle şu belgeler istenir:

1. Laurea magistrale veya eşdeğer yüksek lisans diploması (bazı programlar son dönem öğrencilerine de başvuru imkânı tanır),
2. Transkript ve diploma eki,
3. Akademik özgeçmiş (CV),
4. Araştırma önerisi (research proposal), genellikle birkaç sayfa,
5. Referans mektupları; bkz. [referans mektubu](/bilgi-bankasi/referans-mektubu),
6. Motivasyon mektubu; bkz. [motivasyon mektubu nasıl yazılır](/bilgi-bankasi/motivasyon-mektubu-nasil-yazilir),
7. Dil belgesi (çoğu programda İngilizce B2 veya üzeri),
8. Varsa yayınlar, yüksek lisans tezi özeti ve ödüller.

Seçim genellikle iki aşamalıdır: Önce belgeler ve araştırma önerisi puanlanır, eşiği geçen adaylar mülakata çağrılır. Uluslararası adaylar için mülakatlar çoğu zaman çevrim içi yapılır. Sonuçlar puan sırasına göre (graduatoria) yayımlanır ve burslu kadrolar en yüksek puandan başlayarak dağıtılır.

Türkiye’deki yüksek lisans diplomanızın değerlendirilmesi için CIMEA belgesi istenebilir; ayrıntılar için [CIMEA ve DOV](/bilgi-bankasi/cimea-dov-nedir) yazımıza bakabilirsiniz.

## Güçlü bir araştırma önerisi nasıl hazırlanır?

Araştırma önerisi, seçimde en belirleyici belgelerden biridir. İyi bir öneri:

- Doktora programının araştırma alanlarıyla açıkça örtüşür,
- Net bir araştırma sorusu ve yöntem sunar,
- Literatürdeki boşluğu kısa ve somut biçimde gösterir,
- Üç yıllık gerçekçi bir çalışma planı içerir,
- Programdaki potansiyel danışmanların çalışmalarıyla bağlantı kurar.

Önerinin uzunluğu ve formatı bandoda belirtilir; sayfa sınırını aşmak puan kaybına yol açabilir. Başvurudan önce programdaki öğretim üyeleriyle e-posta yoluyla iletişime geçmek ve araştırma fikrinizi paylaşmak, öneriyi doğru yönlendirmek açısından faydalıdır.

## Doktora öğrencisinin statüsü: vize, sigorta ve öğretim görevi

İtalya’da doktora öğrencisi hem öğrenci hem de araştırmacı statüsüne yakın bir konumdadır. Türk vatandaşları doktora için genellikle öğrenci vizesi ile İtalya’ya gider; bazı durumlarda araştırmacı vizesi de söz konusu olabilir. Vize türünü üniversitenin uluslararası ofisiyle birlikte belirlemek gerekir. Vize süreci için [öğrenci vizesi](/italyada-egitim/hizmetler/ogrenci-vizesi) sayfamıza bakabilirsiniz.

Burslu doktora öğrencileri INPS gestione separata sistemine prim öder. Bu primler ileride emeklilik hesabına sayılır ve belirli koşullarda işsizlik ödeneği (DIS-COLL) hakkı doğurabilir. Sağlık hizmetleri için ulusal sağlık sistemine kayıt yaptırmak mümkündür; ayrıntılar için [sağlık sistemi ve sigorta](/italyada-egitim/rehber/saglik-sistemi-ve-sigorta) rehberimize göz atın.

Doktora öğrencilerine sınırlı saatte ders asistanlığı, laboratuvar desteği veya öğrenci danışmanlığı gibi görevler verilebilir. Bu görevler hem ek gelir hem de akademik deneyim sağlar. Doktora süresince başka bir işte çalışmak ise bursla birlikte sınırlandırılmıştır ve doktora okulunun iznine bağlıdır. Elde edilen ek gelirin belirli bir yıllık sınırı aşması, bursun kesilmesine yol açabilir; bu sınır bando ve yönetmelikte yer alır.

## Yurt dışında akademik kariyer için İtalya

İtalya’da doktora yapmak, Avrupa’daki akademik ağlara erişimin güçlü bir yoludur. Doktora sırasında yapılan yurt dışı araştırma dönemleri, ortak yayınlar ve konferanslar uluslararası bir akademik profil oluşturur. Doktora sonrasında İtalya’da araştırmacı (assegnista di ricerca, ricercatore) pozisyonlarına başvurulabilir ya da Avrupa’daki diğer ülkelerde postdoc yapılabilir.

Türkiye’ye dönmeyi düşünenler için doktora diplomasının YÖK tarafından tanınması önemlidir. Tanınmış bir İtalyan üniversitesinden alınan dottorato di ricerca, denklik başvurusunda doktora olarak değerlendirilir. Ayrıntılar için [YÖK denkliği](/bilgi-bankasi/yok-denkligi) yazımıza bakabilirsiniz.

Doktora öncesindeki adım olan yüksek lisans seçenekleri için [yüksek lisans derece türleri](/italyada-egitim/rehber/yuksek-lisans-derece-turleri) rehberimizi, mezuniyet sonrası seçenekler için [mezuniyet sonrası kariyer](/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer) rehberimizi okuyabilirsiniz.`,
    unis: ['scuola-normale-superiore-pisa', 'sissa-trieste', 'imt-lucca-ileri-arastirmalar-okulu', 'bologna-universitesi', 'padova-universitesi', 'milano-politeknik-universitesi'],
    related: ['/italyada-egitim/rehber/yuksek-lisans-derece-turleri', '/italyada-egitim/rehber/mezuniyet-sonrasi-kariyer', '/bilgi-bankasi/referans-mektubu', '/bilgi-bankasi/cimea-dov-nedir', '/yurtdisi-yuksek-lisans/italya'],
    faqs: [
      { q: 'İtalya’da doktora ücretli mi?', a: 'Burslu kadrolarda öğrenim ücreti alınmaz; bazı üniversiteler yalnızca küçük bir bölgesel vergi ve sigorta ücreti ister. Öğrenci üstelik üç yıl boyunca aylık burs alır.' },
      { q: 'İtalya’da doktora bursu ne kadar?', a: 'Ulusal asgari burs yıllık brüt 16.243 €’dur. Kesintilerden sonra aylık yaklaşık 1.200 € ele geçer. Birçok üniversite bu tutarı kendi kaynaklarıyla artırmıştır; kesin tutar başvurduğunuz programın bando metninde yazar.' },
      { q: 'Bando nedir?', a: 'Bando di concorso, üniversitenin doktora kadrolarını, başvuru şartlarını, seçim kriterlerini ve tarihleri duyurduğu resmi ilandır. Başvurular yalnızca bando süresi içinde yapılabilir.' },
      { q: 'Doktora başvuruları ne zaman yapılır?', a: 'Çoğu üniversite bandoyu genellikle bahar veya yaz aylarında yayımlar ve başvuru süresi yaklaşık bir aydır. Bazı üniversiteler uluslararası adaylar için kışın ayrı bir bando açar. Programlar genellikle ekim veya kasımda başlar.' },
      { q: 'İtalyanca bilmeden doktora yapabilir miyim?', a: 'Evet. Birçok doktora programı İngilizce yürütülür ve İngilizce B2 veya üzeri yeterlilik ister. Günlük yaşam ve ders verme olanakları için İtalyanca öğrenmek yine de faydalıdır.' },
      { q: 'Yüksek lisansım bitmeden başvurabilir miyim?', a: 'Bazı programlar son dönem öğrencilerinin başvurusunu kabul eder ve diplomanın programın başlangıcına kadar tamamlanmasını ister. Bu koşul her bandoda ayrıca belirtilir.' },
      { q: 'İtalyan doktora diploması Türkiye’de geçerli mi?', a: 'Tanınmış bir İtalyan üniversitesinden alınan dottorato di ricerca, YÖK denklik başvurusunda doktora olarak değerlendirilir. Başvuru öncesinde güncel YÖK kurallarını kontrol etmenizi öneriyoruz.' },
    ],
    updated: '2026-12-02',
  },
]
