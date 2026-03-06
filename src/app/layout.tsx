import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dragon Ball API",
  description: "DBZ API ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      
      <body className="bg-[#0a0f14] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
