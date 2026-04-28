import React from 'react';
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">📦 Product Manager</div>
        <div>
          <Link to="/">Home</Link>
          <Link to="/add-product">Add Product</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;