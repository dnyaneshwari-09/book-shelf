import { useState } from "react";
function SearchBar({ onSearch }) {
  const [SearchTerm, setSearchTerm] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    onSearch(SearchTerm);
    setSearchTerm("");
  }
  return (
    <div>
      <form class="d-flex mt-3" role="search" onSubmit={handleSubmit}>
        <input
          class="form-control me-2"
          type="text"
          value={SearchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search"
          aria-label="Search"
        />
        <button class="btn btn-outline-success" type="submit">
          Search
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
