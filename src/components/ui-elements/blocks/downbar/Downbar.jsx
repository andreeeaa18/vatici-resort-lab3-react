import React from "react";
import styles from "./downbar.module.css";
import DarkGreenLogo from "../../../icons/DarkGreenSmallLogo";
import LinkedInLogo from "../../../icons/LinkedInLogo";
import PhoneIcon from "../../../icons/PhoneIcon";
import GreenInstagramIcon from "../../../icons/GreenInstagramLogo";
import GreenFacebookIcon from "../../../icons/GreenFacebookLogo";
import DarkGreenSmallLogo from "../../../icons/DarkGreenSmallLogo";
import { Link } from "react-router-dom";
import contact from "../../../../data/contact.json";
import navigation from "../../../../data/navigation.json";

function Downbar() {
  return (
    <>
      {/* <div className={styles.downbarContainer}>
        <div className={styles.downbarContent}>
          <div className={styles.contentBox}>
            <Link to="#">
              <DarkGreenLogo />
            </Link>
          </div>
          <div className={styles.contentBox} style={{ maxWidth: 420 }}>
            <div
              className={styles.btns}
              style={{ display: "flex", justifyContent: "space-between" }}
            > */}
      {/* <div className={styles.callBtnBox} style={{ alignSelf: "end" }}>
                <a href={contact.phoneHref} className={styles.callBtn}>
                  <div className={styles.callNow}>SUNĂ ACUM</div>
                  <PhoneIcon />
                </a>
              </div> */}
      {/* <div className={styles.btnBox}>
                <div className={styles.menuBtns}>
                  {navigation.links.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={styles.menuBtn}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className={styles.socialBox}>
                    <Link
                      to={contact.instagram}
                      target="_blank"
                      className={styles.socialBtn}
                    >
                      <GreenInstagramIcon />
                    </Link>
                    <Link
                      to={contact.facebook}
                      target="_blank"
                      className={styles.socialBtn}
                    >
                      <GreenFacebookIcon />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <div className={styles.downbarContainer2}>
        <div className={styles.leftBox}>
          <Link to="#">
            <DarkGreenSmallLogo />
          </Link>
          <a href={contact.phoneHref} className={styles.callBtn}>
            <div className={styles.callNow}>SUNĂ ACUM</div>
            <PhoneIcon />
          </a>
        </div>
        <div className={styles.rightBox}>
          <div className={styles.menuBtns}>
            {navigation.links.map((link) => (
              <Link key={link.path} to={link.path} className={styles.menuBtn}>
                {link.label}
              </Link>
            ))}
            <div className={styles.socialBox}>
              <Link
                to={contact.instagram}
                target="_blank"
                className={styles.socialBtn}
              >
                <GreenInstagramIcon />
              </Link>
              <Link
                to={contact.facebook}
                target="_blank"
                className={styles.socialBtn}
              >
                <GreenFacebookIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Downbar;
