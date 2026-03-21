import { createBrowserRouter } from "react-router";
import App from "./App";
import { Layout } from "./components/Layout";
import About from "./components/pages/About";
import { Contacts } from "./components/pages/Contacts";
import { Book } from "./components/pages/Book";
import FormTest from "./components/pages/FormTest";

//Маршрути
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        element: <App />,
        index: true,
      },
      {
        path: "/books",
        element: <App />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contacts",
        element: <Contacts />,
      },
      {
        path: "/book/:id",
        element: <Book />,
      },
      {
        path: "/book",
        element: <Book />,
      },
      {
        path: "/form",
        element: <FormTest />,
      },
    ],
  },
]);
