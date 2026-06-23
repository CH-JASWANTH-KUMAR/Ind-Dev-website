"use client";

import React from "react";
import styles from "./ThreeDShapes.module.css";

// 1. Rotating 3D Cube (Website Development)
export function ThreeDCube() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.cube}>
        <div className={`${styles.cubeFace} ${styles.cubeFront}`} />
        <div className={`${styles.cubeFace} ${styles.cubeBack}`} />
        <div className={`${styles.cubeFace} ${styles.cubeLeft}`} />
        <div className={`${styles.cubeFace} ${styles.cubeRight}`} />
        <div className={`${styles.cubeFace} ${styles.cubeTop}`} />
        <div className={`${styles.cubeFace} ${styles.cubeBottom}`} />
      </div>
    </div>
  );
}

// 2. Interlocking Gyroscope Rings (Automation Systems)
export function ThreeDGyro() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.gyro}>
        <div className={`${styles.gyroRing} ${styles.ring1}`} />
        <div className={`${styles.gyroRing} ${styles.ring2}`} />
        <div className={`${styles.gyroRing} ${styles.ring3}`} />
      </div>
    </div>
  );
}

// 3. Database Cylinder Disk Stack (CRM Integration)
export function ThreeDStack() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.stack}>
        <div className={`${styles.disk} ${styles.disk1}`} />
        <div className={`${styles.disk} ${styles.disk2}`} />
        <div className={`${styles.disk} ${styles.disk3}`} />
      </div>
    </div>
  );
}

// 4. Intersecting Diamond Planes (UI/UX Design)
export function ThreeDDiamond() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.diamond}>
        <div className={`${styles.diamondSquare} ${styles.square1}`} />
        <div className={`${styles.diamondSquare} ${styles.square2}`} />
        <div className={`${styles.diamondSquare} ${styles.square3}`} />
      </div>
    </div>
  );
}
