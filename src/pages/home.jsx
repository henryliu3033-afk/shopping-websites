import Hero from "../components/layout/hero.jsx";
import Footer from "../components/layout/footer.jsx";
import PromoHero from "../components/layout/promoHero.jsx";
import PromoBanner from "../components/layout/promoBanner.jsx";
import ProductCard from "../components/product/productCard.jsx";
import { useState, useEffect } from "react";

function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchFeatured() {
      setLoading(true);
      try {
        const response = await fetch("https://dummyjson.com/products?limit=20");
        const data = await response.json();
        const picked = data.products.slice(0, 6);
        setFeatured(picked);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);
  return (
    <div>
      <Hero />
      <PromoHero />
      <PromoBanner />
      <Footer />
    </div>
  );
}
export default HomePage;
