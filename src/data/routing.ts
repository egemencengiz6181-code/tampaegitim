// Rota üretimi için en küçük eşlemeler: ana pakete yalnızca bu dosya girer (listeler ve içerikler girmez).
// Liste dosyalarıyla uyumu prerender'da kontrol edilir (routingMismatch). Yeni ülke/dosya/rehber eklendiğinde güncelleyin.
import type { LanguageCityFile } from './languageCities/list'
import type { UniversityFile } from './universities/list'
import type { GlossaryFile } from './glossary'
import type { PriceFile } from './prices/list'
import type { ItalyFile } from './italy'

/** Ülke → şehir sayfası içerik dosyaları */
export const languageCityRouting: Record<string, LanguageCityFile[]> = {
  'ingiltere': [
    'ingiltere-a',
    'ingiltere-b'
  ],
  'amerika': [
    'amerika'
  ],
  'kanada': [
    'kanada-avustralya'
  ],
  'avustralya': [
    'kanada-avustralya'
  ],
  'irlanda': [
    'irlanda-malta'
  ],
  'malta': [
    'irlanda-malta'
  ],
  'yeni-zelanda': [
    'irlanda-malta'
  ],
  'dubai': [
    'irlanda-malta'
  ],
  'almanya': [
    'almanca'
  ],
  'avusturya': [
    'almanca'
  ],
  'isvicre': [
    'almanca'
  ],
  'ispanya': [
    'latin-diller'
  ],
  'fransa': [
    'latin-diller'
  ],
  'italya': [
    'latin-diller'
  ],
  'japonya': [
    'asya-diger'
  ],
  'kore': [
    'asya-diger'
  ],
  'rusya': [
    'asya-diger'
  ],
  'arjantin': [
    'asya-diger'
  ]
}

/** Ülke → üniversite içerik dosyaları */
export const universityRouting: Record<string, UniversityFile[]> = {
  'ingiltere': [
    'ingiltere-londra',
    'ingiltere-bolge'
  ],
  'almanya': [
    'almanya'
  ],
  'italya': [
    'italya-macaristan',
    'italya-1',
    'italya-2',
    'italya-3',
    'italya-4',
    'italya-5',
    'italya-6',
    'italya-7',
    'italya-8'
  ],
  'macaristan': [
    'italya-macaristan'
  ],
  'polonya': [
    'polonya-avusturya'
  ],
  'avusturya': [
    'polonya-avusturya'
  ],
  'kanada': [
    'kuzey-amerika'
  ],
  'amerika': [
    'kuzey-amerika'
  ],
  'kore': [
    'asya'
  ],
  'japonya': [
    'asya'
  ]
}

/**
 * Çok sayıda üniversitesi olan ülkelerde slug → içerik dosyası: üniversite sayfası yalnızca kendi dosyasını yükler
 * (İtalya'nın 97 üniversitesinin hepsini tek sayfada yüklememek için).
 */
