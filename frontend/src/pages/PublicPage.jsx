import './PublicPage.css'

function PublicPage({ title, path, children }) {
  return (
    <>
      <header className="public-page__header">
        <a className="navbar__logo" href="/" aria-label="Luxora home">
          <img className="navbar__logo-img" src="/luxora-logo.png" alt="Luxora" />
        </a>
        <nav aria-label="Main navigation">
          <a href="/about" aria-current={path === '/about' ? 'page' : undefined}>About</a>
          <a href="/services" aria-current={path === '/services' ? 'page' : undefined}>Services</a>
          <a href="/login">Login</a>
        </nav>
      </header>
      <main className="public-page">
        <h1>{title}</h1>
        {children}
      </main>
    </>
  )
}

export function AboutPage() {
  return (
    <PublicPage title="About Luxora" path="/about">
      <p>Luxora is a home concierge platform in Sri Lanka. We bring vehicle detailing, garden maintenance, and pet grooming together so you can arrange care for your household in one place.</p>
      <h2>How we coordinate your bookings</h2>
      <p>Tell us what you need and choose a time for your visit. Luxora assigns the booking to an eligible service provider. You can follow the booking and review your completed service through your account.</p>
      <h2>Care that fits your household</h2>
      <p>Choose a plan around the kind of care you need. If your household needs a different combination or has a special request, you can describe it through the concierge and ask for a tailored arrangement.</p>
      <a className="public-page__action" href="/services">Explore our services</a>
    </PublicPage>
  )
}

export function ServicesPage() {
  return (
    <PublicPage title="Home concierge services" path="/services">
      <p>Luxora coordinates vehicle, garden, and pet care for households in Sri Lanka. Explore what each service covers before choosing a plan.</p>
      <section id="auto-care">
        <h2>Vehicle detailing</h2>
        <p>Arrange exterior cleaning and interior detailing for your vehicle at home. Auto care can include glass and tyre finishing alongside care for the cabin and exterior.</p>
      </section>
      <section id="garden-care">
        <h2>Garden maintenance</h2>
        <p>Keep your outdoor space in shape with lawn care, garden grooming, and pruning. Tell the concierge which areas need attention when you arrange your visit.</p>
      </section>
      <section id="pet-care">
        <h2>Pet grooming</h2>
        <p>Arrange gentle grooming, coat care, and hygiene care for your pet at home. Share your pet’s needs when requesting care so the visit can be planned around them.</p>
      </section>
      <a className="public-page__action" href="/#plans">View service plans</a>
    </PublicPage>
  )
}
