import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bean Board Coffee",
  description: "Welcome to Bean Board Coffee.",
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
