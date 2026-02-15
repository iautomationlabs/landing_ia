import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ModalProvider } from "@/components/modal-context";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FormModal from "@/components/form/FormModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "iAutomation Labs | Automatización con IA para PYMEs",
  description: "Agentes de IA, automatizaciones inteligentes y consultoría para empresas que quieren escalar. Solicita tu blueprint gratuito.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-[#fafafa] dark:bg-carbon-black text-carbon-black dark:text-secondary-gray selection:bg-neon-green selection:text-black transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ModalProvider>
            <Header />
            {children}
            <Footer />
            <FormModal />
          </ModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
