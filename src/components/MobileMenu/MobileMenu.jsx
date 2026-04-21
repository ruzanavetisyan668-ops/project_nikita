import React from "react";
import styles from "./mobile-menu.module.scss";

const MobileMenu = ({ openMenu, setOpenMenu }) => {
  return (
    <div className={`${styles.mobile_menu} ${openMenu ? styles.active : ""}`}>
      
      <div className={styles.mobile_header}>
        <button className={styles.close_btn} onClick={() => setOpenMenu(false)}>
          ✕
        </button>
      </div>

      <nav className={styles.mobile_nav}>
        <a href="#">Մեր ծառայությունները</a>
        <a href="#">Ինչպես է աշխատում</a>
        <a href="#">Առավելություններ</a>
        <a href="#">Կապ մեզ հետ</a>
      </nav>

    </div>
  );
};

export default MobileMenu;