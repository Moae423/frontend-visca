import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Visca University",
  description: "Visca University - Empowering Excellence",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={` antialiased`}>{children}</body>
    </html>
  );
}
