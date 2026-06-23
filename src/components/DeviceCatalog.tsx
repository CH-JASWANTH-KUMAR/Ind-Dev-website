"use client";

import React from "react";
import styles from "./DeviceCatalog.module.css";

export default function DeviceCatalog() {
  return (
    <div className={styles.catalogContainer} aria-label="Responsive Design Catalog">
      
      {/* 1. Tablet Frame (Left side, background/mid layer) */}
      <div className={`${styles.device} ${styles.tablet}`}>
        <div className={styles.tabletBezel}>
          <div className={styles.tabletCamera} />
          <div className={styles.screenContent}>
            <img 
              src="/images/barrel_37.png" 
              alt="Toji Client Project Website on Tablet" 
              className={styles.screenshot} 
              style={{ objectPosition: "top center" }}
            />
          </div>
          <div className={styles.tabletHomeBtn} />
        </div>
      </div>

      {/* 2. Desktop Browser / Laptop Frame (Right side, background/mid layer) */}
      <div className={`${styles.device} ${styles.laptop}`}>
        <div className={styles.laptopScreen}>
          <div className={styles.browserHeader}>
            <div className={styles.controls}>
              <span className={styles.dot} style={{ backgroundColor: "#ff5f56" }} />
              <span className={styles.dot} style={{ backgroundColor: "#ffbd2e" }} />
              <span className={styles.dot} style={{ backgroundColor: "#27c93f" }} />
            </div>
            <div className={styles.addressBar}>barrel37-premium-bar.pl</div>
          </div>
          <div className={styles.screenContent}>
            <img 
              src="/images/barrel_37.png" 
              alt="Toji Client Project Website on Laptop Screen" 
              className={styles.screenshot} 
            />
          </div>
        </div>
        {/* CSS Laptop keyboard base matching reference screenshot */}
        <div className={styles.laptopBase} />
      </div>

      {/* 3. Mobile Smart Phone Frame (Center foreground layer, overlapping tablet and laptop) */}
      <div className={`${styles.device} ${styles.mobile}`}>
        <div className={styles.mobileBezel}>
          <div className={styles.dynamicIsland} />
          <div className={styles.screenContent}>
            <img 
              src="/images/barrel_37.png" 
              alt="Toji Client Project Website on Phone" 
              className={styles.screenshot} 
              style={{ objectPosition: "20% 0%" }} // offset horizontally to highlight mobile view
            />
          </div>
        </div>
      </div>

    </div>
  );
}
