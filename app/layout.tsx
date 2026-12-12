import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SWARM-Aerator | Monitoring",
  description: "Dashboard monitoring dan kontrol SWARM-Aerator",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
