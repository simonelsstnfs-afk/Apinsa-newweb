import { 
  ShieldCheck, 
  Bird, 
  BugOff, 
  Droplets,
  MessageCircle,
  Instagram
} from 'lucide-react';

export const siteData = {
  brand: {
    name: "APINSA",
    accent: " Canarias",
    logoIcon: ShieldCheck,
    logoUrl: "https://apinsa.com/wp-content/uploads/2022/07/Apinsa-Control-de-Plagas-Espana.png",
  },
  contact: {
    phone: "922 645 555",
    phoneWhatsApp: "34922645555",
    email: "info@apinsa.com",
    address: "Tenerife, Gran Canaria, Lanzarote, Fuerteventura, La Palma",
    schedule: "Servicio 24/7",
    whatsappTooltip: "Solicitar Presupuesto",
    whatsappIcon: MessageCircle
  },
  navigation: [
    { label: "Servicios", href: "#servicios" },
    { label: "Nuestro Método", href: "#metodo" },
    { label: "Sectores", href: "#faq" },
    { label: "Certificados", href: "#blog" }
  ],
  hero: {
    titlePrefix: "Control de plagas en",
    titleItalic: "Canarias",
    subtitle: "Realizamos nuestros servicios en hogares y empresas. Garantizamos una respuesta rápida, eficaz y personalizada.",
    primaryCTA: "Presupuesto Sin Compromiso",
    secondaryCTA: "Ver Servicios",
    backgroundImage: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2070&auto=format&fit=crop"
  },
  mission: {
    titlePrefix: "Expertos en sanidad ambiental para",
    titleItalic: "empresas y hogares",
    description: "Con infraestructura en todas las islas, APINSA es la principal empresa de control de plagas en Canarias. Le hacemos una visita de evaluación técnica gratuita para asegurar la erradicación.",
    images: [
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  servicesSection: {
    titlePrefix: "Especialistas en",
    titleItalic: "servicios",
    subtitle: "Todas las soluciones de sanidad ambiental centralizadas para su negocio o vivienda en Canarias.",
    services: [
      {
        icon: BugOff,
        title: "Desinsectación and Desratización",
        description: "Control de cucarachas, hormigas, chinches y roedores con planes de prevención anual y auditorías normativas."
      },
      {
        icon: Bird,
        title: "Control de Aves (Palomas)",
        description: "Sistemas de redes, pinchos y métodos de exclusión para ahuyentar aves urbanas de fachadas y tejados."
      },
      {
        icon: Droplets,
        title: "Control de Legionella y Agua",
        description: "Tratamientos, limpieza y desinfección de aljibes y sistemas de agua sanitaria para cumplir la normativa vigente."
      }
    ]
  },
  processSection: {
    titlePrefix: "Metodología",
    titleItalic: "APINSA",
    subtitle: "Evaluamos, tratamos y garantizamos, ofreciendo respuesta inmediata en todo el archipiélago.",
    steps: [
      {
        number: "01",
        title: "Visita de Evaluación Gratis",
        description: "Un técnico especializado valora el nivel de infestación, el tipo de instalación y le propone un plan."
      },
      {
        number: "02",
        title: "Aplicación Técnica",
        description: "Uso de los biocidas más eficaces y seguros, priorizando técnicas físicas y minimizando el impacto ambiental."
      },
      {
        number: "03",
        title: "Emisión de Certificados",
        description: "Certificados oficiales exigidos por Sanidad para bares, restaurantes y alojamientos turísticos."
      }
    ]
  },
  clientsSection: {
    subtitle: "Organismos y Sectores que Protegemos en Canarias",
    clients: [
      { name: "Hoteles y Resort", italic: true },
      { name: "Restauración", italic: false },
      { name: "Comunidades", italic: false },
      { name: "Organismos Públicos", italic: true }
    ]
  },
  faqSection: {
    titlePrefix: "Sectores",
    titleItalic: "Clave",
    faqs: [
      {
        q: "Restaurantes y Cafeterías",
        a: "Ofrecemos los certificados de control de plagas obligatorios para Sanidad, implementando planes APPCC integrales."
      },
      {
        q: "Hoteles y Apartamentos Turísticos",
        a: "Prevención de chinches y control de roedores, cucarachas y legionella de manera discreta para no afectar a los huéspedes."
      },
      {
        q: "Hogares y Particulares",
        a: "Intervenciones puntuales para erradicar nidos ocultos de termitas, cucarachas y roedores comunes."
      },
      {
        q: "Comunidades de Propietarios",
        a: "Programas de mantenimiento trimestral/semestral cubriendo cuartos de bombas, garajes, escaleras y alcantarillado."
      }
    ]
  },
  blogSection: {
    titlePrefix: "Noticias y",
    titleItalic: "Certificaciones",
    subtitle: "Comprometidos con la calidad técnica y la formación continua.",
    posts: [
      {
        title: "Evaluación rigurosa de proveedores y productos",
        img: "https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=800&auto=format&fit=crop",
        tag: "Calidad"
      },
      {
        title: "Prevención contra la carcoma y termita canaria",
        img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
        tag: "Madera"
      },
      {
        title: "Nuevas normativas de desinfección COVID-19 y Legionella",
        img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
        tag: "Normativa"
      }
    ]
  },
  socialProofSection: {
    titlePrefix: "Red",
    titleItalic: "APINSA",
    handle: "Tenerife | Gran Canaria | Lanzarote | Fuerteventura | La Palma | Gomera",
    icon: ShieldCheck,
    images: [1, 2, 3, 4, 5].map(i => `https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=600&auto=format&fit=crop&sig=${i}`)
  },
  footer: {
    description: "APINSA: La compañía canaria líder en control y prevención de plagas urbanas y sanidad ambiental. Más de 30 años garantizando resultados.",
    cta: "Llamar Ahora al 922 645 555",
    servicesLinks: [
      { label: "Desinsectación", href: "#" },
      { label: "Desratización", href: "#" },
      { label: "Control de Aves", href: "#" },
      { label: "Madera (Termitas)", href: "#" }
    ],
    legalLinks: [
      { label: "Condiciones de contratación", href: "#" },
      { label: "Política de Calidad", href: "#" },
      { label: "Privacidad", href: "#" }
    ],
    copyright: "APINSA CANARIAS. Todos los derechos reservados."
  }
};
