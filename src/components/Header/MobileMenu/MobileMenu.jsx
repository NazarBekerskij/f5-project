import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import Navigation from "../Navigation/Navigation";
import UserBar from "../UserBar/UserBar";
import styles from "./MobileMenu.module.css";

function MobileMenu({ onSignUp }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleSignUp = () => {
    setIsOpen(false);
    onSignUp();
  };

  return (
    <div className={styles.mobileMenu}>
      <button type="button" className={styles.toggle} onClick={toggleMenu}>
        Menu
        <FiChevronDown
          className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}
        />
      </button>

      {isOpen && (
        <div className={styles.panel}>
          <div className={`container ${styles.panelInner}`}>
            <Navigation />
            <UserBar onSignUp={handleSignUp} />
          </div>
        </div>
      )}
    </div>
  );
}

export default MobileMenu;