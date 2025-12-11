import React from "react";

const Filter = ({ category, setCategory }) => {
  const categories = ["All", "Pizza", "Burger", "Drinks", "Snacks"];

  return (
    <div className="filter-buttons">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={category === cat ? "active" : ""}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filter;
