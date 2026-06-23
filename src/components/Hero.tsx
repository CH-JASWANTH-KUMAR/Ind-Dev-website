"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import DeviceCatalog from "./DeviceCatalog";
import styles from "./Hero.module.css";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rightSideRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Entrance animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    tl.fromTo(`.${styles.badge}`, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6 });
    tl.fromTo(`.${styles.heading}`, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.45");
    tl.fromTo(`.${styles.subtext}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5");
    tl.fromTo(`.${styles.ctaGroup} > *`, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, "-=0.5");
    tl.fromTo(rightSideRef.current, { opacity: 0, scale: 0.98, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.8 }, "-=0.6");
  }, { scope: containerRef });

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
    <section id="hero" ref={containerRef} className={styles.heroSection} aria-label="Introduction Section">
      <div className={styles.glow} />
      <div className={styles.container}>
        {/* Left Side Info Panel */}
        <div className={styles.leftSide}>
          <div className={styles.badge} role="status">
            <span className={styles.pulseDot} aria-hidden="true" />
            ABOUT TOJI
          </div>
          
          <h1 className={styles.heading}>
            We build websites <br />
            that make your <span className={styles.highlightText}>business grow</span>
          </h1>
          
          <p className={styles.subtext}>
            Student-built agency from India. ₹1,00,000+ delivered across 3 clients in 2 countries. 
            We started with no portfolio — just trust.
          </p>
          
          <div className={styles.ctaGroup}>
            <a href="#work" className={styles.primaryCta} onClick={(e) => handleScrollTo(e, "work")}>
              Explore Work <span aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className={styles.secondaryCta} onClick={(e) => handleScrollTo(e, "contact")}>
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Right Side: Interactive 3D Showcase stack */}
        <div ref={rightSideRef} className={styles.rightSide}>
          <DeviceCatalog />
        </div>
      </div>
    </section>
  );
}
