import DateInfo from './DateInfo/DateInfo';
import styles from './Hero.module.css';

import SearchForm from './SearchForm/SearchForm';

function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>Weather dashboard</h1>

        <div className={styles.info}>
          <p className={styles.text}>
            Create your personal list of favorite cities and always be aware of the weather.
          </p>
          <DateInfo />
        </div>
        <SearchForm/>
      </div>
    </section>
  );
}

export default Hero;