import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/user/Home";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import Products from "./pages/user/Products";
import ProductDetails from "./pages/user/ProductDetails";
import ProductData from "./data/ProductData";
import Cart from "./pages/user/Cart";
import Wishlist from "./pages/user/Wishlist";
import Checkout from "./pages/user/Checkout";
import Payment from "./pages/user/Payment";
import OrderHistory from "./pages/user/OrderHistory";
import Profile from "./pages/user/Profile";

import Dashboard from "./pages/admin/Dashboard";
import ProductsManage from "./pages/admin/ProductsManage";
import CategoriesManage from "./pages/admin/CategoriesManage";
import UsersManage from "./pages/admin/UsersManage";
import OrdersManage from "./pages/admin/OrdersManage";
import InventoryManage from "./pages/admin/InventoryManage";

function App() {
  const location = useLocation();

  const hideNavbarFooter = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavbarFooter && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/admin/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/products" element={<ProductsManage />} />
        <Route path="/admin/categories" element={<CategoriesManage />} />
        <Route path="/admin/users" element={<UsersManage />} />
        <Route path="/admin/orders" element={<OrdersManage />} />
        <Route path="/admin/inventory" element={<InventoryManage />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {!hideNavbarFooter && <Footer />}
    </>
  );
}

export default App;