import React, { useEffect, useState } from "react";
import Card from "./Card";
import './Shop.css';

function Shop() {
  const [infom, setInfom] = useState([]);

  async function apidata() {
    const data = await fetch("https://api.escuelajs.co/api/v1/products");
    const jsonData = await data.json();
    setInfom(jsonData);
  }

  useEffect(() => {
    apidata();
  }, []);

  return (
    <>
      <h1 className="shop-title">Shop</h1>

      <div className="shop-container">
        <Card data={infom} />
      </div>
    </>
  );
}

export default Shop;
