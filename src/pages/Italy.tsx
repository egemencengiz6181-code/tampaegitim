import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo, Btn, SectionHead, FaqList, CheckList, RouteCode } from '../components/ui'
import { Icon } from '../components/Icon'
import { RouteSteps } from '../components/signature'
import { PageHero, CtaBand } from '../components/layouts'
import { LeadForm } from '../components/LeadForm'
import { Markdown } from '../components/Markdown'
import { plain, Rich } from '../components/Rich'
import { parseMarkdown, plainText, wordCount } from '../lib/markdown'
import { ORG_ID, abs } from '../seo/schema'
import { formatDate } from '../data/blog'
import { universityList, universityPath, universitiesFor } from '../data/universities/list'
import { italyBase, italyHubs, italyList, italyPath, italyImatCalcPath, type ItalyMeta } from '../data/italy'
import type { ItalyArticle, ItalyKind } from '../data/italy/types'
import {
  italyFacts, italyAdvantages, italySteps, italyFeatured, italyFaqs, italyPartnerNote, italyUpdated, imatConfig, italyLinkLabels,
} from '../data/italy/hub'
import NotFound from './NotFound'

const IMG = '/img/dest/italya.jpg'
const hubOf = (kind: ItalyKind) => italyHubs.find((h) => h.kind === kind)
const itemsOf = (kind: ItalyKind) => italyList.filter((x) => x.kind === kind)
const uniName = (slug: string) => universityList.find((u) => u.country === 'italya' && u.slug === slug)

/** Site içi bir yolun okunur etiketi (ilgili sayfalar listesi için). */
function labelFor(path: string): string {
  const it = italyList.find((x) => italyPath(x) === path)
  if (it) return it.label
  const hub = italyHubs.find((h) => h.path === path)
  if (hub) return hub.title
  const u = universityList.find((x) => universityPath(x) === path)
  if (u) return u.name
  return italyLinkLabels[path] ?? path
}

function ItalyCards({ items }: { items: ItalyMeta[] }) {
  return (
    <ul className="klist">
      {items.map((x) => (
        <li key={x.slug}><Link to={italyPath(x)}><strong>{x.label}</strong>{x.summary && <span>{x.summary}</span>}<Icon name="arrow" size={18} /></Link></li>
      ))}
    </ul>
  )
}

