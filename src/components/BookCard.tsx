// import "./BookCard.css";
import styles from "./BookCard.module.css";
import { AiOutlineDislike, AiOutlineLike } from "react-icons/ai";
import type { BookType } from "../types/BookType";
import { useState } from "react";
import { IoHeartCircle } from "react-icons/io5";
import { NavLink } from "react-router";

export const BookCard = ({ id, title, price, pages, image }: BookType) => {
  const [counter, setCounter] = useState<number>(0);
  return (
    <div className={styles.card}>
      <div>
        {counter} <IoHeartCircle />
      </div>
      {image ? <img src={`/images/${image}`} alt={title} /> : ""}
      <div className={styles["book-id"]}>Id {id}</div>
      <div className={styles["book-title"]}>
        <NavLink to={`/book/${id}`}>{title}</NavLink>
      </div>

      <div className={styles["book-pages"]}>Pages:{pages}</div>
      <div className={styles["book-price"]}>{price} UAH </div>
      <div
        style={{
          width: "50%",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <button
          disabled={counter >= 10}
          onClick={() => {
            setCounter((prev) => prev + 1);
          }}
        >
          <AiOutlineLike />
        </button>
        <button>
          <AiOutlineDislike />
        </button>
      </div>
    </div>
  );
};
