import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import RatingStars from "../components/product/ratingStars";
import { useCart } from "../cart/cartProvider.jsx";

function productDetail() {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [product, setProducts] = useState("");
  const { addToCart } = useCart();
  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
          throw new Error("failed to fetch");
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);
  if (loading) return <div>loading</div>;
  if (error) return <div>{error}</div>;
  if (!product) return null;
  return (
    <>
      <div className="p-6 max-w-4xl">
        <Link to={-1} className="underline">
          <FontAwesomeIcon icon={faArrowLeft} />
          back
        </Link>
        <div className="mt-4 grid grid-cols-1 md:grid-col-2 gap-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-80 object-contain rounded-lg"
          />
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold">{product.id}</h1>
            <div className="flex items-center gap-2">
              <RatingStars rating={product.rating} />
              <span className="text-sm text-gray-500">{product.rating}</span>
            </div>
            <p className="text-xl font-bold">{product.price}</p>
            <p className="text-gray-700">{product.description}</p>
            <p className="text-sm text-gray-500">
              Brand:{product.brand},Stock:{product.stock}
            </p>
            <button
              onClick={() => addToCart(product)}
              className="mt-2 px-4 py-2 rounded bg-black text-white w-fit cursor-pointer"
            >
              加入購物車
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default productDetail;
