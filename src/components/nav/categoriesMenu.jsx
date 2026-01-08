import { Link } from "react-router-dom";
import { NAV_CATEGORIES } from "./categories.js";
import { useState } from "react";

function CategoriesMenu() {
  const [openKey, setOpenKey] = useState(null);
  function toggleKey(key) {
    setOpenKey((prev) => (prev === key ? null : key));
  }
  return (
    <nav className="flex gap-6">
      {NAV_CATEGORIES.map((cat) => (
        <div key={cat.key} className="relative ">
          <button
            onClick={() => toggleKey(cat.key)}
            className="font-medium px-2 py-1 inline-block cursor-pointer"
          >
            {cat.label}
          </button>

          {/* 二级 */}
          {openKey === cat.key && (
            <div
              className="
              absolute left-0 top-full mt-2
              hover:block
              bg-white shadow-lg rounded-md
              min-w-40
              z-50
            "
            >
              {cat.subs.map((sub) => (
                <Link
                  onClick={() => setOpenKey(null)}
                  key={sub.key}
                  to={`/category/${cat.key}/${sub.key}`}
                  className="
                  block px-4 py-2 text-sm
                  hover:bg-gray-100
                  whitespace-nowrap
                "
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
