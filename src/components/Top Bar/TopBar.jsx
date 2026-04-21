import React, { useState } from "react";
import styles from "./TopBar.module.scss";
import ArrowIcon from "../../assets/images/arrow_outward.png";

const TopBar = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className={styles.topBar}>
      <p>
        Հատուկ առաջարկ 🔥 Բարձրացրեք Ձեր փորձառությունը Nikita-ի հետ{" "}

        <a href="#" className={styles.seeMore}>
          Տեսնել ավելին
          <img src={ArrowIcon} alt="arrow" />
        </a>
      </p>

      {/* X button */}
      <button
        className={styles.closeBtn}
        onClick={() => setVisible(false)}
      >
        ✕
      </button>
    </div>
  );
};

export default TopBar;