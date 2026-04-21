import React from "react";
import styles from "./Hero2.module.scss";
import myVideo from "../../assets/animations/workBlock2_hy.webm";

const Hero2 = () => {
  return (
    <section className={styles.hero2}>
      <div className={`container ${styles.heroGrid}`}>

        {/* Video */}
        <div className={styles.heroRight}>
          <div className={styles.heroImage}>
            <video autoPlay loop muted playsInline>
              <source src={myVideo} type="video/webm" />
            </video>
          </div>
        </div>

        {/* Text */}
        <div className={styles.heroLeft}>
          <h1>
            Մուտքագեք ծածկագիրը մեր պլատֆորմում
          </h1>

          <p>
            Mobile ID-ն անձի նույնականացման, ինչպես նաև էլեկտրոնային եղանակով
            ստորագրելու հարթակ է: Համակարգը հնարավորություն է տալիս ստորագրել 
            ցանկացած փաստաթուղթ առանց հավելյալ ջանքերի:
            Ուղարկել SMS կարճ համարին
            Ուղարկել կոդը "պլատֆորմով"
          </p>

          <div className={styles.heroActions}>
            <button className={styles.btnPrimary}>
              Իմանալ ավելին
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero2;