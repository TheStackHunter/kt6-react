import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header>
      <div className="header_logo">
        <img src="/images/Foodieland.png" />
      </div>
      <div className="header_nav">
        <Link to="/">Главная</Link>
        <Link to="/products">Прокат фотоаппаратов</Link>
        <Link to="/login">Вход</Link>
        <Link to="/register">Регистрация</Link>
        <Link to="/addproduct">Добавить фотоаппарат</Link>
        <Link to="/categories">Добавить категорию</Link>
      </div>
      <div className="header_socials">
        <img src="/images/facebook.png" />
        <img src="/images/twitter.png" />
        <img src="/images/instagram.png" />
      </div>
    </header>
  );
}

export default Header;