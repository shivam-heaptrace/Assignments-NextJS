import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Api_utility_toolkit",
  description: "API Utility Toolkit",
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
