"use client";

import Link from "next/link";
import { useState } from "react";
export default function Dashboard() {
  const [articleID, setArticleID] = useState("");
  return (
    <div
      style={{
        display: "flex",
        gap: "100px",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1>Dashboard page</h1>
      <div
        style={{
          gap: "10px",
          width: "250px",
          display: "flex",
          background: "wheat",
          padding: "20px",
          borderRadius: "10px",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <input
          type="text"
          value={articleID}
          style={{ textAlign: "center" }}
          onChange={(e) => setArticleID(e.target.value)}
          placeholder="Enter articleId"
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {articleID ? (
            <>
              <Link
                href={`/article/${articleID}?lang=en`}
                style={{ textDecoration: "none" }}
              >
                English
              </Link>
              <Link
                href={`/article/${articleID}?lang=es`}
                style={{ textDecoration: "none" }}
              >
                Spanish
              </Link>
              <Link
                href={`/article/${articleID}?lang=fr`}
                style={{ textDecoration: "none" }}
              >
                French
              </Link>
            </>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
}
