import styles from "./NewsItem.module.css";

function NewsItem({ image, title, url }) {
  return (
    <li className={styles.item}>
      <a
        href={url}
        target="_blank"
        rel="noopenere referrer"
        className={styles.link}
      >
        <img src={image} alt={title} className={styles.image} />
        <p className={styles.title}>{title}</p>
      </a>
    </li>
  );
}


export default NewsItem