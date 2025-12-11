import React from "react";
import FoodItem from "./FoodItem";

const Menu = ({ menuItems, addToCart }) => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginBottom: "30px" }}>
      {menuItems.map((item) => (
        <FoodItem key={item.id} item={item} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default Menu;
