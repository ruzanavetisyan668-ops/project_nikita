import React from "react";
import Operators from "../../assets/images/Operators.png";
import styles from "./HeroStats.module.scss";

const HeroStats = () => {
  return (
    <>
      {/* HERO 4 */}
    

      {/* STATS */}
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
    
        <section className={styles.hero4}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroLeft}>
            <h4>Հարկավոր է տեքստ</h4>
            <h1>Հարկավոր է տեքստ</h1>
            <p>
              Mobile ID-ն անձի նույնականացման, ինչպես նաև էլեկտրոնային
              եղանակով ստորագրելու հարթակ է: Համակարգը հնարավորություն է
              տալիս ստորագրել ցանկացած փաստաթուղթ առանց հավելյալ ջանքերի:
            </p>
            <button className={styles.btnPrimary}>Իմանալ ավելին</button>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.heroImage}>
              <img src={Operators} alt="Operators" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroStats;