function Statistics({ myBooks }) {
  const totalBooks = myBooks.length;
  const readBooks = myBooks.filter((book) => book.status === "read").length;

  return (
    <div className="page">
      <h1>Statystyki</h1>

      <div className="stats">
        <div className="stat-box">
          <span className="stat-number">{totalBooks}</span>
          <span>Wszystkie książki</span>
        </div>
        <div className="stat-box">
          <span className="stat-number">{readBooks}</span>
          <span>Przeczytane książki</span>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
