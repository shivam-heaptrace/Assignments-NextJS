import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next App",
  description: "Use Built-in Next.js Functions",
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
