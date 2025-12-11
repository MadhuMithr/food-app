import React from "react";

const Cart = ({ cart, removeFromCart, updateQty }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (cart.length === 0) return <p style={{ textAlign: "center" }}>Your cart is empty.</p>;

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>
          <div>
            <button
              onClick={() => updateQty(item.id, item.qty - 1)}
              disabled={item.qty <= 1}
            >
              -
            </button>
            <span style={{ margin: "0 8px" }}>{item.qty}</span>
            <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
          </div>
          <span>₹{item.price * item.qty}</span>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
