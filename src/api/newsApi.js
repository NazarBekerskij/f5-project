const BASE_URL = "https://content.guardianapis.com/search";
const API_KEY = import.meta.env.VITE_GUARDIAN_KEY;


export const fetchPetsNews = async (page = 1) => {

const response = await fetch(`${BASE_URL}?q=pets&show-fields=thumbnail&page-size=4&page=${page}&api-key=${API_KEY}`);

if(!response.ok) {
    throw new Error('Failed to load news')
}

const data = await response.json();
    

  return data.response.results.map((item) => ({
    id: item.id,
    title: item.webTitle,
    url: item.webUrl,
    image: item.fields?.thumbnail,
  }));
};


