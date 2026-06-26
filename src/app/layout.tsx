import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Review Email Tool",
  description: "Generate spam-resistant patient review request emails.",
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
