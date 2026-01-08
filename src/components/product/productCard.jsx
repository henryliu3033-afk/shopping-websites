import { useCart } from "../../cart/cartProvider";
import RatingStars from "./ratingStars";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <>
      <div className="relative group border rounded-lg p-5 flex flex-col gap-2 hover:shadow-lg transition">
        <Link to={`/product/${product.id}`}>
          <div className="h-52 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-full object-contain transition-transform duration-300
      group-hover:scale-110"
            />
          </div>

          <div className="p-4 flex flex-col gap-2">
            <h3 className="font-medium text-sm line-clamp-2 min-h-10">
              {product.title}
            </h3>

            <RatingStars rating={product.rating} />
            <p className="font-bold">${product.price}</p>
          </div>
        </Link>
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-4 left-1/2 -translate-x-1/2
          bg-black text-white text-sm px-4 py-2 rounded-full
          opacity-0 group-hover:opacity-100
          transition-opacity cursor-pointer"
        >
          加入購物車
        </button>
      </div>
    </>
  );
}

export default ProductCard;
