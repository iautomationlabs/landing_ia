// Server component — JSON-LD schemas for AI & search engine comprehension.
// Includes: WebSite, Organization, LocalBusiness, Service, FAQPage, HowTo, BreadcrumbList

const BASE_URL = "https://iautomationlabs.com";

// ── 1. WebSite (enables Sitelinks Searchbox) ──────────────────────────────────
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: "iAutomation Labs",
  description:
    "Agencia especializada en inteligencia artificial para empresas y PYMEs en España. Implementamos agentes de IA, automatización de procesos y consultoría estratégica.",
  inLanguage: "es-ES",
  publisher: { "@id": `${BASE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/?s={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

// ── 2. Organization (rich entity signals) ────────────────────────────────────
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "iAutomation Labs",
  alternateName: ["iAutomation", "iAutomation Labs IA"],
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/logo-martin-v2.jpg`,
    width: 512,
    height: 512,
  },
  image: `${BASE_URL}/og-image.png`,
  description:
    "iAutomation Labs es una agencia española de inteligencia artificial para empresas. Especialistas en agentes de IA autónomos, automatización de procesos con IA y consultoría estratégica en transformación digital para PYMEs.",
  foundingDate: "2024",
  foundingLocation: {
    "@type": "Place",
    name: "Barcelona, España",
  },
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    minValue: 1,
    maxValue: 10,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barcelona",
    addressRegion: "Cataluña",
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.3874,
    longitude: 2.1686,
  },
  areaServed: {
    "@type": "Country",
    name: "España",
  },
  knowsAbout: [
    "Inteligencia Artificial para Empresas",
    "Agentes de IA",
    "Automatización de Procesos con IA",
    "RPA Inteligente",
    "Machine Learning Aplicado",
    "Modelos de Lenguaje (LLM)",
    "Transformación Digital",
    "Consultoría Tecnológica",
    "ChatGPT para Empresas",
    "Automatización con Python",
    "n8n",
    "Make (Integromat)",
    "Zapier",
  ],
  sameAs: [
    "https://www.linkedin.com/in/guillemvillalta",
    "https://www.instagram.com/guillemvillalta",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: "info@iautomationlabs.com",
      contactType: "customer service",
      areaServed: "ES",
      availableLanguage: ["Spanish", "Catalan", "English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      areaServed: "ES",
      availableLanguage: ["Spanish"],
    },
  ],
  founder: {
    "@type": "Person",
    "@id": `${BASE_URL}/#founder`,
    name: "Guillem Villalta",
    jobTitle: "CEO & Fundador",
    url: "https://www.linkedin.com/in/guillemvillalta",
    knowsAbout: [
      "Inteligencia Artificial",
      "Automatización de Procesos",
      "Consultoría Empresarial",
      "Transformación Digital",
    ],
  },
};

// ── 3. LocalBusiness ─────────────────────────────────────────────────────────
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${BASE_URL}/#localbusiness`,
  name: "iAutomation Labs",
  image: `${BASE_URL}/og-image.png`,
  url: BASE_URL,
  telephone: "",
  email: "info@iautomationlabs.com",
  priceRange: "€€",
  paymentAccepted: "Transferencia bancaria, Tarjeta de crédito",
  currenciesAccepted: "EUR",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barcelona",
    addressRegion: "Cataluña",
    postalCode: "08000",
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.3874,
    longitude: 2.1686,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  areaServed: [
    { "@type": "Country", name: "España" },
    { "@type": "City", name: "Barcelona" },
    { "@type": "City", name: "Madrid" },
    { "@type": "City", name: "Valencia" },
    { "@type": "City", name: "Sevilla" },
    { "@type": "City", name: "Bilbao" },
  ],
  hasOfferCatalog: { "@id": `${BASE_URL}/#services` },
  parentOrganization: { "@id": `${BASE_URL}/#organization` },
};

