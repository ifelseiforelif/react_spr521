import type { BookType } from "../types/BookType";

export function BookCard({ title, price, pages }: BookType) {
  return (
    <div style={{ border: "1px solid black", fontSize: "30px" }}>
      Book {title} Price {price} Pages:{pages}
    </div>
  );
}
