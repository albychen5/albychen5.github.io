import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "abc sake library — Albert Chen",
  description:
    "An interactive archive of sakes tasted across Japan and beyond — Albert Chen.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-[#8f5663]/15 selection:text-foreground">
        {children}
      </body>
    </html>
  );
}
