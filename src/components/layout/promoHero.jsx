import { Link } from "react-router-dom";
import Shoes from "../../assets/shoes.png";
import Clothes from "../../assets/clothes.png";
function PromoHero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Shoes */}
        <div className="relative overflow-hidden rounded-2xl bg-gray-100 group">
          <img
            src={Shoes}
            alt="Shoes"
            className="absolute inset-0 w-full h-full object-cover
              group-hover:scale-105 transition-transform duration-500"
          />

          <div
            className="relative z-10 p-8 h-full flex flex-col justify-end
            bg-linear-to-t from-black/60 to-transparent"
          >
            <h3 className="text-white text-2xl font-bold mb-2">運動鞋精選</h3>
            <p className="text-white/80 text-sm mb-4">日常 × 運動 × 潮流</p>
            <Link
              to="/category/shoes"
              className="inline-block w-fit bg-white text-black
                px-5 py-2 rounded-full text-sm font-medium"
            >
              查看鞋款
            </Link>
          </div>
        </div>

        {/* Clothes */}
        <div className="relative overflow-hidden rounded-2xl bg-gray-100 group">
          <img
            src={Clothes}
            alt="Clothes"
            className="absolute inset-0 w-full h-full object-cover
              group-hover:scale-105 transition-transform duration-500"
          />

          <div
            className="relative z-10 p-8 h-full flex flex-col justify-end
            bg-linear-to-t from-black/60 to-transparent"
          >
            <h3 className="text-white text-2xl font-bold mb-2">夏季服飾</h3>
            <p className="text-white/80 text-sm mb-4">輕裝出行 × 清爽穿搭</p>
            <Link
              to="/category/clothes"
              className="inline-block w-fit bg-white text-black
                px-5 py-2 rounded-full text-sm font-medium"
            >
              查看服飾
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromoHero;
