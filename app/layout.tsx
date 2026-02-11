import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSR / SSR",
  description: "CSR / SSR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
