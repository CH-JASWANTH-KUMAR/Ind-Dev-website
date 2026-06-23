"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ThreeDCube, ThreeDGyro, ThreeDStack, ThreeDDiamond } from "./ThreeDShapes";
import styles from "./Services.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  bullets: string[];
  icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    num: "01",
    title: "Website Development",
    description: "High-performance storefronts, interactive landing pages, and production-ready architectures built with the latest technologies.",
    bullets: ["Custom landing pages", "Full business web apps", "Shopify e-commerce storefronts"],
    icon: <ThreeDCube />
  },
  {
    id: "automation",
    num: "02",
    title: "Automation Systems",
    description: "Eliminate manual tasks, capture leads instantly, and streamline operations with intelligent, event-driven workflows.",
    bullets: ["Instagram DM automation", "Workflow integrations", "Lead capture bots"],
    icon: <ThreeDGyro />
  },
  {
    id: "crm",
    num: "03",
    title: "CRM Integration",
    description: "Manage relationships, tracking sales pipelines, client retention, and inventories inside custom-tailored dashboards.",
    bullets: ["Custom sales dashboards", "Inventory management tracking", "Secure client billing portals"],
    icon: <ThreeDStack />
  },
  {
    id: "uiux",
    num: "04",
    title: "UI/UX Design",
    description: "Clean, interactive, conversion-focused wireframes and designs constructed with clear user journeys and premium aesthetics.",
    bullets: ["Interactive Figma wireframing", "High-fidelity clickable prototypes", "Conversion-focused user journeys"],
    icon: <ThreeDDiamond />
  }
];

export default function Services() {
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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="services" ref={sectionRef} className={styles.servicesSection} aria-labelledby="services-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subheading}>Our Expertise</span>
          <h2 id="services-title" className={styles.heading}>
            What we <span className={styles.headingHighlight}>build</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <article 
              key={service.id} 
              className={styles.card}
              tabIndex={0}
              onMouseMove={handleMouseMove}
              aria-label={`Service: ${service.title}`}
            >
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper} aria-hidden="true" style={{ background: "none" }}>
                  {service.icon}
                </div>
                <span className={styles.cardNumber}>{service.num}</span>
              </div>
              
              <div style={{ position: "relative", zIndex: 2 }}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.description}>{service.description}</p>
              </div>

              <ul className={styles.bullets} style={{ position: "relative", zIndex: 2 }} aria-label={`Deliverables for ${service.title}`}>
                {service.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className={styles.bulletItem}>
                    <span className={styles.bulletPoint} aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
