"use client";

import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.body.style.overflow = "";
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Adjusted offset for floating navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <a href="#" className={styles.logo} onClick={(e) => handleLinkClick(e, "hero")} aria-label="Toji Agency Homepage">
          Toji
          <span className={styles.logoDot} />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation">
          <ul className={styles.navLinks}>
            <li>
              <a href="#work" className={styles.navLink} onClick={(e) => handleLinkClick(e, "work")}>
                Work
              </a>
            </li>
            <li>
              <a href="#services" className={styles.navLink} onClick={(e) => handleLinkClick(e, "services")}>
                Services
              </a>
            </li>
            <li>
              <a href="#about" className={styles.navLink} onClick={(e) => handleLinkClick(e, "about")}>
                About
              </a>
            </li>
            <li>
              <a href="#contact" className={styles.navLink} onClick={(e) => handleLinkClick(e, "contact")}>
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className={styles.actionsWrapper}>
          {/* Theme Toggling switch pill - No Emojis (SVG icons) */}
          <button 
            onClick={toggleTheme} 
            className={styles.themeToggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            suppressHydrationWarning
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
          
          <a href="#contact" className={styles.ctaBtn} onClick={(e) => handleLinkClick(e, "contact")}>
            Book a Call
          </a>
        </div>

        {/* Hamburger Menu Toggle Button */}
        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerActive : ""}`}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-label="Toggle Navigation Menu"
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>

        {/* Mobile Navigation Drawer */}
        <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuActive : ""}`} aria-hidden={!menuOpen}>
          <nav aria-label="Mobile Navigation">
            <ul className={styles.mobileLinks}>
              <li>
                <a href="#work" className={styles.mobileLink} onClick={(e) => handleLinkClick(e, "work")}>
                  Work
                </a>
              </li>
              <li>
                <a href="#services" className={styles.mobileLink} onClick={(e) => handleLinkClick(e, "services")}>
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className={styles.mobileLink} onClick={(e) => handleLinkClick(e, "about")}>
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className={styles.mobileLink} onClick={(e) => handleLinkClick(e, "contact")}>
                  Contact
                </a>
              </li>
              <li style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
                <button 
                  onClick={() => { toggleTheme(); setMenuOpen(false); document.body.style.overflow = ""; }} 
                  className={styles.themeToggle}
                  style={{ width: "100%", height: "44px", justifyContent: "center", gap: "8px" }}
                  suppressHydrationWarning
                >
                  {theme === "dark" ? (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "16px", height: "16px" }}>
                        <circle cx="12" cy="12" r="5"></circle>
                        <line x1="12" y1="1" x2="12" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="23"></line>
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                        <line x1="1" y1="12" x2="3" y2="12"></line>
                        <line x1="21" y1="12" x2="23" y2="12"></line>
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                      </svg>
                      Light Mode
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "16px", height: "16px" }}>
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                      </svg>
                      Dark Mode
                    </>
                  )}
                </button>
                <a
                  href="#contact"
                  className={styles.ctaBtn}
                  onClick={(e) => handleLinkClick(e, "contact")}
                >
                  Book a Call
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
