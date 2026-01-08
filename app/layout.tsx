import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Notes App - Full Stack Notes Application",
  description: "Create, edit, and manage your notes with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
