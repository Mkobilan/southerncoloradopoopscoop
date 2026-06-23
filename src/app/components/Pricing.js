export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <h2 className="text-center">Simple, Affordable Pricing</h2>
        <p className="section-subheading">
          No contracts. No hidden fees. Just a clean yard.
        </p>

        <div className="pricing-grid">
          <div className="pricing-card glass-card">
            <h3>Weekly Visit</h3>
            <div className="price">$10<span style={{fontSize: "1rem", color: "var(--text-secondary)"}}>/week</span></div>
            <div className="desc">$40/month. The best value for a consistently clean yard.</div>
            <ul>
              <li>Weekly cleanup</li>
              <li>Consistent schedule</li>
              <li>Healthier yard</li>
            </ul>
            <div className="cta-text">
              Call or text <a href="tel:7192971125">719-297-1125</a>
            </div>
          </div>

          <div className="pricing-card glass-card popular">
            <div className="popular-badge">Most Popular</div>
            <h3>Twice a Week Visit</h3>
            <div className="price">$20<span style={{fontSize: "1rem", color: "var(--text-secondary)"}}>/week</span></div>
            <div className="desc">$80/month. A great option for multiple dogs.</div>
            <ul>
              <li>Two visits per week</li>
              <li>Flexible schedule</li>
              <li>Dependable service</li>
            </ul>
            <div className="cta-text">
              Call or text <a href="tel:7192971125">719-297-1125</a>
            </div>
          </div>

          <div className="pricing-card glass-card">
            <h3>Three Times/Week</h3>
            <div className="price">$25<span style={{fontSize: "1rem", color: "var(--text-secondary)"}}>/week</span></div>
            <div className="desc">$100/month. Premium service for ultimate cleanliness.</div>
            <ul>
              <li>3 visits per week</li>
              <li>Best for multiple dogs</li>
              <li>Pristine yard always</li>
            </ul>
            <div className="cta-text">
              Call or text <a href="tel:7192971125">719-297-1125</a>
            </div>
          </div>
        </div>

        <div className="pricing-grid" style={{ marginTop: "2rem" }}>
          <div className="pricing-card glass-card">
            <h3>One-Time Cleanup</h3>
            <div className="price">$40</div>
            <div className="desc">Perfect for a fresh start or spring cleaning.</div>
            <ul>
              <li>Single visit cleanup</li>
              <li>All waste removed</li>
              <li>Yard inspection</li>
            </ul>
            <div className="cta-text">
              Call or text <a href="tel:7192971125">719-297-1125</a>
            </div>
          </div>

          <div className="pricing-card glass-card">
            <h3>Initial Cleaning</h3>
            <div className="price">$40-$100</div>
            <div className="desc">Price depends on yard condition and accumulation.</div>
            <ul>
              <li>Assessment of yard</li>
              <li>Deep cleaning</li>
              <li>Prepares yard for regular service</li>
            </ul>
            <div className="cta-text">
              Call or text <a href="tel:7192971125">719-297-1125</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
