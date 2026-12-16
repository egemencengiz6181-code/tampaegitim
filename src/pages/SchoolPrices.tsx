// Dil okulları fiyat listeleri: İngiltere merkez sayfası, 6 şehir, Malta ve İrlanda.
import { Link, useParams } from 'react-router-dom'
import { ORG_ID, abs } from '../seo/schema'
import { Seo, Btn, SectionHead, FaqList, CheckList, RouteCode } from '../components/ui'
import { Icon } from '../components/Icon'
import { PageHero, CtaBand } from '../components/layouts'
import { LeadForm } from '../components/LeadForm'
import { Rich } from '../components/Rich'
import { cardImg } from '../lib/img'
import { formatDate } from '../data/blog'
import { formatPrice, languageFromByCountry, languageFromLabel } from '../data/packages'
import { languageCitiesFor, languageCityPath } from '../data/languageCities/list'
import {
  ukPriceCities, maltaPrices, irelandPrices, allPriceCities, priceCityBySlug,
  priceListYear, priceListChecked, fromPrice, courseTotal, sampleTotal, type PriceCity,
} from '../data/schoolPrices'
import NotFound from './NotFound'

const HUB = '/ingiltere-dil-okullari-fiyat-listesi'
const COUNTRY = { ingiltere: 'İngiltere', malta: 'Malta', irlanda: 'İrlanda' } as const

const minOf = (xs: (number | null | undefined)[]) => {
  const n = xs.filter((x): x is number => typeof x === 'number')
  return n.length ? Math.min(...n) : null
}
const minHomestay = (c: PriceCity) => minOf(c.schools.map((s) => s.homestay))
const minSample = (c: PriceCity, w: number) => minOf(c.schools.map((s) => sampleTotal(s, w)))

const listNotes = [
  'Fiyatlar okulların yayımladığı liste fiyatlarıdır; yalnızca eğitim ücretini gösterir. Konaklama ve tek seferlik ücretler ayrı tablodadır.',
  'Listede yer alması, Tampa’nın okulun temsilcisi olduğu anlamına gelmez. Kayıt öncesinde kontenjanı, güncel fiyatı ve varsa kampanyayı okulla teyit ediyoruz.',
  'Uçak bileti, vize, sigorta, sınav ücreti ve kişisel harcamalar dahil değildir.',
]

function Checked() {
  return <p className="muted small">Son kontrol: <time dateTime={priceListChecked}>{formatDate(priceListChecked)}</time></p>
}

/* ---------- Tablolar (mobilde kart görünümü) ---------- */
function TuitionTable({ c }: { c: PriceCity }) {
  const m = (n: number | null) => (n === null ? 'Teklif alın' : `${formatPrice(n)} ${c.currency}`)
  return (
    <div className="tablewrap">
      <table className="ctable ctable--auto ctable--fees">
        <caption className="sr-only">{c.name} dil okullarının süreye göre toplam eğitim ücretleri</caption>
        <thead>
          <tr><th scope="col">Okul ve program</th>{c.weeks.map((w) => <th key={w} scope="col">{w} hafta</th>)}</tr>
        </thead>
        <tbody>
          {c.schools.flatMap((s) => s.courses.map((k, i) => (
            <tr key={`${s.school}-${i}`}>
              <th scope="row">
                {s.school}{s.year !== priceListYear && <span className="tag">{s.year} fiyatı</span>}
                <small>{k.name} · {k.hours === 'Yoğun' ? 'yoğun program' : `haftada ${k.hours}`}</small>
                {k.note && <small>{k.note}</small>}
              </th>
              {c.weeks.map((w) => <td key={w} data-label={`${w} hafta`}>{m(courseTotal(k, w))}</td>)}
            </tr>
          )))}
        </tbody>
      </table>
    </div>
  )
}

