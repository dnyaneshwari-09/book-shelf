import SearchBar from "./SearchBar";

function NavBar({ onSearch }) {
  return (
    <>
      <nav class="navbar bg-body-tertiary fixed-top ">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            Book Shelf
          </a>

          <SearchBar onSearch={onSearch} />
          {/* <form class="d-flex mt-3" role="search">
                <input
                  class="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button class="btn btn-outline-success" type="submit">
                  Search
                </button>
              </form> */}
        </div>
      </nav>
    </>
  );
}

export default NavBar;
