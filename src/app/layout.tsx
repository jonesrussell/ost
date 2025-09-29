import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OST - Terminal Social",
  description: "A Bloomberg terminal-inspired social media platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full antialiased bg-terminal-bg text-terminal-text">
        {children}
      </body>
    </html>
  );
}
