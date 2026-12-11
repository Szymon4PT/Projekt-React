
import { useState } from "react";
import BookCard from "../components/BookCard";

function Home({ myBooks, addBook }) {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!search.trim()) return;

    setLoading(true);
    setError("");

    const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_KEY;
    let url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(search)}&maxResults=12`;

    if (apiKey) {
      url += `&key=${apiKey}`;
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error();
      }

      const data = await response.json();

      const results = (data.items || []).map((item) => ({
        id: item.id,
        title: item.volumeInfo.title || "Bez tytułu",
        authors: item.volumeInfo.authors?.join(", ") || "Nieznany autor",
        description: item.volumeInfo.description || "Brak opisu.",
        cover: item.volumeInfo.imageLinks?.thumbnail?.replace("http://", "https://") || "",
      }));

      setBooks(results);

      if (results.length === 0) {
        setError("Nie znaleziono książek.");
      }
    } catch {
      setError("Nie udało się pobrać książek.");
      setBooks([]);
    }

    setLoading(false);
  }

  return (
    <div className="page">
      <h1>MyBooks</h1>
      <p className="subtitle">Witaj w Twojej własnej bibliotece książek!</p>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Wpisz tytuł lub autora..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="btn btn-add" type="submit" disabled={loading}>
          Szukaj
        </button>
      </form>

      {loading && <p className="message">Ładowanie...</p>}
      {error && <p className="message">{error}</p>}

      <div className="book-grid">
        {books.map((book) => {
          const inLibrary = myBooks.some((item) => item.id === book.id);

          return (
            <div key={book.id}>
              <BookCard
                book={book}
                inLibrary={false}
                onAdd={inLibrary ? undefined : addBook}
              />

              {inLibrary && (
                <p className="added-info">✔ Już w bibliotece</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;
