import { useState } from 'react'
import { siteContent, type DesktopIconItem } from './content/siteContent'

type ViewMode = 'desktop' | 'website'

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('desktop')
  const [activeTab, setActiveTab] = useState(siteContent.featureTabs[0].id)
  const [operatorCards, setOperatorCards] = useState(siteContent.operators.cards)
  const [bannerClosed, setBannerClosed] = useState(false)

  const activeFeature =
    siteContent.featureTabs.find((tab) => tab.id === activeTab) ?? siteContent.featureTabs[0]

  const leftRailItems: Array<DesktopIconItem & { onClick?: () => void }> = [
    ...siteContent.desktopIcons.left,
    {
      label: viewMode === 'desktop' ? 'Switch to website mode' : 'Switch to desktop mode',
      href: '#top',
      icon: siteContent.desktopIcons.switchIcon,
      onClick: () => setViewMode((mode) => (mode === 'desktop' ? 'website' : 'desktop')),
    },
  ]

  return (
    <div className={`site-shell site-shell--${viewMode}`}>
      <Taskbar />

      <div className="desktop-decoration" aria-hidden="true">
        <img src={siteContent.art.garden} alt="" />
      </div>

      {viewMode === 'desktop' && <DesktopRail position="left" items={leftRailItems} />}
      {viewMode === 'desktop' && <DesktopRail position="right" items={siteContent.desktopIcons.right} />}

      <main className="reader-window" id="top">
        <WindowChrome />

        <div className="reader-body">
          <section className="hero-section section" id="demo">
            <div className="hero-section__copy">
              <p className="eyebrow">{siteContent.hero.eyebrow}</p>

              <div className="hero-section__wordmark">
                <LogoMark />
                <span>{siteContent.brand.name}</span>
              </div>

              <h1>{siteContent.hero.headline}</h1>
              <p className="hero-section__subheadline">{siteContent.hero.subheadline}</p>
              <p className="hero-section__body">{siteContent.hero.body}</p>

              <div className="hero-section__actions">
                <a className="button-link button-link--primary" href={siteContent.hero.primaryCta.href}>
                  {siteContent.hero.primaryCta.label}
                </a>
                <a className="button-link button-link--secondary" href={siteContent.hero.secondaryCta.href}>
                  {siteContent.hero.secondaryCta.label}
                </a>
              </div>

              <div className="hero-section__utility-links">
                {siteContent.hero.utilityLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isExternalLink(link) ? '_blank' : undefined}
                    rel={isExternalLink(link) ? 'noreferrer' : undefined}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <p className="hero-section__trust">{siteContent.hero.trustNote}</p>
            </div>

            <div className="hero-section__media">
              <img src={siteContent.hero.image} alt="Operator at a desk" />
            </div>
          </section>

          <section className="section install-section" id="install">
            <div className="section-heading">
              <p className="eyebrow">{siteContent.install.eyebrow}</p>
              <h2>{siteContent.install.heading}</h2>
              <p>{siteContent.install.body}</p>
            </div>

            <div className="install-panel">
              <div>
                <p className="install-panel__label">Paste into your terminal</p>
                <code>{siteContent.install.command}</code>
              </div>
              <div>
                <p className="install-panel__label">Prefer npm?</p>
                <code>{siteContent.install.secondaryCommand}</code>
              </div>
              <p className="install-panel__note">{siteContent.install.note}</p>
            </div>
          </section>

          <section className="section section--feature" id="product-os">
            <div className="feature-tabs">
              <div className="feature-tabs__nav" role="tablist" aria-label="Starter kit tabs">
                {siteContent.featureTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={tab.id === activeTab}
                    className={`feature-tabs__tab${tab.id === activeTab ? ' feature-tabs__tab--active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="feature-panel">
                <div className="feature-panel__intro">
                  <h2>{activeFeature.title}</h2>
                  <div className="feature-panel__lede">
                    <p>{activeFeature.bodyLeft}</p>
                    <p>{activeFeature.bodyRight}</p>
                  </div>
                </div>

                <div className="feature-panel__content">
                  <ul className="feature-list" aria-label="Left feature list">
                    {activeFeature.leftLinks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="feature-prompt">
                    <LogoMark />
                    <h3>Hello, operator!</h3>
                    <div className="feature-prompt__input">{activeFeature.promptPlaceholder}</div>
                    <div className="feature-prompt__mode">/ for commands</div>
                    <div className="feature-prompt__chips">
                      {activeFeature.chips.map((chip) => (
                        <span key={chip}>{chip}</span>
                      ))}
                    </div>
                  </div>

                  <ul className="feature-list feature-list--right" aria-label="Right feature list">
                    {activeFeature.rightLinks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="operators">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">Operators</p>
                <h2>{siteContent.operators.heading}</h2>
                <p>{siteContent.operators.body}</p>
              </div>
              <button
                type="button"
                className="button-link button-link--ghost"
                onClick={() => setOperatorCards((cards) => shuffleList(cards))}
              >
                Shuffle operators
              </button>
            </div>

            <div className="operator-grid">
              {operatorCards.map((card) => (
                <article key={`${card.fileLabel}-${card.title}`} className="operator-card">
                  <p className="operator-card__file">{card.fileLabel}</p>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <span>{card.note}</span>
                </article>
              ))}
            </div>

            <p className="section-note">{siteContent.operators.placeholder}</p>
          </section>

          <section className="section section--split-content">
            <div className="art-card">
              <img src={siteContent.stack.image} alt="Starter kit illustration" />
            </div>

            <div className="copy-card">
              <p className="eyebrow">{siteContent.stack.eyebrow}</p>
              <h2>{siteContent.stack.heading}</h2>
              <p>{siteContent.stack.body}</p>

              <ul className="bullet-list">
                {siteContent.stack.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a className="file-link" href="#reading">
                {siteContent.stack.footnote}
              </a>
            </div>
          </section>

          <section className="section pricing-section" id="pricing">
            <div className="section-heading">
              <p className="eyebrow">Pricing</p>
              <h2>{siteContent.pricing.heading}</h2>
              <p>{siteContent.pricing.body}</p>
            </div>

            <div className="pricing-section__grid">
              <div className="pricing-table">
                <div className="pricing-table__header">
                  <span>Product</span>
                  <span>Entry point</span>
                  <span>Pricing</span>
                </div>

                {siteContent.pricing.rows.map((row) => (
                  <div key={row.label} className="pricing-table__row">
                    <span>
                      <strong>{row.index}</strong>
                      <em>{row.label}</em>
                    </span>
                    <span>{row.freeTier}</span>
                    <span>{row.pricing}</span>
                  </div>
                ))}
              </div>

              <div className="art-card art-card--compact">
                <img src={siteContent.pricing.image} alt="Pricing illustration" />
              </div>
            </div>
          </section>

          <section className="section section--split-content">
            <div className="art-card art-card--wide">
              <img src={siteContent.builder.image} alt="Builder illustration" />
            </div>

            <div className="copy-card">
              <p className="eyebrow">Claude Code</p>
              <h2>{siteContent.builder.heading}</h2>
              <p>{siteContent.builder.body}</p>
              <p>{siteContent.builder.note}</p>

              <div className="builder-panel">
                <div className="builder-panel__prompt">{siteContent.builder.promptPreview}</div>
                <div className="feature-prompt__chips feature-prompt__chips--inline">
                  {siteContent.builder.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="why">
            <div className="section-heading">
              <p className="eyebrow">Why Dogfooding</p>
              <h2>{siteContent.why.heading}</h2>
              <p>{siteContent.why.body}</p>
            </div>

            <div className="why-grid">
              {siteContent.why.points.map((point) => (
                <article key={point} className="why-card">
                  <p>{point}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="reading">
            <div className="section-heading">
              <p className="eyebrow">Bedtime reading</p>
              <h2>{siteContent.reading.heading}</h2>
              <p>{siteContent.reading.body}</p>
            </div>

            <div className="reading-links">
              {siteContent.reading.links.map((link) => (
                <a
                  key={link.label}
                  className="reading-link"
                  href={link.href}
                  target={isExternalLink(link) ? '_blank' : undefined}
                  rel={isExternalLink(link) ? 'noreferrer' : undefined}
                >
                  <span>{link.label}</span>
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </section>

          <section className="section cta-section" id="cta">
            <div className="cta-card">
              <div className="cta-card__media">
                <img src={siteContent.cta.image} alt="Starter kit prompt illustration" />
              </div>

              <div className="cta-card__content">
                <p className="eyebrow">Shameless CTA</p>
                <h2>{siteContent.cta.heading}</h2>
                <p>{siteContent.cta.body}</p>

                <ul className="bullet-list bullet-list--compact">
                  {siteContent.cta.options.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="cta-card__price">
                  <span>{siteContent.cta.priceLabel}</span>
                  <strong>{siteContent.cta.priceValue}</strong>
                  <p>{siteContent.cta.priceDetail}</p>
                </div>

                <div className="hero-section__actions">
                  <a
                    className="button-link button-link--primary"
                    href={siteContent.cta.primaryCta.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {siteContent.cta.primaryCta.label}
                  </a>
                  <a className="button-link button-link--secondary" href={siteContent.cta.secondaryCta.href}>
                    {siteContent.cta.secondaryCta.label}
                  </a>
                </div>

                <p className="section-note">{siteContent.cta.footnote}</p>
              </div>
            </div>
          </section>

          <footer className="footer" id="footer">
            <div className="footer__brand">
              <LogoMark />
              <div>
                <h2>{siteContent.brand.name}</h2>
                <p>{siteContent.brand.taglineLong}</p>
              </div>
            </div>

            <div className="footer__columns">
              {siteContent.footer.columns.map((column) => (
                <div key={column.heading} className="footer__column">
                  <p className="footer__heading">{column.heading}</p>
                  <div className="footer__links">
                    {column.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={isExternalLink(link) ? '_blank' : undefined}
                        rel={isExternalLink(link) ? 'noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="footer__legal">
              {siteContent.footer.legal.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <p className="footer__copyright">{siteContent.footer.copyright}</p>
          </footer>
        </div>
      </main>

      <div className="mobile-rail" aria-label="Quick links">
        {siteContent.desktopIcons.left.slice(0, 4).map((item) => (
          <a key={item.label} href={item.href} className="mobile-rail__item">
            <img src={item.icon} alt="" />
            <span>{item.label}</span>
          </a>
        ))}
      </div>

      {!bannerClosed && <CookieBanner onClose={() => setBannerClosed(true)} />}
    </div>
  )
}

function Taskbar() {
  return (
    <header className="taskbar">
      <a className="taskbar__brand" href="#top">
        <LogoMark compact />
        <span>{siteContent.brand.name}</span>
      </a>

      <nav className="taskbar__nav" aria-label="Primary">
        {siteContent.taskbar.links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="taskbar__actions">
        <a className="taskbar__cta" href="#cta">
          {siteContent.taskbar.ctaLabel}
        </a>
        <span className="taskbar__icon">
          <SearchIcon />
        </span>
        <span className="taskbar__icon">
          <BubbleIcon />
        </span>
        <span className="taskbar__count">1</span>
        <span className="taskbar__icon">
          <UserIcon />
        </span>
      </div>
    </header>
  )
}

function DesktopRail({
  items,
  position,
}: {
  items: readonly (DesktopIconItem & { onClick?: () => void })[]
  position: 'left' | 'right'
}) {
  return (
    <aside className={`desktop-rail desktop-rail--${position}`}>
      {items.map((item) =>
        item.onClick ? (
          <button key={item.label} type="button" className="desktop-icon" onClick={item.onClick}>
            <span className="desktop-icon__frame">
              <img src={item.icon} alt="" />
            </span>
            <span className="desktop-icon__label">{item.label}</span>
          </button>
        ) : (
          <a
            key={item.label}
            className="desktop-icon"
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
          >
            <span className="desktop-icon__frame">
              <img src={item.icon} alt="" />
            </span>
            <span className="desktop-icon__label">{item.label}</span>
          </a>
        ),
      )}
    </aside>
  )
}

function WindowChrome() {
  return (
    <>
      <div className="window-header">
        <div className="window-header__file">
          <img src={siteContent.desktopIcons.left[0].icon} alt="" />
          <span>{siteContent.window.title}</span>
        </div>
        <div className="window-header__title">{siteContent.window.title}</div>
        <div className="window-header__controls" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="window-toolbar">
        <div className="window-toolbar__group">
          <button type="button" aria-label="Back">
            ↺
          </button>
          <button type="button" aria-label="Forward">
            ↻
          </button>
          <button type="button" aria-label="Zoom">
            Zoom
          </button>
        </div>

        <div className="window-toolbar__group">
          <button type="button">B</button>
          <button type="button">
            <em>I</em>
          </button>
          <button type="button">
            <u>U</u>
          </button>
          <button type="button">Font</button>
        </div>

        <div className="window-toolbar__group window-toolbar__group--end">
          <button type="button" aria-label="Search">
            <SearchIcon />
          </button>
          <button type="button" aria-label="Settings">
            <GearIcon />
          </button>
          <a className="button-link button-link--toolbar" href="#cta">
            {siteContent.window.toolbarCta}
          </a>
        </div>
      </div>
    </>
  )
}

function CookieBanner({ onClose }: { onClose: () => void }) {
  return (
    <aside className="cookie-banner">
      <button type="button" className="cookie-banner__close" onClick={onClose} aria-label="Close banner">
        ×
      </button>
      <p className="cookie-banner__title">Required local-first banner</p>
      <p>
        TryDogfooding does not run your workflows on our servers. Your data stays on your machine, and telemetry is
        opt-in.
      </p>
      <p>That is the whole point of the starter kit, so we figured the banner should say it plainly.</p>
      <div className="cookie-banner__mark">
        <LogoMark compact />
      </div>
    </aside>
  )
}

function LogoMark({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      className={`logo-mark${compact ? ' logo-mark--compact' : ''}`}
      viewBox="0 0 88 88"
      aria-hidden="true"
      fill="none"
    >
      <rect x="8" y="8" width="72" height="72" rx="20" />
      <path d="M22 46H38L48 30L66 58" />
      <circle cx="24" cy="46" r="5" />
      <circle cx="48" cy="30" r="5" />
      <circle cx="66" cy="58" r="5" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8H13" />
      <path d="M8 3L13 8L8 13" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.2 10.2L14 14" />
    </svg>
  )
}

function BubbleIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 3.5H13V10.5H8.5L5.5 13V10.5H3Z" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="5.5" r="2.5" />
      <path d="M3.5 13C4.2 10.8 5.8 9.8 8 9.8C10.2 9.8 11.8 10.8 12.5 13" />
    </svg>
  )
}

function GearIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="2.4" />
      <path d="M8 1.8V3.1" />
      <path d="M8 12.9V14.2" />
      <path d="M1.8 8H3.1" />
      <path d="M12.9 8H14.2" />
      <path d="M3.3 3.3L4.2 4.2" />
      <path d="M11.8 11.8L12.7 12.7" />
      <path d="M12.7 3.3L11.8 4.2" />
      <path d="M4.2 11.8L3.3 12.7" />
    </svg>
  )
}

function shuffleList<T>(items: readonly T[]): T[] {
  const copy = [...items]

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swapIndex]
    copy[swapIndex] = current
  }

  return copy
}

function isExternalLink(link: { href: string; external?: boolean }) {
  return 'external' in link && Boolean(link.external)
}

export default App
