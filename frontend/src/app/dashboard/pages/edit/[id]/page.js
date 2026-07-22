"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import Sidebar from "../../../../../components/Sidebar";
import Navbar from "../../../../../components/Navbar";
import BlockEditor from "../../../../../components/BlockEditor";
import ProtectedRoute from "../../../../../components/ProtectedRoute";

import api from "../../../../../services/api";

export default function EditPage() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [blocks, setBlocks] = useState([]);
  const [status, setStatus] = useState("Published");

  // ==========================
  // Fetch Page
  // ==========================
  const fetchPage = useCallback(async () => {
    if (!id) return;

    try {
      const res = await api.get(`/pages/${id}`);

      const page = res.data.page;

      setTitle(page.title);
      setSlug(page.slug);
      setStatus(page.status);
      setBlocks(page.content?.blocks || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load page");
    }
  }, [id]);

  useEffect(() => {
    fetchPage();
  }, [fetchPage]);

  // ==========================
  // Update Page
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/pages/${id}`, {
        title,
        slug,
        content: {
          blocks,
        },
        status,
      });

      alert("Page Updated Successfully!");

      router.push("/dashboard/pages");
    } catch (err) {
      console.error(err);
      alert("Update Failed");
    }
  };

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

          <div
            style={{
              padding: "35px",
              maxWidth: "1000px",
            }}
          >
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "#111827",
                marginBottom: "30px",
              }}
            >
              Edit Page
            </h1>

            <form onSubmit={handleSubmit}>
              {/* Title */}
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    fontSize: "16px",
                    color: "#111827",
                    background: "#ffffff",
                  }}
                />
              </div>

              {/* Slug */}
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  Slug
                </label>

                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    fontSize: "16px",
                    color: "#111827",
                    background: "#ffffff",
                  }}
                />
              </div>

              {/* Block Editor */}
              <BlockEditor
                blocks={blocks}
                setBlocks={setBlocks}
              />

              {/* Status */}
              <div style={{ marginTop: "25px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  Status
                </label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    fontSize: "16px",
                    color: "#111827",
                    background: "#ffffff",
                  }}
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  marginTop: "30px",
                  padding: "12px 28px",
                  background: "#2563eb",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "600",
                }}
              >
                Update Page
              </button>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}