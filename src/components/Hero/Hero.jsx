import React from "react";
import styles from "./Hero.module.scss";
import myVideo from "../../assets/animations/workBlock1_hy.webm";

const Hero = () => {
  return (
    <section className={styles.hero} id="Hero">
      <div className={`container ${styles.heroGrid}`}>

        {/* Left */}
        <div className={styles.heroLeft}>
          <h1>
            Գտիր ծածկագիրը
            <br />
            խցանի տակ
          </h1>

          <p>
            Mobile ID-ն անձի նույնականացման, ինչպես նաև էլեկտրոնային
            եղանակով ստորագրելու հարթակ է։
          </p>

          <button className={styles.btnPrimary}>
            Իմանալ ավելին
          </button>
        </div>

        {/* Right */}
        <div className={styles.heroRight}>
          <div className={styles.heroImage}>
            <video autoPlay loop muted playsInline>
              <source src={myVideo} type="video/webm" />
            </video>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;