import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router";
import type { BookType } from "../../types/BookType";
import { BookCard } from "../BookCard";

export const Book = () => {
  const { id } = useParams(); //параметр з маршрута
  const [searchParams] = useSearchParams();
  let title = null;
  if (id === undefined) {
    title = searchParams.get("title");
  }
  const [book, setBook] = useState<BookType>();
  useEffect(() => {
    const getBookById = async (book_id: number) => {
      const response = await fetch(
        `${import.meta.env.VITE_URL_SERVER}/books/${book_id}`,
      );
      if (response.status === 200) {
        const json = await response.json();
        console.log(json);
        setBook({ ...json });
      }
    };
    const getBookByTitle = async (book_title: string) => {
      const response = await fetch(
        `${import.meta.env.VITE_URL_SERVER}/books?title=${book_title}`,
      );
      if (response.status === 200) {
        const json = await response.json();
        console.log(json);
        setBook({ ...json[0] });
      }
    };
    if (id !== undefined) {
      getBookById(Number(id));
    } else if (title !== null) {
      getBookByTitle(title);
    }
  }, [searchParams]);
  //id, title, price, pages, image
  return (
    <BookCard
      id={book?.id}
      title={String(book?.title)}
      price={Number(book?.price)}
      pages={book?.pages}
      image={book?.image}
    />
  );
};
