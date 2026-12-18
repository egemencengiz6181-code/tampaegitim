# Footer Instagram akışı

Footer'da (her sayfanın altında) Instagram hesabındaki **son 9 gönderi** gösterilir. Görseller
`/api/instagram` üzerinden gelir; sunucu Instagram'a saatte en fazla bir istek atar (1 saat önbellek).
Yeni paylaşım en geç 1 saat içinde sitede görünür. Video/Reels için kapak görseli kullanılır.

`INSTAGRAM_ACCESS_TOKEN` tanımlı değilse akış hiç görünmez; site etkilenmez.

## Kurulum (bir kez)

Instagram hesabı **İşletme (Business) veya İçerik Üreticisi (Creator)** hesabı olmalıdır
(Instagram → Ayarlar → Hesap türü ve araçlar).

1. https://developers.facebook.com → **My Apps → Create App** → kullanım alanı olarak
   **"Manage messaging & content on Instagram"** seçin (tür: Business).
2. Uygulamada **Instagram → API setup with Instagram login** bölümüne gidin.
3. **Generate access tokens** → **Add account** ile @tampayurtdisiegitim hesabına giriş yapıp izin verin.
4. Hesabın yanındaki **Generate token** ile uzun ömürlü (60 gün) token'ı kopyalayın.
5. Cloudflare → **Workers & Pages → tampaegitim2 → Settings → Variables and Secrets** →
   `INSTAGRAM_ACCESS_TOKEN` adıyla **Secret** olarak ekleyin ve kaydedin.

Kontrol: `https://www.tampaegitim.com.tr/api/instagram` adresi `{"posts":[...]}` ile dolu bir liste döndürmeli.

## Token yenileme (60 günde bir)

Uzun ömürlü token 60 gün geçerlidir. Süresi dolmadan şu adresi tarayıcıda açarak yenileyin
(TOKEN yerine mevcut token):

    https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=TOKEN

Dönen `access_token` değerini Cloudflare'deki `INSTAGRAM_ACCESS_TOKEN` ile değiştirin.
Token süresi dolarsa akış kendiliğinden gizlenir (site bozulmaz); yeni token girilince geri gelir.
