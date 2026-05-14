import { useEffect, useState } from "react";
import { fetchBooks } from "../services/api-client";
// import useBooks from "../services/useBooks";
import BookModal from "./BookModal";
function FetchBooks({ searchTerm }) {
  //   const { books, loading, setSearchTerm } = useBooks("java");
  const [books, setBooks] = useState([]);
  //   const [SearchTerm, setSearchTerm] = useState("javascript");
  const [loading, setLoading] = useState(false);
  // Modal state
  const [selectedBook, setSelectedBook] = useState(null);
  const [showModal, setShowModal] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const loadBooks = async () => {
      if (!searchTerm) return; // Don't fetch if no search term

      setLoading(true);
      try {
        const booksData = await fetchBooks(searchTerm); // Use the API client
        setBooks(booksData);
        console.log(booksData);
      } catch (error) {
        console.error("Error fetching books:", error);
        setBooks([]); // Clear books on error
      } finally {
        setLoading(false); // Always set loading to false
      }
    };
    loadBooks();
    return () => {
      controller.abort();
    };
  }, [searchTerm]);

  // Handle opening modal
  const handleShowMore = (book) => {
    setSelectedBook(book);
    setShowModal(true);
  };
  // Handle closing modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedBook(null);
  };

  return (
    <div className="container">
      <h1 className="mt-5">Bookshelf</h1>
      {/* Show loader when loading is true */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading books...</p>
        </div>
      )}
      {!loading && (
        <div className="row">
          {books.slice(0, 10).map((book, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card h-100">
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  className="card-img-top"
                  alt={book.title}
                />

                <div className="card-body">
                  <h5>{book.title}</h5>

                  <p>{book.author_name?.[0]}</p>
                  {/* Show More Button */}
                  <button
                    className="btn btn-primary mt-auto"
                    onClick={() => handleShowMore(book)}
                  >
                    Show More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* No books found message */}
      {!loading && books.length === 0 && (
        <div className="text-center my-4">
          <p>No books found for "{searchTerm}"</p>
        </div>
      )}
      {/* Book Modal */}
      <BookModal
        book={selectedBook}
        show={showModal}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default FetchBooks;