function StayTable({ c }: { c: PriceCity }) {
  const m = (n?: number) => (n ? `${formatPrice(n)} ${c.currency}` : undefined)
  return (
    <div className="tablewrap">
      <table className="ctable ctable--auto ctable--fees">
        <caption className="sr-only">{c.name} dil okullarında haftalık konaklama ve tek seferlik ücretler</caption>
        <thead>
          <tr><th scope="col">Okul</th><th scope="col">Aile yanı (hafta)</th><th scope="col">Yurt (hafta)</th><th scope="col">Kayıt</th><th scope="col">Konaklama rezervasyonu</th></tr>
        </thead>
        <tbody>
          {c.schools.map((s) => (
            <tr key={s.school}>
              <th scope="row">{s.school}{s.homestayMeals && <small>Aile yanı: {s.homestayMeals}</small>}</th>
              <td data-label="Aile yanı (hafta)">{m(s.homestay) ?? '—'}</td>
              <td data-label="Yurt (hafta)">{m(s.residence) ?? 'Listede yok'}</td>
              <td data-label="Kayıt">{m(s.registration) ?? 'Listede yok'}</td>
              <td data-label="Konaklama rezervasyonu">{m(s.accommodationFee) ?? 'Listede yok'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function SampleTable({ c }: { c: PriceCity }) {
  const rows = c.schools
    .map((s) => ({ s, four: sampleTotal(s, 4), twelve: sampleTotal(s, 12) }))
    .filter((r) => r.four !== null)
    .sort((a, b) => a.four! - b.four!)
  return (
    <div className="tablewrap">
      <table className="ctable ctable--auto ctable--fees">
        <caption className="sr-only">{c.name} için örnek toplam bütçeler</caption>
        <thead><tr><th scope="col">Okul</th><th scope="col">4 hafta toplam</th><th scope="col">12 hafta toplam</th></tr></thead>
        <tbody>
          {rows.map(({ s, four, twelve }) => (
            <tr key={s.school}>
              <th scope="row">{s.school}<small>{s.courses[0].name}, haftada {s.courses[0].hours}</small></th>
              <td data-label="4 hafta toplam">{formatPrice(four!)} {c.currency}</td>
              <td data-label="12 hafta toplam">{twelve ? `${formatPrice(twelve)} ${c.currency}` : 'Teklif alın'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Şehir / ülke karşılaştırması: en düşük fiyatlar */
function CityCompare({ cities }: { cities: PriceCity[] }) {
  return (
    <div className="tablewrap">
      <table className="ctable ctable--auto ctable--fees">
        <caption className="sr-only">Şehirlere göre en düşük dil okulu ve konaklama fiyatları</caption>
        <thead><tr><th scope="col">Şehir</th><th scope="col">Okul sayısı</th><th scope="col">4 hafta eğitim</th><th scope="col">Aile yanı (hafta)</th><th scope="col">4 hafta, aile yanı dahil</th></tr></thead>
        <tbody>
          {cities.map((c) => (
            <tr key={c.path}>
              <th scope="row"><Link to={c.path}>{c.name}</Link></th>
              <td data-label="Okul sayısı">{c.schools.length}</td>
              <td data-label="4 hafta eğitim">{formatPrice(fromPrice(c)!)} {c.currency}’dan</td>
              <td data-label="Aile yanı (hafta)">{formatPrice(minHomestay(c)!)} {c.currency}’dan</td>
              <td data-label="4 hafta, aile yanı dahil">{formatPrice(minSample(c, 4)!)} {c.currency}’dan</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const article = (headline: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  dateModified: priceListChecked,
  mainEntityOfPage: abs(path),
  publisher: { '@id': ORG_ID },
})

/* ---------- /ingiltere-dil-okullari-fiyat-listesi ---------- */
export function SchoolPricesHub() {
  const total = ukPriceCities.reduce((n, c) => n + c.schools.length, 0)
  const title = `İngiltere Dil Okulları ${priceListYear} Fiyat Listesi`
  const description = `İngiltere dil okulları ${priceListYear} fiyatları: 6 şehirde ${total} okulun eğitim, aile yanı, yurt ve kayıt ücretleri. 2–36 haftalık programları karşılaştırın.`
  const cheapest = [...ukPriceCities].sort((a, b) => minSample(a, 4)! - minSample(b, 4)!)
  const tampaFrom = languageFromByCountry.ingiltere
  return (
    <>
      <Seo title={`${title}: 6 Şehir, ${total} Okul`} description={description} path={HUB} modified={priceListChecked} jsonLd={article(title, description, HUB)} />
      <PageHero
        tone="mist"
        crumbs={[{ label: 'Dil okulları', to: '/yurtdisi-dil-okullari' }, { label: 'İngiltere', to: '/yurtdisi-dil-okullari/ingiltere' }, { label: 'Fiyat listesi' }]}
        kicker={<RouteCode to="LHR" />}
        title={title}
        lead={`Londra’dan Bournemouth’a 6 şehirde ${total} dil okulunun eğitim, konaklama ve kayıt ücretleri. Şehri seçin, okulları aynı tabloda karşılaştırın.`}
      >
        <Btn href="#sehirler" size="lg" icon="arrow">Şehirleri karşılaştır</Btn>
        <Btn href="#form" variant="light" size="lg">Kişiye özel teklif al</Btn>
      </PageHero>

      <section className="section" id="sehirler">
        <div className="container citycards">
          {ukPriceCities.map((c) => (
            <Link key={c.slug} to={c.path} className="citycard">
              <img {...cardImg(c.image)} alt="" loading="lazy" width="480" height="320" />
              <span className="citycard__tx">
                <span className="citycard__code">{c.code}</span>
                <strong>{c.name}</strong>
                <small>{c.schools.length} okul · 4 hafta {formatPrice(fromPrice(c)!)} {c.currency}’dan</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead title="Hangi şehir ne kadar?" intro="Her şehirdeki en düşük liste fiyatları. Son sütun; 4 haftalık eğitim, aile yanı konaklama ve okulun yayımladığı tek seferlik ücretlerin toplamıdır." />
          <CityCompare cities={ukPriceCities} />
          <p className="muted small">Toplam bütçesi en düşük seçenekler sırasıyla {cheapest.slice(0, 3).map((c) => c.name).join(', ')} listelerinde. Uçak bileti, vize, sigorta ve kişisel harcamalar dahil değildir.</p>
          <Checked />
        </div>
      </section>

      <section className="section">
        <div className="container twocol">
          <div>
            <h2 className="h2">Fiyatı Neler Belirler?</h2>
            <CheckList items={[
              'Haftalık ders saati: 15 saatlik kurstan 24–30 derslik yoğun programa geçmek ücreti genellikle %25–50 artırır.',
              'Süre: okulların çoğu 12 ve 24 haftada haftalık ücreti düşürür.',
              'Konaklama: aile yanı çoğunlukla öğrenci yurdundan daha uygundur ve öğün içerir.',
              'Sezon: haziran–ağustos arasında kurs ve konaklamaya haftalık ek ücret uygulanabilir.',
              'Tek seferlik ücretler: kayıt, konaklama rezervasyonu ve kitap.',
            ]} />
            <p className="note"><Icon name="bolt" size={16} /> Şehir seçiminde kararsız mısınız? <Link to="/blog/ingilterede-dil-okulu-sehir-secimi">İngiltere’de dil okulu için hangi şehir?</Link></p>
          </div>
          <div>
            <h2 className="h2">Diğer Ülkelerin Fiyat Listeleri</h2>
            <ul className="klist klist--compact">
              {[maltaPrices, irelandPrices].map((c) => (
                <li key={c.path}><Link to={c.path}><strong>{c.name} dil okulları fiyat listesi</strong><span>{c.schools.length} okul · 4 hafta {formatPrice(fromPrice(c)!)} {c.currency}’dan</span><Icon name="arrow" size={18} /></Link></li>
              ))}
              <li><Link to="/her-sey-dahil-paketler"><strong>Her Şey Dahil Paketler</strong><span>Eğitim, konaklama, vize ve sigorta tek fiyatta</span><Icon name="arrow" size={18} /></Link></li>
              <li><Link to="/ogrenci-konaklama"><strong>Öğrenci yurtları</strong><span>Londra ve Leeds’te haftalık oda fiyatları</span><Icon name="arrow" size={18} /></Link></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="sss-h">
        <div className="container narrowcol">
          <h2 id="sss-h" className="h2">Sık Sorulan Sorular</h2>
          <FaqList items={[
            { q: 'İngiltere’de dil okulu 1 ay ne kadar?', a: `İncelediğimiz ${total} okulda 4 haftalık genel İngilizce eğitimi ${formatPrice(minOf(ukPriceCities.map(fromPrice))!)} £’dan başlar. Aile yanı konaklama ve kayıt ücretleriyle birlikte 4 haftalık toplam, okula ve şehre göre yaklaşık ${formatPrice(minOf(ukPriceCities.map((c) => minSample(c, 4)))!)} £’dan itibaren planlanabilir.` },
            { q: 'Tablodaki fiyatlara neler dahil?', a: 'Eğitim tablosu yalnızca kurs ücretini gösterir. Aile yanı, yurt, kayıt ve konaklama rezervasyon ücretleri ayrı tabloda yer alır. Uçak bileti, vize, sigorta, sınav ücreti ve kişisel harcamalar ayrıca hesaplanır.' },
            { q: 'Tampa’nın başlangıç fiyatı ile tablodaki fiyatlar neden farklı?', a: `Tablolar okulların herkese açık liste fiyatlarıdır. ${tampaFrom?.price ? `“${languageFromLabel(tampaFrom)}” ifadesi ise Tampa’nın önerdiği programların başlangıç fiyatıdır. ` : ''}Okul, ders saati ve tarih değiştikçe tutar da değişir; seçtiğiniz okul için güncel fiyatı teklifinizde netleştiriyoruz.` },
            { q: 'Dil okulu için hangi vize gerekiyor?', a: '6 aya kadar dil kursları Standard Visitor, 6 aydan uzun, 11 aya kadar İngilizce kursları Short-term Study vizesiyle yapılır. Her iki vize de çalışma hakkı tanımaz. Ayrıntılar: [İngiltere öğrenci vizesi rehberi](/blog/ingiltere-ogrenci-vizesi-rehberi).' },
          ]} />
        </div>
      </section>

      <section className="section" id="form">
        <div className="container twocol">
          <div>
            <h2 className="h2">Size Uygun Okulu Birlikte Seçelim</h2>
            <p className="muted">Bütçenizi, tarihinizi ve hedefinizi yazın; uygun okulları toplam maliyetiyle karşılaştıralım. Danışmanlık hizmetimiz ücretsizdir.</p>
            <ul className="notes">{listNotes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
          <LeadForm source="fiyat-listesi" defaultProgram="Dil okulu" defaultCountry="İngiltere" title="Kişiye özel teklif alın" />
        </div>
      </section>
      <CtaBand />
    </>
  )
}

/* ---------- Şehir / ülke listesi ---------- */
function PriceListView({ c }: { c: PriceCity }) {
  const uk = c.country === 'ingiltere'
  const countryName = COUNTRY[c.country]
  const title = `${c.name} Dil Okulları ${priceListYear} Fiyat Listesi`
  const from = fromPrice(c)!
  const description = `${c.name} dil okulları ${priceListYear} fiyatları: ${c.schools.length} okulda 4 hafta ${formatPrice(from)} ${c.currency}’dan eğitim, aile yanı, yurt ve kayıt ücretleri, örnek toplam bütçe.`
  const guides = languageCitiesFor(c.country)
  const guide = uk ? guides.find((x) => x.slug === `${c.slug}-dil-okullari`) : undefined
  const years = [...new Set(c.schools.map((s) => s.year))].sort().join(' ve ')
  return (
    <>
      <Seo title={title} description={description} path={c.path} image={c.image} modified={priceListChecked} jsonLd={article(title, description, c.path)} />
      <PageHero
        image={c.image}
        crumbs={uk
          ? [{ label: 'İngiltere fiyat listesi', to: HUB }, { label: c.name }]
          : [{ label: 'Dil okulları', to: '/yurtdisi-dil-okullari' }, { label: countryName, to: `/yurtdisi-dil-okullari/${c.country}` }, { label: 'Fiyat listesi' }]}
        kicker={<RouteCode to={c.code} light />}
        title={title}
        lead={c.intro}
        aside={
          <div className="factcard">
            <p className="factcard__h">{c.name} kısaca</p>
            <dl>
              <div><dt>Karşılaştırılan okul</dt><dd>{c.schools.length}</dd></div>
              <div><dt>4 hafta eğitim</dt><dd>{formatPrice(from)} {c.currency}’dan</dd></div>
              <div><dt>Aile yanı</dt><dd>Haftalık {formatPrice(minHomestay(c)!)} {c.currency}’dan</dd></div>
              <div><dt>Fiyat yılı</dt><dd>{years}</dd></div>
            </dl>
          </div>
        }
      >
        <Btn href="#fiyatlar" size="lg" icon="arrow">Fiyat tablosu</Btn>
        <Btn href="#form" variant="light" size="lg">Kişiye özel teklif al</Btn>
      </PageHero>

      <nav className="anchors" aria-label="Sayfa içi">
        <div className="container">
          <a href="#fiyatlar">Eğitim ücretleri</a>
          <a href="#konaklama">Konaklama ve ek ücretler</a>
          <a href="#toplam">Örnek bütçe</a>
          <a href="#okullar">Okul notları</a>
          <a href="#sss">SSS</a>
        </div>
      </nav>

      <section className="section" id="fiyatlar">
        <div className="container">
          <div className="narrowcol pricelead">
            {c.about.map((p, i) => <p key={i} className={i === 0 ? 'lead-strong' : undefined}>{p}</p>)}
          </div>
          <h2 className="h2">{c.name} Dil Okulu Eğitim Ücretleri</h2>
          <p className="muted">Tutarlar, seçilen sürenin toplam eğitim ücretidir. Süreye bağlı okul indirimleri hesaba katılmıştır.</p>
          <TuitionTable c={c} />
          <Checked />
        </div>
      </section>

      <section className="section section--mist" id="konaklama">
        <div className="container">
          <h2 className="h2">Konaklama ve Tek Seferlik Ücretler</h2>
          <p className="muted">Aile yanı fiyatları tek kişilik oda içindir ve aksi belirtilmedikçe kahvaltı ile akşam yemeğini içerir. Yurtlar tek kişilik ve çoğunlukla yemeksizdir.</p>
          <StayTable c={c} />
        </div>
      </section>

      <section className="section" id="toplam">
        <div className="container">
          <h2 className="h2">Örnek Toplam Bütçe</h2>
          <p className="muted">Okulun tabloda ilk sıradaki programı + aile yanı konaklama + yayımlanan kayıt ve konaklama rezervasyon ücretleri. Uçak bileti, vize, sigorta, kitap ve kişisel harcamalar hariçtir; yaz dönemi ek ücretleri eklenmemiştir.</p>
          <SampleTable c={c} />
        </div>
      </section>

      <section className="section section--mist" id="okullar">
        <div className="container">
          <h2 className="h2">Okul Okul Bilmeniz Gerekenler</h2>
          <ul className="citylist citylist--grid">
            {c.schools.map((s) => (
              <li key={s.school}>
                <h3>{s.school}</h3>
                {s.notes.map((n) => <p key={n}>{n}</p>)}
              </li>
            ))}
          </ul>
          <ul className="notes">{listNotes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </section>

      <section className="section" id="sss">
        <div className="container twocol">
          <div>
            <h2 className="h2">Sık Sorulan Sorular</h2>
            <FaqList items={c.faqs} />
          </div>
          <div>
            <h2 className="h2">Planlamaya Devam Edin</h2>
            <ul className="klist klist--compact">
              {guide && <li><Link to={languageCityPath(guide)}><strong>{guide.name} dil okulları rehberi</strong><span>Semtler, konaklama ve yaşam maliyeti</span><Icon name="arrow" size={18} /></Link></li>}
              {!uk && guides.map((g) => <li key={g.slug}><Link to={languageCityPath(g)}><strong>{g.name} dil okulları</strong><span>Semtler, konaklama ve yaşam maliyeti</span><Icon name="arrow" size={18} /></Link></li>)}
              <li><Link to={`/yurtdisi-dil-okullari/${c.country}`}><strong>{countryName} dil okulları</strong><span>Programlar, vize ve başvuru süreci</span><Icon name="arrow" size={18} /></Link></li>
            </ul>
            <h3 className="h3 related-h">Diğer fiyat listeleri</h3>
            <ul className="chips">
              {allPriceCities.filter((x) => x.path !== c.path).map((x) => <li key={x.path}><Link to={x.path}>{x.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--mist" id="form">
        <div className="container twocol">
          <div>
            <h2 className="h2">{c.loc} Size Uygun Okulu Bulalım</h2>
            <p className="muted">Tarihinizi, süreyi ve bütçenizi paylaşın; uygun okulları toplam maliyetiyle karşılaştırıp teklif hazırlayalım. Danışmanlık hizmetimiz ücretsizdir.</p>
            <CheckList items={['Seçtiğiniz tarih için güncel fiyat ve kontenjan', 'Varsa okulun kampanya ve erken kayıt indirimi', 'Konaklama, transfer, vize ve sigorta dahil toplam bütçe']} />
            <p><Rich text="Her şeyin tek fiyatta olduğu seçenekler için [Her Şey Dahil Paketlerimize](/her-sey-dahil-paketler) bakabilirsiniz." /></p>
          </div>
          <LeadForm source={`fiyat-listesi:${c.slug}`} defaultProgram="Dil okulu" defaultCountry={countryName} title={`${c.name} için teklif alın`} />
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function SchoolPricesCity() {
  const { city = '' } = useParams()
  const c = priceCityBySlug[city]
  return c ? <PriceListView c={c} /> : <NotFound />
}

export const MaltaPrices = () => <PriceListView c={maltaPrices} />
export const IrelandPrices = () => <PriceListView c={irelandPrices} />
