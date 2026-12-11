import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>MyBooks</h2>

      <div>
        <Link to="/">Strona główna</Link>
        <Link to="/library">Moja biblioteka</Link>
        <Link to="/statistics">Statystyki</Link>
      </div>
    </nav>
  );
}

export default Navbar;
