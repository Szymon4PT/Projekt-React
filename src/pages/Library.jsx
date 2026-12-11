import BookCard from "../components/BookCard";

function Library({ myBooks, removeBook, changeStatus, rateBook }) {
  return (
    <div className="page">
      <h1>Moja biblioteka</h1>

      {myBooks.length === 0 ? (
        <p className="message">
          Nie masz jeszcze żadnych książek. Wyszukaj je na stronie głównej.
        </p>
      ) : (
        <div className="book-grid">
          {myBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              inLibrary={true}
              onRemove={removeBook}
              onStatusChange={changeStatus}
              onRate={rateBook}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Library;
