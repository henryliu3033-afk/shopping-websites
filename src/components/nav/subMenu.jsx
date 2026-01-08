import { Link, useParams } from "react-router-dom";
import { NAV_CATEGORIES } from "./categories";

function CategorySidebar() {
  const { cat, sub } = useParams();
  const current = NAV_CATEGORIES.find((c) => c.key === cat);
  if (!current) return null;

  return (
    <>
      <aside className="w-56 shrink-0">
        <h3 className="font-semibold mb-4">{current.label}</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <Link
              to={`/category/${cat}/${current.subs[0].key}`}
              className={`block px-3 py-2 rounded ${
                !sub ? "bg-black text-white " : "hover:bg-gray-100"
              }`}
            >
              全部
            </Link>
          </li>
          {current.subs.map((s) => (
            <li key={s.key}>
              <Link
                to={`/category/${cat}/${s.key}`}
                className={`blcok px-3 py-2 rounded capitalize ${
                  sub === s.key ? "bg-black text-white" : "bg-gray-100"
                }`}
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default CategorySidebar;
