import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ModalProvider } from "@/components/modal-context";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FormModal from "@/components/form/FormModal";
import StructuredData from "@/components/SEO/StructuredData";
import SEOContent from "@/components/SEO/SEOContent";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "iAutomation Labs | Inteligencia Artificial para Empresas en España",
    template: "%s | iAutomation Labs",
  },
  description:
    "iAutomation Labs implementa inteligencia artificial para empresas y PYMEs en España. Agentes de IA 24/7, automatización de procesos y consultoría estratégica para escalar sin aumentar plantilla.",
  keywords: [
    "inteligencia artificial para empresas",
    "IA para PYMEs",
    "automatización con IA España",
    "agentes de IA para empresas",
    "consultoría inteligencia artificial",
    "implementación IA negocios",
    "automatización de procesos empresariales",
    "RPA inteligente",
    "transformación digital con IA",
    "agencia IA Barcelona",
    "ChatGPT para empresas",
    "LLM para empresas",
    "machine learning empresas",
    "iAutomation Labs",
    "optimización procesos IA",
  ],
  authors: [{ name: "Guillem Villalta", url: "https://www.linkedin.com/in/guillemvillalta" }],
  creator: "Guillem Villalta",
  publisher: "iAutomation Labs",
  category: "Technology",
  classification: "Business / Artificial Intelligence Services",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://iautomationlabs.com"),
  alternates: {
    canonical: "/",
    languages: {
      "es-ES": "/",
    },
  },
  openGraph: {
    title: "iAutomation Labs | Inteligencia Artificial para Empresas en España",
    description:
      "Implementamos IA en tu empresa en 4 pasos: agentes inteligentes 24/7, automatización de procesos y consultoría estratégica. Solo 5 empresas nuevas al mes.",
    url: "https://iautomationlabs.com",
    siteName: "iAutomation Labs",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "iAutomation Labs — Inteligencia Artificial para Empresas en España",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "iAutomation Labs | IA para Empresas España",
    description:
      "Agentes de IA, automatización de procesos y consultoría estratégica para PYMEs. Escala sin aumentar plantilla.",
    images: ["/og-image.png"],
    creator: "@guillemvillalta",
    site: "@iautomationlabs",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "ES-CT",
    "geo.placename": "Barcelona",
    "geo.position": "41.3874;2.1686",
    ICBM: "41.3874, 2.1686",
    "business:contact_data:locality": "Barcelona",
    "business:contact_data:country_name": "España",
    rating: "general",
    language: "Spanish",
    revisit: "7 days",
    "dc.title": "iAutomation Labs — Inteligencia Artificial para Empresas",
    "dc.subject": "Inteligencia Artificial, Automatización, Agentes IA, PYMEs, España",
    "dc.description":
      "Agencia especializada en inteligencia artificial para empresas y PYMEs en España. Implementamos agentes de IA, automatizaciones y consultoría estratégica.",
    "dc.creator": "Guillem Villalta",
    "dc.publisher": "iAutomation Labs",
    "dc.language": "es",
    "dc.coverage": "España",
    "dc.type": "Service",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="font-sans bg-zinc-950 text-white antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ModalProvider>
            <StructuredData />
            <SEOContent />
            <Header />
            {children}
            <Footer />
            <FormModal />
            <WhatsAppButton />
          </ModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

