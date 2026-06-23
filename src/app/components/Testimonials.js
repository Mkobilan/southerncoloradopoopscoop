export default function Testimonials() {
  return (
    <section className="section section-alt testimonials" id="testimonials">
      <div className="container">
        <h2 className="text-center">What Pueblo Pet Owners Say</h2>
        
        <div className="testimonials-grid" style={{ marginTop: "3rem" }}>
          <div className="testimonial-card glass-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              &quot;I can&apos;t believe how clean my yard is now! Southern Colorado Poop Scoop is reliable, affordable, and does an amazing job. My dogs love their clean yard!&quot;
            </p>
            <p className="testimonial-author">- Sarah M.</p>
          </div>

          <div className="testimonial-card glass-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              &quot;Best pooper scooper service in Pueblo! They show up on time every week and my yard has never looked better. Highly recommend!&quot;
            </p>
            <p className="testimonial-author">- James R.</p>
          </div>

          <div className="testimonial-card glass-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              &quot;As a busy pet parent with three dogs, this service has been a lifesaver. Professional, thorough, and great communication. Worth every penny!&quot;
            </p>
            <p className="testimonial-author">- Maria L.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
