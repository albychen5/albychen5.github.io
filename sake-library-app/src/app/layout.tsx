import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "abc sake library — Albert Chen",
  description:
    "An interactive archive of sakes tasted across Japan and beyond — Albert Chen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#26292b] antialiased selection:bg-[#B5838D]/20 selection:text-[#26292b]">
        {children}
      </body>
    </html>
  );
}