export const universitySlugRouting: Record<string, Record<string, UniversityFile>> = {
  'italya': {
    'milano-politeknik-universitesi': 'italya-macaristan',
    'bologna-universitesi': 'italya-macaristan',
    'roma-sapienza-universitesi': 'italya-macaristan',
    'padova-universitesi': 'italya-macaristan',
    'torino-politeknik-universitesi': 'italya-macaristan',
    'milano-universitesi': 'italya-macaristan',
    'pisa-universitesi': 'italya-macaristan',
    'trento-universitesi': 'italya-macaristan',
    'bocconi-universitesi': 'italya-macaristan',
    'ca-foscari-universitesi': 'italya-macaristan',
    'roma-tor-vergata-universitesi': 'italya-1',
    'pavia-universitesi': 'italya-1',
    'humanitas-universitesi': 'italya-1',
    'cattolica-universitesi': 'italya-1',
    'unicamillus-universitesi': 'italya-1',
    'vita-salute-san-raffaele-universitesi': 'italya-1',
    'campus-bio-medico-universitesi': 'italya-1',
    'napoli-federico-ii-universitesi': 'italya-1',
    'parma-universitesi': 'italya-1',
    'messina-universitesi': 'italya-1',
    'bari-aldo-moro-universitesi': 'italya-1',
    'torino-universitesi': 'italya-2',
    'milano-bicocca-universitesi': 'italya-2',
    'roma-tre-universitesi': 'italya-2',
    'floransa-universitesi': 'italya-2',
    'siena-universitesi': 'italya-2',
    'genova-universitesi': 'italya-2',
    'modena-ve-reggio-emilia-universitesi': 'italya-2',
    'ferrara-universitesi': 'italya-2',
    'verona-universitesi': 'italya-2',
    'trieste-universitesi': 'italya-2',
    'perugia-universitesi': 'italya-2',
    'luiss-guido-carli-universitesi': 'italya-3',
    'iulm-universitesi': 'italya-3',
    'lumsa-universitesi': 'italya-3',
    'liuc-carlo-cattaneo-universitesi': 'italya-3',
    'john-cabot-universitesi': 'italya-3',
    'rome-business-school': 'italya-3',
    'link-campus-universitesi': 'italya-3',
    'roma-avrupa-universitesi': 'italya-3',
    'guglielmo-marconi-universitesi': 'italya-3',
    'johns-hopkins-sais-bologna': 'italya-3',
    'enna-kore-universitesi': 'italya-3',
    'naba-universitesi': 'italya-4',
    'domus-academy': 'italya-4',
    'istituto-marangoni': 'italya-4',
    'ied-istituto-europeo-di-design': 'italya-4',
    'accademia-italiana-floransa': 'italya-4',
    'fidi-florence-institute-of-design': 'italya-4',
    'scuola-politecnica-di-design': 'italya-4',
    'rufa-roma-guzel-sanatlar-universitesi': 'italya-4',
    'brera-guzel-sanatlar-akademisi': 'italya-4',
    'milano-giuseppe-verdi-konservatuvari': 'italya-4',
    'venedik-iuav-universitesi': 'italya-4',
    'napoli-l-orientale-universitesi': 'italya-5',
    'napoli-parthenope-universitesi': 'italya-5',
    'luigi-vanvitelli-universitesi': 'italya-5',
    'salerno-universitesi': 'italya-5',
    'sannio-universitesi': 'italya-5',
    'cassino-universitesi': 'italya-5',
    'molise-universitesi': 'italya-5',
    'basilicata-universitesi': 'italya-5',
    'foggia-universitesi': 'italya-5',
    'bari-politeknik-universitesi': 'italya-5',
    'salento-universitesi': 'italya-5',
    'katanya-universitesi': 'italya-6',
    'palermo-universitesi': 'italya-6',
    'cagliari-universitesi': 'italya-6',
    'sassari-universitesi': 'italya-6',
    'calabria-universitesi': 'italya-6',
    'catanzaro-magna-graecia-universitesi': 'italya-6',
    'reggio-calabria-mediterranea-universitesi': 'italya-6',
    'chieti-pescara-universitesi': 'italya-6',
    'l-aquila-universitesi': 'italya-6',
    'teramo-universitesi': 'italya-6',
    'marche-politeknik-universitesi': 'italya-6',
    'brescia-universitesi': 'italya-7',
    'bergamo-universitesi': 'italya-7',
    'insubria-universitesi': 'italya-7',
    'dogu-piemonte-universitesi': 'italya-7',
    'aosta-vadisi-universitesi': 'italya-7',
    'udine-universitesi': 'italya-7',
    'bolzano-serbest-universitesi': 'italya-7',
    'macerata-universitesi': 'italya-7',
    'camerino-universitesi': 'italya-7',
    'urbino-carlo-bo-universitesi': 'italya-7',
    'tuscia-universitesi': 'italya-7',
    'scuola-normale-superiore-pisa': 'italya-8',
    'imt-lucca-ileri-arastirmalar-okulu': 'italya-8',
    'iuss-pavia-universitesi': 'italya-8',
    'sissa-trieste': 'italya-8',
    'avrupa-universitesi-enstitusu-eui': 'italya-8',
    'venice-international-university': 'italya-8',
    'siena-ve-perugia-yabancilar-universitesi': 'italya-8',
    'papalik-gregoryen-universitesi': 'italya-8',
    'papalik-lateranense-universitesi': 'italya-8',
    'papalik-santa-croce-universitesi': 'italya-8',
  }
}

/** Fiyat sayfalarının otomatik ücret tablosunda kullanılan üniversite dosyaları (varsayılan: ülkenin tüm dosyaları) */
export const priceUniversityFiles: Record<string, UniversityFile[]> = {
  'italya': ['italya-macaristan', 'italya-1']
}

