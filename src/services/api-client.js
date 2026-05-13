const base_url = "https://openlibrary.org/search.json";

async function fetchBooks(query) {
  try {
    const res = await fetch(`${base_url}?q=${query}`);
    if (!res.ok) {
      throw new Error(`Api call failed: ${res.status}`);
    }
    const data = await res.json();
    return data.docs || [];
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Error aborted");
    } else {
      console.log("Error in fetching records");
    }
    throw error;
  }
}

// Add this export statement
export { fetchBooks };
