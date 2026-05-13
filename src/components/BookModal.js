import React from "react";

function BookModal({ book, show, onClose }) {
  if (!show || !book) return null;

  return (
    <>
      {/* Bootstrap Modal Backdrop */}
      <div
        className={`modal-backdrop fade ${show ? "show" : ""}`}
        onClick={onClose}
      ></div>

      {/* Bootstrap Modal */}
      <div
        className={`modal fade ${show ? "show d-block" : ""}`}
        tabIndex="-1"
        role="dialog"
        style={{ display: show ? "block" : "none" }}
      >
        <div className="modal-dialog modal-lg" role="document">
          <div className="modal-content">
            {/* Modal Header */}
            <div className="modal-header">
              <h5 className="modal-title">{book.title}</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                aria-label="Close"
              ></button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              <div className="row">
                <div className="col-md-4">
                  <img
                    src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
                    className="img-fluid"
                    alt={book.title}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300x400?text=No+Cover";
                    }}
                  />
                </div>
                <div className="col-md-8">
                  <h4>{book.title}</h4>

                  <div className="mb-3">
                    <strong>Author(s):</strong>
                    <p>{book.author_name?.join(", ") || "Unknown Author"}</p>
                  </div>

                  {book.first_publish_year && (
                    <div className="mb-3">
                      <strong>First Published:</strong>
                      <p>{book.first_publish_year}</p>
                    </div>
                  )}

                  {book.publisher && (
                    <div className="mb-3">
                      <strong>Publisher(s):</strong>
                      <p>{book.publisher?.slice(0, 3).join(", ")}</p>
                    </div>
                  )}

                  {book.language && (
                    <div className="mb-3">
                      <strong>Languages:</strong>
                      <p>{book.language?.slice(0, 5).join(", ")}</p>
                    </div>
                  )}

                  {book.subject && (
                    <div className="mb-3">
                      <strong>Subjects:</strong>
                      <p>{book.subject?.slice(0, 10).join(", ")}</p>
                    </div>
                  )}

                  <div className="mb-3">
                    <strong>Number of Pages:</strong>
                    <p>{book.number_of_pages_median || "Unknown"}</p>
                  </div>

                  {book.isbn && (
                    <div className="mb-3">
                      <strong>ISBN:</strong>
                      <p>{book.isbn?.[0]}</p>
                    </div>
                  )}

                  <div className="mb-3">
                    <strong>Edition Count:</strong>
                    <p>{book.edition_count || "Unknown"}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Close
              </button>
              {book.key && (
                <a
                  href={`https://openlibrary.org${book.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  View on OpenLibrary
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookModal;
