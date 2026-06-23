"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Footer.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const giantRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Reveal giant footer branding on scroll
    gsap.fromTo(
      giantRef.current,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: giantRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        }
      }
    );
  }, { scope: footerRef });

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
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
    <footer ref={footerRef} className={styles.footer} aria-label="Global Footer">
      <div className={styles.container}>
        {/* Top Content Row */}
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <div className={styles.logo}>
              Toji
              <span className={styles.logoDot} />
            </div>
            <p className={styles.tagline}>
              Built by students. Trusted by businesses. We engineer premium digital storefronts, custom CRM dashboards, and automated systems.
            </p>
          </div>

          <div className={styles.navBlock}>
            <div className={styles.navGroup}>
              <h3 className={styles.navTitle}>Sitemap</h3>
              <ul className={styles.navList}>
                <li>
                  <a href="#work" className={styles.navLink} onClick={(e) => handleScrollTo(e, "work")}>
                    Our Work
                  </a>
                </li>
                <li>
                  <a href="#services" className={styles.navLink} onClick={(e) => handleScrollTo(e, "services")}>
                    Expertise
                  </a>
                </li>
                <li>
                  <a href="#about" className={styles.navLink} onClick={(e) => handleScrollTo(e, "about")}>
                    About Team
                  </a>
                </li>
                <li>
                  <a href="#contact" className={styles.navLink} onClick={(e) => handleScrollTo(e, "contact")}>
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.navGroup}>
              <h3 className={styles.navTitle}>Connect</h3>
              <div className={styles.socialRow}>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.socialIcon}
                  aria-label="Visit Toji Agency's LinkedIn Profile"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.socialIcon}
                  aria-label="Visit Toji Agency's Twitter Profile"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright / credits */}
        <div className={styles.bottomRow}>
          <p className={styles.copyright} suppressHydrationWarning>
            &copy; {currentYear} Toji. All rights reserved.
          </p>
          <p className={styles.credit}>
            Designed & developed by <span className={styles.creditLink}>Toji Team</span>
          </p>
        </div>

        {/* Giant Footer branding text */}
        <div ref={giantRef} className={styles.giantBranding} aria-hidden="true">
          Trust. Build. Grow.
        </div>
      </div>
    </footer>
  );
}
