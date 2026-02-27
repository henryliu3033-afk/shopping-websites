import { Link, useParams } from "react-router-dom";
import { NAV_CATEGORIES } from "./categories";

function CategorySidebar() {
  const { cat, sub } = useParams();
  const current = NAV_CATEGORIES.find((c) => c.key === cat);
  if (!current) return null;

  return (
    /* ✅ w-56 fixed → responsive: full width on mobile, w-48 on desktop */
    <aside className="w-full md:w-48 shrink-0">
      <h3 className="font-semibold mb-4 text-lg">{current.label}</h3>
      {/* ✅ On mobile: horizontal scrollable pills. Desktop: vertical list */}
      <ul className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
        <li>
          <Link
            to={`/category/${cat}/${current.subs[0].key}`}
            className={`block px-3 py-2 rounded whitespace-nowrap text-sm ${
              !sub ? "bg-black text-white" : "hover:bg-gray-100"
            }`}
          >
            全部
          </Link>
        </li>
        {current.subs.map((s) => (
          <li key={s.key}>
            <Link
              to={`/category/${cat}/${s.key}`}
              className={`block px-3 py-2 rounded capitalize whitespace-nowrap text-sm ${  /* ✅ was "blcok" typo */
                sub === s.key ? "bg-black text-white" : "hover:bg-gray-100"
              }`}
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default CategorySidebar;
