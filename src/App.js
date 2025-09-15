
// import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

// Main pages
import Home from "./App/(main)/page";
import About from "./App/(main)/about/page";
import Contact from "./App/(main)/contact/page";
import Products from "./App/(main)/products/page";

// Other pages (without header/footer)
import Login from "./App/login/page";
import Register from "./App/register/page";
import Admin from "./App/admin/page";
import Cart from "./App/cart/page";
import Cashier from "./App/cashier/page";


function App() {
  return (
    <Router>
      <Routes>
        {/* Routes with Header + Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
        </Route>

        {/* Routes without Header + Footer */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/cashier" element={<Cashier />} />
        
      </Routes>
    </Router>
  );
}

export default App;
