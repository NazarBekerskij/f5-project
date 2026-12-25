import { useCallback, useState } from "react";
import Modal from "../Modal/Modal";
import Logo from "./Logo/Logo";
import Navigation from "./Navigation/Navigation";
import UserBar from "./UserBar/UserBar";
import MobileMenu from "./MobileMenu/MobileMenu";
import SignUpForm from "./SignUpForm/SignUpForm";
import styles from "./Header.module.css";

function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);

  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const handleSignUp = (user) => {
    console.log(user);
    
    closeModal();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.wrapper}`}>
        <Logo />

        <div className={styles.desktopMenu}>
          <Navigation />
          <UserBar onSignUp={openModal} />
        </div>

        <MobileMenu onSignUp={openModal} />
      </div>

      {isModalOpen && (
        <Modal onClose={closeModal}>
          <SignUpForm onSubmit={handleSignUp} />
        </Modal>
      )}
    </header>
  );
}

export default Header;
