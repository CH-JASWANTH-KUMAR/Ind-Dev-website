"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Work.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Project {
  id: string;
  tag: string;
  title: string;
  description: string;
  url: string;
  gradient: string;
  image?: string; // Optional image for the first 3 projects
  alt?: string;
}

const PROJECTS: Project[] = [
  {
    id: "moto-customs",
    tag: "Client #1 · India",
    title: "Website Refactor + Instagram Automation",
    description: "Rebuilt the complete Shopify storefront and built an Instagram DM automation system to capture leads and reduce manual work.",
    url: "https://github.com", // Placeholder live link
    gradient: "linear-gradient(135deg, rgba(212, 244, 70, 0.15) 0%, var(--surface) 100%)",
    image: "/images/moto_customs.png",
    alt: "Premium motorcycle customization studio Shopify website refactoring screen"
  },
  {
    id: "barrel-37",
    tag: "Client #2 · Poland",
    title: "Premium Restaurant & Bar Website",
    description: "Designed and developed a bilingual (English/Polish) website for a premium bar in Kraków with reservation system and dark luxury aesthetic.",
    url: "https://github.com",
    gradient: "linear-gradient(135deg, rgba(197, 160, 89, 0.15) 0%, var(--surface) 100%)",
    image: "/images/barrel_37.png",
    alt: "Barrel 37 premium bar and restaurant dark aesthetic reservation website mockup"
  },
  {
    id: "gocar-parts",
    tag: "Client #3 · USA",
    title: "Website Revamp + Custom CRM",
    description: "Revamped the entire product website and built a custom CRM dashboard for inventory, leads, and payments management.",
    url: "https://github.com",
    gradient: "linear-gradient(135deg, rgba(0, 112, 243, 0.15) 0%, var(--surface) 100%)",
    image: "/images/gocar_parts.png",
    alt: "GoCar Parts custom CRM dashboard analytics and sales graphs layout"
  },
  {
    id: "synergeus-landing",
    tag: "SaaS · Landing Page",
    title: "Synergeus Landing",
    description: "A premium, conversion-focused landing page showcasing advanced SaaS features, live integrations, and corporate workflows.",
    url: "synergeus-landing.netlify.app",
    gradient: "linear-gradient(135deg, rgba(19, 181, 162, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "luxury-interior",
    tag: "Architecture · Showcase",
    title: "Luxury Interior",
    description: "High-end minimalist portfolio built for an elite architectural studio exhibiting luxury residential spaces.",
    url: "luxury-interior.netlify.app",
    gradient: "linear-gradient(135deg, rgba(212, 175, 55, 0.2) 0%, var(--surface) 100%)"
  },
  {
    id: "cinematic-hero",
    tag: "Interactive · Media",
    title: "Cinematic Hero",
    description: "An immersive entertainment portal featuring full-screen high-frame rate video, dynamic backdrops, and custom GSAP layers.",
    url: "cinematic-hero.netlify.app",
    gradient: "linear-gradient(135deg, rgba(229, 9, 20, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "valmax-landing",
    tag: "Fintech · Product Page",
    title: "Valmax Landing",
    description: "A dark-themed fintech dashboard preview page equipped with live analytical chart modules and mock transactions.",
    url: "valmax-landing.netlify.app",
    gradient: "linear-gradient(135deg, rgba(0, 112, 243, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "newdesign",
    tag: "Creative · Agency Portfolio",
    title: "New Design",
    description: "An experimental graphic design agency portal featuring asymmetric grids, scrolling typography, and web shaders.",
    url: "newdesgin.netlify.app",
    gradient: "linear-gradient(135deg, rgba(212, 244, 70, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "kubric",
    tag: "Creative Tech · 3D Web",
    title: "Kubric",
    description: "A production landing page featuring WebGL-inspired canvas elements, interactive physics, and fluid shader scrolls.",
    url: "kubric.netlify.app",
    gradient: "linear-gradient(135deg, rgba(121, 40, 202, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "synex",
    tag: "UI Kit · Modular Design",
    title: "Synex",
    description: "A modern design system showcase page demonstrating clean, reusable glassmorphic component stacks.",
    url: "synex-ui.netlify.app",
    gradient: "linear-gradient(135deg, rgba(255, 0, 128, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "codenest",
    tag: "SaaS · Collaborative Dev",
    title: "CodeNest",
    description: "An elite cloud workspace layout built to display real-time code collaboration and automated server deployments.",
    url: "codenest-ui.netlify.app",
    gradient: "linear-gradient(135deg, rgba(0, 223, 216, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "prisma",
    tag: "Portfolio · Creative Design",
    title: "Prisma",
    description: "A modern digital agency portfolio page styled with high-contrast monochrome palettes and layout transforms.",
    url: "prisma-design.netlify.app",
    gradient: "linear-gradient(135deg, rgba(255, 77, 77, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "modern-agency",
    tag: "Design Agency · Showcase",
    title: "Modern Agency",
    description: "An ultra-premium corporate showcase portal utilizing geometric lines, editorial headers, and dynamic slides.",
    url: "modernagency-ui.netlify.app",
    gradient: "linear-gradient(135deg, rgba(150, 150, 150, 0.2) 0%, var(--surface) 100%)"
  },
  {
    id: "luxe-interior",
    tag: "Real Estate · Luxury",
    title: "Luxe Interior",
    description: "Bespoke property showcase featuring responsive high-resolution frames and parallax scroll animations.",
    url: "luxe-interior-ui.netlify.app",
    gradient: "linear-gradient(135deg, rgba(197, 160, 89, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "interior-ui",
    tag: "Boutique · Minimal Web",
    title: "Interior",
    description: "Clean minimalist layout designed for boutique furniture collections and luxury decor portfolio books.",
    url: "interior-ui.netlify.app",
    gradient: "linear-gradient(135deg, rgba(168, 162, 158, 0.25) 0%, var(--surface) 100%)"
  },
  {
    id: "groundai",
    tag: "Artificial Intelligence · SaaS",
    title: "GroundAI",
    description: "An advanced machine learning metrics page displaying active model runs, accuracy matrices, and cloud logs.",
    url: "groundai-ui.netlify.app",
    gradient: "linear-gradient(135deg, rgba(255, 170, 0, 0.25) 0%, var(--surface) 100%)"
  }
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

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
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.grid}`,
          start: "top 80%",
          toggleActions: "play none none none",
        }
      }
    );
  }, { scope: sectionRef });

  // Handle modal escape key press and body scroll locking
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleProjectClick = (url: string) => {
    const fullUrl = url.startsWith("http") ? url : `https://${url}`;
    window.open(fullUrl, "_blank", "noopener,noreferrer");
  };

  // Render the first 6 projects on the main landing page
  const homepageProjects = PROJECTS.slice(0, 6);

  return (
    <section id="work" ref={sectionRef} className={styles.workSection} aria-labelledby="work-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.subheading}>Case Studies</span>
          <h2 id="work-title" className={styles.heading}>
            Work that speaks <span className={styles.headingHighlight}>for itself</span>
          </h2>
        </div>

        {/* Dynamic 4-column responsive grid layout on Landing Page */}
        <div className={styles.grid}>
          {homepageProjects.map((project, index) => {
            // Apply big card style at index 0 and 5, repeating every 6 items (index % 6 === 0 or index % 6 === 5)
            const isBig = index % 6 === 0 || index % 6 === 5;
            
            return (
              <article 
                key={project.id} 
                className={`${styles.card} ${isBig ? styles.bigCard : ""}`}
                tabIndex={0}
                onMouseMove={handleMouseMove}
                onClick={() => handleProjectClick(project.url)}
                aria-label={`Project: ${project.title}. Click to view live website.`}
              >
                {/* Check if project uses static image (Client #1, #2, #3) or mock browser */}
                {project.image ? (
                  <div className={styles.imageWrapper}>
                    <img 
                      src={project.image} 
                      alt={project.alt || project.title} 
                      className={styles.projectImage}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  /* Custom Glass Browser Mockup */
                  <div className={styles.mockBrowser} style={{ background: project.gradient }}>
                    <div className={styles.browserHeader}>
                      <div className={styles.controls}>
                        <span className={styles.dot} style={{ backgroundColor: "#ff5f56" }} />
                        <span className={styles.dot} style={{ backgroundColor: "#ffbd2e" }} />
                        <span className={styles.dot} style={{ backgroundColor: "#27c93f" }} />
                      </div>
                      <div className={styles.addressBar}>{project.url}</div>
                    </div>
                    <div className={styles.browserContent}>
                      <div className={styles.abstractGraphic}>
                        <div className={styles.glowAura} />
                        <div className={styles.gridLines} />
                        <div className={styles.geometricLogo}>T.</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className={styles.cardContent}>
                  <div className={styles.tagRow}>
                    <span className={styles.pillTag}>{project.tag}</span>
                  </div>
                  <div className={styles.titleRow}>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <span className={styles.arrowIcon} aria-hidden="true">↗</span>
                  </div>
                  <p className={styles.description}>{project.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Action Row opens full portfolio overlay popup */}
        <div className={styles.actionRow}>
          <button 
            onClick={() => setModalOpen(true)} 
            className={styles.showMoreBtn}
            aria-haspopup="dialog"
          >
            Show All Projects
          </button>
        </div>
      </div>

      {/* --- ELITE FULL PORTFOLIO POPUP MODAL --- */}
      {modalOpen && (
        <div 
          className={styles.modalOverlay} 
          role="dialog" 
          aria-modal="true" 
          aria-labelledby="modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div 
            ref={modalRef}
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()} // Stop overlay clicks closing inside card
          >
            <header className={styles.modalHeader}>
              <div>
                <span className={styles.modalSub}>Complete Archive</span>
                <h2 id="modal-title" className={styles.modalTitle}>All Client Projects</h2>
              </div>
              <button 
                onClick={() => setModalOpen(false)} 
                className={styles.closeBtn}
                aria-label="Close case studies popup"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </header>

            <div className={styles.modalScrollBody}>
              <div className={styles.modalGrid}>
                {PROJECTS.map((project, index) => {
                  // Maintain same row format of Big (2 cols) and Small (1 col) inside the modal grid too!
                  const isBig = index % 6 === 0 || index % 6 === 5;
                  
                  return (
                    <article 
                      key={`modal-${project.id}`} 
                      className={`${styles.card} ${isBig ? styles.bigCard : ""}`}
                      tabIndex={0}
                      onMouseMove={handleMouseMove}
                      onClick={() => handleProjectClick(project.url)}
                      aria-label={`Project: ${project.title}. Click to view live website.`}
                    >
                      {project.image ? (
                        <div className={styles.imageWrapper}>
                          <img 
                            src={project.image} 
                            alt={project.alt || project.title} 
                            className={styles.projectImage}
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className={styles.mockBrowser} style={{ background: project.gradient }}>
                          <div className={styles.browserHeader}>
                            <div className={styles.controls}>
                              <span className={styles.dot} style={{ backgroundColor: "#ff5f56" }} />
                              <span className={styles.dot} style={{ backgroundColor: "#ffbd2e" }} />
                              <span className={styles.dot} style={{ backgroundColor: "#27c93f" }} />
                            </div>
                            <div className={styles.addressBar}>{project.url}</div>
                          </div>
                          <div className={styles.browserContent}>
                            <div className={styles.abstractGraphic}>
                              <div className={styles.glowAura} />
                              <div className={styles.gridLines} />
                              <div className={styles.geometricLogo}>T.</div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className={styles.cardContent}>
                        <div className={styles.tagRow}>
                          <span className={styles.pillTag}>{project.tag}</span>
                        </div>
                        <div className={styles.titleRow}>
                          <h3 className={styles.cardTitle}>{project.title}</h3>
                          <span className={styles.arrowIcon} aria-hidden="true">↗</span>
                        </div>
                        <p className={styles.description}>{project.description}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
