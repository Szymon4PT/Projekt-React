
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Library from "./pages/Library";
import Statistics from "./pages/Statistics";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [myBooks, setMyBooks] = useState(
    JSON.parse(localStorage.getItem("myBooks")) || []
  );

  useEffect(() => {
    localStorage.setItem("myBooks", JSON.stringify(myBooks));
  }, [myBooks]);

  function addBook(book) {
    if (myBooks.some((item) => item.id === book.id)) {
      return;
    }

    setMyBooks([...myBooks, { ...book, status: "want" }]);
  }

  function removeBook(id) {
    setMyBooks(myBooks.filter((book) => book.id !== id));
  }

  function changeStatus(id, newStatus) {
    const updatedBooks = myBooks.map((book) => {
      if (book.id === id) {
        return { ...book, status: newStatus };
      }

      return book;
    });

    setMyBooks(updatedBooks);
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
      books.map((book) => {
        if (book.id === id) {
          return { ...book, rating: rating };
        }

        return book;
      })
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
