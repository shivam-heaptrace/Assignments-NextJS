"use client";

// import type { Metadata } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";

// export const metadata: Metadata = {
//   title: "Portfolio",
//   description: "Portfolio application",
// };

const navLinks = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Register", href: "/register" },
  { name: "Login", href: "/login" },
  { name: "Forgot Password", href: "/forgot-password" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathName = usePathname();

  return (
    <html lang="en">
      <body>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            background: "black",
            padding: "15px",
            marginBottom: "20px",
          }}
        >
          {navLinks.map((link) => {
            const isActive =
              pathName === link.href ||
              (pathName.startsWith(link.href) && link.href !== "/");
            return (
              <Link
                style={{
                  fontWeight: isActive ? "bold" : "",
                  textDecoration: "none",
                  color: isActive ? "red" : "white",
                }}
                href={link.href}
                key={link.name}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        <div>{children}</div>
      </body>
    </html>
  );
}
