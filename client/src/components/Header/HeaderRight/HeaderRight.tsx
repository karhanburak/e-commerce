import React from "react";
import { NavLink } from "react-router-dom";
import { useCartProvider } from "../../../hooks/useCartProvider";
import { useMainLayoutProvider } from "../../../hooks/useMainLayoutProvider";
import "./HeaderRight.css";

export default function HeaderRight() {
  const { cartItems } = useCartProvider();
  const { isScrolled, handleSearchDialog } = useMainLayoutProvider();
  const user = localStorage.getItem("user");

  return (
    <div className="header-right">
      <div className="header-right-links">
        <NavLink to={"/auth"} className="header-account" title="Profile">
          <i className={`bi bi-person ${isScrolled ? "" : "white-icon"}`}></i>
        </NavLink>
        <button className="search-button" onClick={handleSearchDialog}>
          <i className={`bi bi-search ${isScrolled ? "" : "white-icon"}`}></i>
        </button>
        <NavLink to={"/admin"}>
          <i className={`bi bi-heart ${isScrolled ? "" : "white-icon"}`}></i>
        </NavLink>
        <div className="header-cart">
          <NavLink to={"/cart"} className="header-cart-link">
            <i className={`bi bi-bag ${isScrolled ? "" : "white-icon"}`}></i>
            <span className="header-cart-count"> {cartItems.length} </span>
          </NavLink>
        </div>
        {user && (
          <button
            className="logout-button"
            title="Logout"
            onClick={() => {
              if (window.confirm("Are you sure you want to logout?")) {
                localStorage.removeItem("user");
                window.location.href = "/";
              }
            }}
          >
            <i className={`bi bi-box-arrow-right ${isScrolled ? "" : "white-icon"}`}></i>
          </button>
        )}
      </div>
    </div>
  );
}
