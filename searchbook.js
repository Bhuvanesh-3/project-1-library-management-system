import React, { useState } from "react";

function SearchBook() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    fetch(`http://localhost:5000/api/books/search/${query}`)
      .then((res) => res.json())
      .then((data) => setResults(data));
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Search Books</h2>
      <input
        type="text"
        placeholder="Enter book title"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />{" "}
      <button onClick={handleSearch}>Search</button>

      <ul>
        {results.map((b) => (
          <li key={b._id}>
            {b.title} - {b.author} ({b.year})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchBook;