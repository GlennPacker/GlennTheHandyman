import ContactForm from "@/components/contactForm/ContactForm";
import styles from "./contact.module.css";
import Button from 'react-bootstrap/Button';
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Contact | Glenn The Handyman',
  description: 'Getting in contact with Glenn The Handyman for property maintenance, gardening, repairs and home improvements in Haute-Vienne, Creuse and Indre.',
}

export default function Contact() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <h1>
          Contact
        </h1>

        <div className={styles.layout}>
          <div className={styles.form}>
            <div className={styles.twoColumn}>
              <ContactForm />
              <img src="/contact.png" alt="Glenn The Handyman" className={styles.contactImage} height="300" />
            </div>

          </div>

          <div className={styles.contactDetailsGrid}>
            <div className="ps-5">
              <div className={styles.contactDetailsGrid}>
                <div><strong>Email:</strong></div>
                <div>glenn@glennthehandyman.eu</div>
                <div><strong>Phone:</strong></div>
                <div>
                  <span className="pr-2">+33 7 70 26 20 89</span>
                  <Button
                    href="https://calendly.com/vue-du-vallon"
                    target="_blank"
                    color="secondary"
                    variant="success"
                    className="btn btn-sm pl-2"
                  >
                    Schedule a call
                  </Button>
                </div>
                <div>
                  <a
                    href="https://www.facebook.com/profile.php?id=61557315565267"
                    target="_blank"
                  >
                    <img
                      src="/facebook.png"
                      alt="facebook"
                      height="25px"
                    />
                  </a>

                  <a
                    href="https://www.instagram.com/glennthehandyman/"
                    target="_blank"
                  >
                    <img
                      className={styles.insta}
                      src="/Insta.png"
                      alt="Instagram"
                      height="35px"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main >
  );
}
