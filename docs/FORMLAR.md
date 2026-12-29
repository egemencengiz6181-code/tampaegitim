# Form başvurularını Gmail’e ve Google E-Tablo’ya bağlama

Sitedeki tüm formlar (ana sayfa, başvuru, iletişim, program, ülke, paket, konaklama, online eğitim, blog ve reklam sayfaları) tek bir yere gönderilir. Kurulum bittiğinde her başvuru:

1. **Google E-Tablo’ya** yeni bir satır olarak eklenir (tarih, ad, telefon, e-posta, program, ülke, mesaj, formun bulunduğu sayfa, reklam kaynağı). Tabloda her başvuru için **Durum** (Yeni / Arandı / Kayıt oldu…) ve **Danışman notu** sütunları vardır; küçük bir CRM gibi kullanılabilir.
2. Belirlediğiniz adres(ler)e **Gmail bildirimi** olarak gelir. E-postada tek tıkla **Ara** ve **WhatsApp** düğmeleri bulunur; “Yanıtla” dediğinizde doğrudan başvurana yazarsınız.

E-posta spam’e düşse veya silinse bile başvuru tabloda kalır; hiçbir başvuru kaybolmaz.

Kurulum yaklaşık **10 dakika** sürer ve bir kez yapılır. Hiçbir şifre paylaşmanız gerekmez.

---

## Adım 1 – Google E-Tablo’yu oluşturun

1. Formların düşmesini istediğiniz Google hesabıyla (ör. info@tampaegitim.com.tr) giriş yapın.
2. https://sheets.new adresine gidin; boş bir tablo açılır.
3. Sol üstteki adı **“Tampa Web Başvuruları”** olarak değiştirin.

## Adım 2 – Script’i yapıştırın

1. Tablodayken menüden **Uzantılar → Apps Script**’e tıklayın. Yeni sekmede bir kod editörü açılır.
2. Editördeki tüm kodu silin.
3. Bu depodaki **`docs/google-apps-script/Code.gs`** dosyasının içeriğinin tamamını kopyalayıp yapıştırın.
4. Üstteki proje adını **“Tampa Form Alıcısı”** yapın.

## Adım 3 – Ayarları düzenleyin

**Gizli değerler kodda değil, Script Properties’te tutulur.** Böylece kodun tamamı ileride yeniden yapıştırılsa bile anahtar ve adresler kaybolmaz.

Apps Script editöründe soldaki **⚙️ Proje Ayarları** → en altta **Komut dosyası özellikleri (Script Properties)** → **Komut dosyası özelliği ekle**:

| Özellik | Değer |
|---|---|
| `GIZLI_ANAHTAR` | Uzun, rastgele bir metin (en az 30 karakter, ör. `Tampa-2026-k7P9xQ2mVb4nZr8wLs1tYh6`). **Adım 5’te Cloudflare Pages’e de aynısını yazacaksınız.** |
| `ALICILAR` | Başvuruların gideceği adres(ler), virgülle ayrılmış: `info@tampaegitim.com.tr, ali@tampaegitim.com.tr` (tırnak yok) |

**Komut dosyası özelliklerini kaydet**’e basın. İkisinden biri eksikse formlar hata verir; tarayıcıda web uygulaması adresini açınca yanıtta `"ayarlar":true` görünmelidir.

Kodun en üstündeki **AYARLAR** bölümünde yalnızca gizli olmayan ayarlar vardır:

| Ayar | Ne yazılacak |
|---|---|
| `EK_ALICILAR` | (İsteğe bağlı) Belirli formları ayrıca başka kişilere de gönderin. Ör. `{ konaklama: 'x@tampaegitim.com.tr', lp: 'reklam@tampaegitim.com.tr' }` |
| `OTOMATIK_YANIT` | `true` yaparsanız e-posta adresini yazan başvurana otomatik “Başvurunuz bize ulaştı” e-postası gider. Metni hemen altındaki `OTOMATIK_YANIT_METNI`’nden düzenleyebilirsiniz. |

`EK_ALICILAR` için kullanılabilecek form kodları:

| Kod | Form |
|---|---|
| `anasayfa` | Ana sayfa |
| `basvuru` | Başvuru sayfası |
| `iletisim` | İletişim sayfası |
| `program` | Program × ülke sayfaları (ör. İngiltere dil okulları) |
| `ulke` | Ülke sayfaları |
| `paketler`, `paket` | Her Şey Dahil paketler |
| `konaklama` | Öğrenci konaklaması |
| `online-egitim`, `online` | Online eğitim |
| `fiyat-listesi` | Dil okulu fiyat listesi |
| `almanya-ozel-universiteler`, `almanya-ozel` | Almanya özel üniversiteler |
| `hizmet`, `akademi` | Hizmetler ve Tampa Akademi |
| `blog`, `rehber`, `belge` | Blog, bilgi bankası, örnek belgeler |
| `lp` | Google / Meta reklam sayfaları (`/lp/...`) |

