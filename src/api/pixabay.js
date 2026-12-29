const BASE_URL = "https://pixabay.com/api/"
const API_KEY = import.meta.env.VITE_PIXABAY_KEY;

export const fetchNatureImages = async () => {
      const response = await fetch(
    `${BASE_URL}?key=${API_KEY}&q=nature&image_type=photo&orientation=horizontal&category=nature&safesearch=true&per_page=5`
  );

  if(!response.ok) {
    throw new Error ("Failed to load images")
  }

  const data = await response.json()

  return (
    data.hits.map((item) => ({
        id: item.id,
        image: item.webformatURL,
        alt: item.tags,
    }))
  )
}