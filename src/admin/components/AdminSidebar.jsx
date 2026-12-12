import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Layers,
  Ticket,
  BarChart3,
  LogOut,
} from "lucide-react";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    navigate("/account");
  };

  return (
    <aside className="admin-sidebar">

      <h2>THREAD & FORM</h2>
      <p className="admin-label">ADMIN PANEL</p>

      <nav>
        <NavLink to="/admin/dashboard" className="admin-nav">
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/products" className="admin-nav">
          <Package size={19} />
          Products
        </NavLink>

        <NavLink to="/admin/orders" className="admin-nav">
          <ShoppingBag size={19} />
          Orders
        </NavLink>

        <NavLink to="/admin/customers" className="admin-nav">
          <Users size={19} />
          Customers
        </NavLink>

        <NavLink to="/admin/categories" className="admin-nav">
          <Layers size={19} />
          Categories
        </NavLink>

        <NavLink to="/admin/coupons" className="admin-nav">
          <Ticket size={19} />
          Coupons
        </NavLink>

        <NavLink to="/admin/analytics" className="admin-nav">
          <BarChart3 size={19} />
          Analytics
        </NavLink>

         <button className="admin-logout" onClick={handleLogout}>
        <LogOut size={19} />
        Logout
      </button>
      </nav>
    </aside>
  );
};

export default AdminSidebar;