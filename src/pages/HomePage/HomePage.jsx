import React from "react";
import styles from "../../app.module.scss";

import TopBar from "../../components/Top Bar/TopBar";
import Header from "../../components/Header/Header";
import Herofirst from "../../components/Herofirst/Herofirst";
import Services from "../../components/Services/Services";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroStats from "../../components/HeroStats/HeroStats";
import Contact from "../../components/Contact/Contact";
import Footer from "../../components/Footer/Footer";
import ScrollTop from "../../components/ScrollTop/ScrollTop";

const HomePage = () => {
      return (
    <div className={styles.page}>
      <TopBar />

      <div className={styles.container}>
        <Header />
        <Herofirst/>
        <Services />
        <HeroSection />
        <HeroStats />
        <Contact />
        <ScrollTop />
<ScrollTop />
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
