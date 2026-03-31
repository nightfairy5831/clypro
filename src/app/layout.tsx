import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexusCRM - CRM Inteligente com IA",
  description: "Plataforma de CRM com Inteligência Artificial para atendimento multicanal integrado",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-poppins antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
