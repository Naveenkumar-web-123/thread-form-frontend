import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Cart from "./pages/Cart";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Accessories from "./pages/Accessories";
import Account from "./pages/Account";
import ProductDetails from "./pages/ProductDetails";
import UserDashboard from "./pages/UserDashboard";
import Footwear from "./pages/Footwear";
import OrderSuccess from "./pages/OrderSuccess";
import AdminDashboard from "./pages/AdminDashboard";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Products from "./admin/pages/Products";
import AddProduct from "./admin/pages/AddProduct";
import AdminOrders from "./admin/pages/Orders";
import Customers from "./admin/pages/Customers";
import Categories from "./admin/pages/Categories";
import Coupons from "./admin/pages/Coupons";
import Analytics from "./admin/pages/Analytics";
import EditProduct from "./admin/pages/EditProduct";
import { Toaster } from "react-hot-toast";


// ADMIN PROTECTED ROUTE

const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  if (!token) {
    return <Navigate to="/account" replace />;
  }

  if (!user || user.role !== "admin") {
    return <Navigate to="/my-account" replace />;
  }

  return children;
};

// APP CONTENT

const AppContent = () => {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
      easing: "ease-out",
    });
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      AOS.refreshHard();
    });
  }, [location.pathname]);

  return (
    <>
      {location.pathname !== "/account" &&
        !location.pathname.startsWith("/admin") && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/footwear" element={<Footwear />} />
        <Route path="/acc" element={<Accessories />} />
        <Route path="/about" element={<About />} />
        <Route path="/like" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
        <Route path="/my-account" element={<UserDashboard />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/order-success" element={<OrderSuccess />}/>

        {/* ADMIN ROUTE */}


        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<Customers />} />
          <Route path="categories" element={<Categories />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="edit-product/:id" element={<EditProduct />} />
        </Route>
      </Routes>
            {!location.pathname.startsWith("/admin") &&
        location.pathname !== "/account" && <Footer />}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
    <Toaster
  position="top-center"
  reverseOrder={false}
  toastOptions={{
    duration: 3000,
    style: {
      background: "#15492d",
      color: "#ffffff",
      borderRadius: "10px",
      padding: "14px 18px",
      fontSize: "14px",
    },
  }}
/>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
