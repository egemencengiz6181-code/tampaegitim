// Yorumlar tampaegitim.com.tr/musteri-yorumlari sayfasındaki Google değerlendirmelerinden alınmıştır.
export type Review = { name: string; text: string; program: string; country: string }

export const reviews: Review[] = [
  {
    name: 'Oya Nur Demir',
    program: 'Yüksek lisans',
    country: 'Almanya',
    text: 'Almanya yüksek lisans yolculuğumda benden desteğini hiçbir şekilde esirgemeyen Ecem Hanım’a sonsuz teşekkürleri iletiyorum. İyi ki yolum kendileri ile kesişti. Bu süreçte ve bu süreçten sonra da benimle irtibatlarını kesmediler. İyi ki Tampa Yurtdışı Eğitim diyorum.',
  },
  {
    name: 'Serap Baytur',
    program: 'Yaz okulu',
    country: 'İngiltere & İrlanda',
    text: 'Yurt dışı eğitim danışmanlığı konusunda iki yıldır Alp Bey ile çalışıyoruz. Kızımı hem İngiltere hem de İrlanda’ya Alp Bey’in yönlendirmesi ile yaz okuluna gönderdik. Her ikisinde de çok memnun kaldık. Bizi doğru yönlendirdiği ve ilk günden Türkiye’ye dönene kadar tüm süreçleri titizlikle takip ettiği için kendisine çok teşekkür ederiz.',
  },
  {
    name: 'Zeynep Özbabacan',
    program: 'Yüksek lisans',
    country: 'Almanya',
    text: 'Berlin’de master okumaya karar verdikten sonra bu süreçte Tampa’dan destek almak istedim. Ecem Hanım ve Alp Bey Almanya’ya gelme sürecimde baştan sona kadar neredeyse her şeyle ilgilendiler. Okul seçme, kayıt işlemleri, vize süreci gibi konuların hepsini onlar sayesinde sorunsuz, kolaylıkla halledebildim. Güler yüzleri ve hâlâ devam eden destekleri için çok teşekkür ediyorum.',
  },
  {
    name: 'Kaan Karışmaz',
    program: 'Yurtdışı eğitim',
    country: '',
    text: 'Güzel, kaliteli danışmanlık alabileceğiniz ve yurt dışına gitme sürecinizde sizlere yardımcı olan çok güzel bir firma. Alp Bey bu konuda çok tecrübeli ve bilgili biri; kendisi ile çalışma fırsatı buldum ve yurt dışında eğitim alma sürecimde bana çok yardımcı oldu. Sizlere de onlarla çalışmanızı tavsiye ediyorum.',
  },
  {
    name: 'Mert Doğan',
    program: 'Yurtdışı eğitim',
    country: '',
    text: 'Yurtdışı eğitim danışmanlığı denildiği zaman akla ilk gelen isimler olan Alp Bey ve Ecem Hanım ile harika bir eğitim yolculuğuna çıkabilirsiniz. Son derece ilgili, güler yüzlü ve deneyimli bir ekip.',
  },
]

export const universities = [
  { name: 'Queen Mary University of London', file: 'QMUL-logo-scaled-1-2048x546-1.jpg', w: 400, h: 106 },
  { name: 'Manchester Metropolitan University', file: 'Manchester-Met_stacked_black.jpg', w: 351, h: 400 },
  { name: 'University of Liverpool', file: 'LiverpoolPNG-copy.png', w: 400, h: 102 },
  { name: 'Jagiellonian University', file: 'jagiellonian_logo_website.png', w: 400, h: 195 },
  { name: 'Warsaw University of Technology', file: 'Warsaw_University_of_Technology.png', w: 400, h: 400 },
  { name: 'Silesian University of Technology', file: 'politechnika_sl_logo_poziom_en_rgb-2048x596-1.png', w: 400, h: 116 },
  { name: 'University of Wrocław', file: 'logo_uwr.jpg', w: 400, h: 127 },
  { name: 'Wroclaw Medical University', file: 'logo_umw_uklad_symetryczny_wersja_ang_dwuwierszowa_wersja_cmyk.jpg', w: 400, h: 210 },
  { name: 'Polish-Japanese Academy of Information Technology', file: 'polish-japanese-academy-of-information-technology.jpg', w: 400, h: 400 },
  { name: 'University of Fine Arts in Poznań', file: 'University_of_Fine_Arts_in_Poznan.png', w: 400, h: 400 },
  { name: 'EC English Language Centres', file: 'ec.png', w: 400, h: 400 },
  { name: 'Kozminski University', file: 'KU.jpg', w: 400, h: 210 },
  { name: 'Collegium Civitas', file: 'logo_pion_magia_studiowania_en.png', w: 400, h: 202 },
  { name: 'Poznan University of Technology', file: 'images-1.png', w: 400, h: 400 },
  { name: 'Think Poland', file: 'images.png', w: 400, h: 400 },
]

