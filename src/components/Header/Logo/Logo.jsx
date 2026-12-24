import logo from '../../../assets/logo.png';
import styles from './Logo.module.css';

function Logo () {
    return (
        <a href="/" className={styles.logo} aria-label="24/7 forecast — home">
            <img src={logo} alt="24/7 forecast" className={styles.image} />
        </a>
    )
}

export default Logo