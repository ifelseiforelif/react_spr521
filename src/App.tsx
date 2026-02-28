import "./App.css";
import { BookCard } from "./components/BookCard";
import type { BookType } from "./types/BookType";

function App() {
  const books: BookType[] = [
    { title: "Autumn", price: 100, pages: 123 },
    { title: "Summer", price: 340, pages: 89 },
    { title: "Winter", price: 890, pages: 145 },
    { title: "Spring", price: 57, pages: 455 },
    { title: "New bOOK", price: 157, pages: 155 },
  ];

  const message: string = "Hello From React";
  return (
    <>
      {message}
      {books.map((book, index) => {
        return (
          <BookCard
            key={index}
            title={book.title}
            price={book.price}
            pages={book.pages}
          />
        );
      })}
    </>
  );
}

export default App;
