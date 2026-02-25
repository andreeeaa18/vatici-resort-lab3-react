import React from "react";
import styles from "./navbar.module.css";
import Logo from "../../icons/Logo";
import PhoneIcon from "../../icons/PhoneIcon";
import BurgerIcon from "../../icons/BurgerIcon";
import CallIcon from "../../icons/CallIcon";
import InstagramIcon from "../../icons/burger-menu/InstagramIcon";
import FacebookIcon from "../../icons/burger-menu/FacebookIcon";
import { Link } from "react-router-dom";
import contact from "../../../data/contact.json";
import navigation from "../../../data/navigation.json";

function Navbar({ scrolling }) {
  return (
    <div
      className={styles.navbarContainer}
      style={
        scrolling
          ? {
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              background: "rgba(251,245,229, 0.7)",
            }
          : {}
      }
    >
      {false && (
        <div className={styles.topMenu}>
          <div className={styles.menuWrapper}>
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
                  <InstagramIcon />
                </Link>
                <Link
                  to={contact.facebook}
                  target="_blank"
                  className={styles.socialBtn}
                >
                  <FacebookIcon />
                </Link>
              </div>
            </div>
            <a href={contact.phoneHref} className={styles.phoneTextBig}>
              {contact.phone}
            </a>
          </div>
        </div>
      )}
      <div className={styles.navbarBox}>
        <div className={styles.navbarElement}>
          <div className={styles.linkBox}>
            {navigation.links.map((link) => (
              <Link key={link.path} className={styles.link} to={link.path}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className={styles.logoWrapper}>
          <Link to="/" className={styles.logoBox}>
            <Logo />
          </Link>
        </div>
        <div
          className={styles.navbarElement}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <a href={contact.phoneHref} className={styles.phoneText}>
            {contact.phone}
          </a>
          <a href={contact.phoneHref} className={styles.callBtn}>
            <div className={styles.callNow}>SUNĂ ACUM</div>
            <PhoneIcon />
          </a>
        </div>
        <div className={styles.btns}>
          <a href={contact.phoneHref} className={styles.callIcon}>
            <CallIcon />
          </a>
          <div
            className={styles.burgerIcon}
            style={{
              transition: "transform 0.3s ease",
              transform: "rotate(0deg)",
            }}
          >
            <BurgerIcon />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
