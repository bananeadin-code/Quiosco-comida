import type { Metadata } from "next";
import { Inter }from "next/font/google";
// @ts-ignore - Next.js provides the CSS module type declarations at build time.
import "./globals.css";

const font = Inter({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  fallback: ['system-ui', 'sans-serif'],
})

export const metadata: Metadata = {
  title: "Quiosco Next.js con App Router y Prisma",
  description: "Quiosco de comida con Next.js para portafolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${font.className} bg-gray-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
