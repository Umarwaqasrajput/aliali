import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Next.js Website",
  description: "Simple professional home page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-black-900 flex flex-col min-h-screen">
        {children}
      </body>
    </html>
  );
}
