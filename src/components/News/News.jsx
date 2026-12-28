import { useEffect, useState } from "react";
import { fetchPetsNews } from "../../api/newsApi";
import styles from "./News.module.css";
import NewsItem from "./NewsItem/NewsItem";

function News() {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadNews = async () => {
      setIsLoading(true);

      try {
        const data = await fetchPetsNews();
        setNews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadNews();
  }, []);

  return (
    <section className={styles.news}>
      <div className="container">
        <h2 className={styles.title}>Interacting with our pets</h2>

        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        <ul className={styles.list}>
          {news.map(({ id, image, title, url }) => (
            <NewsItem key={id} image={image} title={title} url={url} />
          ))}
        </ul>
        <button type="button" className={styles.button}>
          See more
        </button>
      </div>
    </section>
  );
}

export default News;
