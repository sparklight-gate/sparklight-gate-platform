import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sparklight Gate",
  description: "Visitor access management for gated estates"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
