export default function Hero() {
  return (
    <section className="hero" id="home">
      <span className="paw">🐾</span>
      <span className="paw">🐾</span>
      <span className="paw">🐾</span>
      <span className="paw">🐾</span>
      
      <div className="container text-center" style={{ position: "relative", zIndex: 10 }}>
        <h1>Pueblo&apos;s #1 Dog Poop Removal Service</h1>
        <p style={{ margin: "0 auto 2rem" }}>
          Professional pet waste removal serving the City of Pueblo, Colorado. We scoop so you don&apos;t have to!
        </p>
        <div className="hero-cta">
          For a Free Quote or to Schedule Service,<br />
          Call or Text <a href="tel:7192971125">719-297-1125</a> or Email <a href="mailto:matthew.kobilan@gmail.com">matthew.kobilan@gmail.com</a>
        </div>
      </div>
    </section>
  );
}
