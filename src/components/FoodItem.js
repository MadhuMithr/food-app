import React from "react";

const FoodItem = ({ item, addToCart }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        width: "150px",
        textAlign: "center",
      }}
    >
      <img src={item.image} alt={item.name} style={{ width: "100px", height: "100px" }} />
      <h4>{item.name}</h4>
      <p>₹{item.price}</p>
      <button onClick={() => addToCart(item)}>Add to Cart</button>
    </div>
  );
};

export default FoodItem;
