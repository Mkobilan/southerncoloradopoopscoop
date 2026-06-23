export default function Services() {
  return (
    <section className="section services section-alt" id="services">
      <div className="container">
        <h2>Our Dog Poop Removal Services</h2>
        <p className="section-subheading">
          Comprehensive pet waste removal service tailored to your needs.
        </p>

        <div className="services-grid">
          <div className="service-card glass-card">
            <span className="icon">🧹</span>
            <h3>One-Time Cleanup</h3>
            <p>Need a fresh start? Our one-time dog poop cleanup is perfect for spring cleaning, preparing for a party, or moving in/out.</p>
          </div>
          <div className="service-card glass-card">
            <span className="icon">📅</span>
            <h3>Weekly Service</h3>
            <p>Our most popular plan! Weekly dog poop removal ensures your yard stays consistently clean and safe for your family and pets.</p>
          </div>
          <div className="service-card glass-card">
            <span className="icon">📅</span>
            <h3>Bi-Weekly Service</h3>
            <p>Every other week poop scooping service. A great balance of cleanliness and value for households with one or two dogs.</p>
          </div>
          <div className="service-card glass-card">
            <span className="icon">⭐</span>
            <h3>Three Times Per Week</h3>
            <p>Our premium dog waste removal option. Ideal for multiple dogs or keeping your yard absolutely pristine at all times.</p>
          </div>
        </div>

        <div className="services-cta">
          To schedule any service, call or text <a href="tel:7192971125">719-297-1125</a> or email <a href="mailto:matthew.kobilan@gmail.com">matthew.kobilan@gmail.com</a>
        </div>
      </div>
    </section>
  );
}
