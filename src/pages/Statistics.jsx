function Statistics({ myBooks }) {
  const totalBooks = myBooks.length;
  let readBooks = 0;

  for (let i = 0; i < myBooks.length; i++) {
    if (myBooks[i].status === "read") {
      readBooks++;
    }
  }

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
