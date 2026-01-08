import { Link } from "react-router-dom";
import promoImage from "../../assets/promoBanner.png";
import ProductCard from "../product/productCard";
import { useEffect, useState } from "react";

function PromoBanner() {
  const [newProducts, setNewProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchNewProducts() {
      setLoading(true);
      try {
        const response = await fetch("https://dummyjson.com/products?limit=20");
        const data = await response.json();
        const derivedNew = data.products
          .sort((a, b) => b.id - a.id)
          .slice(0, 4);
        setNewProducts(derivedNew);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    }
    fetchNewProducts();
  }, []);
  {
    loading ? (
      <div>Loading...</div>
    ) : (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {newProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    );
  }

  return (
    <>
      <section className="max-w-6xl mx-auto px-6 mt-24">
        <div className="relative h-64 rounded-2xl overflow-hidden">
          <img
            src={promoImage}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 h-full flex flex-col justify-center px-10 text-white bg-black/40">
            <h3 className="text-3xl font-bold mb-2">夏季限定 X 全場8折</h3>
            <p className="mb-4">輕裝上陣,立即選購</p>
            <Link
              to="/cart"
              className="inline-block bg-white text-black px-6 py-2 rounded-full w-fit"
            >
              去逛逛
            </Link>
          </div>
        </div>
      </section>
      <section className="max-2-6xl mx-auto px-6 mt-24">
        <h2 className="text-2xl font-bold mb-6">新品上架</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {newProducts.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}

export default PromoBanner;