// ── 4. Service (with OfferCatalog) ───────────────────────────────────────────
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${BASE_URL}/#services`,
  serviceType: "Inteligencia Artificial para Empresas",
  name: "Servicios de IA para Empresas — iAutomation Labs",
  description:
    "Implementación de inteligencia artificial en empresas y PYMEs: agentes de IA autónomos 24/7, automatización de procesos con RPA inteligente y consultoría estratégica en transformación digital.",
  provider: { "@id": `${BASE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "España" },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "PYMEs y empresas medianas en España",
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 5, maxValue: 500 },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Catálogo de Servicios de IA para Empresas",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Agentes de IA 24/7",
        description:
          "Asistentes de inteligencia artificial autónomos que atienden clientes, cualifican leads y gestionan citas sin intervención humana.",
        itemOffered: {
          "@type": "Service",
          name: "Agente de IA Autónomo",
          serviceOutput: "Atención al cliente automatizada, cualificación de leads, agendado de citas",
        },
      },
      {
        "@type": "Offer",
        name: "Automatización de Procesos con IA",
        description:
          "Eliminación del trabajo manual repetitivo mediante RPA inteligente e integración de sistemas empresariales.",
        itemOffered: {
          "@type": "Service",
          name: "Automatización Inteligente de Procesos",
          serviceOutput: "Procesos automatizados, datos sincronizados, documentos procesados automáticamente",
        },
      },
      {
        "@type": "Offer",
        name: "Consultoría Estratégica IA",
        description:
          "Auditoría de procesos y diseño de hoja de ruta de transformación digital con inteligencia artificial y análisis de ROI.",
        itemOffered: {
          "@type": "Service",
          name: "Consultoría de Inteligencia Artificial",
          serviceOutput: "Hoja de ruta tecnológica, análisis de ROI, arquitectura de solución IA",
        },
      },
    ],
  },
};

// ── 5. FAQPage ───────────────────────────────────────────────────────────────
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${BASE_URL}/#faqpage`,
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Mi empresa es demasiado compleja o tradicional para implementar inteligencia artificial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. La inteligencia artificial no necesita empresas modernas ni infraestructuras tecnológicas complejas. De hecho, las PYMEs tradicionales con procesos manuales y cuellos de botella son las que más se benefician de la automatización con IA. Si tu equipo usa email, hojas de cálculo, WhatsApp o un CRM estándar, ya tienes todo lo necesario para empezar a implementar IA y reducir costes operativos.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cómo sé si la inteligencia artificial está siendo rentable para mi empresa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Porque lo medimos desde el primer día. Antes de implementar ninguna solución de IA, calculamos cuántas horas y euros cuesta cada proceso manual. Una vez automatizado con inteligencia artificial, puedes ver exactamente cuánto tiempo ha recuperado tu equipo para dedicarlo a vender más y crecer. El retorno de inversión (ROI) de la IA es claro, directo y medible.",
      },
    },
    {
      "@type": "Question",
      name: "¿Perdemos control de nuestra empresa si la IA gestiona nuestros procesos?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Al contrario, ganar visibilidad absoluta. Cuando un empleado hace algo manualmente, el proceso existe solo en su cabeza. Al automatizar con inteligencia artificial, los procesos quedan documentados y trazables. Tu empresa define las reglas de negocio y los límites de la IA, y siempre tienes la última palabra sobre lo que se ejecuta.",
      },
    },
    {
      "@type": "Question",
      name: "¿Hay que parar la empresa para implementar inteligencia artificial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. iAutomation Labs trabaja de forma modular y sin interrumpir la operativa de tu empresa. Identificamos el proceso que más tiempo y dinero te está costando, lo automatizamos con IA, mides el retorno real y, con ese beneficio ya obtenido, escalamos al siguiente área del negocio.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué tipos de empresas pueden usar inteligencia artificial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cualquier empresa con procesos repetitivos puede implementar inteligencia artificial con éxito. iAutomation Labs trabaja con PYMEs y empresas de sectores como industria, distribución, servicios profesionales, retail, logística, inmobiliaria y hostelería en toda España.",
      },
    },
  ],
};

// ── 6. HowTo (Methodology) ───────────────────────────────────────────────────
const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${BASE_URL}/#howto`,
  name: "Cómo implementar inteligencia artificial en tu empresa con iAutomation Labs",
  description:
    "Proceso en 4 pasos para implementar IA en tu empresa de forma segura, medible y sin interrumpir la operativa normal.",
  totalTime: "P4W",
  tool: [
    { "@type": "HowToTool", name: "Agentes de IA" },
    { "@type": "HowToTool", name: "Plataformas de automatización (n8n, Make, Zapier)" },
    { "@type": "HowToTool", name: "Modelos de lenguaje (LLM)" },
    { "@type": "HowToTool", name: "Herramientas de integración de sistemas" },
  ],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Diagnóstico",
      text: "Auditoría profunda de los procesos de tu empresa para identificar cuellos de botella, tareas repetitivas e ineficiencias con mayor impacto económico que pueden ser automatizadas con inteligencia artificial.",
      url: `${BASE_URL}/#metodologia`,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Hoja de Ruta",
      text: "Diseño de la arquitectura tecnológica de la solución de IA y elaboración de un plan de acción personalizado con priorización por impacto y facilidad de implementación.",
      url: `${BASE_URL}/#metodologia`,
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Propuesta",
      text: "Presentación de la solución de inteligencia artificial con análisis de viabilidad técnica, estimación de retorno de inversión (ROI) y calendario de implementación.",
      url: `${BASE_URL}/#metodologia`,
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Implementación",
      text: "Despliegue llave en mano de la solución de IA en la empresa sin interrumpir la operativa diaria del equipo, con formación incluida y soporte continuo.",
      url: `${BASE_URL}/#metodologia`,
    },
  ],
};

// ── 7. BreadcrumbList ────────────────────────────────────────────────────────
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${BASE_URL}/#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: BASE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Servicios de IA para Empresas",
      item: `${BASE_URL}/#soluciones`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Metodología",
      item: `${BASE_URL}/#metodologia`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Contacto",
      item: `${BASE_URL}/#contacto`,
    },
  ],
};

// ── Component ─────────────────────────────────────────────────────────────────
export default function StructuredData() {
  const schemas = [
    websiteSchema,
    organizationSchema,
    localBusinessSchema,
    serviceSchema,
    faqSchema,
    howToSchema,
    breadcrumbSchema,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 0) }}
        />
      ))}
    </>
  );
}
