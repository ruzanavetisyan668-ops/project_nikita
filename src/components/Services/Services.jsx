import React from "react";
import Card1 from "../../assets/images/card1.png";
import Card2 from "../../assets/images/card2.png";
import Card3 from "../../assets/images/card3.png";
import styles from "./Services.module.scss";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const Services = () => {
  const cards = [
    {
      img: Card1,
      title: "ՍՄՍ և ՎԵԲ",
      description:
        "Բաժանորդներին հնարավորություն է տրվում հաղորդագրություն ուղարկել և՛ SMS-ի միջոցով, և՛ WEB կայքով:",
    },
    {
      img: Card2,
      title: "ՎԵԲ",
      description:
        "Բաժանորդներին հնարավորություն է տրվում հաղորդագրություն ուղարկել միայն WEB-ի միջոցով:",
    },
    {
      img: Card3,
      title: "ՍՄՍ",
      description:
        "Բաժանորդներին հնարավորություն է տրվում հաղորդագրություն ուղարկել միայն SMS-ի միջոցով:",
    },
  ];

  return (
    <section className={styles.services} id="services">
      <div className="container">
                <h2 className={styles.title}>Մեր ծառայությունները 🚀</h2>
        <div className={styles.desktopView}>
          {cards.map((card, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.Card}>
                <img src={card.img} alt={card.title} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.mobileView}>
         <Swiper
  modules={[Pagination]}
  slidesPerView={"auto"}
  spaceBetween={16}
  pagination={{ clickable: true }}
  className={styles.servicesSlider}
>
            {cards.map((card, index) => (
              <SwiperSlide key={index}>
                <div className={styles.serviceCard}>
                  <div className={styles.Card}>
                    <img src={card.img} alt={card.title} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Services;
