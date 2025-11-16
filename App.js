import React from "react";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import SearchBook from "./components/SearchBook";

function App() {
  return (
    <div className="App" style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📚 Library Management System</h1>
      <AddBook />
      <SearchBook />
      <BookList />
    </div>
  );
}

export default App;