/* ---------- /italyada-egitim ---------- */
export function ItalyHub() {
  const unis = universitiesFor('italya')
  const devlet = unis.filter((u) => u.type === 'Devlet').length
  const featured = italyFeatured.map((s) => uniName(s)).filter((u): u is NonNullable<typeof u> => !!u)
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'İtalya’da Eğitim',
    url: abs(italyBase),
    publisher: { '@id': ORG_ID },
    hasPart: [...italyHubs.map((h) => ({ '@type': 'WebPage', name: h.title, url: abs(h.path) })), { '@type': 'WebPage', name: 'İtalya üniversiteleri', url: abs('/universiteler/italya') }],
  }
  return (
    <>
      <Seo
        title="İtalya’da Eğitim 2027: Üniversite, Bölümler ve Başvuru"
        description={`İtalya’da üniversite eğitimi rehberi: ${unis.length} üniversite, bölümler, IMAT ve TOLC sınavları, DSU bursu, vize, konaklama ve adım adım başvuru süreci.`}
        path={italyBase}
        image={IMG}
        jsonLd={ld}
      />
      <PageHero
        image={IMG}
        crumbs={[{ label: 'Ülkeler', to: '/ulkeler' }, { label: 'İtalya', to: '/ulkeler/italya' }, { label: 'İtalya’da eğitim' }]}
        kicker={<RouteCode to="MXP" light />}
        title="İtalya’da Eğitim"
        lead="Asırlık devlet üniversiteleri, gelire bağlı düşük katkı payı, DSU bursları ve tamamen İngilizce bölümler. Bölüm seçiminden giriş sınavına, vizeden İtalya’daki ilk haftanıza kadar her adımı birlikte planlayalım."
        aside={
          <div className="factcard">
            <p className="factcard__h">Kısaca İtalya</p>
            <dl>{italyFacts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
          </div>
        }
      >
        <Btn href="#form" size="lg" icon="arrow">Ücretsiz değerlendirme al</Btn>
        <Btn to="/universiteler/italya" variant="light" size="lg">{unis.length} üniversiteyi incele</Btn>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead title="Neden Eğitim için İtalya?" intro="Türk öğrencilerin İtalya’yı seçmesinin başlıca nedenleri. Ayrıntılı karşılaştırma için Neden İtalya rehberimize bakın." action={{ label: 'Neden İtalya?', to: `${italyBase}/rehber/neden-italya` }} />
          <div className="advgrid">
            {italyAdvantages.map((a, i) => (
              <article key={a.title} className="advcard">
                <span className="advcard__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{a.title}</h3>
                <p><Rich text={a.text} /></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist" id="universiteler">
        <div className="container">
          <SectionHead title="İtalya Üniversiteleri" intro={`${devlet} devlet ve ${unis.length - devlet} özel kurum dahil ${unis.length} üniversite, akademi ve konservatuvar için kabul şartları, ücretler ve bölümler. Türk öğrencilerin en çok başvurduğu üniversiteler:`} action={{ label: 'Tüm İtalya üniversiteleri', to: '/universiteler/italya' }} />
          <ul className="citylist citylist--grid">
            {featured.map((u) => (
              <li key={u.slug}>
                <h3><Link to={universityPath(u)}>{u.name}</Link></h3>
                <p className="muted small">{u.city} · {u.type}</p>
                <p>{u.lead}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="İtalya’da Hangi Bölümü Okuyabilirsiniz?" intro="Tıptan mimarlığa, moda tasarımından hukuka: her bölüm için program yapısı, İngilizce seçenekler, giriş sınavı, ücretler ve Türkiye’de denklik." action={{ label: 'Tüm bölümler', to: `${italyBase}/bolumler` }} />
          <ul className="chips chips--lg">
            {itemsOf('bolum').map((x) => <li key={x.slug}><Link to={italyPath(x)}>İtalya’da {x.label.toLocaleLowerCase('tr')}</Link></li>)}
          </ul>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          <SectionHead title="7 Adımda İtalya’da Üniversite" intro="Ön görüşmeden İtalya’daki ilk haftanıza kadar süreç böyle ilerler." action={{ label: 'Başvuru süreci ayrıntıları', to: `${italyBase}/basvuru-sureci` }} />
          <RouteSteps steps={italySteps} dark />
        </div>
      </section>

      <section className="section">
        <div className="container twocol">
          <div>
            <h2 className="h2">Giriş Sınavları</h2>
            <p>İtalyan üniversitelerinin çoğu lisansa kendi testi veya ulusal bir sınavla öğrenci alır. Hangi sınavın gerektiği bölüme ve üniversiteye göre değişir.</p>
            <ItalyCards items={itemsOf('sinav')} />
            <p className="note"><Icon name="bolt" size={16} /> IMAT puanınızı hesaplamak için <Link to={italyImatCalcPath}>IMAT puan hesaplama aracımızı</Link> kullanın.</p>
          </div>
          <div>
            <h2 className="h2">İtalya’da Öğrenci Hizmetlerimiz</h2>
            <p>Başvurudan sonra da yanınızdayız: vize, belge tasdiki, oturum izni, burs, yurt ve konaklama süreçlerini birlikte yürütüyoruz.</p>
            <ItalyCards items={itemsOf('hizmet')} />
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead title="İtalya’da Eğitim Rehberi" intro="Eğitim sisteminden yaşam maliyetine, burslardan mezuniyet sonrası kariyere kadar merak edilenler." action={{ label: 'Tüm rehber yazıları', to: `${italyBase}/rehber` }} />
          <ItalyCards items={itemsOf('rehber').slice(0, 8)} />
        </div>
      </section>

      <section className="section" id="form">
        <div className="container twocol">
          <div>
            <h2 className="h2">İtalya’da Eğitim Hakkında Sık Sorulanlar</h2>
            <FaqList items={italyFaqs} />
            {italyPartnerNote && <p className="note"><Icon name="bolt" size={16} /> {italyPartnerNote}</p>}
            <p className="muted small">Son güncelleme: <time dateTime={italyUpdated}>{formatDate(italyUpdated)}</time>. Ücret ve takvimler her yıl değişir; başvuru öncesinde güncel durumu birlikte kontrol ediyoruz.</p>
          </div>
          <LeadForm source="italyada-egitim" defaultProgram="Üniversite" defaultCountry="İtalya" title="İtalya’da eğitim için bilgi alın" note="Not ortalamanıza, hedef bölümünüze ve bütçenize uygun İtalyan üniversitelerini ücretsiz değerlendirelim." />
        </div>
      </section>
      <CtaBand title="İtalya’da üniversite yolculuğunuzu birlikte planlayalım." />
    </>
  )
}

/* ---------- /italyada-egitim/<bolumler|hizmetler|sinavlar|rehber> ---------- */
const hubCopy: Record<Exclude<ItalyKind, 'genel'>, { seo: string; desc: string; lead: string }> = {
  bolum: {
    seo: 'İtalya’da Okunabilecek Bölümler: Şartlar ve Ücretler',
    desc: 'İtalya’da tıp, diş hekimliği, mühendislik, mimarlık, moda, hukuk, psikoloji ve diğer bölümler: İngilizce programlar, giriş sınavları, ücretler ve denklik.',
    lead: 'Her bölüm için İtalya’daki program yapısı, İngilizce ve İtalyanca seçenekler, giriş sınavı, yaklaşık ücretler, öne çıkan üniversiteler ve Türkiye’de denklik bilgisi.',
  },
  hizmet: {
    seo: 'İtalya’da Öğrenci Hizmetleri: Vize, Kayıt, Oturum, Burs',
    desc: 'İtalya’da üniversite kaydı, öğrenci vizesi, DoV ve tasdik, oturum izni, DSU bursu, yurt, konaklama ve karşılama: Tampa’nın İtalya öğrenci hizmetleri.',
    lead: 'Kabulden sonra başlayan bürokrasiyi tek başınıza yürütmeyin. Türkiye’deki belge hazırlığından İtalya’daki ilk haftanıza kadar her adımda yanınızdayız.',
  },
  sinav: {
    seo: 'İtalya Üniversite Giriş Sınavları: IMAT, TOLC, CEnT-S',
    desc: 'İtalya üniversite giriş sınavları: IMAT, TOLC, CEnT-S, TIL, mimarlık sınavı, Bocconi testi ve CILS/CELI. Hangi bölüm hangi sınavı ister, nasıl hazırlanılır?',
    lead: 'İtalya’da bölümünüze göre hangi sınava girmeniz gerektiğini, sınavların yapısını, puanlamasını ve takvimini bu sayfalarda bulabilirsiniz.',
  },
  rehber: {
    seo: 'İtalya’da Eğitim Rehberi: Sistem, Yaşam, Burs, Kariyer',
    desc: 'İtalya’da eğitim rehberi: yükseköğretim sistemi, notlandırma, yaşam maliyeti, öğrenciyken çalışma, burslar, sağlık sigortası ve mezuniyet sonrası kariyer.',
    lead: 'İtalya’da okumayı düşünen öğrenciler ve aileleri için eğitim sistemi, yaşam, burslar ve kariyer hakkında ayrıntılı rehber yazıları.',
  },
}

export function ItalyListHub({ kind }: { kind: Exclude<ItalyKind, 'genel'> }) {
  const hub = hubOf(kind)!
  const items = itemsOf(kind)
  const copy = hubCopy[kind]
  const groups = [...new Set(items.map((x) => x.group ?? ''))]
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: hub.title,
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(italyPath(x)), name: x.label })),
  }
  return (
    <>
      <Seo title={copy.seo} description={copy.desc} path={hub.path} image={IMG} jsonLd={ld} />
      <PageHero
        image={IMG}
        crumbs={[{ label: 'İtalya’da eğitim', to: italyBase }, { label: hub.label }]}
        kicker={<RouteCode to="MXP" light />}
        title={hub.title}
        lead={copy.lead}
      >
        <Btn href="#form" size="lg" icon="arrow">Ücretsiz değerlendirme al</Btn>
      </PageHero>
      <section className="section">
        <div className="container">
          {groups.map((g) => (
            <div key={g || 'all'} className="related">
              {g && <h2 className="h3">{g}</h2>}
              <ItalyCards items={items.filter((x) => (x.group ?? '') === g)} />
            </div>
          ))}
          {kind === 'sinav' && <p className="note"><Icon name="bolt" size={16} /> Deneme sonucunuzu görmek için <Link to={italyImatCalcPath}>IMAT puan hesaplama aracı</Link>.</p>}
        </div>
      </section>
      <section className="section section--mist" id="form">
        <div className="container twocol">
          <div>
            <h2 className="h2">İtalya’da Eğitimin Diğer Başlıkları</h2>
            <ul className="chips">
              {italyHubs.filter((h) => h.kind !== kind).map((h) => <li key={h.path}><Link to={h.path}>{h.title}</Link></li>)}
              <li><Link to={`${italyBase}/basvuru-sureci`}>İtalya üniversite başvuru süreci</Link></li>
              <li><Link to="/universiteler/italya">İtalya üniversiteleri</Link></li>
              <li><Link to="/fiyatlar/italya-universite-fiyatlari">İtalya üniversite fiyatları</Link></li>
            </ul>
          </div>
          <LeadForm source={`italyada-egitim:${kind}`} defaultProgram="Üniversite" defaultCountry="İtalya" title="İtalya için bilgi alın" />
        </div>
      </section>
      <CtaBand title="İtalya’da eğitim planınızı birlikte kuralım." />
    </>
  )
}

/* ---------- İçerik sayfası ---------- */
export function ItalyArticlePage({ path, articles }: { path: string; articles: ItalyArticle[] }) {
  const a = articles.find((x) => italyPath(x) === path)
  const blocks = useMemo(() => parseMarkdown(a?.body ?? ''), [a])
  if (!a) return <NotFound />
  const toc = blocks.flatMap((b) => (b.type === 'h2' ? [b] : []))
  const words = wordCount(plainText(blocks))
  const hub = a.kind === 'genel' ? undefined : hubOf(a.kind)
  const siblings = itemsOf(a.kind).filter((x) => x.slug !== a.slug)
  const unis = (a.unis ?? []).map(uniName).filter((u): u is NonNullable<typeof u> => !!u)
  const related = (a.related ?? []).filter((r) => r !== path)
  const crumbs = [{ label: 'İtalya’da eğitim', to: italyBase }, ...(hub ? [{ label: hub.label, to: hub.path }] : []), { label: a.title }]
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    image: [abs(IMG)],
    dateModified: a.updated,
    wordCount: words,
    inLanguage: 'tr-TR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(path) },
    author: { '@type': 'Organization', '@id': ORG_ID, name: 'Tampa Yurtdışı Eğitim', url: abs('/') },
    publisher: { '@id': ORG_ID },
  }
  const form = a.kind === 'bolum' ? 'Üniversite' : 'Üniversite'
  return (
    <>
      <Seo title={a.seoTitle} description={a.description} path={path} image={IMG} type="article" modified={a.updated} jsonLd={ld} />
      <PageHero
        image={IMG}
        crumbs={crumbs}
        kicker={<RouteCode to="MXP" light />}
        title={a.title}
        lead={a.lead}
        aside={a.facts.length > 0 ? (
          <div className="factcard">
            <p className="factcard__h">Kısaca</p>
            <dl>{a.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd><Rich text={f.value} /></dd></div>)}</dl>
          </div>
        ) : undefined}
      >
        <Btn href="#form" size="lg" icon="arrow">Ücretsiz değerlendirme al</Btn>
      </PageHero>

      <section className="container snippet" aria-labelledby="ozet-h">
        <div className="snippet__in">
          <h2 id="ozet-h" className="sr-only">{a.title}: özet</h2>
          <p><Rich text={a.summary} /></p>
        </div>
      </section>

      <div className="container detail">
        <article className="detail__main article">
          {toc.length > 2 && (
            <nav className="toc" aria-label="İçindekiler">
              <p className="toc__h">İçindekiler</p>
              <ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{plain(h.text)}</a></li>)}</ol>
            </nav>
          )}
          <div className="article__body">
            <Markdown blocks={blocks} />
          </div>
          {unis.length > 0 && (
            <aside className="relbox" aria-label="İlgili üniversiteler">
              <p className="relbox__h">Bu sayfada geçen İtalyan üniversiteleri</p>
              <ul className="chips">{unis.map((u) => <li key={u.slug}><Link to={universityPath(u)}>{u.name}</Link></li>)}</ul>
            </aside>
          )}
          {a.faqs.length > 0 && (
            <section className="article__faq" aria-labelledby="sss">
              <h2 id="sss">Sık Sorulan Sorular</h2>
              <FaqList items={a.faqs} />
            </section>
          )}
          {related.length > 0 && (
            <aside className="relbox" aria-label="İlgili sayfalar">
              <p className="relbox__h">İlgili sayfalar</p>
              <ul className="chips">{related.map((r) => <li key={r}><Link to={r}>{labelFor(r)}</Link></li>)}</ul>
            </aside>
          )}
          <div className="authorbox">
            <img src="/img/brand/emblem.png" alt="" width="56" height="66" loading="lazy" />
            <div>
              <strong><Link to="/ekibimiz">Tampa Yurtdışı Eğitim</Link></strong>
              <p>İzmir ve Aydın ofislerimizden İtalya’daki üniversitelere başvuru, vize ve yerleşme süreçlerinde öğrencilere rehberlik ediyoruz.</p>
              <p className="muted small">Son güncelleme: <time dateTime={a.updated}>{formatDate(a.updated)}</time>. Kurallar ve ücretler değişebilir; başvuru öncesinde güncel durumu birlikte kontrol ediyoruz.</p>
            </div>
          </div>
        </article>
        <aside className="detail__side" id="form">
          <div className="sticky">
            <LeadForm variant="compact" source={`italya:${a.kind}:${a.slug}`} defaultProgram={form} defaultCountry="İtalya" title="İtalya için ücretsiz bilgi alın" note="Hedef bölümünüze, not ortalamanıza ve bütçenize göre seçeneklerinizi değerlendirelim." />
          </div>
        </aside>
      </div>

      {siblings.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <SectionHead title={hub ? hub.title : 'İtalya’da Eğitim'} action={hub ? { label: `Tüm ${hub.label.toLocaleLowerCase('tr')}`, to: hub.path } : { label: 'İtalya’da eğitim', to: italyBase }} />
            <ul className="chips">{siblings.map((x) => <li key={x.slug}><Link to={italyPath(x)}>{x.label}</Link></li>)}</ul>
          </div>
        </section>
      )}
      <CtaBand title="İtalya’da eğitim planınızı birlikte kuralım." />
    </>
  )
}

