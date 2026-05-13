import logo from "./logo.svg";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import FetchBooks from "./components/FetchBooks";
import { useEffect, useState } from "react";
function App() {
  const [searchTerm, setSearchTerm] = useState("javascript");

  // Add search handler function
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="App">
      <NavBar onSearch={handleSearch} />

      <h3>Hello Book Shelf</h3>
      <FetchBooks searchTerm={searchTerm} />
      <Footer />
    </div>
  );
}

export default App;
