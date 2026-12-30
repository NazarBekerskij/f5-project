import styles from "./CityCard.module.css";

function CityCard({ city, country, temp, description, icon }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.city}>{city}</h3>
        <span className={styles.country}>{country}</span>
      </div>

      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
        className={styles.icon}
      />

      <p className={styles.temp}>{temp}°C</p>
      <p className={styles.description}>{description}</p>
    </article>
  );
}

export default CityCard;