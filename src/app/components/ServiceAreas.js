export default function ServiceAreas() {
  const neighborhoods = [
    "Pueblo West", "Belmont", "Aberdeen", "Mesa Junction", 
    "Bessemer", "Lake Minnequa", "Sunset", "Hyde Park", 
    "North Side", "South Side", "East Side", "Regency"
  ];

  return (
    <section className="section service-areas" id="service-area">
      <div className="container text-center">
        <h2>Serving the City of Pueblo, Colorado</h2>
        
        <p style={{ maxWidth: "800px", margin: "0 auto 2rem" }}>
          Southern Colorado Poop Scoop proudly serves the entire City of Pueblo, Colorado and surrounding areas. Whether you live in Pueblo West, Belmont, Aberdeen, Mesa Junction, or any Pueblo neighborhood, our professional dog poop removal team is ready to keep your yard clean and healthy. As Pueblo&apos;s trusted pooper scooper service, we provide reliable pet waste removal to families across the community.
        </p>

        <div className="area-tags">
          {neighborhoods.map((area, index) => (
            <span key={index} className="area-tag">{area}</span>
          ))}
        </div>

        <p style={{ fontWeight: 600, fontSize: "1.125rem", marginTop: "2rem" }}>
          Serving your Pueblo neighborhood? Call or text <a href="tel:7192971125">719-297-1125</a> to schedule service!
        </p>
      </div>
    </section>
  );
}
