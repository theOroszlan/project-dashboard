function SearchBar({ query, setQuery, className = "" }) {
  return (
    <input
      className={`search-bar ${className}`}
      type="search"
      placeholder="search....."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchBar;
