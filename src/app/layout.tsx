import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRAG — Personalised RAG",
  description:
    "Personalised Retrieval-Augmented Generation for adaptive learning",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
