import './PublicPage.css'
import { servicesFaq } from '../servicesFaq.mjs'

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
          <a href="/provider-register">Become a provider</a>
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
      <p>Luxora helps households in Sri Lanka book vehicle detailing, garden maintenance and pet grooming at home. It’s for people who want to arrange regular care around work, school runs or other commitments. You can choose a plan for one type of care or use a combined plan if you need several services at the same address.</p>
      <h2>Where you can book</h2>
      <p>Start by choosing your town in the booking form. Colombo, Sri Jayawardenepura Kotte, Dehiwala–Mount Lavinia and Negombo are examples of towns you can select. A visit depends on whether an approved provider covers your town, offers the service you chose and is available at the time you need. Your dashboard shows whether a provider has been assigned.</p>
      {/* TODO: Obtain an operations-approved town-by-service coverage list before naming areas with guaranteed availability. */}
      <h2>How a booking works</h2>
      <p>Sign in and choose an active plan with a credit for the service you need. Give the address and pick a date and time at least four hours ahead, in Sri Lanka time. When you submit the request, Luxora looks for an approved provider who serves your area and is free for the visit. Check your dashboard for the booking status and watch for assignment updates.</p>
      <p>When the provider arrives, share the start PIN shown for that appointment. When the work is done, check it and share the completion PIN so the provider can close the visit. The app records the completed booking, and you can leave a review from your account. Some jobs also require providers to upload before and after photos.</p>
      <h2>How we check providers</h2>
      <p>Applicants give their legal name and Sri Lankan mobile number and submit photos of the front and back of their National Identity Card (NIC), along with a selfie. They also tell Luxora which services they offer and which towns they can cover. Luxora reviews the application and identity documents. The app only allows providers with approved identity verification to take bookings.</p>
      <a className="public-page__action" href="/services">Explore our services</a>
    </PublicPage>
  )
}

export function ServicesPage() {
  return (
    <PublicPage title="Home concierge services" path="/services">
      <p>Book vehicle detailing, garden maintenance or pet grooming at your home in Sri Lanka. Luxora plans run for 30 days and include a set number of visit credits for each type of care. You choose the dates for those visits. A Garden Care credit pays for a garden visit, and each other category has its own credit balance. Check the plans for current prices and offers before you pay.</p>
      <section id="auto-care">
        <h2>Vehicle detailing</h2>
        <p>Use an Auto Care visit for an exterior wash and an interior vacuum. The Basic Package includes one vehicle visit in 30 days, with a wash, vacuum, basic tyre shine and window cleaning. The Luxora Tri-Combo Luxury Suite includes two wash and vacuum visits in the same period. If the vehicle needs paint correction, wax polish or leather conditioning, check the separate Full Auto Polish &amp; Detailing option in the booking catalogue.</p>
      </section>
      <section id="garden-care">
        <h2>Garden maintenance</h2>
        <p>Garden Care covers tasks such as mowing the lawn, trimming the edges and watering plants. Garden Oasis includes four visits in 30 days, which you can space roughly a week apart. Its plan details also list a monthly organic fertiliser treatment and a landscape consultation. The combined plan includes four Garden Care visits. For hedge trimming, weed control or changes to a garden bed, check the Landscape Maintenance option.</p>
      </section>
      <section id="pet-care">
        <h2>Pet grooming</h2>
        <p>Choose Dog Care or Cat Care when booking at-home grooming. The Pet Bathing &amp; Grooming option lists a bath, blow dry, nail trimming and ear cleaning. The combined plan includes two Pet Care credits per 30 days, which can cover pet bathing or aquarium service. Choose how to space the visits around your pet’s needs and the appointments available for your town.</p>
      </section>
      <p>If you need a different mix of services or more visits than the listed plans include, use the concierge’s Special Ask form. Describe your household’s needs for the team to review.</p>
      <a className="public-page__action" href="/#plans">View service plans</a>
      <section id="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Booking and payment FAQs</h2>
        {servicesFaq.map(({ question, answer }) => (
          <div key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </section>
    </PublicPage>
  )
}
