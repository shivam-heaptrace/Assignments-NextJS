import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Server Actions Form",
  description:
    "Display a loading state and a success message upon submission without client-side API calls",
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
