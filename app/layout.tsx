import type { Metadata } from "next";
import "./globals.css";
import ThemeInitializer from "@/components/layout/ThemeInitializer";

export const metadata: Metadata = {
  title: "SWARM-Aerator | Water Monitoring",
  description: "Antarmuka monitoring kualitas air dan kontrol aerator.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id" suppressHydrationWarning><body><ThemeInitializer />{children}</body></html>;
}
