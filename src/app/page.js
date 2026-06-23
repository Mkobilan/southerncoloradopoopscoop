import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import HowItWorks from "./components/HowItWorks";
import ServiceAreas from "./components/ServiceAreas";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <section className="section text-center" style={{ paddingBottom: "2rem", paddingTop: "4rem" }}>
        <div className="container">
          <Image
            src="/logo.png"
            alt="Southern Colorado Poop Scoop"
            width={400}
            height={120}
            priority
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>
      </section>
      <About />
      <Services />
      <Pricing />
      <HowItWorks />
      <ServiceAreas />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
