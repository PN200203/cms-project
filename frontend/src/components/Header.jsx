"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import api from "../services/api";

export default function Header() {
  const [navigation, setNavigation] = useState([]);

  const fetchNavigation = useCallback(async () => {
    try {
      const res = await api.get("/pages");

      const publishedPages = res.data.pages.filter(
        (page) => page.status === "Published"
      );

      setNavigation(publishedPages);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchNavigation();
  }, [fetchNavigation]);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        flexWrap: "wrap",
        gap: "20px",
        background: "#ffffff",
        borderBottom: "1px solid #ddd",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2
        style={{
          margin: 0,
          color: "#000",
          fontWeight: "700",
        }}
      >
        RenewCred
      </h2>

      <nav
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {navigation.map((item) => (
          <Link
            key={item._id}
            href={`/${item.slug}`}
            style={{
              color: "#000",
              textDecoration: "none",
              fontWeight: "500",
              transition: "0.3s",
            }}
          >
            {item.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}