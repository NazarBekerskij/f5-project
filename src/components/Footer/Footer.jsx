import Logo from "../Header/Logo/Logo";
import styles from "./Footer.module.css";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.wrapper}`}>
        <Logo />

        <address className={styles.address}>
          <h3 className={styles.title}>Address</h3>
          <p className={styles.text}>
            Svobody str. 35
            <br />
            Kyiv
            <br />
            Ukraine
          </p>
        </address>

        <div>
          <h3 className={styles.title}>Contact us</h3>
          <ul className={styles.socials}>
            <li>
              <a href="https://instagram.com" className={`${styles.social} ${styles.instagram}`}>
                <FaInstagram />
              </a>
            </li>

            <li>
              <a href="https://facebook.com" className={`${styles.social} ${styles.facebook}`}>
                <FaFacebookF />
              </a>
            </li>

            <li>
              <a href="https://whatsapp.com" className={`${styles.social} ${styles.whatsapp}`}>
                <FaWhatsapp />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;