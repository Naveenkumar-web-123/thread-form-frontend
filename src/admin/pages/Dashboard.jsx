import React, { useEffect, useState } from "react";
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Users,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Dashboard = () => {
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

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/admin/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const data = await response.json();

        if (data.success) {
          setStats(data.stats);
          setRecentOrders(data.recentOrders);
          setCategorySales(data.categorySales);

          setMonthlySales(
            data.monthlySales.map((item) => ({
              month: new Date(
                item._id.year,
                item._id.month - 1
              ).toLocaleString("en-IN", { month: "short" }),
              sales: item.sales,
            }))
          );

          setMonthlyOrders(
            data.monthlyOrders.map((item) => ({
              month: new Date(
                item._id.year,
                item._id.month - 1
              ).toLocaleString("en-IN", { month: "short" }),
              orders: item.orders,
            }))
          );
        }
      } catch (error) {
        console.log("Dashboard Error:", error);
      }
    };

    fetchDashboard();
  }, []);

  const cards = [
    {
      title: "Total Sales",
      value: `₹${stats.totalSales.toLocaleString("en-IN")}`,
      icon: IndianRupee,
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingBag,
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: Package,
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: Users,
    },
  ];

  const COLORS = ["#15492d", "#587461", "#a3c9ae", "#d4eadd"];

  return (
    <div className="dashboard-page">

      <div className="admin-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your admin dashboard.</p>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="admin-stats">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div className="admin-stat-card" key={index}>
              <div>
                <p>{card.title}</p>
                <h2>{card.value}</h2>
              </div>
              <Icon size={28} />
            </div>
          );
        })}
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
                {categorySales.map((item, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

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

    </div>
  );
};

export default Dashboard;