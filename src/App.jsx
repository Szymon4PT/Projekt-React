import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Library from "./pages/Library";
import Statistics from "./pages/Statistics";
import Navbar from "./components/Navbar";
import "./App.css";

function loadBooks() {
  return JSON.parse(localStorage.getItem("myBooks")) || [];
}

function App() {
  const [myBooks, setMyBooks] = useState(loadBooks);

  useEffect(() => {
    localStorage.setItem("myBooks", JSON.stringify(myBooks));
  }, [myBooks]);

  function addBook(book) {
  for (let i = 0; i < myBooks.length; i++) {
    if (myBooks[i].id === book.id) {
      return;
    }
  }

  const newBook = {
    id: book.id,
    title: book.title,
    authors: book.authors,
    description: book.description,
    cover: book.cover,
    status: "want"
  };

    setMyBooks(myBooks.concat(newBook));
  }

  function removeBook(id) {
  const updatedBooks = [];

  for (let i = 0; i < myBooks.length; i++) {
    if (myBooks[i].id !== id) {
      updatedBooks.push(myBooks[i]);
    }
  }

    setMyBooks(updatedBooks);
  }

 function changeStatus(id, newStatus) {
  const updatedBooks = [];

  for (let i = 0; i < myBooks.length; i++) {
    const book = myBooks[i];

    if (book.id === id) {
      const updatedBook = {
        id: book.id,
        title: book.title,
        authors: book.authors,
        description: book.description,
        cover: book.cover,
        rating: book.rating,
        status: newStatus
      };

      updatedBooks.push(updatedBook);
    } else {
      updatedBooks.push(book);
    }
  }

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