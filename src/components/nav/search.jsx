import { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function SearchBar() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryFromUrl = searchParams.get("q") || "";
  const [keyword, setKeyword] = useState(queryFromUrl);
  const debounceTimer = useRef();

  useEffect(() => {
    setKeyword(queryFromUrl);
  }, [queryFromUrl]);

  useEffect(() => {
    if (!keyword.trim()) return;
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      navigate(`/search?q=${encodeURIComponent(keyword.trim())}`);
    }, 300);
    return () => clearTimeout(debounceTimer.current);
  }, [keyword]);

  function handleSearch(e) {
    e.preventDefault(); // ✅ was e.preventdDefault() — typo fixed
    if (!keyword.trim()) return;
    clearTimeout(debounceTimer.current);
    navigate(`/search?q=${encodeURIComponent(keyword)}`);
  }

  function clearSearch() {
    setKeyword("");
    navigate("/search");
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full md:w-64" /* ✅ w-full on mobile */
    >
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="搜索...."
        className="bg-transparent outline-none flex-1 text-sm"
      />
      {keyword && (
        <button
          type="button"
          onClick={clearSearch}
          className="text-sm font-medium text-gray-600 hover:text-black ml-2"
        >
          ✕
        </button>
      )}
      <button type="submit" className="text-sm font-medium text-gray-600 hover:text-black ml-2">
        搜索
      </button>
    </form>
  );
}

export default SearchBar;
