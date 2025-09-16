import React, { useContext, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosCart } from "react-icons/io";
import logo from "../assets/public/logo.svg";
import { useNavigate } from "react-router-dom";
import { YourContext } from "../utils/AppContext";
import "../styles/header.css";
import { NavLink } from "react-router-dom";
const Header = () => {
  const navigate = useNavigate();
  const [showCart, setShowCart] = useState(false);
  const { cart } = useContext(YourContext);
  console.log(cart);

  const handleAuth = () => {
    navigate("/login");
  };

  const handleHome = () => {
    navigate(-1);
  };

  const totalPrice = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  return (
    <div className="header">
      <div className="header-inner">
        <div className="header-left">
          <div className="logo-wrapper">
            <img src={logo} alt="FashionForAll Logo" className="logo" />
          </div>
          <h4 className="brand-name">FashionForAll</h4>
        </div>

        <div className="header-nav">
          <h4 onClick={handleHome} className="nav-item">
            Home
          </h4>
          <h4 className="nav-item">About</h4>
          <h4 className="nav-item">Contact</h4>
        </div>

        <div className="header-right">
          <IoSearchOutline className="search-icon" />

          <div className="cart-wrapper" onClick={() => setShowCart(!showCart)}>
            <IoIosCart className="cart-icon" />
            <span className="cart-count">{cart.length}</span>
          </div>

          <button onClick={handleAuth} className="start-btn">
            Get Started
          </button>
        </div>
      </div>
      {showCart && (
        <div className="cart-dropdown">
          {cart.length > 0 ? (
            cart.map((item, index) => (
              <div key={index}>
                <p>{item.slug}</p>
                <p>{item.quantity}</p>
                <p>Price Per Quantity: ${item.price * item.quantity}</p>
              </div>
            ))
          ) : (
            <p className="cart-empty">Your cart is empty.</p>
          )}
          <p>
            <strong>Total Price: ${totalPrice.toFixed(2)}</strong>
          </p>
          <button className="chkout">
            <NavLink to="/">Check Out</NavLink>
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
