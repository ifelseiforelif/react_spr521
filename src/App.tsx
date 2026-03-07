import "./App.css";
import { BookCard } from "./components/BookCard";
import books from "./data/Books";

function App() {
  const message: string = "Book Store";
  return (
    <>
      <p style={{ fontSize: "40px", fontWeight: 700 }}>{message}</p>
      <div className="books-block">
        {books.map((book) => {
          return (
            <BookCard
              key={book.id}
              id={book.id}
              title={book.title}
              price={book.price}
              pages={book.pages}
              image={book.image}
            />
          );
        })}
      </div>
    </>
  );
}

export default App;
