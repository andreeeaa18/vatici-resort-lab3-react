import React from "react";
import Navbar from "../../components/ui-elements/navbar/Navbar";
import styles from "./contacte.module.css";
import PhoneIcon from "../../components/icons/PhoneIcon";
import RoundFacebookIcon from "../../components/icons/RoundFacebookIcon";
import RoundInstagramIcon from "../../components/icons/RoundInstagramIcon";
import { Link } from "react-router-dom";
import contact from "../../data/contact.json";
import sections from "../../data/sections.json";

function Contacte() {
  return (
    <>
      <Navbar scrolling={false} />
      <div className={styles.contacteContainer}>
        <div className={styles.contentContainer}>
          <div className={styles.title}>{sections.contacte.title}</div>
          <div className={styles.secondBox}>
            <div className={styles.numberText}>{contact.phone}</div>
            <div className={styles.nameText}>{sections.contacte.reservationLabel}</div>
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

export default Contacte;
