import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Image
              src="/logo.png"
              alt="Southern Colorado Poop Scoop Logo"
              width={250}
              height={75}
              className="footer-logo"
              style={{ width: "250px", height: "auto", maxWidth: "100%" }}
            />
            <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Southern Colorado Poop Scoop</h3>
            <p style={{ fontSize: "0.9rem", marginBottom: "1rem" }}>Pueblo&apos;s Premier Dog Poop Removal Service</p>
          </div>

          <div className="footer-col">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li>📞 <a href="tel:7192971125">719-297-1125</a></li>
              <li>✉️ <a href="mailto:matthew.kobilan@gmail.com">matthew.kobilan@gmail.com</a></li>
              <li>⏰ Mon-Sat 8am-6pm</li>
              <li>📍 Serving: City of Pueblo, CO</li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link href="#about">About</Link></li>
              <li><Link href="#services">Services</Link></li>
              <li><Link href="#pricing">Pricing</Link></li>
              <li><Link href="#faq">FAQ</Link></li>
              <li><Link href="#contact">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-seo">
          <p>
            Southern Colorado Poop Scoop provides professional dog poop removal, pet waste cleanup, and pooper scooper services to the City of Pueblo, Colorado. Our reliable dog waste removal service keeps your yard clean, healthy, and enjoyable for your family and pets. Serving all Pueblo neighborhoods including Pueblo West, Belmont, Aberdeen, Mesa Junction, and more.
          </p>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Southern Colorado Poop Scoop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
