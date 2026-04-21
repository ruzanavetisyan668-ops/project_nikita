import React, { useEffect, useRef } from "react";
import styles from "./Contact.module.scss";
import { Checkbox } from "antd";
import "antd/dist/reset.css"; 

const YandexMap = () => {
  const mapRef = useRef(null);

  useEffect(() => {
    if (window.ymaps) {
      window.ymaps.ready(() => {
        new window.ymaps.Map(mapRef.current, {
          center: [40.177200, 44.503490], 
          zoom: 10,
          controls: ["zoomControl", "geolocationControl"],
        });
      });
    }
  }, []);

  return (
    <div
      ref={mapRef}
      style={{
        width: "100%",
        aspectRatio: "598 / 826",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    ></div>
  );
};

const Contact = () => {
  return (
    <section className={styles.contact} id="contact">
      <div className={`${styles.contactInner} container`}>
        <div className={styles.contactContainer}>

          <div className={styles.contactForm}>
            <h2 className={styles.title}>Կապ մեզ հետ</h2>
            <p className={styles.desc}>
              Մենք տրամադրում ենք շուրջօրյա ծառայություն, խնդրում ենք զանգահարել 0105128888:
            </p>

            <form className={styles.form}>

              <div className={styles.row}>
              <div className={styles.nameField}>
                   <label>Անուն*</label>
                   <input type="text" required />
              </div>

              <div className={styles.surnameField}>
                    <label>Ազգանուն*</label>
                  <input type="text" required />
                    </div>
              </div>

              <div className={styles.field}>
                <label>Էլ․ փոստ*</label>
                <input type="text" required />
              </div>

              <div className={styles.field}>
                <label>Հեռախոս*</label>
                <div className={styles.phoneRow}>
                  <select>
                    <option value="+374">🇦🇲 +374</option>
                  </select>
                  <input type="tel" required />
                </div>
              </div>

              <div className={styles.field}>
                <label>Բովանդակություն*</label>
                <textarea />
              </div>

              <div className={styles.checkboxes}>
                <div className={styles.checkboxColumn}>
                  <Checkbox>SMS ծանուցումներ</Checkbox>
                  <Checkbox>Զանգահարել հետո</Checkbox>
                </div>

                <div className={styles.checkboxColumn}>
                  <Checkbox>Առաքում / այցի հարց</Checkbox>
                  <Checkbox>Այլ</Checkbox>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Ուղարկել
              </button>

            </form>
          </div>

          <div className={styles.contactMap}>
            <YandexMap />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;