import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Library from "./pages/Library";
import Statistics from "./pages/Statistics";
import Navbar from "./components/Navbar";
import "./App.css";

function loadBooks() {
  try {
    const saved = JSON.parse(localStorage.getItem("myBooks"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function App() {
  const [myBooks, setMyBooks] = useState(loadBooks);

  useEffect(() => {
    localStorage.setItem("myBooks", JSON.stringify(myBooks));
  }, [myBooks]);

  function addBook(book) {
    setMyBooks((books) => {
      if (books.some((item) => item.id === book.id)) {
        return books;
      }

      return [...books, { ...book, status: "want" }];
    });
  }

  function removeBook(id) {
    setMyBooks((books) => books.filter((book) => book.id !== id));
  }

  function changeStatus(id, newStatus) {
    setMyBooks((books) =>
      books.map((book) =>
        book.id === id ? { ...book, status: newStatus } : book
      )
    );
  }

  async function rateBook(id, rating) {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ bookId: id, rating }),
    });

    if (!response.ok) {
      throw new Error("Nie udało się zapisać oceny.");
    }

    setMyBooks((books) =>
      books.map((book) =>
        book.id === id ? { ...book, rating } : book
      )
    );
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home myBooks={myBooks} addBook={addBook} />}
        />

        <Route
          path="/library"
          element={
            <Library
              myBooks={myBooks}
              removeBook={removeBook}
              changeStatus={changeStatus}
              rateBook={rateBook}
            />
          }
        />

        <Route
          path="/statistics"
          element={<Statistics myBooks={myBooks} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;