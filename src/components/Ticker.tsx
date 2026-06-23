"use client";

import React from "react";
import styles from "./Ticker.module.css";

const TICKER_ITEMS = [
  "Moto Customs",
  "Barrel 37",
  "GoCar Parts",
  "Website Development",
  "CRM Integration",
  "Instagram Automation",
  "Poland",
  "India"
];

export default function Ticker() {
  // Render the items list twice for seamless layout translation
  return (
    <div className={styles.tickerContainer} aria-hidden="true">
      <div className={styles.tickerTrack}>
        <div className={styles.tickerGroup}>
          {TICKER_ITEMS.map((item, index) => (
            <span key={`group1-${index}`} className={styles.tickerText}>
              {item}
              <span className={styles.dot}>·</span>
            </span>
          ))}
        </div>
        <div className={styles.tickerGroup}>
          {TICKER_ITEMS.map((item, index) => (
            <span key={`group2-${index}`} className={styles.tickerText}>
              {item}
              <span className={styles.dot}>·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
