import type { Metadata } from "next";
import ClientCounter from "@/components/ClientCounter";

export const metadata: Metadata = {
  title: "Render Demo App",
  description: "Render app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body style={{ padding: 20 }}>
        <ClientCounter />
        {children}
      </body>
    </html>
  );
}
