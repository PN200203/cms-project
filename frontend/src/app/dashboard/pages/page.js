"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import api from "../../../services/api";

import Sidebar from "../../../components/Sidebar";
import Navbar from "../../../components/Navbar";
import ProtectedRoute from "../../../components/ProtectedRoute";

export default function Pages() {
  const [pages, setPages] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // ==========================
  // Fetch Pages
  // ==========================
  const fetchPages = useCallback(async () => {
    try {
      const res = await api.get("/pages");
      setPages(res.data.pages);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  // ==========================
  // Delete Page
  // ==========================
  const deletePage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this page?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/pages/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Page Deleted Successfully!");

      fetchPages();
    } catch (err) {
      console.error(err);
      alert("Failed to delete page");
    }
  };

  // ==========================
  // Search + Sort
  // ==========================
  const filteredPages = pages
    .filter((page) => {
      return (
        page.title.toLowerCase().includes(search.toLowerCase()) ||
        page.slug.toLowerCase().includes(search.toLowerCase())
      );
    })
    .sort((a, b) => {
      if (sortOrder === "asc") {
        return a.title.localeCompare(b.title);
      }

      return b.title.localeCompare(a.title);
    });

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
            {/* Heading */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
              }}
            >
              <h1
                style={{
                  fontSize: "32px",
                  fontWeight: "700",
                  margin: 0,
                  color: "#111827",
                }}
              >
                All Pages
              </h1>

              <Link href="/dashboard/pages/create">
                <button
                  style={{
                    padding: "10px 18px",
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  + Create Page
                </button>
              </Link>
            </div>

            {/* Search + Sort */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >
              <input
                type="text"
                placeholder="Search by title or slug..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "350px",
                  padding: "12px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "16px",
                  outline: "none",
                  backgroundColor: "#ffffff",
                  color: "#111827",
                  caretColor: "#111827",
                  fontWeight: "500",
                }}
              />

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                style={{
                  padding: "12px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "16px",
                  background: "#ffffff",
                  color: "#111827",
                  cursor: "pointer",
                }}
              >
                <option value="asc">Sort: A → Z</option>
                <option value="desc">Sort: Z → A</option>
              </select>
            </div>

            {/* Table */}
            <div
              style={{
                overflowX: "auto",
                background: "#fff",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                }}
              >
                <thead
                  style={{
                    background: "#1e293b",
                    color: "#fff",
                  }}
                >
                  <tr>
                    <th style={{ padding: "14px" }}>Title</th>
                    <th style={{ padding: "14px" }}>Slug</th>
                    <th style={{ padding: "14px" }}>Status</th>
                    <th style={{ padding: "14px" }}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPages.length > 0 ? (
                    filteredPages.map((page) => (
                      <tr
                        key={page._id}
                        style={{
                          borderBottom: "1px solid #e5e7eb",
                        }}
                      >
                        <td
                          style={{
                            padding: "14px",
                            color: "#111827",
                            fontWeight: "500",
                          }}
                        >
                          {page.title}
                        </td>

                        <td
                          style={{
                            padding: "14px",
                            color: "#111827",
                            fontWeight: "500",
                          }}
                        >
                          {page.slug}
                        </td>

                        <td
                          style={{
                            padding: "14px",
                            color: "#111827",
                            fontWeight: "500",
                          }}
                        >
                          {page.status}
                        </td>

                        <td
                          style={{
                            padding: "14px",
                            color: "#111827",
                            fontWeight: "500",
                          }}
                        >
                          <Link href={`/dashboard/pages/edit/${page._id}`}>
                            <button
                              style={{
                                padding: "8px 14px",
                                marginRight: "10px",
                                background: "#2563eb",
                                color: "#fff",
                                border: "none",
                                borderRadius: "5px",
                                cursor: "pointer",
                              }}
                            >
                              Edit
                            </button>
                          </Link>

                          <button
                            onClick={() => deletePage(page._id)}
                            style={{
                              padding: "8px 14px",
                              background: "#dc2626",
                              color: "#fff",
                              border: "none",
                              borderRadius: "5px",
                              cursor: "pointer",
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        style={{
                          textAlign: "center",
                          padding: "30px",
                          color: "#6b7280",
                          fontWeight: "500",
                        }}
                      >
                        No pages found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}