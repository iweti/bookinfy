import type { Metadata } from "next";
import { ToastProvider } from "@/components/ui/primitives";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hora Clara | Agendamento e gestão",
    template: "%s · Hora Clara",
  },
  description:
    "Agendamento online e gestão de agenda, clientes, equipe e financeiro para barbearias, salões e espaços de beleza.",
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Pular para o conteúdo
        </a>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
