
import { motion } from 'motion/react'
import './App.css'
import BackToTop from './components/BackToTop'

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

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: 'easeOut' as const },
  },
}

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
}

function App() {
  return (
    <main className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="INFLUX BLOCKMIND home">
          <img
            className="brand-symbol"
            src="/images/influx-blockmind-symbol.png"
            alt=""
            aria-hidden="true"
            style={{ width: 42, height: 42, objectFit: 'contain', display: 'block' }}
          />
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

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-glow hero-glow-blue" />
        <div className="hero-glow hero-glow-violet" />

        <video
          className="hero-video-background"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
          <source
            src="/videos/influx-earth-hero.mp4"
            type="video/mp4"
          />
        </video>

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18, delayChildren: 0.2 },
            },
          }}
        >
          <motion.div className="hero-eyebrow" variants={reveal}>
            <span className="status-dot" />
            INDEPENDENT INTELLIGENCE & INNOVATION COMPANY
          </motion.div>

          <motion.h1 variants={reveal}>
            Beyond Intelligence.
            <span>Beyond Boundaries.</span>
          </motion.h1>

          <motion.p className="hero-description" variants={reveal}>
            We build intelligent systems and breakthrough technologies
            designed to solve complex problems and expand what is possible.
          </motion.p>

          <motion.div className="hero-actions" variants={reveal}>
            <a className="button-primary" href="#vision">
              Explore our vision <span>↗</span>
            </a>
            <a className="button-secondary" href="#products">
              Discover our products
            </a>
          </motion.div>

          <motion.div className="hero-footer" variants={reveal}>
            <span>BUILT FOR WHAT&apos;S NEXT</span>
            <span>INNOVATION WITHOUT LIMITS</span>
          </motion.div>
        </motion.div>

        <div className="hero-scroll">
          <span />
          SCROLL TO EXPLORE
        </div>
      </section>

      {/* VISION SECTION */}
      <motion.section
        className="intro-section section-pad"
        id="vision"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
      >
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
      </motion.section>

      {/* CAPABILITIES SECTION */}
      <motion.section
        className="capabilities-section section-pad"
        id="capabilities"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.12 }}
      >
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

        <motion.div
          className="capability-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          {capabilities.map((item) => (
            <motion.article
              className="capability-card"
              key={item.number}
              variants={reveal}
              whileHover={{ y: -7, transition: { duration: 0.25 } }}
            >
              <div className="capability-top">
                <span>{item.number}</span>
                <span className="card-arrow">↗</span>
              </div>

              <div>
                <div className="capability-tag">{item.tag}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      {/* CRYPTOINTEL PRODUCT SECTION */}
      <motion.section
        className="product-section section-pad"
        id="products"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.08 }}
      >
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

        <motion.div
          className="intel-showcase"
          initial={{ opacity: 0, y: 45, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="intel-topbar">
            <div className="intel-brand">
              <span className="intel-mark">CI</span>
              <span>CRYPTOINTEL</span>
            </div>
            <span className="preview-label">
              ILLUSTRATIVE PRODUCT PREVIEW
            </span>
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
                  <span className="dashboard-overline">
                    MARKET INTELLIGENCE
                  </span>
                  <h3>BTC Market Overview</h3>
                </div>
                <span className="demo-chip">CONCEPT UI</span>
              </div>

              <motion.div
                className="metric-grid"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
              >
                <motion.div className="metric-card" variants={reveal}>
                  <span>OPEN INTEREST</span>
                  <strong>OI</strong>
                  <small>Derivatives positioning</small>
                </motion.div>

                <motion.div className="metric-card" variants={reveal}>
                  <span>FUNDING RATE</span>
                  <strong>FR</strong>
                  <small>Market sentiment context</small>
                </motion.div>

                <motion.div className="metric-card" variants={reveal}>
                  <span>LONG / SHORT</span>
                  <strong>L/S</strong>
                  <small>Positioning analysis</small>
                </motion.div>
              </motion.div>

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

                    <span className="chart-note">
                      Illustrative visualization — not live data
                    </span>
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
        </motion.div>

        <div className="product-bottom">
          <p>
            Bringing derivatives, liquidity and positioning intelligence
            together to support deeper market understanding.
          </p>

          <a href="#contact" className="text-link">
            Discuss CryptoIntel <span>↗</span>
          </a>
        </div>
      </motion.section>

      {/* FUTURE FRONTIERS */}
      <motion.section
        className="frontiers-section section-pad"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
      >
        <div className="section-kicker">
          04 / BEYOND THE FIRST PRODUCT
        </div>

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

          <motion.div
            className="frontier-card"
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
          >
            <span className="frontier-number">
              FUTURE RESEARCH DIRECTION
            </span>
            <h3>Genesis AI</h3>
            <p>
              A long-term research vision for an intelligent system focused
              on learning, engineering guidance and solving complex problems.
            </p>
            <span className="frontier-status">
              CONCEPT / PLANNED RESEARCH
            </span>
          </motion.div>
        </div>
      </motion.section>

      {/* JOURNEY SECTION */}
      <motion.section
        className="journey-section section-pad"
        id="journey"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
      >
        <div className="section-kicker">05 / HOW WE BUILD</div>

        <div className="section-heading">
          <h2>From ideas to implementation.</h2>
          <p>
            A disciplined path from research and architecture to testing
            and real-world deployment.
          </p>
        </div>

        <motion.div
          className="journey-steps"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          {[
            'Research',
            'Architecture',
            'Development',
            'Testing',
            'Deployment',
          ].map((step, index) => (
            <motion.div
              className="journey-step"
              key={step}
              variants={reveal}
            >
              <span>0{index + 1}</span>
              <strong>{step}</strong>
              {index < 4 && <i />}
            </motion.div>
          ))}
        </motion.div>

        <p className="journey-note">
          Our flagship product, CryptoIntel, is currently in development
          and testing.
        </p>
      </motion.section>

      {/* CONTACT SECTION WITH AI GUIDE PHOTO */}
      <motion.footer
        className="contact-section section-pad"
        id="contact"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.12 }}
      >
        <div className="section-kicker">06 / CONNECT</div>

        <div className="contact-layout">
          <div className="contact-content">
            <div className="contact-assistant-label">
              <span className="status-dot" />
              YOUR GATEWAY TO INFLUX BLOCKMIND
            </div>

            <h2>
              Let&apos;s build
              <span> what comes next.</span>
            </h2>

            <p>
              Interested in our vision, technology or potential collaboration?
              Our AI guide is here to welcome you. Let&apos;s start a meaningful
              conversation about what we can create together.
            </p>

            <a
              className="button-primary"
              href="mailto:rajesh20101989@gmail.com"
            >
              Start a conversation <span>↗</span>
            </a>

          </div>

          <div
            className="contact-presenter"
            aria-label="INFLUX BLOCKMIND AI guide"
          >
            <div className="contact-presenter-glow" />
            <div className="contact-presenter-orbit contact-presenter-orbit-one" />
            <div className="contact-presenter-orbit contact-presenter-orbit-two" />

            <img
              src="/images/influx-ai-contact.png"
              alt="INFLUX BLOCKMIND futuristic AI guide"
              loading="lazy"
            />

            <div className="contact-presenter-caption">
              <span className="contact-presenter-live-dot" />
              INFLUX AI GUIDE
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="brand footer-brand" href="#home">
            <img
              className="brand-symbol"
              src="/images/influx-blockmind-symbol.png"
              alt=""
              aria-hidden="true"
              style={{ width: 32, height: 32, objectFit: 'contain', display: 'block' }}
            />
            <span className="brand-name">
              INFLUX <strong>BLOCKMIND</strong>
            </span>
          </a>

          <span>BEYOND INTELLIGENCE. BEYOND BOUNDARIES.</span>
          <span>© {new Date().getFullYear()} INFLUX BLOCKMIND</span>
        </div>
      </motion.footer>
      <BackToTop />
    </main>
  )
}

export default App
