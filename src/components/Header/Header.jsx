import React, { useState } from "react";
import styles from "./Header.module.scss";
import Firma from "../../assets/images/Firma.png";
import PhoneIcon from "../../assets/images/PhoneIcon.png";
import MobileMenu from "../MobileMenu/MobileMenu";
import { Link } from "react-router-dom";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        
        <div className={styles.logo}>
          <img src={Firma} alt="Firma logo" />
        </div>

        <nav className={styles.nav}>
          <a href="#services">Մեր ծառայությունները</a>
          <a href="#Hero">Ինչպես է դա աշխատում</a>
          <a href="#advantages">Մեր մասին</a>
          <a href="#">Գործընկերներ</a>
          <a href="#contact">Կապ մեզ հետ</a>
        </nav>

        <div className={styles.headerActions}>
          
          {/* Language */}
          <div className={`${styles.circleBtn} ${styles.lang}`}>
            ՀՅ
            <div className={styles.langDropdown}>
              <div>RUS</div>
              <div>ENG</div>
            </div>
          </div>

          {/* Phone */}
          <div className={`${styles.circleBtn} ${styles.phone}`}>
            <img src={PhoneIcon} alt="Phone icon" />
            <span>+374 55 12 34 56</span>
          </div>

          {/* Burger */}
          <div
            className={styles.burgerMenu}
            onClick={() => setOpenMenu(true)}
          >
            ☰
          </div>
        </div>
      </div>

      <MobileMenu openMenu={openMenu} setOpenMenu={setOpenMenu} />
    </header>
  );
};

export default Header;