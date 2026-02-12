import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STREAMING PRODUCT PAGES",
  description: `Pre-render product detail pages using generateStaticParams.
Implement streaming for slow-loading sections with Suspense.
Use dynamicParams for fallback routes.
Apply server-only logic for sensitive data access.`,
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
