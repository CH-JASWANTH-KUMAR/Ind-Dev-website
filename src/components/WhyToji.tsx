"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./WhyToji.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ValueCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const VALUES: ValueCard[] = [
  {
    id: "outcomes",
    title: "Real outcomes",
    description: "We don't deliver code, we deliver results. Every website we build is designed to acquire leads, generate sales, and establish authority.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    )
  },
  {
    id: "hunger",
    title: "Student hunger",
    description: "We work harder because we have more to prove. Free from corporate bureaucracy, we bring fresh perspectives and boundless energy to every project.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    )
  },
  {
    id: "fluff",
    title: "No fluff",
    description: "Straight communication, clean execution, on-time delivery. We value your time as much as ours, keeping projects simple and transparent.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    )
  }
];

export default function WhyToji() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Reveal section header on scroll
    gsap.fromTo(
      `.${styles.header}`,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.header}`,
          start: "top 85%",
          toggleActions: "play none none none",
        }
      }
    );

    // Stagger reveal of cards
    gsap.fromTo(
      `.${styles.card}`,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.grid}`,
          start: "top 80%",
          toggleActions: "play none none none",
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="why" ref={sectionRef} className={styles.whySection} aria-labelledby="why-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subheading}>Our Philosophy</span>
          <h2 id="why-title" className={styles.heading}>
            Why choose <span className={styles.headingHighlight}>Toji</span>?
          </h2>
        </div>

        <div className={styles.grid}>
          {VALUES.map((val) => (
            <div 
              key={val.id} 
              className={styles.card}
              tabIndex={0}
              role="article"
              aria-label={val.title}
            >
              <div className={styles.iconWrapper} aria-hidden="true">
                {val.icon}
              </div>
              <h3 className={styles.cardTitle}>{val.title}</h3>
              <p className={styles.description}>{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
