// Kalıcı (301) yönlendirmelerin TEK listesi: eski adres -> yeni adres.
// Router (istemci), prerender'ın doğruladığı public/_redirects dosyası ve sitemap bu listeyi kullanır.
// Cloudflare Pages yönlendirmeleri public/_redirects'ten okur; build, public/_redirects'te eksik kayıt varsa hata verir.
// Yeni bir 301 eklerken hem buraya hem public/_redirects'e ekleyin; eski adrese giden
// iç linkleri de yeni adresle değiştirin (301 zinciri bırakmayın).
export const redirects: Record<string, string> = {
  // 2026-12-02: İtalya bölümü (/italyada-egitim) kuruldu; ince sınav rehberleri ayrıntılı sayfalara taşındı
  '/bilgi-bankasi/imat': '/italyada-egitim/sinavlar/imat',
  '/bilgi-bankasi/italya-giris-sinavlari': '/italyada-egitim/sinavlar',
  '/universite-basvuru-rehberi': '/bilgi-bankasi/universite-basvuru-rehberi',
  '/ornek-cv': '/kaynaklar/ornek-cv',
  '/ornek-niyet-mektubu-2': '/kaynaklar/ornek-niyet-mektubu',
  '/ornek-muvaffakatname': '/kaynaklar/ornek-muvaffakatname',
  '/ornek-banka-mektubu': '/kaynaklar/ornek-banka-mektubu',
  '/ornek-sponsor-mektubu': '/kaynaklar/ornek-sponsor-mektubu',
  '/ornek-taahhutname': '/kaynaklar/ornek-taahhutname',
  // Paket 4 (2026-10-26): ince blog yazıları aynı konudaki güçlü sayfalarla birleştirildi
  '/blog/amerika-yaz-okulu': '/yurtdisi-yaz-okullari/amerika',
  '/blog/dubai-dil-okulu': '/yurtdisi-dil-okullari/dubai',
  '/blog/malta-dil-okulu-rehberi': '/yurtdisi-dil-okullari/malta',
  '/blog/brighton-dil-okulu': '/yurtdisi-dil-okullari/ingiltere/brighton-dil-okullari',
  '/blog/polonyada-universite-okumak': '/lisans-programlari/polonya',
  '/blog/almanyada-ucretsiz-universite': '/lisans-programlari/almanya',
  '/blog/ingilterede-lise-egitimi': '/yurtdisi-lise-egitimi/ingiltere',
  '/blog/irlanda-work-and-study-rehberi': '/work-and-study/irlanda',
  '/blog/kanada-dil-okulu-ve-co-op': '/work-and-study/kanada',
  '/blog/ingiltere-yaz-kamplari-ve-gencler-icin-firsatlar': '/blog/ingiltere-yaz-okulu-rehberi',
  '/blog/cocuklar-icin-ingiltere-yaz-kampi': '/blog/ingiltere-yaz-okulu-rehberi',
  // 2027-01-02: kısa ülke/program adresleri (404 veriyordu) → aynı konunun güncel sayfası
  '/italya': '/italyada-egitim',
  '/italya/universite': '/lisans-programlari/italya',
  '/italya/tip': '/italyada-egitim/bolumler/tip',
  '/italya/tip-fakultesi': '/italyada-egitim/bolumler/tip',
  '/ingiltere': '/ulkeler/ingiltere',
  '/ingiltere/universite': '/lisans-programlari/ingiltere',
  '/ingiltere/lisans': '/lisans-programlari/ingiltere',
  '/ingiltere/ucas': '/bilgi-bankasi/ucas-nedir',
  '/ingiltere/foundation': '/blog/ingilterede-foundation-programi',
  '/ingiltere/yaz-okulu': '/yurtdisi-yaz-okullari/ingiltere',
  '/ingiltere/dil-okulu': '/yurtdisi-dil-okullari/ingiltere',
  '/almanya': '/ulkeler/almanya',
  '/almanya/yuksek-lisans': '/yurtdisi-yuksek-lisans/almanya',
  '/yaz-okulu': '/yurtdisi-yaz-okullari',
  '/dil-okulu': '/yurtdisi-dil-okullari',
  '/yurtdisi-egitim-danismanligi': '/hizmetler/egitim-danismanligi',
  '/izmir': '/izmir-yurt-disi-egitim',
  // 2027-01-02 (G1, G2): içeriği ana sayfaya / şehir sayfasına taşınan adresler ve eski yazım
  '/blog/ingilterede-yuksek-lisans': '/yurtdisi-yuksek-lisans/ingiltere',
  '/ingiltere-dil-okullari-fiyat-listesi/londra': '/yurtdisi-dil-okullari/ingiltere/londra-dil-okullari',
  '/ingiltere-dil-okullari-fiyat-listesi/brighton': '/yurtdisi-dil-okullari/ingiltere/brighton-dil-okullari',
  '/ingiltere-dil-okullari-fiyat-listesi/oxford': '/yurtdisi-dil-okullari/ingiltere/oxford-dil-okullari',
  '/ingiltere-dil-okullari-fiyat-listesi/cambridge': '/yurtdisi-dil-okullari/ingiltere/cambridge-dil-okullari',
  '/ingiltere-dil-okullari-fiyat-listesi/manchester': '/yurtdisi-dil-okullari/ingiltere/manchester-dil-okullari',
  '/ingiltere-dil-okullari-fiyat-listesi/bournemouth': '/yurtdisi-dil-okullari/ingiltere/bournemouth-dil-okullari',
  '/lisansprogramlari/ingiltere': '/lisans-programlari/ingiltere',
}
