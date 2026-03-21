import { NavLink, Outlet } from "react-router";
import "./Layout.css";
export const Layout = () => {
  return (
    <>
      <div className="menu">
        <div className="menu_item">
          <NavLink to="/books">Books</NavLink>
        </div>
        <div className="menu_item">
          <NavLink to="/about">About</NavLink>
        </div>
        <div className="menu_item">
          <NavLink to="/contacts">Contacts</NavLink>
        </div>
      </div>
      <Outlet />
      <footer>@ my_site {new Date().getFullYear()}</footer>
    </>
  );
};