/* ---------- /italyada-egitim/sinavlar/imat-puan-hesaplama ---------- */
export function ImatCalculatorPage() {
  const { sections, correct: pc, wrong: pw, blank: pb, minutes, title } = imatConfig
  const total = sections.reduce((s, x) => s + x.questions, 0)
  const [vals, setVals] = useState(() => sections.map(() => ({ c: '', w: '' })))
  const rows = sections.map((s, i) => {
    const c = Math.max(0, Math.min(s.questions, Number(vals[i].c) || 0))
    const w = Math.max(0, Math.min(s.questions - c, Number(vals[i].w) || 0))
    return { ...s, c, w, b: s.questions - c - w, score: c * pc + w * pw }
  })
  const sum = rows.reduce((s, r) => s + r.score, 0)
  const tc = rows.reduce((s, r) => s + r.c, 0)
  const tw = rows.reduce((s, r) => s + r.w, 0)
  const set = (i: number, k: 'c' | 'w', v: string) => setVals((p) => p.map((x, j) => (j === i ? { ...x, [k]: v.replace(/[^0-9]/g, '').slice(0, 2) } : x)))
  const fmt = (n: number) => n.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const path = italyImatCalcPath
  const faqs = [
    { q: 'IMAT puanı nasıl hesaplanır?', a: `Her doğru cevap ${fmt(pc)} puan, her yanlış cevap ${fmt(pw)} puan, boş bırakılan soru ${pb} puandır. ${total} sorunun tamamı doğru cevaplanırsa en yüksek puan ${fmt(total * pc)} olur.` },
    { q: 'IMAT’ta boş bırakmak mı, tahmin etmek mi daha iyi?', a: `Yanlış cevap ${fmt(pw)} puan götürdüğü için hiçbir fikriniz yoksa boş bırakmak mantıklıdır. İki şıkka kadar eleyebildiyseniz tahmin etmenin beklenen değeri pozitife döner.` },
    { q: 'Eşit puan alan adaylar nasıl sıralanır?', a: 'IMAT 2026 kararnamesine göre eşitlikte sırasıyla biyoloji, kimya, fizik-matematik, mantık ve okuma-genel bilgi bölümlerindeki puanlara bakılır; yine eşitlik varsa daha genç aday öne geçer. Kural her yılın kararnamesinde teyit edilir; ayrıntılar IMAT sayfamızda.' },
    { q: 'Bu hesaplama resmi sonuç yerine geçer mi?', a: 'Hayır. Araç, resmi puanlama kuralını uygulayarak deneme sınavlarınızı değerlendirmeniz için hazırlanmıştır. Resmi sonuç ve sıralama Universitaly üzerinden açıklanır.' },
  ]
  const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'IMAT puan hesaplama', applicationCategory: 'EducationalApplication', operatingSystem: 'Web', url: abs(path), offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }, publisher: { '@id': ORG_ID } }
  return (
    <>
      <Seo title="IMAT Puan Hesaplama: Doğru, Yanlış, Net Hesabı" description={`IMAT puan hesaplama aracı: bölüm bölüm doğru ve yanlış sayınızı girin, ${fmt(pc)} / ${fmt(pw)} kuralıyla IMAT puanınızı ve netinizi anında hesaplayın.`} path={path} image={IMG} jsonLd={ld} />
      <PageHero
        image={IMG}
        crumbs={[{ label: 'İtalya’da eğitim', to: italyBase }, { label: 'Sınavlar', to: `${italyBase}/sinavlar` }, { label: 'IMAT puan hesaplama' }]}
        kicker={<RouteCode to="MXP" light />}
        title="IMAT Puan Hesaplama"
        lead={`${title}: ${total} soru, ${minutes} dakika. Deneme sınavınızdaki doğru ve yanlış sayılarını bölüm bölüm girin, puanınız anında hesaplansın.`}
      />
      <section className="section">
        <div className="container twocol">
          <div>
            <h2 className="h2">Puanınızı Hesaplayın</h2>
            <div className="tablewrap">
              <table className="ctable imatcalc">
                <thead><tr><th scope="col">Bölüm</th><th scope="col">Soru</th><th scope="col">Doğru</th><th scope="col">Yanlış</th><th scope="col">Boş</th><th scope="col">Puan</th></tr></thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={r.name}>
                      <th scope="row">{r.name}</th>
                      <td>{r.questions}</td>
                      <td><input type="text" inputMode="numeric" aria-label={`${r.name} doğru sayısı`} value={vals[i].c} onChange={(e) => set(i, 'c', e.target.value)} placeholder="0" /></td>
                      <td><input type="text" inputMode="numeric" aria-label={`${r.name} yanlış sayısı`} value={vals[i].w} onChange={(e) => set(i, 'w', e.target.value)} placeholder="0" /></td>
                      <td>{r.b}</td>
                      <td><strong>{fmt(r.score)}</strong></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot><tr><th scope="row">Toplam</th><td>{total}</td><td>{tc}</td><td>{tw}</td><td>{total - tc - tw}</td><td><strong>{fmt(sum)}</strong> / {fmt(total * pc)}</td></tr></tfoot>
              </table>
            </div>
            <p className="imatcalc__total" aria-live="polite">IMAT puanınız: <strong>{fmt(sum)}</strong></p>
            <Btn variant="light" onClick={() => setVals(sections.map(() => ({ c: '', w: '' })))}>Sıfırla</Btn>
          </div>
          <div>
            <h2 className="h2">Puanlama Kuralı</h2>
            <CheckList items={[`Doğru cevap: +${fmt(pc)} puan`, `Yanlış cevap: ${fmt(pw)} puan`, `Boş bırakılan soru: ${pb} puan`, `En yüksek puan: ${fmt(total * pc)}`, `Süre: ${minutes} dakika`]} />
            <p>Bir bölümde girdiğiniz doğru ve yanlış toplamı soru sayısını aşamaz; fazla değerler otomatik olarak düzeltilir. Sınavın yapısı, kontenjanlar ve hazırlık stratejisi için <Link to={`${italyBase}/sinavlar/imat`}>IMAT rehberimize</Link>, bölüm hakkında bilgi için <Link to={`${italyBase}/bolumler/tip`}>İtalya’da tıp eğitimi</Link> sayfamıza bakın.</p>
          </div>
        </div>
      </section>
      <section className="section section--mist" id="form">
        <div className="container twocol">
          <div>
            <h2 className="h2">Sık Sorulan Sorular</h2>
            <FaqList items={faqs} />
          </div>
          <LeadForm source="imat-puan-hesaplama" defaultProgram="Üniversite" defaultCountry="İtalya" title="IMAT ve İtalya’da tıp için bilgi alın" note="Deneme puanınıza göre hangi üniversitelerin gerçekçi olduğunu birlikte değerlendirelim." />
        </div>
      </section>
      <CtaBand title="İtalya’da tıp hedefinizi birlikte planlayalım." />
    </>
  )
}
