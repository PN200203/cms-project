"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";

import api from "../../services/api";

import Header from "../../components/Header";
import Hero from "../../components/Hero";
import ContentRenderer from "../../components/ContentRenderer";
import Footer from "../../components/Footer";

export default function DynamicPage() {
  const { slug } = useParams();

  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPage = useCallback(async () => {
    if (!slug) return;

    try {
      const res = await api.get(`/pages/slug/${slug}`);
      setPage(res.data.page);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchPage();
  }, [fetchPage]);

  if (loading) {
    return (
      <div
        style={{
          padding: "60px",
          textAlign: "center",
          fontSize: "24px",
          color: "#ffffff",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!page) {
    return (
      <>
        <Header />

        <main
          style={{
            minHeight: "70vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            textAlign: "center",
            padding: "40px",
            color: "#ffffff",
          }}
        >
          <h1
            style={{
              fontSize: "60px",
              marginBottom: "20px",
            }}
          >
            404
          </h1>

          <p
            style={{
              fontSize: "22px",
            }}
          >
            Page Not Found
          </p>
        </main>

        <Footer />
      </>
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