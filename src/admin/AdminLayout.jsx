import React from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "./components/AdminSidebar";
import AdminNavbar from "./components/AdminNavbar";

import "./admin.css";

const AdminLayout = () => {
  return (
    <div className="admin-layout">

      <AdminSidebar />

      <div className="admin-content">

        <AdminNavbar />

        <main className="admin-page-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;