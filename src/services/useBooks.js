import { useEffect, useState } from "react";
import { fetchBooks } from "./api-client";
function useBooks(initialQuery) {
  const [books, setBooks] = useState([]);
  const [SearchTerm, setSearchTerm] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    async function fetchBooksData(query) {
      setLoading(true);
      try {
        const items = await fetchBooks(query);
        setBooks(items);
      } catch (error) {
        if (error !== "AbortError") {
          console.log("failed to fetch..", error);
        }
      } finally {
        setLoading(false);
      }
    }

    if (SearchTerm) {
      fetchBooksData(SearchTerm);
    }
  }, [SearchTerm]);
  return { books, loading, setSearchTerm };
}

export default useBooks;
