import React from "react";
import styles from "./HeroSection.module.scss";

import myVideo1 from "../../assets/animations/workBlock1_hy.webm";
import myVideo2 from "../../assets/animations/workBlock2_hy.webm";
import myVideo3 from "../../assets/animations/workBlock3_hy.webm";

const heroData = [
  {
    id: 1,
    title: "Գտիր ծածկագիրը խցանի տակ",
    description:
      "Mobile ID-ն անձի նույնականացման, ինչպես նաև էլեկտրոնային եղանակով ստորագրելու հարթակ է։",
    button: "Իմանալ ավելին",
    video: myVideo1,
  },

  {
    id: 2,
    title: "Մուտքագեք ծածկագիրը մեր պլատֆորմում",
    description:
      "Mobile ID-ն անձի նույնականացման, ինչպես նաև էլեկտրոնային եղանակով ստորագրելու հարթակ է: Համակարգը հնարավորություն է տալիս ստորագրել ցանկացած փաստաթուղթ առանց հավելյալ ջանքերի:",
    button: "Իմանալ ավելին",
    video: myVideo2,
  },

  {
    id: 3,
    title: "Ստացիր Քո մրցանակը",
    description:
      "Mobile ID-ն անձի նույնականացման, ինչպես նաև էլեկտրոնային եղանակով ստորագրելու հարթակ է: Համակարգը հնարավորություն է տալիս ստորագրել ցանկացած փաստաթուղթ առանց հավելյալ ջանքերի:",
    button: "Իմանալ ավելին",
    video: myVideo3,
  },
];

const HeroSection = () => {
  return (
    <div className={styles.wrapper}>
      {heroData.map((item) => (
        <section className={styles.hero} key={item.id}>
          <div
            className={styles.heroGrid}
          >
            <div className={styles.heroLeft}>
              <h1>{item.title}</h1>
              <p>{item.description}</p>
              <button className={styles.btnPrimary}>
                {item.button}
              </button>
            </div>

            <div className={styles.heroRight}>
              <div className={styles.heroImage}>
                <video autoPlay loop muted playsInline>
                  <source src={item.video} type="video/webm" />
                </video>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default HeroSection;