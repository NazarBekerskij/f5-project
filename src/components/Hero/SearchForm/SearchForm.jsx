import { FiSearch } from 'react-icons/fi';
import styles from './SearchForm.module.css';

function SearchForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        name="city"
        placeholder="Search location..."
        aria-label="Search location"
      />
      <button className={styles.button} type="submit" aria-label="Search">
        <FiSearch className={styles.icon} aria-hidden="true" />
      </button>
    </form>
  );
}

export default SearchForm;