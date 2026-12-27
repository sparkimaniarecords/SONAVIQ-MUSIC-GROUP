
const services = [
  { number: "01", title: "Music distribution", text: "Prepare and manage releases for delivery to supported music platforms through authorised distribution partners." },
  { number: "02", title: "Artist services", text: "Tools and support for independent artists building sustainable music careers." },
  { number: "03", title: "Label services", text: "Catalogue, release and team-management workflows for record labels." },
  { number: "04", title: "Music business education", text: "Practical learning resources for artists, labels and music professionals." },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="SONAVIQ home"><span className="brand-mark">S</span><span>SONAVIQ<span className="brand-dot">.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/distribution">Distribution</a><a href="/artists">For artists</a><a href="/labels">For labels</a><a href="/about">About</a>
        </nav>
        <div className="header-actions"><a className="login-link" href="/login">Log in</a><a className="button button-small" href="/signup">Get started <span>↗</span></a></div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT MUSIC. GLOBAL POSSIBILITIES.</div>
          <h1>Make music.<br/><span>Move the world.</span></h1>
          <p className="hero-text">Music distribution and services designed to help independent artists and record labels take their next step.</p>
          <div className="hero-actions"><a className="button" href="/signup">Start with SONAVIQ <span>↗</span></a><a className="text-link" href="#services">Explore our services <span>↓</span></a></div>
          <div className="hero-note"><span className="note-dot"/> Built for artists. Designed for labels. Connected to music.</div>
        </div>
        <div className="hero-art" aria-label="Abstract SONAVIQ soundwave artwork">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><span>S</span></div>
          <div className="art-caption"><span>SONAVIQ / 001</span><span>SOUND IN MOTION</span></div>
          <div className="sound-bars">{Array.from({length: 31}, (_, i) => <i key={i} style={{height: `${18 + Math.abs(Math.sin(i * 0.63)) * (i % 4 === 0 ? 105 : 66)}px`}} />)}</div>
        </div>
      </section>

      <section className="ticker" aria-label="SONAVIQ tagline"><span>POWERING MUSIC</span><b>✳</b><span>CONNECTING THE WORLD</span><b>✳</b><span>MORE ROOM FOR WHAT'S NEXT</span></section>

      <section className="section services-section" id="services">
        <div className="section-heading"><div><div className="eyebrow dark-eyebrow">WHAT WE DO</div><h2>Everything starts<br/>with the <em>music.</em></h2></div><p>One place for the services, tools and guidance that support the work behind every release.</p></div>
        <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number} / SERVICE</span><span className="card-arrow">↗</span></div><h3>{service.title}</h3><p>{service.text}</p></article>)}</div>
      </section>

      <section className="split-section" id="artists">
        <div className="split-panel split-dark"><div className="eyebrow">FOR INDEPENDENT ARTISTS</div><h2>Your sound.<br/><em>Your next move.</em></h2><p>Build your release workflow, keep track of your catalogue and explore services created for independent music careers.</p><a className="light-link" href="/artists">Explore artist services <span>↗</span></a><div className="panel-index">SONAVIQ / ARTIST</div></div>
        <div className="split-panel split-yellow" id="labels"><div className="eyebrow dark-eyebrow">FOR RECORD LABELS</div><h2>Lead your label.<br/><em>Organise the sound.</em></h2><p>Manage authorised artist access, releases and catalogue activity with workflows built for label teams.</p><a className="dark-link" href="/labels">Explore label services <span>↗</span></a><div className="panel-index">SONAVIQ / LABEL</div></div>
      </section>

      <section className="about-section section" id="about"><div className="about-mark">S<span>.</span></div><div className="about-copy"><div className="eyebrow dark-eyebrow">A MUSIC-FIRST MISSION</div><h2>Powering music.<br/><em>Connecting the world.</em></h2><p>SONAVIQ is being developed as an independent music distribution and services platform, with a focus on useful tools, clear processes and a better-connected music ecosystem.</p><a className="text-link dark-text-link" href="/about">Get to know SONAVIQ <span>↗</span></a></div></section>

      <section className="cta-section"><div className="eyebrow">THE NEXT CHAPTER STARTS HERE</div><h2>Bring your music<br/>into <em>focus.</em></h2><a className="button button-light" href="/signup">Get started <span>↗</span></a><div className="cta-decoration">S.</div></section>

      <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#top"><span className="brand-mark">S</span><span>SONAVIQ<span className="brand-dot">.</span></span></a><p>Powering music.<br/>Connecting the world.</p><div className="footer-links"><div><b>EXPLORE</b><a href="#services">Services</a><a href="/artists">For artists</a><a href="/labels">For labels</a><a href="/about">About</a><a href="/discover">Discover music</a></div><div><b>SERVICES</b><a href="/licensing">Music licensing</a><a href="/academy">Academy</a><a href="/partnerships">Partnerships</a><a href="/pricing">Pricing</a></div><div><b>SUPPORT</b><a href="/help">Help centre</a><a href="/contact">Contact</a></div><div><b>ACCOUNT</b><a href="/login">Log in</a><a href="/signup">Create account</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SONAVIQ MUSIC GROUP. All rights reserved.</span><span>Independent music distribution & services — in development.</span></div></footer>
    </main>
  );
}
