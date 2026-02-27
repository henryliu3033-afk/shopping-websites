import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../product/productCard";

function SearchPage() {
  const [params] = useSearchParams();
  const keyword = params.get("q");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!keyword) return;
    async function fetchSearch() {
      setLoading(true);
      const response = await fetch(`https://dummyjson.com/products/search?q=${keyword}`);
      if (!response.ok) throw new Error("cant find what you searched");
      const data = await response.json();
      setProducts(data.products);
      setLoading(false);
    }
    fetchSearch();
  }, [keyword]);

  if (!keyword) return <div />;
  if (loading) return <div className="text-center py-20">搜索中...</div>;
  if (products.length === 0) return <div className="text-center py-20">找不到哦</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-xl font-semibold mb-6">搜尋結果：{keyword}</h1>
      {/* ✅ was "gird" — typo fixed to "grid" */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default SearchPage;
