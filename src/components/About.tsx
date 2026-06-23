"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./About.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Story text animation on scroll
    gsap.fromTo(
      `.${styles.storyRow} > *`,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.storyRow}`,
          start: "top 85%",
          toggleActions: "play none none none",
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="about" ref={sectionRef} className={styles.aboutSection} aria-labelledby="about-title">
      <div className={styles.container}>
        {/* Story Row */}
        <div className={styles.storyRow}>
          <div>
            <h2 id="about-title" className={styles.heading}>
              Three guys who just <span className={styles.greenText}>started building</span>.
            </h2>
          </div>
          <div>
            <p className={styles.storyText}>
              Toji started as a WhatsApp group and a laptop. No agency name, no portfolio, no pitch deck. 
              Just three computer science students from India who figured the best way to learn was to work 
              with real clients. One summer later — ₹1,00,000+ delivered, clients across 2 countries, and 
              we still don't have a proper office.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
