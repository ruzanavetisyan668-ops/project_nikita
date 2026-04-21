import React from "react";
import styles from "./Stats.module.scss";

const Stats = () => {
  return (
       <section className={styles.stats} id="advantages">
        <div className={`container ${styles.statsInner}`}>
        <div className={styles.stat}>
          <h2>180+</h2>
          <p>Countries Supported</p>
        </div>

        <div className={styles.stat}>
          <h2>40K+</h2>
          <p>Affiliates</p>
        </div>

        <div className={styles.stat}>
          <h2>$7M</h2>
          <p>Commissions Paid</p>
        </div>
      </div>
    </section>
  );
};

export default Stats;