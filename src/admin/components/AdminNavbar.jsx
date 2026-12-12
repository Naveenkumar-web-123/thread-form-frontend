import React from "react";
import { Bell, Search, UserRound } from "lucide-react";

const AdminNavbar = () => {
  const user = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  return (
    <header className="admin-navbar">

      <div className="admin-navbar-left">
        <h2>Dashboard</h2>
        <p>Manage your store easily.</p>
      </div>

      <div className="admin-navbar-right">
        <div className="admin-profile">
          <UserRound size={22} />
          <div>
            <h4>{user?.name || "Admin"}</h4>
            <p>Administrator</p>
          </div>
        </div>

      </div>

    </header>
  );
};

export default AdminNavbar;