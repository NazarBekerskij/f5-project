import { useEffect, useState } from "react";
import { fetchNatureImages } from "../../api/pixabay";
import styles from "./Gallery.module.css";

function Gallery() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);


  
  useEffect(() => {
    const loadImages = async () => {
      setIsLoading(true);
      try {
        const data = await fetchNatureImages();
        setImages(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadImages();
  }, []);

  return (
    <section className={styles.gallery}>
      <div className="container">
        <h2 className={styles.title}>Beautiful nature</h2>

        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        <ul className={styles.list}>
          {images.map(({ id, image, alt }) => (
            <li key={id} className={styles.item}>
              <img src={image} alt={alt} className={styles.image} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Gallery;