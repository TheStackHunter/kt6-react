import React, { useEffect, useState } from "react";
import "./categories.css";

export default function Categories() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState([]);

  const loadCategories = async () => {
    try {
      const res = await fetch("http://localhost:7000/api/categories/allcategories");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async () => {
    if (!name) {
      alert("Введите название категории");
      return;
    }

    try {
      const res = await fetch("http://localhost:7000/api/categories/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ name, description }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Ошибка при создании категории");
      }

      alert("Категория успешно добавлена!");
      setName("");
      setDescription("");
      loadCategories();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="categories_page">
      <div className="categories_box">
        <h2>Добавить категорию</h2>
        <div className="categories_field">
          <label>Название</label>
          <input
            type="text"
            placeholder="Фотоаппараты"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="categories_field">
          <label>Описание</label>
          <input
            type="text"
            placeholder="Краткое описание"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <button className="categories_btn" onClick={handleCreate}>
          Добавить категорию
        </button>
      </div>

      <div className="categories_list">
        <h2>Все категории</h2>
        {categories.length === 0 ? (
          <p>Категорий пока нет</p>
        ) : (
          categories.map((c) => (
            <div key={c._id} className="categories_item">
              <h3>{c.name}</h3>
              <p>{c.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}