import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Article",
  description: "Article page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div>{children}</div>;
}
