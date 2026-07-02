import "./globals.css";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export const metadata = {
  metadataBase: new URL("https://www.arquitetopaulofonseca.com.br"),
  applicationName: "Paulo Fonseca Arquitetura e Urbanismo",
  title: "Paulo Fonseca Arquitetura e Urbanismo",
  description:
    "Projetos arquitetônicos residenciais em Dores do Indaiá e região. Arquitetura com planejamento, estética, funcionalidade e execução viável.",
  keywords: [
    "Projeto arquitetônico residencial",
    "Arquitetura residencial",
    "Dores do Indaiá",
    "Reformas residenciais",
    "Fachadas residenciais",
    "Interiores",
    "Imagens 3D",
    "Planejamento de obra"
  ],
  authors: [{ name: "Paulo Fonseca Arquitetura e Urbanismo" }],
  openGraph: {
    title: "Paulo Fonseca Arquitetura e Urbanismo",
    description:
      "Projetos arquitetônicos residenciais, comerciais e de interiores que unem planejamento, estética e funcionalidade.",
    type: "website"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" }
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }]
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preload" as="image" href="/assets/images/hero-paulo-fonseca-02.png" />
        <link rel="preload" as="image" href="/assets/images/hero-paulo-fonseca-03.png" />
        <link rel="preload" as="image" href="/assets/images/hero-paulo-fonseca.png" />
        <link rel="preload" as="font" href="/assets/fonts/tall-films.ttf" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&family=Marcellus&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Ir para o conteúdo
        </a>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
