import { useState, useEffect, type ChangeEvent } from "react";
import "./App.css";
import { BookCard } from "./components/BookCard";

import type { BookType } from "./types/BookType";

function App() {
  const [books, setBooks] = useState<BookType[]>([]);
  const [book, setBook] = useState<BookType>({
    title: "",
    price: 0,
    pages: 0,
    image: "",
  });

  useEffect(() => {
    const getBooks = async () => {
      const response = await fetch(`${import.meta.env.VITE_URL_SERVER}/books`);
      if (response.status === 200) {
        const json = await response.json();
        setBooks([...json]);
      }
    };
    getBooks();
    // return () => {}; //unmounting
  }, [books.length]);

  // const handleChange = (ev: ChangeEvent<HTMLInputElement>) => {
  //   setBook({ ...book, [ev.target.name]: ev.target.value });
  // };
  const handleClick = async () => {
    const response = await fetch(`${import.meta.env.VITE_URL_SERVER}/books`, {
      method: "POST",
      body: JSON.stringify(book),
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(response);
    if (response.status === 201) {
      //alert("Created");
      setBooks([...books, book]);
    }
  };

  const message: string = "Book Store";
  return (
    <>
      Title:{" "}
      <input
        type="text"
        name="title"
        onChange={(ev) => {
          setBook({ ...book, title: ev.target.value });
        }}
        id=""
      />
      Price:{" "}
      <input
        type="text"
        name="price"
        onChange={(ev) => {
          setBook({ ...book, price: Number(ev.target.value) });
        }}
        id=""
      />
      Pages:{" "}
      <input
        type="text"
        name="pages"
        onChange={(ev) => {
          setBook({ ...book, pages: Number(ev.target.value) });
        }}
        id=""
      />
      Image:{" "}
      <input
        type="text"
        name="image"
        onChange={(ev) => {
          setBook({ ...book, image: ev.target.value });
        }}
        id=""
      />
      <button onClick={handleClick}>ADD BOOK</button>
      <p style={{ fontSize: "40px", fontWeight: 700 }}>{message}</p>
      <div className="books-block">
        {books.length > 0
          ? books.map((book) => {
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
            })
          : "List is empty"}
      </div>
    </>
  );
}

export default App;
