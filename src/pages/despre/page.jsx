import React from "react";
import Navbar from "../../components/ui-elements/navbar/Navbar";
import styles from "../contacte/contacte.module.css";
import PhoneIcon from "../../components/icons/PhoneIcon";
import RoundFacebookIcon from "../../components/icons/RoundFacebookIcon";
import RoundInstagramIcon from "../../components/icons/RoundInstagramIcon";
import { Link } from "react-router-dom";
import contact from "../../data/contact.json";
import sections from "../../data/sections.json";

function Despre() {
  return (
    <>
      <Navbar scrolling={false} />
      <div className={styles.contacteContainer}>
        <div className={styles.contentContainer} style={{ maxHeight: 500 }}>
          <div className={styles.title}>{sections.despre.title}</div>
          <div className={styles.secondBox} style={{ maxHeight: 330 }}>
            <div
              className={styles.descriptionText}
              style={{ fontSize: 20, textTransform: "unset", lineHeight: 1.2 }}
            >
              {sections.despre.description}
            </div>
            <a href={contact.phoneHref} className={styles.callBtn}>
              <div className={styles.callNow}>SUNĂ ACUM</div>
              <PhoneIcon />
            </a>
            <div className={styles.socialBox}>
              <Link to={contact.facebook}>
                <RoundFacebookIcon />
              </Link>
              <Link to={contact.instagram}>
                <RoundInstagramIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Despre;
