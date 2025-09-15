import React, { useState } from "react";
import "./Header.css";
import logo from "../../App/Asserts/logo.svg";
import cart from "../../App/Asserts/cart.svg";
import { Link, Links } from "react-router-dom";
const Header = () => {
  const [menu, setMenu] = useState("Home");
  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="no logo" />
        <p>Kidzmall</p>
      </div>
      <ul className="nav-menu">
        <li onClick={() => setMenu("home")}><Link style={{ textDecoration: 'none', color: menu === "home" ? "#FFF59E" : "white"   }}   to="/">Home</Link></li>
        <li onClick={() => setMenu("products")}>  <Link     style={{       textDecoration: 'none',       color: menu === "products" ? "#FFF59E" : "white"     }}     to="/products"  >    Products  </Link></li>
          
        <li onClick={() => setMenu("about")}>
          <Link 
            style={{ 
              textDecoration: 'none', 
              color: menu === "about" ? "#FFF59E" : "white" 
            }} 
            to="/about"
          >
            About Us
          </Link>
        </li>
          
        <li onClick={() => setMenu("contacts")}>
          <Link 
            style={{ 
              textDecoration: 'none', 
              color: menu === "contacts" ? "#FFF59E" : "white" 
            }} 
            to="/contact"
          >
            Contact
          </Link>
        </li>

      </ul>
      <div className="nav-login-cart">
        <Link to="/cart"><img src={cart} alt="no img" /></Link>
        <div className="nav-cart-count">0</div>
        <Link to="/login"><button>Login</button></Link>
        
      </div>
    </div>
  );
};

export default Header;