Düzenledikten sonra **💾 Kaydet** simgesine (veya Ctrl/⌘ + S) basın.

## Adım 4 – Test edin ve yayınlayın

1. Üstteki fonksiyon listesinden **`testGonder`**’i seçip **▶ Çalıştır**’a basın.
2. Google izin isteyecek: **İzinleri incele** → hesabınızı seçin → (“Google bu uygulamayı doğrulamadı” uyarısı çıkarsa) **Gelişmiş → Tampa Form Alıcısı’na git (güvenli değil)** → **İzin ver**.
   *Bu uyarı, script’i kendiniz yazdığınız için çıkar; script yalnızca bu tabloya yazar ve sizin adınıza e-posta gönderir.*
3. Tabloda **Başvurular** sekmesi ve bir test satırı oluşmalı; `ALICILAR` adresine “Yeni başvuru: Test Başvurusu” e-postası gelmeli. Test satırını silebilirsiniz.
4. Sağ üstte **Dağıt → Yeni dağıtım**:
   - Tür seç (⚙️) → **Web uygulaması**
   - Açıklama: `Site formları`
   - **Şu kullanıcı olarak yürüt:** *Ben (kendi hesabınız)*
   - **Erişimi olan kişiler:** *Herkes*
   - **Dağıt** → çıkan **Web uygulaması URL’sini** kopyalayın (`https://script.google.com/macros/s/.../exec`).

> “Herkes” erişimi gereklidir çünkü site sunucusu bu adrese giriş yapmadan istek gönderir. Adres gizli anahtar olmadan gelen hiçbir isteği kabul etmez.

## Adım 5 – Cloudflare Pages’e iki ayar ekleyin

Cloudflare paneli → **Workers & Pages** → proje → **Settings → Environment variables** → **Production** için:

| Değişken | Değer |
|---|---|
| `LEAD_WEBHOOK_URL` | Adım 4’te kopyaladığınız web uygulaması URL’si |
| `LEAD_WEBHOOK_SECRET` | Adım 3’te `GIZLI_ANAHTAR`’a yazdığınız metnin **birebir aynısı** |

Kaydedin ve **Deployments → son dağıtım → ⋯ → Retry deployment** ile siteyi yeniden yayınlayın.

## Adım 6 – Canlı test

Sitede herhangi bir formu kendi bilgilerinizle doldurun. Birkaç saniye içinde tabloda yeni satır ve gelen kutunuzda bildirim görmelisiniz.

---

## Sık sorulanlar

**Tablodaki “Kaynak / Kampanya / gclid” sütunları ne?**
Ziyaretçi siteye bir reklam linkiyle geldiyse (Google Ads, Meta), hangi kaynak, kampanya ve anahtar kelimeden geldiği otomatik kaydedilir. Ziyaretçi sitede başka sayfalara geçip formu sonra doldursa bile ilk geldiği kaynak korunur. Hangi reklamın başvuru getirdiğini buradan görebilirsiniz.

**Spam başvurular ne olacak?**
Formlarda botları yakalayan görünmez bir tuzak alan ve süre kontrolü vardır; bu başvurular tabloya hiç yazılmaz. Aynı bağlantıdan kısa sürede çok sayıda gönderim de engellenir.

**Script’i sonradan değiştirirsem?**
Yeni alıcı eklemek için yalnızca Script Properties’teki `ALICILAR`’ı değiştirin; yeni sürüm gerekmez. Kodu değiştirdikten sonra ise **Dağıt → Dağıtımları yönet → ✏️ Düzenle → Sürüm: Yeni sürüm → Dağıt** yapın. URL değişmez, Cloudflare Pages’te bir şey yapmanız gerekmez.

**Günlük gönderim sınırı var mı?**
Google Workspace hesaplarında günde 1.500, kişisel Gmail hesaplarında 100 e-posta. Bildirim + otomatik yanıt her başvuruda 2 e-posta sayılır. Sınır aşılsa bile başvurular tabloya yazılmaya devam eder.

