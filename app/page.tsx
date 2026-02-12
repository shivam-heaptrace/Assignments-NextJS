import Link from "next/link";
import SuspenseComponent from "@/app/suspense/page";
import { Suspense } from "react";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <h2>Featured Products</h2>
        <Link href="/products/1" style={{ textDecoration: "none" }}>
          Product 1
        </Link>
        <Link href="/products/2" style={{ textDecoration: "none" }}>
          Product 2
        </Link>
        <Link href="/products/3" style={{ textDecoration: "none" }}>
          Product 3
        </Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <h2>Server-Only-Data</h2>
        <Link href="/client-route" style={{ textDecoration: "none" }}>
          Client Route
        </Link>
        <Link href="/server-route" style={{ textDecoration: "none" }}>
          Server Route
        </Link>
      </div>
      <Suspense fallback={<h2>Loading product details....</h2>}>
        <SuspenseComponent />
      </Suspense>
    </div>
  );
}