/** Kavram rehberi slug → içerik dosyası */
export const glossaryRouting: Record<string, GlossaryFile> = {
  'ucas-nedir': 'anglo',
  'cas-nedir': 'anglo',
  'ihs-saglik-katki-payi': 'anglo',
  'russell-group-nedir': 'anglo',
  'clearing-nedir': 'anglo',
  'personal-statement-nasil-yazilir': 'anglo',
  'sandwich-year-nedir': 'anglo',
  'graduate-route-nedir': 'anglo',
  'i-20-nedir': 'anglo',
  'sevis-ucreti-nedir': 'anglo',
  'f1-vize-mulakati': 'anglo',
  'opt-cpt-nedir': 'anglo',
  'common-app-nedir': 'anglo',
  'community-college-nedir': 'anglo',
  'pgwp-nedir': 'anglo',
  'dli-pal-nedir': 'anglo',
  'gic-nedir': 'anglo',
  'irlanda-stamp-2-ilep': 'anglo',
  'cricos-nedir': 'anglo',
  'oshc-nedir': 'anglo',
  'sperrkonto-nedir': 'almanca',
  'uni-assist-nedir': 'almanca',
  'nc-puani-nedir': 'almanca',
  'anabin-nedir': 'almanca',
  'almanya-ogrenci-vizesi': 'almanca',
  'approbation-nedir': 'almanca',
  'staatsexamen-nedir': 'almanca',
  'semesterbeitrag-nedir': 'almanca',
  'almanya-ogrenci-yurtlari': 'almanca',
  'avusturya-universite-basvurusu': 'almanca',
  'cimea-dov-nedir': 'diger',
  'universitaly-on-basvuru': 'diger',
  'codice-fiscale-nedir': 'diger',
  'permesso-di-soggiorno': 'diger',
  'italya-dsu-bursu-isee': 'diger',
  'campus-france-proseduru': 'diger',
  'cvec-caf-nedir': 'diger',
  'nostrifikasyon-nedir': 'diger',
  'polonya-ogrenci-vizesi': 'diger',
  'erasmus-nedir': 'diger',
  'apostil-ve-yeminli-tercume': 'diger',
  'topik-nedir': 'diger',
  'jlpt-nedir': 'diger',
  'eju-nedir': 'diger'
}

/** Yerel ofis sayfaları */
export const localSlugs = [
  'izmir-yurt-disi-egitim',
  'aydin-yurt-disi-egitim'
]

/** Fiyat sayfası slug → ülke ve içerik dosyası (üniversite ücret tablosu için ülkenin üniversite dosyaları da yüklenir) */
export const priceRouting: Record<string, { country: string; file: PriceFile }> = {
  'macaristan-universite-fiyatlari': { country: 'macaristan', file: 'orta-avrupa' },
  'polonya-universite-fiyatlari': { country: 'polonya', file: 'orta-avrupa' },
  'cekya-universite-fiyatlari': { country: 'cekya', file: 'orta-avrupa' },
  'ingiltere-universite-fiyatlari': { country: 'ingiltere', file: 'anglo-avrupa' },
  'irlanda-universite-fiyatlari': { country: 'irlanda', file: 'anglo-avrupa' },
  'almanya-universite-fiyatlari': { country: 'almanya', file: 'dach-italya' },
  'avusturya-universite-fiyatlari': { country: 'avusturya', file: 'dach-italya' },
  'italya-universite-fiyatlari': { country: 'italya', file: 'dach-italya' },
  'amerika-universite-fiyatlari': { country: 'amerika', file: 'yeni-dunya' },
  'kanada-universite-fiyatlari': { country: 'kanada', file: 'yeni-dunya' },
  'avustralya-universite-fiyatlari': { country: 'avustralya', file: 'yeni-dunya' },
  'kore-universite-fiyatlari': { country: 'kore', file: 'asya-latin' },
  'japonya-universite-fiyatlari': { country: 'japonya', file: 'asya-latin' },
  'ispanya-universite-fiyatlari': { country: 'ispanya', file: 'asya-latin' },
  'fransa-universite-fiyatlari': { country: 'fransa', file: 'asya-latin' },
  'macaristan-tip-fakultesi-ucretleri': { country: 'macaristan', file: 'tip' },
  'polonya-tip-fakultesi-ucretleri': { country: 'polonya', file: 'tip' },
  'cekya-tip-fakultesi-ucretleri': { country: 'cekya', file: 'tip' },
  'italya-tip-fakultesi-ucretleri': { country: 'italya', file: 'tip' },
}

