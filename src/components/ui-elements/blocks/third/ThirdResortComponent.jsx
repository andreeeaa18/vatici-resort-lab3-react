import React from "react";
import styles from "./thirdResort.module.css";
import PhoneIcon from "../../../icons/PhoneIcon";
import decoration3 from "../../../../assets/img/thirdblock/decoration3.png";
import photo3 from "../../../../assets/img/thirdblock/photo3.png";
import decoration4 from "../../../../assets/img/thirdblock/decoration4.png";
import photo4 from "../../../../assets/img/thirdblock/photo4.png";
import contact from "../../../../data/contact.json";
import sectionData from "../../../../data/sections.json";

function ThirdResortComponent() {
  const [block1, block2] = sectionData.third;
  return (
    <div style={{ overflowX: "clip", overflowY: "visible" }}>
      <div className={styles.thirdResortContainer}>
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
                style={{ position: "absolute", top: -300, left: -220 }}
                src={decoration3}
                alt="decoration"
              />
              <img
                className={styles.image}
                src={photo3}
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
                style={{ position: "absolute", top: -500, left: -150 }}
                src={decoration4}
                alt="decoration"
              />
              <img
                className={styles.image}
                src={photo4}
                style={{
                  position: "absolute",
                  top: -210,
                  left: 20,
                  zIndex: 10,
                }}
                alt="albine"
              />
            </div>
            <div className={styles.contentBox}>
              <div className={styles.title}>{block2.title}</div>
              <div className={styles.description}>{block2.description}</div>
              <a href={contact.phoneHref} className={styles.callBtn}>
                <div className={styles.callNow}>SUNĂ ACUM</div>
                <PhoneIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ThirdResortComponent;
