
import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
export const metadata: Metadata = {
  title: "Student Management System",
  description: "Next.js Student Management Project"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

      <body className="bg-gray-50 text-gray-900">

        <nav className="bg-blue-700 text-white p-5">
          <h1 className="text-2xl font-bold">
            Student Management
          </h1>
        </nav>

        {children}
        <Toaster position="top-right" richColors closeButton duration={3000} />

        <footer className="text-center p-5 mt-10">
          Copyright 2026
        </footer>

      </body>

    </html>
  );
}
