import { useEffect, useState } from "react";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import CityCard from "./components/CityCard/CityCard";
import News from "./components/News/News";
import Gallery from "./components/Gallery/Gallery";
import Footer from "./components/Footer/Footer";

import { fetchCurrentWeather } from "./api/weather";

function App() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetchCurrentWeather("Kyiv").then(setWeather);
  }, []);

  return (
    <>
      <Header />

      <main>
        <Hero />
        {weather && <CityCard {...weather} />}
        <News />
        <Gallery />
      </main>

      <Footer />
    </>
  );
}

export default App;