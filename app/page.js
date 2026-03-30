import { client } from '../sanity/client'
import { galleryGridQuery, galleryStripQuery, siteSettingsQuery } from '../sanity/queries'
import GalleryGrid from '../components/GalleryGrid'
import GalStrip from '../components/GalStrip'
import RefExpand from '../components/RefExpand'
import HamburgerNav from '../components/HamburgerNav'
import ScrollReveal from '../components/ScrollReveal'
import ContactForm from '../components/ContactForm'

export const revalidate = 60

async function getData() {
  const [gridImages, stripImages, settings] = await Promise.all([
    client.fetch(galleryGridQuery),
    client.fetch(galleryStripQuery),
    client.fetch(siteSettingsQuery),
  ])
  return { gridImages, stripImages, settings }
}

export default async function Home() {
  const { gridImages, stripImages, settings } = await getData()

  const phone = settings?.phone || '+420 777 000 000'
  const email = settings?.email || 'info@stavby-rekonstrukce.cz'
  const address = settings?.address || 'Praha & Středočeský kraj\nOkolí do 60 km'

  return (
    <>
      <HamburgerNav />
      <ScrollReveal />

      {/* ═══ HEADER ═══ */}
      <header>
        <div className="grid">
          <a className="header-brand" href="#">
            Stavby &amp; Rekonstrukce
            <span>Na klíč i hrubé stavby</span>
          </a>
          <ul className="header-nav">
            <li><a href="#sluzby">Služby</a></li>
            <li><a href="#reference">Reference</a></li>
            <li><a href="#postup">Postup</a></li>
            <li><a href="#kontakt">Nezávazná poptávka</a></li>
          </ul>
          <button className="header-burger" id="burger" aria-label="Menu" aria-expanded="false">
            <span></span><span></span>
          </button>
        </div>
        <div className="header-mobile-nav" id="mobile-nav">
          <a href="#sluzby">Služby</a>
          <a href="#reference">Reference</a>
          <a href="#postup">Postup</a>
          <a href="#kontakt">Nezávazná poptávka</a>
        </div>
      </header>

      {/* ═══ HERO ═══ */}
      <section id="hero">
        <div className="hero-bg"></div>
        <div className="hero-grain"></div>
        <span className="hero-deco" aria-hidden="true">S</span>
        <div className="hero-content grid">
          <p className="hero-eyebrow">Rekonstrukce · Výstavba · Dřevostavby</p>
          <h1 className="hero-title">
            Rekonstrukce bytů<br /><em>a domů</em><br />na klíč.
          </h1>
          <div className="hero-right">
            <p className="hero-sub">
              Stavba rodinných domů,<br />
              dřevostaveb a hrubých staveb<br />
              se střechou.
            </p>
            <div className="hero-cta">
              <a href="#kontakt" className="btn btn-dark">Nezávazná poptávka</a>
              <a href="#sluzby" className="btn btn-outline">Naše služby</a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ STATS STRIP ═══ */}
      <div id="stats">
        <div className="grid">
          <div className="stat-cell" data-reveal>
            <div className="stat-cell-number">15+</div>
            <div className="stat-cell-label">Let zkušeností</div>
          </div>
          <div className="stat-cell" data-reveal data-reveal-delay="1">
            <div className="stat-cell-number">200+</div>
            <div className="stat-cell-label">Dokončených projektů</div>
          </div>
          <div className="stat-cell" data-reveal data-reveal-delay="2">
            <div className="stat-cell-number">100%</div>
            <div className="stat-cell-label">Spokojených klientů</div>
          </div>
          <div className="stat-cell" data-reveal data-reveal-delay="3">
            <div className="stat-cell-number">24h</div>
            <div className="stat-cell-label">Cenová nabídka</div>
          </div>
        </div>
      </div>

      {/* ═══ ABOUT ═══ */}
      <section id="about">
        <div className="grid">
          <span className="about-label" data-reveal>O nás</span>
          <div className="about-preamble" data-reveal data-reveal-delay="1">
            <p>
              Provádíme rekonstrukce bytů a domů, stavby rodinných domů na klíč i dřevostavby.
              Pracujeme poctivě, s důrazem na kvalitu materiálů a dodržení sjednaných termínů.
            </p>
            <p>
              Každý projekt je pro nás individuální — nasloucháme vašim potřebám a navrhujeme
              řešení přímo na míru.
            </p>
          </div>
          <div className="about-trust" data-reveal data-reveal-delay="2">
            <div className="trust-item">
              <span className="trust-check">✔ Ověřeno</span>
              <h3 className="trust-title">Kvalitní materiály</h3>
              <p className="trust-body">Používáme pouze osvědčené materiály od prověřených dodavatelů. Žádné zkratky.</p>
            </div>
            <div className="trust-item">
              <span className="trust-check">✔ Garantováno</span>
              <h3 className="trust-title">Dodržování termínů</h3>
              <p className="trust-body">Termíny jsou pro nás závazek, ne orientační odhad. Plánujeme s rezervou a výsledek dodáváme včas.</p>
            </div>
            <div className="trust-item">
              <span className="trust-check">✔ Vždy</span>
              <h3 className="trust-title">Individuální přístup</h3>
              <p className="trust-body">Každý projekt konzultujeme osobně. Od prvního setkání až po předání klíčů jsme vám k dispozici.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section id="sluzby">
        <div className="section-header" data-reveal>
          <hr className="rule" />
          <div className="section-title-row">
            <h2 className="section-title">Služby</h2>
            <span className="section-count">03 kategorie</span>
          </div>
        </div>
        <div className="services-stack">
          <div className="svc-cat" data-level="2" data-reveal>
            <span className="svc-cat-num">01</span>
            <div>
              <h3 className="svc-cat-name">
                Rekonstrukce
                <em>Bytů &amp; rodinných domů</em>
              </h3>
            </div>
            <div className="svc-items">
              <span className="svc-chip">Rekonstrukce bytů</span>
              <span className="svc-chip">Rodinné domy</span>
              <span className="svc-chip">Kompletní rekonstrukce</span>
              <span className="svc-chip">Částečná rekonstrukce</span>
              <span className="svc-chip">Koupelny &amp; kuchyně</span>
              <span className="svc-chip">Podlahy &amp; obklady</span>
            </div>
            <p className="svc-desc">
              Provedeme kompletní i částečnou rekonstrukci vašeho bytu nebo domu.
              Od bourání příček přes nové rozvody až po finální povrchové úpravy — vše pod jednou střechou.
            </p>
            <a href="#" className="svc-link" aria-label="Více o rekonstrukcích">
              Více <span className="svc-link-arrow">↗</span>
            </a>
          </div>

          <div className="svc-cat" data-level="2" data-reveal data-reveal-delay="1">
            <span className="svc-cat-num">02</span>
            <div>
              <h3 className="svc-cat-name">
                Výstavba domů
                <em>Na klíč &amp; dřevostavby</em>
              </h3>
            </div>
            <div className="svc-items">
              <span className="svc-chip">Rodinné domy na klíč</span>
              <span className="svc-chip">Dřevostavby</span>
              <span className="svc-chip">Projekt &amp; realizace</span>
              <span className="svc-chip">Nízkoenergetické domy</span>
              <span className="svc-chip">Pasivní domy</span>
            </div>
            <p className="svc-desc">
              Postavíme váš rodinný dům nebo dřevostavbu od základů po klíče.
              Zastřešíme projekt, koordinaci řemesel i finální předání — vy se staráte jen o stěhování.
            </p>
            <a href="#" className="svc-link" aria-label="Více o výstavbě">
              Více <span className="svc-link-arrow">↗</span>
            </a>
          </div>

          <div className="svc-cat" data-level="2" data-reveal data-reveal-delay="2">
            <span className="svc-cat-num">03</span>
            <div>
              <h3 className="svc-cat-name">
                Hrubé stavby
                <em>Základy, konstrukce &amp; střecha</em>
              </h3>
            </div>
            <div className="svc-items">
              <span className="svc-chip">Základy &amp; spodní stavba</span>
              <span className="svc-chip">Nosné konstrukce</span>
              <span className="svc-chip">Zdění &amp; betony</span>
              <span className="svc-chip">Střešní konstrukce</span>
              <span className="svc-chip">Střešní krytiny</span>
              <span className="svc-chip">Zateplení střechy</span>
            </div>
            <p className="svc-desc">
              Provedeme hrubou stavbu připravenou pro další práce. Základy, nosné stěny, stropy
              a kompletní zastřešení — vše s důrazem na statiku a trvanlivost.
            </p>
            <a href="#" className="svc-link" aria-label="Více o hrubých stavbách">
              Více <span className="svc-link-arrow">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ═══ PULL QUOTE ═══ */}
      <section id="pull-quote">
        <span className="pq-deco" aria-hidden="true">K</span>
        <div className="grid">
          <span className="pq-label">Naše filozofie</span>
          <blockquote className="pq-text">
            Stavíme domy, <em>ve kterých</em><br />
            se žije, ne jen bydlí.
          </blockquote>
        </div>
      </section>

      {/* ═══ GALLERY / REFERENCE ═══ */}
      <section id="reference">
        <div className="section-header" data-reveal>
          <hr className="rule" />
          <div className="section-title-row">
            <h2 className="section-title">Reference</h2>
            <span className="section-count">Ukázky projektů</span>
          </div>
        </div>

        <RefExpand />

        <GalStrip images={stripImages} />

        <div className="section-header" data-reveal style={{ marginTop: 'var(--vflow-small)' }}>
          <hr className="rule" />
          <div className="section-title-row">
            <h2 className="section-title">Galerie projektů</h2>
            <span className="section-count">Ukázky prací</span>
          </div>
        </div>
        <GalleryGrid images={gridImages} />
      </section>

      {/* ═══ PROCESS ═══ */}
      <section id="postup">
        <div className="section-header" data-reveal>
          <hr className="rule" />
          <div className="section-title-row">
            <h2 className="section-title">Jak spolupracujeme</h2>
            <span className="section-count">04 kroky</span>
          </div>
        </div>
        <div className="process-list">
          <div className="process-row" data-reveal>
            <span className="process-n">01</span>
            <span className="process-name">Nezávazná konzultace</span>
            <span className="process-desc">
              Sejdeme se na místě, prohlédneme situaci a prodiskutujeme vaše představy bez jakýchkoli závazků.
              Konzultace je zdarma.
            </span>
            <span className="process-tag">Zdarma</span>
          </div>
          <div className="process-row" data-reveal data-reveal-delay="1">
            <span className="process-n">02</span>
            <span className="process-name">Cenová nabídka</span>
            <span className="process-desc">
              Do 24 hodin obdržíte přesnou, itemizovanou cenovou nabídku s termínem realizace.
              Bez skrytých položek.
            </span>
            <span className="process-tag">Do 24 h</span>
          </div>
          <div className="process-row" data-reveal data-reveal-delay="2">
            <span className="process-n">03</span>
            <span className="process-name">Realizace</span>
            <span className="process-desc">
              Práce zahájíme v dohodnutý termín. Průběh pravidelně reportujeme — víte vždy,
              v jaké fázi se projekt nachází.
            </span>
            <span className="process-tag">Dle plánu</span>
          </div>
          <div className="process-row" data-reveal data-reveal-delay="3">
            <span className="process-n">04</span>
            <span className="process-name">Předání &amp; záruka</span>
            <span className="process-desc">
              Projekt předáme řádně, s kompletní dokumentací a písemnou zárukou na provedené práce.
            </span>
            <span className="process-tag">Záruka 5 let</span>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="kontakt">
        <div className="kontakt-inner">
          <div className="kontakt-top" data-reveal>
            <h2 className="kontakt-headline">
              Získejte<br /><em>nezávaznou</em><br />nabídku.
            </h2>
            <p className="kontakt-cta-text">
              Ozveme se do 24 hodin.<br />Konzultace na místě<br />je zdarma.
            </p>
          </div>
          <div className="kontakt-body">
            <ContactForm />

            <div className="kontakt-details" data-reveal data-reveal-delay="2">
              <div className="detail-row">
                <span className="detail-label">Telefon</span>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="detail-value">{phone}</a>
              </div>
              <div className="detail-row">
                <span className="detail-label">E-mail</span>
                <a href={`mailto:${email}`} className="detail-value">{email}</a>
              </div>
              <div className="detail-row">
                <span className="detail-label">Oblast působení</span>
                <span className="detail-value" style={{ whiteSpace: 'pre-line' }}>{address}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Dostupnost</span>
                <span className="detail-value">Pondělí – Pátek<br />7:00 – 18:00</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">IČO</span>
                <span className="detail-value">00 000 000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer>
        <div className="grid">
          <div className="footer-brand" data-reveal>
            <p className="footer-brand-name">Stavby &amp;<br />Rekonstrukce</p>
            <p className="footer-brand-desc">
              Rekonstrukce bytů a domů, výstavba rodinných domů a dřevostaveb na klíč. Praha a okolí.
            </p>
          </div>

          <div className="footer-regions" data-reveal>
            <p className="footer-col-label">Působíme v</p>
            <ul className="footer-regions-list">
              <li>Praha</li>
              <li>Středočeský kraj</li>
              <li>Okolí do 60 km</li>
            </ul>
          </div>

          <div className="footer-nav-col" data-reveal>
            <p className="footer-col-label">Navigace</p>
            <ul className="footer-nav-list">
              <li><a href="#sluzby">Služby</a></li>
              <li><a href="#reference">Reference</a></li>
              <li><a href="#postup">Jak pracujeme</a></li>
              <li><a href="#kontakt">Kontakt</a></li>
            </ul>
          </div>

          <div className="footer-cta-col" data-reveal>
            <a href="#kontakt" className="btn" style={{ whiteSpace: 'nowrap' }}>Nezávazná poptávka</a>
          </div>

          <div className="footer-logo-bar">
            <span className="footer-wordmark">Stavby.</span>
            <div className="footer-legal">
              <p>© 2025 Stavby &amp; Rekonstrukce</p>
              <p>Všechna práva vyhrazena</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
