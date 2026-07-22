"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "240px",
        minHeight: "100vh",
        background: "#0f172a",
        color: "#ffffff",
        padding: "30px 20px",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          marginBottom: "40px",
          fontSize: "28px",
          fontWeight: "700",
          textAlign: "center",
        }}
      >
        CMS Admin
      </h2>

      <nav>
        <Link
          href="/dashboard"
          style={{
            display: "block",
            padding: "14px 18px",
            marginBottom: "15px",
            background: "#1e293b",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "600",
          }}
        >
          Dashboard
        </Link>

        <Link
          href="/dashboard/pages"
          style={{
            display: "block",
            padding: "14px 18px",
            marginBottom: "15px",
            background: "#1e293b",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "600",
          }}
        >
          Pages
        </Link>

        <Link
          href="/dashboard/pages/create"
          style={{
            display: "block",
            padding: "14px 18px",
            marginBottom: "15px",
            background: "#2563eb",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "600",
          }}
        >
          + Create Page
        </Link>
      </nav>
    </div>
  );
}