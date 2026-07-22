"use client";

import { useCallback, useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import ProtectedRoute from "../../components/ProtectedRoute";
import api from "../../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPages: 0,
    published: 0,
    drafts: 0,
  });

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.get("/pages/stats");
      setStats(res.data.stats);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <ProtectedRoute>
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          background: "#f8fafc",
        }}
      >
        <Sidebar />

        <div style={{ flex: 1 }}>
          <Navbar />

          <div style={{ padding: "30px" }}>
            <h1
              style={{
                marginBottom: "30px",
                fontSize: "32px",
                fontWeight: "700",
                color: "#111827",
              }}
            >
              Dashboard
            </h1>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >
              <StatCard
                title="Total Pages"
                value={stats.totalPages}
              />

              <StatCard
                title="Published"
                value={stats.published}
              />

              <StatCard
                title="Drafts"
                value={stats.drafts}
              />
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function StatCard({ title, value }) {
  return (
    <div
      style={{
        flex: "1 1 250px",
        background: "#1e293b",
        color: "#ffffff",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
      }}
    >
      <h3
        style={{
          marginBottom: "15px",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          margin: 0,
          fontSize: "42px",
          fontWeight: "700",
        }}
      >
        {value}
      </h1>
    </div>
  );
}