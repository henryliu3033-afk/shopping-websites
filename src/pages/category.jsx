import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/product/productCard";

/**
 * cat: 一级分类（clothes / shoes / beauty）
 * sub: 二级分类（mens-shirts / mens-shoes / fragrances）
 */

export function Category() {
  const { cat, sub } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /**
   * 一级分类的「默认 API 分类」
   * 👉 只有在「没有 sub」时才会用
   */
  const CATEGORY_DEFAULT_API = {
    clothes: "mens-shirts",
    shoes: "mens-shoes",
    beauty: "fragrances",
    tech: "smartphones",
    home: "furniture",
  };

  useEffect(() => {
    if (!cat) return;

    // ✅ 有 sub 就用 sub
    // ✅ 没 sub 才用一级默认
    const apiCategory = sub || CATEGORY_DEFAULT_API[cat];

    if (!apiCategory) {
      setProducts([]);
      return;
    }

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://dummyjson.com/products/category/${apiCategory}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [cat, sub]);

  /* ====== UI 状态 ====== */
  if (loading) return <div className="p-10">Loading...</div>;
  if (error) return <div className="p-10 text-red-500">{error}</div>;
  if (products.length === 0) return <div className="p-10">沒有商品</div>;

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold capitalize">{sub || cat}</h2>
          <p className="text-sm text-gray-500 mt-1">
            共 {products.length} 件商品
          </p>
        </div>

        {/* 商品 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
