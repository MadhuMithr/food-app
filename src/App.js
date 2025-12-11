import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import { menuItems } from "./data";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart(cart.map((c) => (c.id === id ? { ...c, qty } : c)));
  };

  const filteredMenu = menuItems
    .filter((item) => category === "All" || item.category === category)
    .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="App">
      <Navbar cartCount={cart.reduce((acc, item) => acc + item.qty, 0)} search={search} setSearch={setSearch} />
      <Filter category={category} setCategory={setCategory} />
      <Menu menuItems={filteredMenu} addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} />
    </div>
  );
}

export default App;
