import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./products.css";

export default function Products() {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    try {
      const res = await fetch("http://localhost:7000/api/prokats/getprokats");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить фотоаппарат из проката?")) return;
    try {
      const res = await fetch(`http://localhost:7000/api/prokats/deleteprokat/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (!res.ok) throw new Error("Ошибка удаления фотоаппарата");
      alert("Фотоаппарат удалён");
      loadProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h2>Прокат фотоаппаратов</h2>
      <Link to="/addproduct">Добавить фотоаппарат</Link>
      <div className="products_list">
        {products.map((p) => (
          <div key={p._id} className="product_card">
            <img
              src={p.images && p.images.length > 0 ? `http://localhost:7000${p.images[0]}` : "https://via.placeholder.com/200?text=Фотоаппарат"}
              alt={p.name}
              width="200"
            />
            <h3>{p.name}</h3>
            <p>Бренд: {p.brand}</p>
            <p>Цена аренды/день: {p.pricePerDay}₽</p>
            <p>Статус: {p.status}</p>
            <Link to={`/product/${p._id}`}>Открыть</Link>{" "}
            <button onClick={() => handleDelete(p._id)}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}