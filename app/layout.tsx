import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Erro Detection App",
  description: "Generated with love ❤️",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
