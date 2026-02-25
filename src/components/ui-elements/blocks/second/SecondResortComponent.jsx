import React from "react";
import styles from "./secondResort.module.css";
import PhoneIcon from "../../../icons/PhoneIcon";
import decoration1 from "../../../../assets/img/secondblock/decoration1.png";
import photo1 from "../../../../assets/img/secondblock/photo1.png";
import decoration2 from "../../../../assets/img/secondblock/decoration2.png";
import photo2 from "../../../../assets/img/secondblock/photo2.png";
import contact from "../../../../data/contact.json";
import sectionData from "../../../../data/sections.json";

function SecondResortComponent() {
  const [block1, block2] = sectionData.second;
  return (
    <div className={styles.secondResortContainer}>
      <div className={styles.contentContainer}>
        <div className={styles.contentWrapper}>
          <div className={styles.contentBox}>
            <div className={styles.title}>{block1.title}</div>
            <div className={styles.description}>{block1.description}</div>
            <a href={contact.phoneHref} className={styles.callBtn}>
              <div className={styles.callNow}>SUNĂ ACUM</div>
              <PhoneIcon />
            </a>
          </div>
          <div className={styles.imageBox}>
            <img
              className={styles.decorationOne}
              style={{
                position: "absolute",
                top: -290,
                left: -250,
              }}
              src={decoration1}
              alt="decoration"
            />
            <img
              className={styles.image}
              src={photo1}
              style={{
                position: "absolute",
                top: -170,
                left: -30,
                zIndex: 10,
              }}
              alt="beci"
            />
          </div>
        </div>
        <div className={`${styles.contentWrapper} ${styles.column}`}>
          <div className={styles.imageBox}>
            <img
              className={styles.decorationTwo}
              style={{ position: "absolute", top: -380, left: -100 }}
              src={decoration2}
              alt="decoration"
            />
            <img
              className={styles.image}
              src={photo2}
              style={{
                position: "absolute",
                top: -210,
                left: -30,
                zIndex: 10,
              }}
              alt="albine"
            />
          </div>
          <div className={styles.contentBox}>
            <div className={`${styles.title} ${styles.title2}`}>{block2.title}</div>
            <div className={styles.description}>{block2.description}</div>
            <a href={contact.phoneHref} className={styles.callBtn}>
              <div className={styles.callNow}>SUNĂ ACUM</div>
              <PhoneIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecondResortComponent;
