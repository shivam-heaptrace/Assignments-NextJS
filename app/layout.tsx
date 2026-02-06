import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products App",
  description: "An ecommerce app to sell products online",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
