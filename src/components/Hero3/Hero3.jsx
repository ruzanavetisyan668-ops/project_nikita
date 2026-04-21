import React from "react";
import myVideo from "../../assets/animations/workBlock3_hy.webm";
import styles from "./Hero3.module.scss";

const Hero3 = () => {
  return (
    <section className={styles.hero3}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroLeft}>
          <h1>Ստացիր Քո մրցանակը</h1>
          <p>
            Mobile ID-ն անձի նույնականացման, ինչպես նաև էլեկտրոնային եղանակով
            ստորագրելու հարթակ է: Համակարգը հնարավորություն է տալիս ստորագրել 
            ցանկացած փաստաթուղթ առանց հավելյալ ջանքերի:
          </p>
          <button className={styles.btnPrimary}>Իմանալ ավելին</button>
        </div>

       <div className={styles.heroRight}>
  <div className={styles.heroImage}>
    <video
      autoPlay
      loop
      muted
      playsInline
    >
      <source src={myVideo} type="video/webm" />
    </video>
  </div>
</div>
      </div>
    </section>
  );
};

export default Hero3;