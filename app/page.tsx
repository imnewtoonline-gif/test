export default function HomePage() {
  return (
    <main className="page">
      <nav className="nav">
        <a className="brand" href="/">BEAN BOARD<span>®</span></a>
        <a className="nav-link" href="#about">Our coffee</a>
      </nav>

      <section className="hero">
        <p className="eyebrow">GOOD COFFEE. GOOD COMPANY.</p>
        <h1>Your next<br /><em>coffee moment.</em></h1>
        <p className="intro">
          Welcome to Bean Board Coffee. A fresh start for your daily coffee ritual.
        </p>
        <a className="cta" href="#about">Discover Bean Board <span>↗</span></a>
        <div className="coffee-mark" aria-hidden="true">
          <div className="cup"><div className="coffee" /></div>
          <div className="saucer" />
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">A NOTE FROM BEAN BOARD</p>
        <h2>Made for the moments<br />that bring us together.</h2>
        <p>
          This is the starter homepage. Add your approved brand story, menu,
          locations, photography and contact details here.
        </p>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Bean Board Coffee</span>
        <span>Freshly brewed beginnings.</span>
      </footer>
    </main>
  );
}
