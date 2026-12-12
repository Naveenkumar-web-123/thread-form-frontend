import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Analytics = () => {
  const [monthlySales, setMonthlySales] = useState([]);
  const [categorySales, setCategorySales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/admin/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (data.success) {
          setMonthlySales(data.monthlySales || []);
          setCategorySales(data.categorySales || []);
        }
      } catch (error) {
        console.log("Analytics Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return <p>Loading analytics...</p>;
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <h2>Analytics</h2>
          <p>Track your store sales and performance</p>
        </div>
      </div>

      <div className="admin-analytics-grid">
        <div className="admin-chart-card">
          <h3>Monthly Sales</h3>

          {monthlySales.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={monthlySales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#15492d" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>No sales data available</p>
          )}
        </div>

        <div className="admin-chart-card">
          <h3>Category Sales</h3>

          {categorySales.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={categorySales}
                  dataKey="sales"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {categorySales.map((item, index) => (
                    <Cell
                      key={index}
                      fill={[
                        "#064623",
                        "#2c9b4f",
                        "#425047",
                        "#c4dfcc",
                      ][index % 4]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No category data available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;