// İtalya'da Eğitim bölümü (/italyada-egitim) içerik tipi.
// Bölüm, hizmet, sınav ve rehber sayfalarının hepsi aynı yapıyı kullanır; gövde Markdown'dır
// (## / ### başlık, paragraf, - liste, 1. liste, | tablo |, **kalın**, [bağlantı](/yol)). HTML kullanılmaz.
import type { Faq } from '../programs'

export type ItalyKind = 'genel' | 'bolum' | 'hizmet' | 'sinav' | 'rehber'

export type ItalyArticle = {
  kind: ItalyKind
  /** URL parçası; yol: /italyada-egitim/<bolumler|hizmetler|sinavlar|rehber>/<slug> (genel: /italyada-egitim/<slug>) */
  slug: string
  /** Sayfa başlığı (H1) */
  title: string
  /** Arama sonucu başlığı, 45–58 karakter; marka eki ayrıca eklenir */
  seoTitle: string
  /** Meta açıklama, 140–155 karakter */
  description: string
  /** Hero altı 1–2 cümle */
  lead: string
  /** Öne çıkan snippet için 40–60 kelimelik doğrudan cevap */
  summary: string
  /** Hero yanındaki bilgi kartı (4–6 satır) */
  facts: { label: string; value: string }[]
  /** Markdown gövde: en az 5 adet ## başlık, 900–1.600 kelime */
  body: string
  /** İlgili İtalyan üniversiteleri (universities/list.ts slug'ları), 0–12 adet */
  unis?: string[]
  /** İlgili site içi sayfalar (tam yol), 2–6 adet */
  related?: string[]
  /** 5–8 soru */
  faqs: Faq[]
  /** Son içerik kontrolü (YYYY-AA-GG) */
  updated: string
}
