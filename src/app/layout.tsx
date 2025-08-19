import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./componentes/Navbar";
import Footer from "./componentes/footer";


export const metadata: Metadata = {
  title: "rotas",
  description: "criando um projeto com rotas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col justify-between h-[100dvh]">
  
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}