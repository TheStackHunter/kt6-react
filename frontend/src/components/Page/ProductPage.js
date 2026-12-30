import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./productPage.css";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:7000/api/prokats/getprokat/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка загрузки фотоаппарата");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <h1>Загрузка фотоаппарата...</h1>;

  const imageUrl = product.images && product.images.length > 0
    ? `http://localhost:7000${product.images[0]}`
    : "https://via.placeholder.com/300x200?text=Нет+фото";

  return (
    <div className="product-page">
      <h2>Фотоаппарат в прокате</h2>
      <img src={imageUrl} alt={product.name} />
      <h1>{product.name}</h1>
      <p>Бренд: {product.brand}</p>
      <p>Цена за день: {product.pricePerDay}₽</p>
      <p>Статус: {product.status}</p>
    </div>
  );
}