// "Gidenler Anlatıyor" köşesi: Tampa'nın paylaştığı gerçek öğrenci fotoğrafları. Yeni fotoğraflar public/img/students/ altına eklenip buraya yazılır.
export type StudentPhoto = { image: string; code: string; city: string; school: string; note: string; alt: string }

export const studentPhotos: StudentPhoto[] = [
  { image: '/img/students/ogrenci-1.jpg', code: 'LHR', city: 'Londra', school: 'ES London', note: 'Sertifika töreni', alt: 'Tampa öğrencisi Londra’daki dil okulunda sertifikasını öğretmenleri ve sınıf arkadaşlarıyla birlikte alıyor' },
  { image: '/img/students/ogrenci-2.jpg', code: 'LHR', city: 'Londra', school: 'ES London', note: 'Mezuniyet günü', alt: 'Mezuniyet kepi takan Tampa öğrencisi Londra’daki okulunda sertifikasını gösteriyor' },
  { image: '/img/students/ogrenci-3.jpg', code: 'LHR', city: 'Londra', school: 'ES London', note: 'Kurs tamamlandı', alt: 'Tampa öğrencisi Londra’daki dil kursunu tamamladıktan sonra sertifikasıyla' },
  { image: '/img/students/ogrenci-4.jpg', code: 'LHR', city: 'Londra', school: 'ES London', note: 'Okulda bir gün', alt: 'Tampa öğrencisi Londra’daki dil okulunda okul personeliyle birlikte' },
]

// Öğrenci videoları: üniversitelerin kendi tanıtım filmlerinde rol alan Tampa öğrencileri. Videolar public/video/ altında
// (Cloudflare tek dosya sınırı 25 MB; 720p H.264 ve +faststart ile kodlanmalı), kapak görselleri public/img/students/ altında.
export type StudentVideo = {
  country: string
  programs: string[]
  name: string
  degree: string
  school: string
  city: string
  code: string
  src: string
  poster: string
  /** Saniye cinsinden süre (VideoObject için) */
  duration: number
  uploadDate: string
  title: string
  text: string
}

export const studentVideos: StudentVideo[] = [
  {
    country: 'macaristan',
    programs: ['lisans'],
    name: 'Ahmet Emre',
    degree: 'Business and Management (BSc)',
    school: 'Budapeşte Corvinus Üniversitesi',
    city: 'Budapeşte',
    code: 'BUD',
    src: '/video/ahmet-emre-corvinus.mp4',
    poster: '/img/students/ahmet-emre-corvinus.jpg',
    duration: 186,
    uploadDate: '2026-12-20',
    title: 'Öğrencimiz Ahmet Emre, Corvinus Üniversitesi’nin tanıtım filminde',
    text: 'Tampa ile Macaristan’a giden öğrencimiz Ahmet Emre, Budapeşte Corvinus Üniversitesi’nde Business and Management okuyor. Üniversitenin resmi kampüs tanıtım filminde rehberlerden biri oldu. Bu bölümde Buda yakasındaki yeni Gellért Kampüsü’nü, derslikleri, kütüphaneyi, spor merkezini ve öğrenci yurtlarını gezdiriyor.',
  },
]

export const studentVideosFor = (country: string, program?: string) =>
  studentVideos.filter((v) => v.country === country && (!program || v.programs.includes(program)))
