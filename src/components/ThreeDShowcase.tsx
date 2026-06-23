"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./ThreeDShowcase.module.css";

export default function ThreeDShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Staggered infinite floating yoyos for each card in the stack
    gsap.to(card1Ref.current, {
      y: "-=10",
      x: "+=4",
      duration: 3,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    });

    gsap.to(card2Ref.current, {
      y: "+=8",
      x: "-=6",
      duration: 3.4,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      delay: 0.3,
    });

    gsap.to(card3Ref.current, {
      y: "-=6",
      x: "-=4",
      duration: 3.8,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      delay: 0.6,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={styles.showcaseContainer}>
      <div className={styles.cardStack}>
        
        {/* Card 3: Automation Flow (Bottom Card) */}
        <div ref={card3Ref} className={`${styles.showcaseCard} ${styles.card3}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardPill}>Automation</span>
            <span className={styles.cardDot} />
          </div>
          <div>
            <h4 className={styles.cardTitle}>Intelligent Workflows</h4>
          </div>
          <div className={styles.cardGraphic}>
            <div className={styles.flowNode}>IG DM Lead Received</div>
            <div className={styles.flowConnector} />
            <div className={styles.flowNode} style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
              Slack Alert + CRM Row
            </div>
            <div className={styles.flowConnector} />
            <div className={styles.flowNode}>Auto Email Pitch</div>
          </div>
          <div className={styles.cardFooter}>Stops manual work entirely.</div>
        </div>

        {/* Card 2: Clean Code (Middle Card) */}
        <div ref={card2Ref} className={`${styles.showcaseCard} ${styles.card2}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardPill}>Engineering</span>
            <span className={styles.cardDot} />
          </div>
          <div>
            <h4 className={styles.cardTitle}>Production Web Apps</h4>
          </div>
          <div className={styles.cardGraphic} style={{ justifyContent: "center" }}>
            <span className={styles.codeTitle}>src/app/page.tsx</span>
            <div className={styles.codeBlock}>
              <span className={styles.codeLine1}>import React from &quot;react&quot;;</span>
              <span className={styles.codeLine2}>const TojiDev = () =&gt; &#123;</span>
              <span className={styles.codeLine3}>  return &lt;Website speed=&quot;100&quot; /&gt;;</span>
              <span className={styles.codeLine2}>&#125;;</span>
            </div>
          </div>
          <div className={styles.cardFooter}>Next.js, TS &amp; CSS Modules.</div>
        </div>

        {/* Card 1: Creative UI/UX (Top Card) */}
        <div ref={card1Ref} className={`${styles.showcaseCard} ${styles.card1}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardPill}>UI/UX Design</span>
            <span className={styles.cardDot} />
          </div>
          <div>
            <h4 className={styles.cardTitle}>Conversion Focused</h4>
          </div>
          <div className={styles.cardGraphic}>
            <div className={styles.wireframeGrid}>
              <div className={styles.wireframeHeader} />
              <div className={styles.wireframeHero} />
              <div className={styles.wireframeSidebar} />
              <div className={styles.wireframeText} />
              <div className={styles.wireframeText} style={{ width: "70%" }} />
            </div>
          </div>
          <div className={styles.cardFooter}>Designed for high retention.</div>
        </div>

      </div>
    </div>
  );
}
