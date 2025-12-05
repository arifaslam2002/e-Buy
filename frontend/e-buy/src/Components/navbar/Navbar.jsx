import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./navbar.css";
const Navbar = () => {
  const { getCartCount } = useCart();
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🛒 E-Buy
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <div className="cart-icon">
              🛒
              {getCartCount() > 0 && (
                <span className="cart-badge">{getCartCount()}</span>
              )}
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
