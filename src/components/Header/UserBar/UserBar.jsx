import { FaUserCircle } from 'react-icons/fa';
import styles from './UserBar.module.css';

function UserBar ({onSignUp}) {
    return (
        <div className={styles.userBar}>
            <button type="button" className={styles.button} onClick={onSignUp}>
                Sign Up
            </button>
            <FaUserCircle className={styles.avatar} aria-hidden="true" />
        </div>
    )
}

export default UserBar

