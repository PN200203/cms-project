"use client";

import { useCallback, useEffect, useState } from "react";

import api from "../services/api";

import Header from "../components/Header";
import Hero from "../components/Hero";
import ContentRenderer from "../components/ContentRenderer";
import Footer from "../components/Footer";

export default function Home() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchHomepage = useCallback(async () => {
    try {
      const res = await api.get("/pages/slug/homepage_404");
      setPage(res.data.page);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHomepage();
  }, [fetchHomepage]);

  if (loading) {
    return (
      <div
        style={{
          padding: "60px",
          textAlign: "center",
          fontSize: "24px",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!page) {
    return (
      <div
        style={{
          padding: "60px",
          textAlign: "center",
        }}
      >
        <h1>Homepage Not Found</h1>
      </div>
    );
  }

  const blocks = page.content?.blocks || [];

  const heroParagraph = blocks.find(
    (block) => block.type === "paragraph"
  );

  const remainingBlocks = blocks.filter(
    (block, index) =>
      !(index === 1 && block.type === "paragraph")
  );

  return (
    <>
      <Header />

      <main
        style={{
          maxWidth: "1000px",
          width: "100%",
          margin: "0 auto",
          padding: "60px 20px",
          minHeight: "70vh",
          boxSizing: "border-box",
        }}
      >
        <Hero
          title={page.title}
          subtitle={heroParagraph?.data?.text || ""}
        />

        <div style={{ marginTop: "50px" }}>
          {remainingBlocks.length > 0 ? (
            <ContentRenderer blocks={remainingBlocks} />
          ) : (
            <p
              style={{
                color: "#ffffff",
                fontSize: "20px",
                textAlign: "center",
              }}
            >
              No content available.
            </p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}