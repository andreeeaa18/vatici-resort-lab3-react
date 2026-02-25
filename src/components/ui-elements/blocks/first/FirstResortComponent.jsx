import React from "react";
import Lottie from "lottie-react";
import styles from "./firstResort.module.css";
import mouseJson from "../../../../assets/lottie/mouse.json";
import sectionData from "../../../../data/sections.json";

function FirstResortComponent({ scrolling }) {
  const { title, description } = sectionData.first;
  return (
    <div className={styles.resortImageContent}>
      <div className={styles.contentWrapper}>
        <div className={styles.contentBox}>
          <div className={styles.campingResortText}>{title}</div>
          <div className={styles.description}>{description}</div>
        </div>
        <div className={styles.lottieContainer}>
          <div
            className={`${styles.lottieBox} ${scrolling ? styles.hidden : ""}`}
          >
            <Lottie animationData={mouseJson} loop style={{ width: "30px" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirstResortComponent;
