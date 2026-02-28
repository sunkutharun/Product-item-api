import React from "react";
import "./Card.css"; // <-- Import CSS

function Card({ data }) {
  return (
    <div className="card-grid">
      {data.map((item) => (
        <div className="card" key={item.id}>
          <img className="card-img" src={item.images?.[0]} alt={item.title} />

          <div className="card-info">
            <h3 className="card-title">{item.title}</h3>
            <p className="card-price">₹ {item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;

