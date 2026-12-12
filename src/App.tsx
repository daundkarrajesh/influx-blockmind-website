
import './App.css'

const capabilities = [
  {
    number: '01',
    title: 'Artificial Intelligence',
    description:
      'Intelligent systems designed to interpret information, support decisions and solve complex real-world problems.',
    tag: 'INTELLIGENCE SYSTEMS',
  },
  {
    number: '02',
    title: 'Market Intelligence',
    description:
      'Multi-layer market analysis combining derivatives, liquidity, positioning and technical context.',
    tag: 'FINANCIAL TECHNOLOGY',
  },
  {
    number: '03',
    title: 'Blockchain Infrastructure',
    description:
      'Exploring secure, transparent and efficient technology for the next generation of digital systems.',
    tag: 'DECENTRALISED SYSTEMS',
  },
  {
    number: '04',
    title: 'Future Technologies',
    description:
      'Research and development across emerging technologies with the potential to expand what is possible.',
    tag: 'RESEARCH & INNOVATION',
  },
]

const intelligenceLayers = [
  'Open Interest & Funding',
  'Long / Short Positioning',
  'Liquidity & Order Flow',
  'Whale Activity Signals',
]

function App() {
  return (
    <main className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="INFLUX BLOCKMIND home">
          <span className="brand-mark">IB</span>
          <span className="brand-name">
            INFLUX <strong>BLOCKMIND</strong>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#vision">Vision</a>
          <a href="#capabilities">What we build</a>
          <a href="#products">Products</a>
          <a href="#journey">Our journey</a>
        </nav>

        <a className="nav-cta" href="#contact">
          Connect with us <span>↗</span>
        </a>
      </header>

      <section className="hero-section" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/hero-global-network.mp4" type="video/mp4" />
        </video>

        <div className="hero-glow hero-glow-blue" />
        <div className="hero-glow hero-glow-violet" />

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="status-dot" />
            INDEPENDENT INTELLIGENCE & INNOVATION COMPANY
          </div>

          <h1>
            Beyond Intelligence.
            <span>Beyond Boundaries.</span>
          </h1>

          <p className="hero-description">
            We build intelligent systems and breakthrough technologies
            designed to solve complex problems and expand what is possible.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#vision">
              Explore our vision <span>↗</span>
            </a>
            <a className="button-secondary" href="#products">
              Discover our products
            </a>
          </div>

          <div className="hero-footer">
            <span>BUILT FOR WHAT&apos;S NEXT</span>
            <span>INNOVATION WITHOUT LIMITS</span>
          </div>
        </div>

        <div className="hero-scroll">
          <span />
          SCROLL TO EXPLORE
        </div>
      </section>

      <section className="intro-section section-pad" id="vision">
        <div className="section-kicker">01 / THE VISION</div>
        <div className="intro-grid">
          <h2>
            Intelligence should
            <span> create possibilities.</span>
          </h2>
          <div className="intro-copy">
            <p>
              INFLUX BLOCKMIND is an independent technology venture focused on
              building intelligent systems, advanced digital infrastructure
              and practical innovations.
            </p>
            <p>
              Our ambition is to look beyond individual industries and explore
              how technology can address complex challenges across finance,
              business and society.
            </p>
          </div>
        </div>
        <div className="vision-line">
          <span>ONE VISION</span>
          <span className="vision-line-mark" />
          <span>MULTIPLE FRONTIERS</span>
          <span className="vision-line-mark" />
          <span>REAL-WORLD IMPACT</span>
        </div>
      </section>

      <section className="capabilities-section section-pad" id="capabilities">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 / OUR FOCUS</div>
            <h2>What we build.</h2>
          </div>
          <p>
            A technology-led approach to intelligence, infrastructure and
            innovation.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <div className="capability-top">
                <span>{item.number}</span>
                <span className="card-arrow">↗</span>
              </div>
              <div>
                <div className="capability-tag">{item.tag}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="product-section section-pad" id="products">
        <div className="section-kicker">03 / FLAGSHIP PRODUCT</div>

        <div className="product-heading">
          <div>
            <div className="product-label">
              <span className="status-dot" />
              DEVELOPMENT & TESTING
            </div>
            <h2>
              Meet <span>CryptoIntel.</span>
            </h2>
            <p className="product-description">
              Intelligence beyond trading. A market intelligence platform
              designed to bring multiple layers of crypto market data into
              one analytical view.
            </p>
          </div>
          <div className="product-index">
            <span>PRODUCT</span>
            <strong>01</strong>
          </div>
        </div>

        <div className="intel-showcase">
          <div className="intel-topbar">
            <div className="intel-brand">
              <span className="intel-mark">CI</span>
              <span>CRYPTOINTEL</span>
            </div>
            <span className="preview-label">ILLUSTRATIVE PRODUCT PREVIEW</span>
          </div>

          <div className="intel-body">
            <aside className="intel-sidebar">
              <span className="sidebar-heading">INTELLIGENCE MODULES</span>
              <span className="sidebar-item active">◈ Market overview</span>
              <span className="sidebar-item">◈ Derivatives data</span>
              <span className="sidebar-item">◈ Liquidity analysis</span>
              <span className="sidebar-item">◈ Whale intelligence</span>
              <span className="sidebar-item">◈ Signal research</span>
              <div className="sidebar-bottom">
                <span className="sidebar-heading">SYSTEM STATUS</span>
                <span className="system-status">
                  <i /> In development
                </span>
              </div>
            </aside>

            <div className="intel-dashboard">
              <div className="dashboard-heading">
                <div>
                  <span className="dashboard-overline">MARKET INTELLIGENCE</span>
                  <h3>BTC Market Overview</h3>
                </div>
                <span className="demo-chip">CONCEPT UI</span>
              </div>

              <div className="metric-grid">
                <div className="metric-card">
                  <span>OPEN INTEREST</span>
                  <strong>OI</strong>
                  <small>Derivatives positioning</small>
                </div>
                <div className="metric-card">
                  <span>FUNDING RATE</span>
                  <strong>FR</strong>
                  <small>Market sentiment context</small>
                </div>
                <div className="metric-card">
                  <span>LONG / SHORT</span>
                  <strong>L/S</strong>
                  <small>Positioning analysis</small>
                </div>
              </div>

              <div className="dashboard-lower">
                <div className="signal-panel">
                  <div className="panel-heading">
                    <span>INTELLIGENCE SIGNAL FLOW</span>
                    <span>CONCEPT</span>
                  </div>
                  <div className="signal-visual">
                    <div className="signal-grid-lines" />
                    <svg
                      viewBox="0 0 600 170"
                      role="img"
                      aria-label="Illustrative market signal line"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="signalStroke" x1="0" x2="1">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#9b8cff" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 125 L45 112 L82 120 L120 86 L160 101 L205 70 L245 90 L285 48 L330 68 L370 40 L410 63 L450 30 L495 52 L540 20 L600 34"
                        fill="none"
                        stroke="url(#signalStroke)"
                        strokeWidth="3"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <span className="chart-note">Illustrative visualization — not live data</span>
                  </div>
                </div>

                <div className="layers-panel">
                  <div className="panel-heading">
                    <span>DATA LAYERS</span>
                    <span>04</span>
                  </div>
                  {intelligenceLayers.map((layer, index) => (
                    <div className="layer-row" key={layer}>
                      <span>0{index + 1}</span>
                      <span>{layer}</span>
                      <i />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="product-bottom">
          <p>
            Bringing derivatives, liquidity and positioning intelligence
            together to support deeper market understanding.
          </p>
          <a href="#contact" className="text-link">
            Discuss CryptoIntel <span>↗</span>
          </a>
        </div>
      </section>

      <section className="frontiers-section section-pad">
        <div className="section-kicker">04 / BEYOND THE FIRST PRODUCT</div>
        <div className="frontiers-content">
          <div>
            <h2>
              One product is
              <span> only the beginning.</span>
            </h2>
            <p>
              Our long-term direction extends beyond market intelligence.
              We aim to explore new forms of AI, intelligent assistance,
              engineering and problem-solving technologies.
            </p>
          </div>
          <div className="frontier-card">
            <span className="frontier-number">FUTURE RESEARCH DIRECTION</span>
            <h3>Genesis AI</h3>
            <p>
              A long-term research vision for an intelligent system focused
              on learning, engineering guidance and solving complex problems.
            </p>
            <span className="frontier-status">CONCEPT / PLANNED RESEARCH</span>
          </div>
        </div>
      </section>

      <section className="journey-section section-pad" id="journey">
        <div className="section-kicker">05 / HOW WE BUILD</div>
        <div className="section-heading">
          <h2>From ideas to implementation.</h2>
          <p>
            A disciplined path from research and architecture to testing
            and real-world deployment.
          </p>
        </div>

        <div className="journey-steps">
          {['Research', 'Architecture', 'Development', 'Testing', 'Deployment'].map(
            (step, index) => (
              <div className="journey-step" key={step}>
                <span>0{index + 1}</span>
                <strong>{step}</strong>
                {index < 4 && <i />}
              </div>
            ),
          )}
        </div>
        <p className="journey-note">
          Our flagship product, CryptoIntel, is currently in development
          and testing.
        </p>
      </section>

      <footer className="contact-section section-pad" id="contact">
        <div className="section-kicker">06 / CONNECT</div>
        <div className="contact-content">
          <h2>
            Let&apos;s build
            <span> what comes next.</span>
          </h2>
          <p>
            Interested in our vision, technology or potential collaboration?
            We welcome meaningful conversations.
          </p>
          <a className="button-primary" href="mailto:contact@influxblockmind.com">
            Start a conversation <span>↗</span>
          </a>
          <span className="contact-email-note">
            Replace this email address with your official contact email before launch.
          </span>
        </div>
        <div className="footer-bottom">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">IB</span>
            <span className="brand-name">
              INFLUX <strong>BLOCKMIND</strong>
            </span>
          </a>
          <span>BEYOND INTELLIGENCE. BEYOND BOUNDARIES.</span>
          <span>© {new Date().getFullYear()} INFLUX BLOCKMIND</span>
        </div>
      </footer>
    </main>
  )
}

export default App