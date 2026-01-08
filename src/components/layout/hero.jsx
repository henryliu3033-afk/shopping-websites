import { Link } from "react-router-dom";
import HeroImage from "../../assets/hero.png";

function Hero() {
  return (
    <section className="relative h-130 md:h-150 overflow-hidden ">
      <img
        src={HeroImage}
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover object-right"
      />

      <div className="absolute inset-0 bg-linear-to-r from-white/80 via-white/40 to-transparent" />

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-xl ml-16 md:ml-24">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            夏日輕裝出行
          </h1>

          <p className="text-lg text-gray-700 mb-6">舒適 × 質感 × 日常風格</p>

          <Link
            to="/category/shoes"
            className="inline-block bg-black text-white px-7 py-3 rounded-full font-medium hover:bg-neutral-800 transition"
          >
            立即選購
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
