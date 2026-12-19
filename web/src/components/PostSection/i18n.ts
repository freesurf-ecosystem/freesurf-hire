// Text for the free.surf/post section in each language. English lives at
// /post (no prefix), other languages at /<code>/post, the same pattern as
// Vaultaire (freesurf-post/docs/VAULTAIRE_SEO.md). The app itself
// (post.free.surf) is English only for now.

export type PostLang = 'en' | 'es';

export const POST_LANGS: { code: PostLang; label: string; path: string }[] = [
  { code: 'en', label: 'English', path: '/post' },
  { code: 'es', label: 'Español', path: '/es/post' },
];

export const postHome = (lang: PostLang) => POST_LANGS.find((l) => l.code === lang)!.path;

const PLATFORM_LIST = 'Bluesky, X, LinkedIn, Facebook, Instagram, Threads, TikTok, YouTube';

export const POST_TEXT = {
  en: {
    header: {
      products: 'Products',
      features: 'Features',
      pricing: 'Pricing',
      resources: 'Resources',
      signIn: 'Sign in / Sign up',
      productBlurbs: {} as Record<string, { name?: string; blurb?: string }>,
    },
    footer: {
      blurb:
        'FreeSurf Post is a free social media scheduler. FreeSurf is an ecosystem of tools supporting a free, open-source contractor network connecting clients and contractors directly. No middleman fees, no subscriptions necessary.',
      resources: 'Resources',
      comparisons: 'Comparisons and guides',
      newsletter: 'Newsletter',
      tools: 'FreeSurf tools',
      toolNames: ['Hiring Network', 'Invoices', 'Link-in-bio', 'Meeting Transcriber', 'Natural Voice Reader', 'Directories'],
      platform: 'Platform',
      home: 'Home',
      api: 'API reference',
      legal: 'Legal',
      privacy: 'Privacy',
      terms: 'Terms',
      support: 'Support',
      builtFor: 'Built for independent workers.',
      language: 'Language',
    },
    landing: {
      title: 'FreeSurf Post: Free Social Media Scheduler and Cross-Poster',
      description: `Schedule and cross-post to ${PLATFORM_LIST}, and Pinterest. Free, open source, with an API and Android app.`,
      ogTitle: 'FreeSurf Post: Free Social Media Scheduler',
      ogDescription: `Schedule once and publish everywhere. Free, open-source cross-posting to ${PLATFORM_LIST}, and Pinterest.`,
      headline: 'Post everywhere, from one place',
      tagline: 'Open source social media poster',
      powered: ['Powered by FreeSurf:', 'a developing ecosystem of free tools', 'for contractors, small businesses and everyday people'],
      cta: 'Sign in or Get Started via Web',
      appNote: '',
      playTop: 'Get it on',
      playAria: 'Get it on Google Play',
      worksWith: 'Works with',
      features: [
        { title: 'Instant Cross-Posting', body: 'Write once, publish to all your platforms in seconds. No switching between apps.' },
        { title: 'Smart Scheduling', body: 'Schedule posts for the perfect time. Calendar view with drag-and-drop.' },
        { title: 'Teams for Every Brand', body: 'Keep personal and client accounts in separate teams, and post to the right one every time.' },
        { title: 'Track Performance', body: 'Unified analytics across all platforms. See what resonates with your audience.' },
        { title: 'Open Source', body: 'Built in public and community-driven.', link: 'View on GitHub →' },
        { title: '100% Free — X API fees passed through at cost', body: 'No subscriptions, no hidden fees. Open source and community-driven.' },
      ],
    },
  },
  es: {
    header: {
      products: 'Productos',
      features: 'Funciones',
      pricing: 'Precios',
      resources: 'Recursos',
      signIn: 'Iniciar sesión / Registrarse',
      productBlurbs: {
        '/': { name: 'Red de contratación', blurb: 'Encuentra contratistas y freelancers, sin comisiones' },
        '/post': { blurb: 'Programa publicaciones en todas tus redes sociales' },
        '/invoices': { name: 'Facturas', blurb: 'Crea y envía facturas' },
        '/links': { blurb: 'Una sola página para todos tus enlaces' },
        '/transcriber': { name: 'Transcriptor', blurb: 'Convierte audio en texto' },
        '/reader': { name: 'Lector', blurb: 'Escucha cualquier texto en voz alta' },
      } as Record<string, { name?: string; blurb?: string }>,
    },
    footer: {
      blurb:
        'FreeSurf Post es un programador de redes sociales gratuito. FreeSurf es un ecosistema de herramientas que apoya una red de contratistas gratuita y de código abierto, que conecta directamente a clientes y contratistas. Sin comisiones de intermediarios ni suscripciones obligatorias.',
      resources: 'Recursos',
      comparisons: 'Comparaciones y guías (en inglés)',
      newsletter: 'Boletín',
      tools: 'Herramientas FreeSurf',
      toolNames: ['Red de contratación', 'Facturas', 'Link in bio', 'Transcriptor de reuniones', 'Lector con voz natural', 'Directorios'],
      platform: 'Plataforma',
      home: 'Inicio',
      api: 'Referencia de la API',
      legal: 'Legal',
      privacy: 'Privacidad',
      terms: 'Términos',
      support: 'Soporte',
      builtFor: 'Hecho para trabajadores independientes.',
      language: 'Idioma',
    },
    landing: {
      title: 'FreeSurf Post: programador de redes sociales gratis para publicar en todas a la vez',
      description: `Programa y publica a la vez en ${PLATFORM_LIST} y Pinterest. Gratis, de código abierto, con API y app para Android.`,
      ogTitle: 'FreeSurf Post: programador de redes sociales gratis',
      ogDescription: `Programa una vez y publica en todas partes. Publicación cruzada gratis y de código abierto en ${PLATFORM_LIST} y Pinterest.`,
      headline: 'Publica en todas partes, desde un solo lugar',
      tagline: 'Programador de redes sociales de código abierto',
      powered: ['Impulsado por FreeSurf:', 'un ecosistema de herramientas gratuitas en desarrollo', 'para contratistas, pequeñas empresas y cualquier persona'],
      cta: 'Inicia sesión o empieza en la web',
      appNote: 'Por ahora, la aplicación está en inglés.',
      playTop: 'Disponible en',
      playAria: 'Disponible en Google Play',
      worksWith: 'Funciona con',
      features: [
        { title: 'Publicación cruzada al instante', body: 'Escribe una vez y publica en todas tus redes en segundos. Sin saltar de una app a otra.' },
        { title: 'Programación inteligente', body: 'Programa tus publicaciones para el mejor momento. Vista de calendario con arrastrar y soltar.' },
        { title: 'Equipos para cada marca', body: 'Separa tus cuentas personales y las de tus clientes en equipos distintos, y publica siempre en la correcta.' },
        { title: 'Mide el rendimiento', body: 'Analíticas unificadas de todas las plataformas. Descubre qué conecta con tu audiencia.' },
        { title: 'Código abierto', body: 'Desarrollado en público y junto a la comunidad.', link: 'Ver en GitHub →' },
        { title: '100 % gratis: las tarifas de la API de X se cobran a precio de costo', body: 'Sin suscripciones ni cargos ocultos. De código abierto e impulsado por la comunidad.' },
      ],
    },
  },
};