/** İtalya bölümü: sayfa yolu (baştaki / olmadan) → içerik dosyası */
export const italyRouting: Record<string, ItalyFile> = {
  'italyada-egitim/basvuru-sureci': 'genel',
  'italyada-egitim/bolumler/tip': 'bolumler-a',
  'italyada-egitim/bolumler/dis-hekimligi': 'bolumler-a',
  'italyada-egitim/bolumler/eczacilik': 'bolumler-a',
  'italyada-egitim/bolumler/hemsirelik': 'bolumler-a',
  'italyada-egitim/bolumler/veterinerlik': 'bolumler-a',
  'italyada-egitim/bolumler/psikoloji': 'bolumler-a',
  'italyada-egitim/bolumler/hukuk': 'bolumler-a',
  'italyada-egitim/bolumler/isletme-ve-ekonomi': 'bolumler-a',
  'italyada-egitim/bolumler/uluslararasi-iliskiler': 'bolumler-a',
  'italyada-egitim/bolumler/muhendislik': 'bolumler-b',
  'italyada-egitim/bolumler/bilgisayar-muhendisligi': 'bolumler-b',
  'italyada-egitim/bolumler/mimarlik': 'bolumler-b',
  'italyada-egitim/bolumler/ic-mimarlik': 'bolumler-b',
  'italyada-egitim/bolumler/moda-ve-tasarim': 'bolumler-b',
  'italyada-egitim/bolumler/guzel-sanatlar': 'bolumler-b',
  'italyada-egitim/bolumler/muzik': 'bolumler-b',
  'italyada-egitim/bolumler/gastronomi': 'bolumler-b',
  'italyada-egitim/hizmetler/universite-kayit': 'hizmetler',
  'italyada-egitim/hizmetler/ogrenci-vizesi': 'hizmetler',
  'italyada-egitim/hizmetler/konsolosluk-ve-denklik': 'hizmetler',
  'italyada-egitim/hizmetler/oturum-izni': 'hizmetler',
  'italyada-egitim/hizmetler/burs-basvurusu': 'hizmetler',
  'italyada-egitim/hizmetler/yurt-basvurusu': 'hizmetler',
  'italyada-egitim/hizmetler/konaklama': 'hizmetler',
  'italyada-egitim/hizmetler/karsilama': 'hizmetler',
  'italyada-egitim/hizmetler/sim-kart-banka-ulasim': 'hizmetler',
  'italyada-egitim/sinavlar/imat': 'sinavlar',
  'italyada-egitim/sinavlar/tolc': 'sinavlar',
  'italyada-egitim/sinavlar/cent-s': 'sinavlar',
  'italyada-egitim/sinavlar/til-politecnico-di-torino': 'sinavlar',
  'italyada-egitim/sinavlar/mimarlik-sinavi': 'sinavlar',
  'italyada-egitim/sinavlar/bocconi-test': 'sinavlar',
  'italyada-egitim/sinavlar/cils-celi': 'sinavlar',
  'italyada-egitim/rehber/egitim-sistemi': 'rehber-a',
  'italyada-egitim/rehber/notlandirma-ve-sinav-donemleri': 'rehber-a',
  'italyada-egitim/rehber/diploma-turlerine-gore-kayit-sartlari': 'rehber-a',
  'italyada-egitim/rehber/ingilizce-programlar-ve-dil-belgesi': 'rehber-a',
  'italyada-egitim/rehber/italyan-lisesi-ve-maturita': 'rehber-a',
  'italyada-egitim/rehber/akademik-takvim-ve-tatiller': 'rehber-a',
  'italyada-egitim/rehber/yuksek-lisans-derece-turleri': 'rehber-a',
  'italyada-egitim/rehber/doktora': 'rehber-a',
  'italyada-egitim/rehber/yasam-maliyeti': 'rehber-b',
  'italyada-egitim/rehber/ogrenciyken-calisma': 'rehber-b',
  'italyada-egitim/rehber/saglik-sistemi-ve-sigorta': 'rehber-b',
  'italyada-egitim/rehber/ogrenci-sehirleri': 'rehber-b',
  'italyada-egitim/rehber/milanoda-ogrenci-olmak': 'rehber-b',
  'italyada-egitim/rehber/mezuniyet-sonrasi-kariyer': 'rehber-b',
  'italyada-egitim/rehber/partita-iva': 'rehber-b',
  'italyada-egitim/rehber/tipta-uzmanlik': 'rehber-b',
  'italyada-egitim/rehber/neden-italya': 'rehber-c',
  'italyada-egitim/rehber/en-iyi-universiteler': 'rehber-c',
  'italyada-egitim/rehber/avrupanin-en-eski-universiteleri': 'rehber-c',
  'italyada-egitim/rehber/bolgesel-burs-kurumlari': 'rehber-c',
  'italyada-egitim/rehber/hukumet-burslari': 'rehber-c',
  'italyada-egitim/rehber/erasmus': 'rehber-c',
  'italyada-egitim/rehber/tasarim-portfolyosu': 'rehber-c',
  'italyada-egitim/rehber/surdurulebilirlik-programlari': 'rehber-c',
}
