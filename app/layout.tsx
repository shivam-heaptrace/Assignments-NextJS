import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API Routes",
  description: "CRUD app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ background: "whitesmoke" }}>{children}</body>
    </html>
  );
}
