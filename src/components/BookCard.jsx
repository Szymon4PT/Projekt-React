import { useState } from "react";

function BookCard({ book, inLibrary, onAdd, onRemove, onStatusChange, onRate }) {
  const [rating, setRating] = useState(book.rating || 0);
  const [ratingError, setRatingError] = useState("");
  const [saving, setSaving] = useState(false);

  async function saveRating(e) {
    e.preventDefault();

    if (!rating) {
      setRatingError("Wybierz ocenę od 1 do 5.");
      return;
    }

    setSaving(true);
    setRatingError("");

    try {
      await onRate(book.id, rating);
    } catch {
      setRatingError("Nie udało się zapisać oceny.");
    } finally {
      setSaving(false);
    }
  }

  let description = book.description || "Brak opisu.";

  if (description.length > 150) {
    description = description.slice(0, 150) + "...";
  }

  return (
    <div className="book-card">
      {cover}

      <h3>{book.title}</h3>
      <p className="authors">{book.authors}</p>
      <p className="description">{description}</p>

      {!inLibrary && onAdd && (
        <button className="btn btn-add" onClick={() => onAdd(book)}>
          Dodaj do biblioteki
        </button>
      )}

      {inLibrary && (
        <>
          <select
            value={book.status}
            onChange={(e) => onStatusChange(book.id, e.target.value)}
          >
            <option value="want">Chcę przeczytać</option>
            <option value="reading">Aktualnie czytam</option>
            <option value="read">Przeczytana</option>
          </select>

          <form className="rating-form" onSubmit={saveRating}>
            <span>Ocena książki</span>

            <div className="rating-stars" role="group" aria-label="Ocena książki">
              {stars}
            </div>

            <button className="btn btn-add" type="submit" disabled={saving}>
              {buttonText}
            </button>

            {ratingError && <p className="error">{ratingError}</p>}
            {book.rating && <p>Zapisana ocena: {book.rating}/5</p>}
          </form>

          <button className="btn btn-remove" onClick={() => onRemove(book.id)}>
            Usuń
          </button>
        </>
      )}
    </div>
  );
}

export default BookCard;