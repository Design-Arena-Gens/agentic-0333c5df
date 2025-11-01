import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThinkLearn - Interactive Homeschool Platform",
  description: "Encouraging critical thinking through interactive worksheets and engaging content",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
