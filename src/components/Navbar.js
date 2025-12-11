import React from "react";

const Navbar = ({ cartCount, search, setSearch }) => {
  return (
    <div className="navbar">
      <h1>Food Delivery</h1>
      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      <button>Cart ({cartCount})</button>
    </div>
  );
};

export default Navbar;