**Form “gönderilemedi” hatası veriyor**
- Cloudflare Pages’teki `LEAD_WEBHOOK_URL` ve `LEAD_WEBHOOK_SECRET` doğru mu, ayardan sonra site yeniden dağıtıldı mı (Deployments → ⋯ → Retry deployment)?
- `LEAD_WEBHOOK_SECRET`, Script Properties’teki `GIZLI_ANAHTAR` ile birebir aynı mı (boşluk dahil)?
- Web uygulaması adresini tarayıcıda açın: `"ayarlar":false` görünüyorsa `GIZLI_ANAHTAR` veya `ALICILAR` girilmemiş demektir.
- Apps Script dağıtımında erişim “Herkes” mi?
- İletilemeyen başvurular kaybolmaz: Cloudflare Pages → proje → **Observability / Logs** bölümünde `İLETİLEMEYEN BAŞVURU` satırında tüm bilgileriyle ve hata nedeniyle (`yetkisiz` = gizli anahtar uyuşmuyor, `ayar eksik` = Script Property girilmemiş, `JSON olmayan yanıt` = URL/dağıtım hatalı) görünür. Başarılı her başvuru da `[lead] iletildi: <form kodu>` satırı bırakır (kişisel veri olmadan).
- Kodu Script Properties’e taşıdıktan sonra **yeni sürüm dağıtmayı** unutmayın (Dağıt → Dağıtımları yönet → ✏️ → Yeni sürüm). Yeni bir *dağıtım* oluşturduysanız URL değişir; Pages’teki `LEAD_WEBHOOK_URL`’i güncelleyip siteyi yeniden dağıtın.

**Tabloya yazılamayan başvuru için yedek e-posta (isteğe bağlı)**
Apps Script hata verirse başvuruyu ayrıca e-postayla almak için [resend.com](https://resend.com)’da ücretsiz hesap açıp Cloudflare Pages’e şu değişkenleri ekleyin: `RESEND_API_KEY`, `LEAD_ALERT_TO` (virgülle ayrılmış adresler), `LEAD_ALERT_FROM` (Resend’de doğrulanmış gönderen, ör. `Tampa Web Sitesi <form@tampaegitim.com.tr>`). Tanımlı değilse yalnızca Pages loguna yazılır. Not: Resend yurt dışı bir hizmettir; KVKK aydınlatma metninde veri aktarımı olarak belirtilmesi gerekir.

**KVKK**
Formlar KVKK aydınlatma metni onayı olmadan gönderilemez. Tabloya erişimi yalnızca başvurularla ilgilenen kişilerle paylaşın.

## İnsan doğrulaması ("Ben robot değilim")

Tüm başvuru formlarında yerleşik bir "Ben robot değilim" kutusu vardır. Ek hesap veya anahtar gerektirmez: imza için
zaten tanımlı olan `LEAD_WEBHOOK_SECRET` kullanılır. Kutu işaretlenince tarayıcı kısa bir hesap yapar, sunucu sonucu doğrular.
Kod: `functions/_lib/human.js` (sunucu), `functions/api/challenge.js` (soru), `src/lib/humanCheck.ts` (tarayıcı).

### İsteğe bağlı: Cloudflare Turnstile

Daha güçlü koruma için Turnstile anahtarları eklenirse yerleşik kutunun yerini Turnstile alır; /admin girişinde de çalışır.
Çoğu ziyaretçi kutuyu tıklamadan otomatik geçer; şüpheli trafikte tek tık ister. Ek koruma olarak honeypot alanı,
2,5 saniye süre kontrolü ve IP başına sınır (10 dakikada 6 başvuru) da çalışmaya devam eder.

Kurulum (bir kez):
1. Cloudflare paneli → **Turnstile** → **Add widget**. Ad: Tampa formlar. Alan adları: `tampaegitim.com.tr`,
   `www.tampaegitim.com.tr`. Widget Mode: **Managed**. Oluştur.
2. Verilen iki değeri Worker'a ekleyin: **Workers & Pages → tampaegitim2 → Settings → Variables and Secrets**
   - `TURNSTILE_SITE_KEY` = Site Key (Text)
   - `TURNSTILE_SECRET_KEY` = Secret Key (**Secret**)
3. Kaydedin. Yeniden derleme gerekmez; birkaç dakika içinde formlarda doğrulama kutusu görünür.

Anahtarlar tanımlı değilse başvuru formları yerleşik kutuyla çalışmaya devam eder.
Kod: `functions/_lib/turnstile.js` (sunucu), `src/components/Turnstile.tsx` (kutu), `/api/config` (site anahtarı).
