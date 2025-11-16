import React, { useEffect, useState } from "react";

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <div>
      <h2>All Books</h2>
      <ul>
        {books.map((b) => (
          <li key={b._id}>
            {b.title} - {b.author} ({b.year})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;