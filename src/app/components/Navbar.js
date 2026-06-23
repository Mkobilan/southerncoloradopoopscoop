"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container">
        <Link href="/" className="logo" onClick={closeMenu}>
          <Image
            src="/logo.png"
            alt="Southern Colorado Poop Scoop Logo"
            width={200}
            height={60}
            priority
          />
        </Link>

        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle navigation menu">
          ☰
        </button>

        <nav className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
          <Link href="#about" onClick={closeMenu}>About</Link>
          <Link href="#services" onClick={closeMenu}>Services</Link>
          <Link href="#pricing" onClick={closeMenu}>Pricing</Link>
          <Link href="#how-it-works" onClick={closeMenu}>How It Works</Link>
          <Link href="#service-area" onClick={closeMenu}>Service Area</Link>
          <Link href="#faq" onClick={closeMenu}>FAQ</Link>
          <Link href="#contact" onClick={closeMenu}>Contact</Link>
          <a href="tel:7192971125" className="nav-cta" onClick={closeMenu}>Call/Text: 719-297-1125</a>
        </nav>
      </div>
    </header>
  );
}
