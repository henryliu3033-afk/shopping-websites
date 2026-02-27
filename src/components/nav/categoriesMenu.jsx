import { Link } from "react-router-dom";
import { NAV_CATEGORIES } from "./categories.js";
import { useState } from "react";

function CategoriesMenu({ onClose }) {
  const [openKey, setOpenKey] = useState(null);

  function toggleKey(key) {
    setOpenKey((prev) => (prev === key ? null : key));
  }

  return (
    /* ✅ Desktop: horizontal flex | Mobile: vertical flex-col */
    <nav className="flex flex-col md:flex-row md:gap-6">
      {NAV_CATEGORIES.map((cat) => (
        <div key={cat.key} className="relative">
          <button
            onClick={() => toggleKey(cat.key)}
            className="w-full md:w-auto text-left font-medium px-2 py-2 md:py-1 inline-flex items-center justify-between md:justify-start gap-1 cursor-pointer hover:text-gray-500 transition"
          >
            {cat.label}
            {/* Arrow indicator */}
            <span className={`text-xs transition-transform duration-200 ${openKey === cat.key ? "rotate-180" : ""}`}>
              ▾
            </span>
          </button>

          {/* Submenu */}
          {openKey === cat.key && (
            <div className="
              md:absolute md:left-0 md:top-full md:mt-2 md:shadow-lg md:rounded-md md:min-w-40
              bg-white md:bg-white
              border-l-2 md:border-l-0 border-gray-200 ml-2 md:ml-0
              z-50
            ">
              {cat.subs.map((sub) => (
                <Link
                  onClick={() => { setOpenKey(null); onClose?.(); }}
                  key={sub.key}
                  to={`/category/${cat.key}/${sub.key}`}
                  className="block px-4 py-2 text-sm hover:bg-gray-100 whitespace-nowrap"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}

export default CategoriesMenu;
