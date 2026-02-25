import React from "react";
import { Carousel } from "react-responsive-carousel";
import styles from "./fourthResort.module.css";
import Downbar from "../../../ui-elements/blocks/downbar/Downbar";
import PhoneIcon from "../../../icons/PhoneIcon";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import contact from "../../../../data/contact.json";
import sectionData from "../../../../data/sections.json";

const imageModules = import.meta.glob(
  "../../../../assets/img/fourthblock/*.{png,jpg,jpeg,JPG,PNG}",
  { eager: true },
);
const images = Object.values(imageModules).map((mod) => mod.default);

function FourthResortComponent() {
  const { title, description, mapSrc } = sectionData.fourth;

  return (
    <div className={styles.fourthResortContainer}>
      <div className={styles.contentContainer}>
        <div className={styles.contentWrapper}>
          <div className={styles.contentBox}>
            <div className={styles.title}>{title}</div>
            <div className={styles.description}>{description}</div>
            <a href={contact.phoneHref} className={styles.callBtn}>
              <div className={styles.callNow}>SUNĂ ACUM</div>
              <PhoneIcon />
            </a>
          </div>
        </div>

        <div className={styles.mediaContainer}>
          <div className={styles.carousel}>
            <Carousel
              emulateTouch
              animationHandler="slide"
              showThumbs={false}
              showStatus={false}
              showArrows
              stopOnHover
              dynamicHeight
              swipeScrollTolerance={40}
            >
              {images.map((imageUrl, index) => (
                <div key={index}>
                  <img
                    className={styles.image}
                    src={imageUrl}
                    alt={`Scenic view of Vatici Resort ${index + 1}`}
                  />
                </div>
              ))}
            </Carousel>
          </div>
          <div className={styles.mapContainer}>
            <iframe
              title="Vatici Resort Map"
              loading="lazy"
              allowFullScreen={false}
              className={styles.map}
              src={mapSrc}
            >
              <a href="https://www.gps.ie/">gps vehicle tracker</a>
            </iframe>
          </div>
        </div>
      </div>
      <Downbar />
    </div>
  );
}

export default FourthResortComponent;
