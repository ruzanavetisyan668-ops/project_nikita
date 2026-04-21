import React from "react";
import Operators from "../../assets/images/Operators.png"; 
import styles from "./Hero4.module.scss";

const Hero4 = () => {
  return (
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
  );
};

export default Hero4;