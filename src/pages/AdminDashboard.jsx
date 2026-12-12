import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  IndianRupee,
  LogOut,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import "./admindashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [monthlySales, setMonthlySales] = useState([]);
  const [monthlyOrders, setMonthlyOrders] = useState([]);
  const [categorySales, setCategorySales] = useState([]);
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch(
          `${API_URL}//api/admin/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        const data = await response.json();

        if (data.success) {
          setStats(data.stats);
          setRecentOrders(data.recentOrders);

          setMonthlySales(
            data.monthlySales.map((item) => ({
              month: new Date(item._id.year, item._id.month - 1).toLocaleString(
                "en-IN",
                { month: "short" },
              ),
              sales: item.sales,
            })),
          );

          setMonthlyOrders(
            data.monthlyOrders.map((item) => ({
              month: new Date(item._id.year, item._id.month - 1).toLocaleString(
                "en-IN",
                { month: "short" },
              ),
              orders: item.orders,
            })),
          );
        }
        setCategorySales(data.categorySales);
      } catch (error) {
        console.log("Dashboard Error:", error);
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    window.location.href = "/account";
  };

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>THREAD & FORM</h2>
        <p className="admin-label">ADMIN PANEL</p>

        <nav>
          <button className="admin-nav active">
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button className="admin-nav">
            <Package size={19} />
            Products
          </button>

          <button className="admin-nav">
            <ShoppingBag size={19} />
            Orders
          </button>

          <button className="admin-nav">
            <Users size={19} />
            Customers
          </button>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your admin dashboard.</p>
          </div>

          <span>Administrator</span>
        </div>

        {/* STATISTICS */}

        <div className="admin-stats">
          <div className="admin-stat-card">
            <div>
              <p>Total Sales</p>
              <h2>₹{stats.totalSales.toLocaleString("en-IN")}</h2>
            </div>
            <IndianRupee size={28} />
          </div>

          <div className="admin-stat-card">
            <div>
              <p>Total Orders</p>
              <h2>{stats.totalOrders}</h2>
            </div>
            <ShoppingBag size={28} />
          </div>

          <div className="admin-stat-card">
            <div>
              <p>Total Products</p>
              <h2>{stats.totalProducts}</h2>
            </div>
            <Package size={28} />
          </div>

          <div className="admin-stat-card">
            <div>
              <p>Total Customers</p>
              <h2>{stats.totalCustomers}</h2>
            </div>
            <Users size={28} />
          </div>
        </div>

        {/* CHARTS */}

        <div className="admin-charts">
          <div className="admin-chart-card">
            <h2>Sales Overview</h2>

            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlySales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#15492d"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="admin-chart-card">
            <h2>Orders Analytics</h2>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyOrders}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="orders" fill="#587461" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-chart-card">
  <h2>Category Sales</h2>

  <ResponsiveContainer width="100%" height={280}>
    <PieChart>
      <Pie
        data={categorySales}
        dataKey="sales"
        nameKey="_id"
        cx="50%"
        cy="50%"
        outerRadius={90}
        label
      >
        {categorySales.map((entry, index) => (
          <Cell
            key={index}
            fill={["#15492d", "#2b8a49", "#72bb87", "#416d53"][index % 4]}
          />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</div>

        {/* RECENT ORDERS */}

        <div className="admin-recent-orders">
          <h2>Recent Orders</h2>

          <div className="admin-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td>{order.orderId}</td>
                      <td>{order.customer?.name}</td>
                      <td>₹{order.total}</td>
                      <td>{order.status}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">No orders available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
