import React from "react";
import styles from "./Herofirst.module.scss";
import Pause from "../../assets/images/pause.png";

import FacebookLogo from "../../assets/images/facebook.png";
import VivaLogo from "../../assets/images/viva.png";
import GmailImg from "../../assets/images/gmail.png";
import TeamLogo from "../../assets/images/teams.png";
import EurovisionLogo from "../../assets/images/eurovision.png";
import UcomLogo from "../../assets/images/ucom.png";

import myVideo from "../../assets/animations/main_hy.webm";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const HeroSection = () => {
  const partners = [
    { img: FacebookLogo, alt: "Facebook" },
    { img: VivaLogo, alt: "Viva" },
    { img: GmailImg, alt: "Gmail" },
    { img: TeamLogo, alt: "Team" },
    { img: EurovisionLogo, alt: "Eurovision" },
    { img: UcomLogo, alt: "Ucom" },
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <section className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>

            {/* LEFT */}
            <div className={styles.heroLeft}>
              <h1>
                Խելացի մարքեթինգ,<br />
                Ձեր բիզնեսի համար 💡
              </h1>

              <p>
                Ուղարկեք զանգվածային SMS և WEB հաղորդագրություններ արագ և արդյունավետ։
              </p>

              <div className={styles.heroActions}>
                <button className={styles.btnPrimary}>Կապ մեզ հետ</button>
                <img src={Pause} alt="pause" />
              </div>
            </div>

            {/* RIGHT */}
            <div className={styles.heroRight}>
              <div className={styles.heroImage}>
                <video autoPlay loop muted playsInline>
                  <source src={myVideo} type="video/webm" />
                </video>
              </div>
            </div>

          </div>

          <p className={styles.heroCenter}>
            Միացե՛ք արդեն աճող 4000+ ընկերություններին
          </p>
        </section>

        <section className={styles.partners}>
          <div className={`container ${styles.partnersInner}`}>

            <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={16}
                slidesPerView={2}
                loop={true}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
                pagination={{
                  clickable: true,
                  dynamicBullets: true
                }}
                breakpoints={{
                  1024: {
                    slidesPerView: 6,
                    autoplay: false,
                    loop: false,
                  },
                }}
                className={styles.partnersSlider}
            >
              {partners.map((partner, idx) => (
                  <SwiperSlide key={idx} className={styles.slide}>
                    <div className={styles.partner}>
                      <img src={partner.img} alt={partner.alt} />
                    </div>
                  </SwiperSlide>
              ))}
            </Swiper>

          </div>
        </section>
      </div>
    </div>
  );
};

export default HeroSection;