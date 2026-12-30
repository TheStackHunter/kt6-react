import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import Recipes from "./components/Recipes/Recipes";
import Auth from "./components/Authorization/Authorization";
import Reg from "./components/Registration/Registration";
import AddProduct from "./components/AddProduct/AddProduct";
import ProductPage from "./components/Page/ProductPage";
import Products from "./components/Products/Products";
import Categories from "./components/Categories/Categories";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/products" element={<Products />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Reg />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;