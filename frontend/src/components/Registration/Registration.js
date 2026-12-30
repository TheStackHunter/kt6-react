import React, { useState } from "react";
import "./registration.css";

function Reg() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleRegister = async () => {
    if (!firstname || !lastname || !email || !password) {
      alert("Заполните все поля!");
      return;
    }

    const data = { firstname, lastname, email, password, role };
    try {
      const response = await fetch("http://localhost:7000/api/user/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Ошибка при регистрации");
      }

      localStorage.setItem("token", result.token);
      alert("Регистрация успешна!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="auth_box">
      <h2>Регистрация для проката фотоаппаратов</h2>
      <div>
        <label>Введите имя</label>
        <input type="text" placeholder="Имя" onChange={(e) => setFirstname(e.target.value)} />
      </div>
      <div>
        <label>Введите фамилию</label>
        <input type="text" placeholder="Фамилия" onChange={(e) => setLastname(e.target.value)} />
      </div>
      <div>
        <label>Введите почту</label>
        <input type="email" placeholder="Почта" onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label>Введите пароль</label>
        <input type="password" placeholder="Пароль" onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div>
        <label>Роль</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">Пользователь</option>
          <option value="admin">Администратор</option>
        </select>
      </div>
      <button onClick={handleRegister}>Зарегистрироваться</button>
    </div>
  );
}

export default Reg;