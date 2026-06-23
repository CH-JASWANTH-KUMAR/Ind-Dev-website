"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ThreeDCube, ThreeDGyro, ThreeDStack, ThreeDDiamond } from "./ThreeDShapes";
import styles from "./ThreeDHeroShapes.module.css";

export default function ThreeDHeroShapes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shape1Ref = useRef<HTMLDivElement>(null);
  const shape2Ref = useRef<HTMLDivElement>(null);
  const shape3Ref = useRef<HTMLDivElement>(null);
  const shape4Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Elegant floating yoyos with slightly offset directions and speeds for 3D physics feel
    gsap.to(shape1Ref.current, {
      y: "-=15",
      x: "+=6",
      duration: 3.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    gsap.to(shape2Ref.current, {
      y: "+=12",
      x: "-=8",
      duration: 4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 0.4,
    });

    gsap.to(shape3Ref.current, {
      y: "-=18",
      x: "-=5",
      duration: 3.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 0.8,
    });

    gsap.to(shape4Ref.current, {
      y: "+=14",
      x: "+=7",
      duration: 4.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 1.2,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={styles.heroShapesContainer} aria-hidden="true">
      <div className={styles.shapesGrid}>
        
        {/* Shape 1: Web Dev Cube */}
        <div ref={shape1Ref} className={`${styles.shapeWrapper} ${styles.shape1}`}>
          <div className={styles.shapeScale}>
            <ThreeDCube />
          </div>
          <span className={styles.shapeLabel}>Engineering</span>
        </div>

        {/* Shape 2: Automations Gyro */}
        <div ref={shape2Ref} className={`${styles.shapeWrapper} ${styles.shape2}`}>
          <div className={styles.shapeScale}>
            <ThreeDGyro />
          </div>
          <span className={styles.shapeLabel}>Workflow</span>
        </div>

        {/* Shape 3: CRM Cylinder Stack */}
        <div ref={shape3Ref} className={`${styles.shapeWrapper} ${styles.shape3}`}>
          <div className={styles.shapeScale}>
            <ThreeDStack />
          </div>
          <span className={styles.shapeLabel}>Dashboard</span>
        </div>

        {/* Shape 4: UI/UX Diamond */}
        <div ref={shape4Ref} className={`${styles.shapeWrapper} ${styles.shape4}`}>
          <div className={styles.shapeScale}>
            <ThreeDDiamond />
          </div>
          <span className={styles.shapeLabel}>Creative</span>
        </div>

      </div>
    </div>
  );
}
