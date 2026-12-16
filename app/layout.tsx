import type { Metadata } from "next";
import { IBM_Plex_Mono, Raleway } from "next/font/google";
import { site } from "./data/site";
import { themeInitScript } from "./lib/theme";
import "./globals.css";

const raleway = Raleway({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-raleway",
});

const plexMono = IBM_Plex_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: `${site.name} — Software Developer`,
  description:
    "Desenvolvimento Full Stack com Python, Java e JavaScript/TypeScript, criando soluções escaláveis e com boas práticas de desenvolvimento.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${raleway.variable} ${plexMono.variable} antialiased`}
      // O script abaixo define data-theme antes da hidratação.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
