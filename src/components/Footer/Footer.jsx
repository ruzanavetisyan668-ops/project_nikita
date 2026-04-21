import React from "react";
import styles from "./Footer.module.scss";  
import Social1 from "../../assets/images/Social1.png";
import Social2 from "../../assets/images/Social2.png";
import Social3 from "../../assets/images/Social3.png";
import Social4 from "../../assets/images/Social4.png";

export default function Footer() {
  return (
    <footer className={styles.footer}>
  <div className={styles.footerInner}>
    <div className={styles.footerText}>
      <p>© 2025 Nikita LLC․</p>
      <p>Բոլոր իրավունքները պաշտպանված են</p>
    </div>
    <div className={styles.socials}>
      <a href="#" aria-label="Instagram">
        <img src={Social1} alt="Instagram" />
      </a>
      <a href="#" aria-label="Facebook">
        <img src={Social2} alt="Facebook" />
      </a>
      <a href="#" aria-label="LinkedIn">
        <img src={Social3} alt="LinkedIn" />
      </a>
      <a href="#" aria-label="YouTube">
        <img src={Social4} alt="YouTube" />
      </a>
    </div>
  </div>
</footer>
  )
}