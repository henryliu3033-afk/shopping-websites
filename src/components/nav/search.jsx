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
    debounceTimer && clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      navigate(`/search?q=${encodeURIComponent(keyword.trim())}`);
    }, 300);
    return () => clearTimeout(debounceTimer.current);
  }, [keyword]);

  function handleSearch(e) {
    e.preventdDefault();
    if (!keyword.trim()) return;
    clearTimeout(debounceTimer.current);
    navigate(`/search?q=${encodeURIComponent(keyword)}`);
  }

  function clearSeach() {
    setKeyword("");
    navigate("/search");
  }
  return (
    <>
      <form
        onSubmit={handleSearch}
        className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-64"
      >
        <input
          type="text"
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value);
          }}
          placeholder="搜索...."
          className="bg-transparent outline-none flex-1 text-sm"
        />
        {keyword && (
          <button
            type="submit"
            onClick={clearSeach}
            className="text-sm font-medium text-gray-600 hover:text-black"
          >
            搜索
          </button>
        )}
      </form>
    </>
  );
}
export default SearchBar;
