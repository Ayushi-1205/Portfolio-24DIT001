import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

/**
 * Heavy Third-Party Chart Component utilizing Recharts.
 * Displays task priority distribution and execution metrics.
 */
function LazyPerformanceChart({ tasks = [] }) {
  // Aggregate task counts by priority
  const lowCount = tasks.filter((t) => t.priority === "Low").length;
  const medCount = tasks.filter((t) => t.priority === "Medium").length;
  const highCount = tasks.filter((t) => t.priority === "High").length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  const priorityData = [
    { name: "Low Priority", count: lowCount, fill: "#28a745" },
    { name: "Medium Priority", count: medCount, fill: "#ffc107" },
    { name: "High Priority", count: highCount, fill: "#dc3545" },
  ];

  const statusData = [
    { category: "Completed", value: completedCount },
    { category: "Pending", value: pendingCount },
  ];

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid #e0e0e0",
        borderRadius: "8px",
        backgroundColor: "#fafafa",
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: "15px", color: "#333" }}>
        📊 Task Performance & Priority Analytics (Recharts)
      </h3>
      <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "20px" }}>
        This chart component demonstrates heavy third-party library code-splitting (Recharts).
      </p>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={priorityData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" name="Number of Tasks" fill="#007bff" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default LazyPerformanceChart;
