import Link from "next/link";
import "../../styles/style.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Multi Pane Dashboard",
};

export default function RootLayout({
  children,
  users,
  revenue,
  notifications,
}: Readonly<{
  children: React.ReactNode;
  users: React.ReactNode;
  revenue: React.ReactNode;
  notifications: React.ReactNode;
}>) {
  return (
    <>
      <div>{children}</div>
      <div
        style={{
          display: "flex",
          padding: "40px",
          // margin: "40px",
          gap: "10px",
          flexWrap: "wrap",
          background: "wheat",
          borderRadius: "10px",
          justifyContent: "space-evenly",
        }}
      >
        <div style={{ display: "flex", gap: "20px", flexDirection: "column" }}>
          <div className="child">{users}</div>
          <div className="child">{revenue}</div>
        </div>
        <div className="child">{notifications}</div>
      </div>
    </>
  );
}
