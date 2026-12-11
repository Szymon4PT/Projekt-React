# MyBooks

MyBooks to aplikacja napisana w React, która umożliwia wyszukiwanie książek za pomocą Google Books API oraz tworzenie własnej biblioteki.

## Funkcje

- Wyszukiwanie książek po tytule lub autorze.
- Dodawanie i usuwanie książek z biblioteki.
- Zmiana statusu książki.
- Ocenianie książek za pomocą gwiazdek.
- Wyświetlanie liczby wszystkich i przeczytanych książek.
- Zapisywanie biblioteki w localStorage.

## Technologie

React, React Router, JavaScript, CSS, Vite, Google Books API.

## Instalacja i uruchomienie

Do uruchomienia projektu potrzebny jest Node.js w wersji obsługiwanej przez Vite.

1. Pobierz projekt i otwórz go w Visual Studio Code.
2. Zainstaluj potrzebne biblioteki poleceniem `npm install`.
3. Utwórz klucz API w Google Cloud Console i włącz Books API.
4. Utwórz plik `.env.local` w folderze projektu obok `package.json`.
5. Wpisz do niego swój klucz API:

   ```env
   VITE_GOOGLE_BOOKS_KEY=twoj_klucz_api
   ```

6. Uruchom aplikację poleceniem `npm run dev`.
7. Otwórz adres wyświetlony w terminalu.

Plik `.env.local` nie powinien być publikowany na GitHubie. W ustawieniach klucza API należy ograniczyć jego użycie do Books API i adresu aplikacji. Klucz VITE jest widoczny w przeglądarce.

Po zmianie klucza API należy ponownie uruchomić aplikację.


## Ocenianie książek

W bibliotece można wybrać ocenę od 1 do 5 za pomocą gwiazdek i zatwierdzić ją przyciskiem „Zapisz ocenę”. Aplikacja wysyła ją metodą POST do JSONPlaceholder, a po udanej odpowiedzi zapisuje ocenę w localStorage. JSONPlaceholder jest API testowym i nie zapisuje ocen trwale na serwerze.

## Struktura projektu

- `src/components/` – menu i karta książki.
- `src/pages/` – wyszukiwarka, biblioteka i statystyki.
- `src/App.jsx` – routing i stan biblioteki.
- `src/App.css`, `src/index.css` – style.
- `src/main.jsx` – uruchomienie Reacta.

## Dlaczego te narzędzia?

- React – komponenty i stan.
- React Router – nawigacja bez przeładowania.
- Vite – lokalne uruchamianie i budowanie.
- Google Books API – wyszukiwanie książek (GET).
- JSONPlaceholder – demonstracja POST.

## Ograniczenia

Google Books API może zwrócić błąd limitu 429. Oceny i biblioteka są przechowywane lokalnie w przeglądarce.

