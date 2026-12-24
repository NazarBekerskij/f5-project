import { useCallback, useState } from "react";
import Modal from "../Modal/Modal";
import Logo from "./Logo/Logo";
import Navigation from "./Navigation/Navigation";
import UserBar from "./UserBar/UserBar";
import SignUpForm from "./SignUpForm/SignUpForm";
import styles from "./Header.module.css";

function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);

  
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const handleSignUp = () => {
    closeModal();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.wrapper}`}>
        <Logo />
        <Navigation />
        <UserBar onSignUp={openModal} />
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