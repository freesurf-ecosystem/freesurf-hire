// Text for the free.surf/post section in each language. English lives at
// /post (no prefix), other languages at /<code>/post, the same pattern as
// Vaultaire (freesurf-post/docs/VAULTAIRE_SEO.md). The app itself
// (post.free.surf) is English only for now, so every translation carries appNote.
// Adding a language: add it to POST_LANGS and POST_TEXT, add pages/<path>/post.tsx.
// The sitemap script reads POST_LANGS' paths from this file.

export type PostLang = 'en' | 'es' | 'pt-br' | 'fr' | 'de' | 'id' | 'ja' | 'it' | 'tr' | 'ko' | 'ar';

export type PostLangInfo = {
  code: PostLang;
  /** BCP 47 tag for hreflang and <html lang>. */
  hreflang: string;
  label: string;
  path: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
};

export const POST_LANGS: PostLangInfo[] = [
  { code: 'en', hreflang: 'en', label: 'English', path: '/post', ogLocale: 'en_US', dir: 'ltr' },
  { code: 'es', hreflang: 'es', label: 'Español', path: '/es/post', ogLocale: 'es_ES', dir: 'ltr' },
  { code: 'pt-br', hreflang: 'pt-BR', label: 'Português (Brasil)', path: '/pt-br/post', ogLocale: 'pt_BR', dir: 'ltr' },
  { code: 'fr', hreflang: 'fr', label: 'Français', path: '/fr/post', ogLocale: 'fr_FR', dir: 'ltr' },
  { code: 'de', hreflang: 'de', label: 'Deutsch', path: '/de/post', ogLocale: 'de_DE', dir: 'ltr' },
  { code: 'id', hreflang: 'id', label: 'Bahasa Indonesia', path: '/id/post', ogLocale: 'id_ID', dir: 'ltr' },
  { code: 'ja', hreflang: 'ja', label: '日本語', path: '/ja/post', ogLocale: 'ja_JP', dir: 'ltr' },
  { code: 'it', hreflang: 'it', label: 'Italiano', path: '/it/post', ogLocale: 'it_IT', dir: 'ltr' },
  { code: 'tr', hreflang: 'tr', label: 'Türkçe', path: '/tr/post', ogLocale: 'tr_TR', dir: 'ltr' },
  { code: 'ko', hreflang: 'ko', label: '한국어', path: '/ko/post', ogLocale: 'ko_KR', dir: 'ltr' },
  { code: 'ar', hreflang: 'ar', label: 'العربية', path: '/ar/post', ogLocale: 'ar_AR', dir: 'rtl' },
];

export const postLang = (lang: PostLang) => POST_LANGS.find((l) => l.code === lang)!;
export const postHome = (lang: PostLang) => postLang(lang).path;

const PLATFORM_LIST = 'Bluesky, X, LinkedIn, Facebook, Instagram, Threads, TikTok, YouTube';

type Feature = { title: string; body: string; link?: string };
type ProductBlurbs = Record<string, { name?: string; blurb?: string }>;

export type PostText = {
  header: { products: string; features: string; pricing: string; resources: string; signIn: string; productBlurbs: ProductBlurbs };
  footer: {
    blurb: string;
    resources: string;
    comparisons: string;
    /** Heading of the column that links each comparison. */
    compare: string;
    newsletter: string;
    tools: string;
    /** Hiring Network, Invoices, Link-in-bio, Transcriber, Reader, Directories. */
    toolNames: string[];
    platform: string;
    home: string;
    api: string;
    legal: string;
    privacy: string;
    terms: string;
    support: string;
    builtFor: string;
    language: string;
  };
  landing: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    headline: string;
    tagline: string;
    powered: [string, string, string];
    cta: string;
    appNote: string;
    playTop: string;
    playAria: string;
    worksWith: string;
    /** Six, in the order of FEATURE_META in PostLanding.tsx. */
    features: Feature[];
    /** "Alternative to" section. English only for now. */
    alternatives?: { heading: string; paragraphs: string[]; linksLabel: string };
  };
};

export const POST_TEXT: Record<PostLang, PostText> = {
  en: {
    header: {
      products: 'Products',
      features: 'Features',
      pricing: 'Pricing',
      resources: 'Resources',
      signIn: 'Sign in / Sign up',
      productBlurbs: {},
    },
    footer: {
      blurb:
        'FreeSurf Post is a free social media scheduler. FreeSurf is an ecosystem of tools supporting a free, open-source contractor network connecting clients and contractors directly. No middleman fees, no subscriptions necessary.',
      resources: 'Resources',
      comparisons: 'Comparisons and guides',
      compare: 'Comparisons',
      newsletter: 'Newsletter',
      tools: 'FreeSurf tools',
      toolNames: ['Hiring Network', 'Invoices', 'Link-in-bio', 'Meeting Transcriber', 'Voice Reader', 'Directories'],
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
      description: 'Free, open-source alternative to Buffer, Hootsuite, Later and Postiz. Cross-post to 9 networks, including Instagram, TikTok and LinkedIn. X API fees at cost.',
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
      alternatives: {
        heading: 'A free alternative to Buffer, Hootsuite, Later and Postiz',
        paragraphs: [
          'FreeSurf Post schedules and publishes to nine networks without a subscription, a per-channel price or a trial clock. You sign in and post. There is nothing to install.',
          'Postiz is the closest to us, because it is open source too. You can run Postiz on your own server for free if you set up a developer app with each network. Its ready-to-use hosted version starts at $29 a month after a 7-day trial. Ours is hosted for you and free. Postiz does offer more, including AI video tools.',
          'The one cost is X. X charges for each post made through its API, and we pass that on at cost: $0.015 for a plain post, or $0.20 if it contains a link. If you skip X, you pay nothing.',
          'Postiz prices are from its pricing page on December 29, 2026.',
        ],
        linksLabel: 'Full comparisons:',
      },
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
      },
    },
    footer: {
      blurb:
        'FreeSurf Post es un programador de redes sociales gratuito. FreeSurf es un ecosistema de herramientas que apoya una red de contratistas gratuita y de código abierto, que conecta directamente a clientes y contratistas. Sin comisiones de intermediarios ni suscripciones obligatorias.',
      resources: 'Recursos',
      comparisons: 'Comparaciones y guías (en inglés)',
      compare: 'Comparaciones',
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
      description: 'Alternativa gratis y de código abierto a Buffer, Hootsuite y Later. Programa y publica a la vez en 9 redes, como Instagram, TikTok, LinkedIn, X y YouTube.',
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

  'pt-br': {
    header: {
      products: 'Produtos',
      features: 'Funcionalidades',
      pricing: 'Preços',
      resources: 'Recursos',
      signIn: 'Entrar / Criar conta',
      productBlurbs: {
        '/': { name: 'Rede de Contratação', blurb: 'Encontre prestadores de serviço e freelancers, sem taxas' },
        '/post': { blurb: 'Agende posts em todas as suas redes sociais' },
        '/invoices': { name: 'Faturas', blurb: 'Crie e envie faturas' },
        '/links': { blurb: 'Uma única página para todos os seus links' },
        '/transcriber': { name: 'Transcritor', blurb: 'Transforme áudio em texto' },
        '/reader': { name: 'Leitor', blurb: 'Ouça qualquer texto em voz alta' },
      },
    },
    footer: {
      blurb:
        'O FreeSurf Post é um agendador de redes sociais gratuito. O FreeSurf é um ecossistema de ferramentas que apoia uma rede de prestadores de serviço gratuita e de código aberto, conectando clientes e prestadores diretamente. Sem taxas de intermediários, sem assinaturas obrigatórias.',
      resources: 'Recursos',
      comparisons: 'Comparações e guias (em inglês)',
      compare: 'Comparações',
      newsletter: 'Newsletter',
      tools: 'Ferramentas FreeSurf',
      toolNames: ['Rede de Contratação', 'Faturas', 'Link na bio', 'Transcritor de reuniões', 'Leitor com voz natural', 'Diretórios'],
      platform: 'Plataforma',
      home: 'Início',
      api: 'Referência da API',
      legal: 'Jurídico',
      privacy: 'Privacidade',
      terms: 'Termos',
      support: 'Suporte',
      builtFor: 'Feito para trabalhadores independentes.',
      language: 'Idioma',
    },
    landing: {
      title: 'FreeSurf Post: agendador de redes sociais grátis para publicar em todas de uma vez',
      description: 'Alternativa grátis e de código aberto ao Buffer, Hootsuite e Later. Agende e publique de uma vez em 9 redes, como Instagram, TikTok, LinkedIn, X e YouTube.',
      ogTitle: 'FreeSurf Post: agendador de redes sociais grátis',
      ogDescription: `Agende uma vez e publique em todo lugar. Publicação cruzada grátis e de código aberto em ${PLATFORM_LIST} e Pinterest.`,
      headline: 'Publique em todas as redes, de um só lugar',
      tagline: 'Agendador de redes sociais de código aberto',
      powered: ['Parte do FreeSurf:', 'um ecossistema de ferramentas gratuitas em desenvolvimento', 'para prestadores de serviço, pequenas empresas e qualquer pessoa'],
      cta: 'Entre ou comece pela web',
      appNote: 'Por enquanto, o aplicativo está em inglês.',
      playTop: 'Disponível no',
      playAria: 'Disponível no Google Play',
      worksWith: 'Funciona com',
      features: [
        { title: 'Publicação cruzada instantânea', body: 'Escreva uma vez e publique em todas as suas redes em segundos. Sem ficar trocando de app.' },
        { title: 'Agendamento inteligente', body: 'Agende posts para o melhor horário. Visualização em calendário com arrastar e soltar.' },
        { title: 'Equipes para cada marca', body: 'Mantenha contas pessoais e de clientes em equipes separadas e publique sempre na conta certa.' },
        { title: 'Acompanhe o desempenho', body: 'Análises unificadas de todas as plataformas. Veja o que engaja o seu público.' },
        { title: 'Código aberto', body: 'Desenvolvido em público, junto com a comunidade.', link: 'Ver no GitHub →' },
        { title: '100% grátis: as taxas da API do X são repassadas a preço de custo', body: 'Sem assinaturas, sem taxas ocultas. Código aberto e movido pela comunidade.' },
      ],
    },
  },

  fr: {
    header: {
      products: 'Produits',
      features: 'Fonctionnalités',
      pricing: 'Tarifs',
      resources: 'Ressources',
      signIn: 'Connexion / Inscription',
      productBlurbs: {
        '/': { name: "Réseau d'embauche", blurb: 'Trouvez des prestataires et des freelances, sans commission' },
        '/post': { blurb: 'Programmez vos publications sur tous vos réseaux sociaux' },
        '/invoices': { name: 'Factures', blurb: 'Créez et envoyez des factures' },
        '/links': { blurb: 'Une seule page pour tous vos liens' },
        '/transcriber': { name: 'Transcripteur', blurb: "Transformez l'audio en texte" },
        '/reader': { name: 'Lecteur', blurb: "Écoutez n'importe quel texte à voix haute" },
      },
    },
    footer: {
      blurb:
        "FreeSurf Post est un outil gratuit de programmation pour les réseaux sociaux. FreeSurf est un écosystème d'outils au service d'un réseau de prestataires gratuit et open source, qui met directement en relation clients et prestataires. Pas de commission d'intermédiaire, pas d'abonnement obligatoire.",
      resources: 'Ressources',
      comparisons: 'Comparatifs et guides (en anglais)',
      compare: 'Comparatifs',
      newsletter: 'Newsletter',
      tools: 'Outils FreeSurf',
      toolNames: ["Réseau d'embauche", 'Factures', 'Lien en bio', 'Transcripteur de réunions', 'Lecteur à voix naturelle', 'Annuaires'],
      platform: 'Plateforme',
      home: 'Accueil',
      api: "Référence de l'API",
      legal: 'Mentions légales',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      support: 'Assistance',
      builtFor: 'Conçu pour les travailleurs indépendants.',
      language: 'Langue',
    },
    landing: {
      title: 'FreeSurf Post : outil gratuit pour programmer et publier sur tous vos réseaux sociaux',
      description: 'Alternative gratuite et open source à Buffer, Hootsuite et Later. Programmez et publiez sur 9 réseaux à la fois, dont Instagram, TikTok, LinkedIn et X.',
      ogTitle: 'FreeSurf Post : programmation gratuite pour les réseaux sociaux',
      ogDescription: `Programmez une fois, publiez partout. Publication croisée gratuite et open source sur ${PLATFORM_LIST} et Pinterest.`,
      headline: 'Publiez partout, depuis un seul endroit',
      tagline: 'Outil de publication open source pour les réseaux sociaux',
      powered: ['Propulsé par FreeSurf :', "un écosystème d'outils gratuits en développement", 'pour les prestataires, les petites entreprises et tout le monde'],
      cta: 'Connectez-vous ou commencez sur le web',
      appNote: "Pour l'instant, l'application est en anglais.",
      playTop: 'Disponible sur',
      playAria: 'Disponible sur Google Play',
      worksWith: 'Compatible avec',
      features: [
        { title: 'Publication croisée instantanée', body: 'Rédigez une fois, publiez sur toutes vos plateformes en quelques secondes. Plus besoin de jongler entre les apps.' },
        { title: 'Programmation intelligente', body: 'Programmez vos publications au meilleur moment. Vue calendrier avec glisser-déposer.' },
        { title: 'Des équipes pour chaque marque', body: 'Séparez vos comptes personnels et ceux de vos clients en équipes distinctes, et publiez toujours au bon endroit.' },
        { title: 'Suivez vos performances', body: 'Des statistiques unifiées pour toutes les plateformes. Voyez ce qui plaît à votre audience.' },
        { title: 'Open source', body: 'Développé en public, avec la communauté.', link: 'Voir sur GitHub →' },
        { title: "100 % gratuit : les frais de l'API X refacturés à prix coûtant", body: "Pas d'abonnement, pas de frais cachés. Open source et porté par la communauté." },
      ],
    },
  },

  de: {
    header: {
      products: 'Produkte',
      features: 'Funktionen',
      pricing: 'Preise',
      resources: 'Ressourcen',
      signIn: 'Anmelden / Registrieren',
      productBlurbs: {
        '/': { name: 'Auftragsnetzwerk', blurb: 'Finde Auftragnehmer und Freelancer, ohne Provision' },
        '/post': { blurb: 'Plane Beiträge für alle deine sozialen Netzwerke' },
        '/invoices': { name: 'Rechnungen', blurb: 'Rechnungen erstellen und versenden' },
        '/links': { blurb: 'Eine Seite für all deine Links' },
        '/transcriber': { name: 'Transkription', blurb: 'Audio in Text umwandeln' },
        '/reader': { name: 'Vorleser', blurb: 'Lass dir jeden Text vorlesen' },
      },
    },
    footer: {
      blurb:
        'FreeSurf Post ist ein kostenloser Social-Media-Planer. FreeSurf ist ein Ökosystem von Tools für ein kostenloses Open-Source-Netzwerk, das Auftraggeber und Auftragnehmer direkt verbindet. Keine Vermittlungsgebühren, kein Abo nötig.',
      resources: 'Ressourcen',
      comparisons: 'Vergleiche und Ratgeber (auf Englisch)',
      compare: 'Vergleiche',
      newsletter: 'Newsletter',
      tools: 'FreeSurf-Tools',
      toolNames: ['Auftragsnetzwerk', 'Rechnungen', 'Link-in-Bio', 'Meeting-Transkription', 'Vorleser mit natürlicher Stimme', 'Verzeichnisse'],
      platform: 'Plattform',
      home: 'Startseite',
      api: 'API-Referenz',
      legal: 'Rechtliches',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      support: 'Support',
      builtFor: 'Gemacht für Selbstständige.',
      language: 'Sprache',
    },
    landing: {
      title: 'FreeSurf Post: Kostenloser Social-Media-Planer für Crossposting auf allen Kanälen',
      description: 'Kostenlose Open-Source-Alternative zu Buffer, Hootsuite und Later. Beiträge planen und auf 9 Netzwerken zugleich posten, z. B. Instagram, TikTok und LinkedIn.',
      ogTitle: 'FreeSurf Post: Kostenloser Social-Media-Planer',
      ogDescription: `Einmal planen, überall veröffentlichen. Kostenloses Open-Source-Crossposting auf ${PLATFORM_LIST} und Pinterest.`,
      headline: 'Überall posten, von einem Ort aus',
      tagline: 'Open-Source-Tool zum Posten in sozialen Netzwerken',
      powered: ['Teil von FreeSurf:', 'einem wachsenden Ökosystem kostenloser Tools', 'für Selbstständige, kleine Unternehmen und alle anderen'],
      cta: 'Anmelden oder im Web loslegen',
      appNote: 'Die App ist vorerst nur auf Englisch verfügbar.',
      playTop: 'Jetzt bei',
      playAria: 'Jetzt bei Google Play',
      worksWith: 'Funktioniert mit',
      features: [
        { title: 'Crossposting in Sekunden', body: 'Einmal schreiben, in Sekunden auf allen Plattformen veröffentlichen. Kein Wechseln zwischen Apps.' },
        { title: 'Intelligente Planung', body: 'Plane Beiträge für den besten Zeitpunkt. Kalenderansicht mit Drag-and-drop.' },
        { title: 'Teams für jede Marke', body: 'Trenne private Konten und Kundenkonten in eigene Teams und poste immer ins richtige.' },
        { title: 'Erfolg messen', body: 'Einheitliche Statistiken für alle Plattformen. Sieh, was bei deinem Publikum ankommt.' },
        { title: 'Open Source', body: 'Öffentlich entwickelt, gemeinsam mit der Community.', link: 'Auf GitHub ansehen →' },
        { title: '100 % kostenlos – Gebühren der X-API zum Selbstkostenpreis', body: 'Kein Abo, keine versteckten Kosten. Open Source und von der Community getragen.' },
      ],
    },
  },

  id: {
    header: {
      products: 'Produk',
      features: 'Fitur',
      pricing: 'Harga',
      resources: 'Sumber daya',
      signIn: 'Masuk / Daftar',
      productBlurbs: {
        '/': { name: 'Jaringan Rekrutmen', blurb: 'Temukan kontraktor dan freelancer, tanpa komisi' },
        '/post': { blurb: 'Jadwalkan postingan ke semua media sosialmu' },
        '/invoices': { name: 'Faktur', blurb: 'Buat dan kirim faktur' },
        '/links': { blurb: 'Satu halaman untuk semua tautanmu' },
        '/transcriber': { name: 'Transkriptor', blurb: 'Ubah audio menjadi teks' },
        '/reader': { name: 'Pembaca', blurb: 'Dengarkan teks apa pun dibacakan' },
      },
    },
    footer: {
      blurb:
        'FreeSurf Post adalah penjadwal media sosial gratis. FreeSurf adalah ekosistem alat yang mendukung jaringan kontraktor gratis dan open source, yang menghubungkan klien dan kontraktor secara langsung. Tanpa biaya perantara, tanpa wajib berlangganan.',
      resources: 'Sumber daya',
      comparisons: 'Perbandingan dan panduan (bahasa Inggris)',
      compare: 'Perbandingan',
      newsletter: 'Buletin',
      tools: 'Alat FreeSurf',
      toolNames: ['Jaringan Rekrutmen', 'Faktur', 'Link di bio', 'Transkriptor rapat', 'Pembaca dengan suara alami', 'Direktori'],
      platform: 'Platform',
      home: 'Beranda',
      api: 'Referensi API',
      legal: 'Legal',
      privacy: 'Privasi',
      terms: 'Ketentuan',
      support: 'Bantuan',
      builtFor: 'Dibuat untuk pekerja independen.',
      language: 'Bahasa',
    },
    landing: {
      title: 'FreeSurf Post: Penjadwal Media Sosial Gratis untuk Posting ke Semua Platform Sekaligus',
      description: 'Alternatif gratis dan open source untuk Buffer, Hootsuite, dan Later. Jadwalkan dan posting ke 9 platform sekaligus, termasuk Instagram, TikTok, dan YouTube.',
      ogTitle: 'FreeSurf Post: Penjadwal Media Sosial Gratis',
      ogDescription: `Jadwalkan sekali, terbitkan di mana saja. Cross-posting gratis dan open source ke ${PLATFORM_LIST}, dan Pinterest.`,
      headline: 'Posting ke mana saja, dari satu tempat',
      tagline: 'Aplikasi posting media sosial open source',
      powered: ['Bagian dari FreeSurf:', 'ekosistem alat gratis yang terus berkembang', 'untuk kontraktor, usaha kecil, dan semua orang'],
      cta: 'Masuk atau mulai lewat web',
      appNote: 'Untuk saat ini, aplikasinya masih dalam bahasa Inggris.',
      playTop: 'Dapatkan di',
      playAria: 'Dapatkan di Google Play',
      worksWith: 'Bisa digunakan dengan',
      features: [
        { title: 'Cross-posting instan', body: 'Tulis sekali, terbitkan ke semua platformmu dalam hitungan detik. Tidak perlu bolak-balik antar aplikasi.' },
        { title: 'Penjadwalan pintar', body: 'Jadwalkan postingan di waktu terbaik. Tampilan kalender dengan seret dan lepas.' },
        { title: 'Tim untuk setiap merek', body: 'Pisahkan akun pribadi dan akun klien ke tim yang berbeda, dan selalu posting ke akun yang tepat.' },
        { title: 'Pantau performa', body: 'Analitik terpadu untuk semua platform. Lihat konten apa yang disukai audiensmu.' },
        { title: 'Open source', body: 'Dikembangkan secara terbuka bersama komunitas.', link: 'Lihat di GitHub →' },
        { title: '100% gratis — biaya API X dibebankan sesuai harga pokok', body: 'Tanpa langganan, tanpa biaya tersembunyi. Open source dan digerakkan oleh komunitas.' },
      ],
    },
  },

  ja: {
    header: {
      products: 'プロダクト',
      features: '機能',
      pricing: '料金',
      resources: 'リソース',
      signIn: 'ログイン / 新規登録',
      productBlurbs: {
        '/': { name: '人材ネットワーク', blurb: '手数料なしで請負業者やフリーランスを探せます' },
        '/post': { blurb: 'すべてのSNSへの投稿を予約' },
        '/invoices': { name: '請求書', blurb: '請求書の作成と送信' },
        '/links': { blurb: 'すべてのリンクを1ページに' },
        '/transcriber': { name: '文字起こし', blurb: '音声をテキストに変換' },
        '/reader': { name: '読み上げ', blurb: 'どんな文章も音声で再生' },
      },
    },
    footer: {
      blurb:
        'FreeSurf Post は無料のSNS予約投稿ツールです。FreeSurf は、クライアントと請負業者を直接つなぐ、無料でオープンソースの人材ネットワークを支えるツール群です。仲介手数料もサブスクリプションも不要です。',
      resources: 'リソース',
      comparisons: '比較とガイド（英語）',
      compare: '比較',
      newsletter: 'ニュースレター',
      tools: 'FreeSurf のツール',
      toolNames: ['人材ネットワーク', '請求書', 'リンクインバイオ', '会議の文字起こし', '自然な音声の読み上げ', 'ディレクトリ'],
      platform: 'プラットフォーム',
      home: 'ホーム',
      api: 'APIリファレンス',
      legal: '法的情報',
      privacy: 'プライバシー',
      terms: '利用規約',
      support: 'サポート',
      builtFor: '個人で働く人のために。',
      language: '言語',
    },
    landing: {
      title: 'FreeSurf Post：複数のSNSに同時投稿できる無料の予約投稿ツール',
      description: 'Buffer、Hootsuite、Laterに代わる無料のオープンソースツール。Instagram、TikTok、LinkedIn、X、YouTubeなど9つのSNSに予約投稿・同時投稿できます。',
      ogTitle: 'FreeSurf Post：無料のSNS予約投稿ツール',
      ogDescription: `一度予約すれば、すべてのSNSに投稿。${PLATFORM_LIST}、Pinterest に無料で同時投稿できるオープンソースツールです。`,
      headline: 'ひとつの場所から、すべてのSNSへ',
      tagline: 'オープンソースのSNS投稿ツール',
      powered: ['FreeSurf が提供：', '開発中の無料ツール群', '請負業者、小規模ビジネス、そしてすべての人のために'],
      cta: 'ログイン、またはWebで始める',
      appNote: '現在、アプリは英語のみです。',
      playTop: '今すぐダウンロード',
      playAria: 'Google Play で手に入れよう',
      worksWith: '対応SNS',
      features: [
        { title: '瞬時に同時投稿', body: '一度書くだけで、数秒ですべてのプラットフォームに投稿。アプリを切り替える必要はありません。' },
        { title: 'スマートな予約投稿', body: '最適なタイミングで投稿を予約。ドラッグ＆ドロップ対応のカレンダー表示。' },
        { title: 'ブランドごとのチーム', body: '個人アカウントとクライアントのアカウントを別々のチームで管理し、いつも正しいアカウントに投稿できます。' },
        { title: 'パフォーマンスを確認', body: 'すべてのプラットフォームの分析をひとつに。フォロワーに響く投稿がわかります。' },
        { title: 'オープンソース', body: 'コミュニティとともに、公開の場で開発しています。', link: 'GitHub で見る →' },
        { title: '完全無料：X API の費用は原価のみ', body: 'サブスクリプションも隠れた費用もありません。オープンソースで、コミュニティ主導です。' },
      ],
    },
  },

  it: {
    header: {
      products: 'Prodotti',
      features: 'Funzionalità',
      pricing: 'Prezzi',
      resources: 'Risorse',
      signIn: 'Accedi / Registrati',
      productBlurbs: {
        '/': { name: 'Rete di professionisti', blurb: 'Trova professionisti e freelance, senza commissioni' },
        '/post': { blurb: 'Programma i post su tutti i tuoi social' },
        '/invoices': { name: 'Fatture', blurb: 'Crea e invia fatture' },
        '/links': { blurb: 'Una sola pagina per tutti i tuoi link' },
        '/transcriber': { name: 'Trascrittore', blurb: "Trasforma l'audio in testo" },
        '/reader': { name: 'Lettore', blurb: 'Ascolta qualsiasi testo ad alta voce' },
      },
    },
    footer: {
      blurb:
        'FreeSurf Post è uno strumento gratuito per programmare i post sui social. FreeSurf è un ecosistema di strumenti a supporto di una rete di professionisti gratuita e open source, che mette in contatto diretto clienti e professionisti. Nessuna commissione di intermediazione, nessun abbonamento obbligatorio.',
      resources: 'Risorse',
      comparisons: 'Confronti e guide (in inglese)',
      compare: 'Confronti',
      newsletter: 'Newsletter',
      tools: 'Strumenti FreeSurf',
      toolNames: ['Rete di professionisti', 'Fatture', 'Link in bio', 'Trascrittore di riunioni', 'Lettore con voce naturale', 'Directory'],
      platform: 'Piattaforma',
      home: 'Home',
      api: 'Riferimento API',
      legal: 'Note legali',
      privacy: 'Privacy',
      terms: 'Termini',
      support: 'Assistenza',
      builtFor: 'Pensato per chi lavora in proprio.',
      language: 'Lingua',
    },
    landing: {
      title: 'FreeSurf Post: programmazione gratuita dei post per pubblicare su tutti i social insieme',
      description: 'Alternativa gratuita e open source a Buffer, Hootsuite e Later. Programma e pubblica su 9 social insieme, tra cui Instagram, TikTok, LinkedIn, X e YouTube.',
      ogTitle: 'FreeSurf Post: programmazione gratuita per i social',
      ogDescription: `Programma una volta, pubblica ovunque. Cross-posting gratuito e open source su ${PLATFORM_LIST} e Pinterest.`,
      headline: 'Pubblica ovunque, da un unico posto',
      tagline: 'Strumento open source per pubblicare sui social',
      powered: ['Parte di FreeSurf:', 'un ecosistema di strumenti gratuiti in crescita', 'per professionisti, piccole imprese e chiunque'],
      cta: 'Accedi o inizia dal web',
      appNote: "Per ora l'app è disponibile solo in inglese.",
      playTop: 'Disponibile su',
      playAria: 'Disponibile su Google Play',
      worksWith: 'Funziona con',
      features: [
        { title: 'Cross-posting istantaneo', body: "Scrivi una volta e pubblica su tutte le tue piattaforme in pochi secondi. Senza passare da un'app all'altra." },
        { title: 'Programmazione intelligente', body: 'Programma i post per il momento migliore. Vista calendario con trascinamento.' },
        { title: 'Team per ogni brand', body: 'Tieni gli account personali e quelli dei clienti in team separati e pubblica sempre su quello giusto.' },
        { title: 'Monitora i risultati', body: 'Statistiche unificate per tutte le piattaforme. Scopri cosa piace al tuo pubblico.' },
        { title: 'Open source', body: 'Sviluppato in pubblico, insieme alla community.', link: 'Vedi su GitHub →' },
        { title: "100% gratis: i costi dell'API di X addebitati a prezzo di costo", body: 'Nessun abbonamento, nessun costo nascosto. Open source e guidato dalla community.' },
      ],
    },
  },

  tr: {
    header: {
      products: 'Ürünler',
      features: 'Özellikler',
      pricing: 'Fiyatlar',
      resources: 'Kaynaklar',
      signIn: 'Giriş yap / Kaydol',
      productBlurbs: {
        '/': { name: 'İşe Alım Ağı', blurb: 'Komisyonsuz yüklenici ve freelancer bulun' },
        '/post': { blurb: 'Tüm sosyal medya hesaplarınız için gönderi planlayın' },
        '/invoices': { name: 'Faturalar', blurb: 'Fatura oluşturun ve gönderin' },
        '/links': { blurb: 'Tüm bağlantılarınız için tek sayfa' },
        '/transcriber': { name: 'Transkripsiyon', blurb: 'Sesi metne dönüştürün' },
        '/reader': { name: 'Sesli Okuyucu', blurb: 'Her metni sesli dinleyin' },
      },
    },
    footer: {
      blurb:
        'FreeSurf Post ücretsiz bir sosyal medya planlayıcısıdır. FreeSurf, müşterileri ve yüklenicileri doğrudan buluşturan, ücretsiz ve açık kaynaklı bir yüklenici ağını destekleyen araçlardan oluşan bir ekosistemdir. Aracı komisyonu yok, abonelik zorunluluğu yok.',
      resources: 'Kaynaklar',
      comparisons: 'Karşılaştırmalar ve rehberler (İngilizce)',
      compare: 'Karşılaştırmalar',
      newsletter: 'Bülten',
      tools: 'FreeSurf araçları',
      toolNames: ['İşe Alım Ağı', 'Faturalar', 'Bio bağlantısı', 'Toplantı transkripsiyonu', 'Doğal sesli okuyucu', 'Dizinler'],
      platform: 'Platform',
      home: 'Ana sayfa',
      api: 'API referansı',
      legal: 'Yasal',
      privacy: 'Gizlilik',
      terms: 'Koşullar',
      support: 'Destek',
      builtFor: 'Bağımsız çalışanlar için yapıldı.',
      language: 'Dil',
    },
    landing: {
      title: 'FreeSurf Post: Tüm Sosyal Medyada Aynı Anda Paylaşım için Ücretsiz Planlayıcı',
      description: "Buffer, Hootsuite ve Later'a ücretsiz, açık kaynaklı alternatif. Instagram, TikTok, LinkedIn, X ve YouTube dahil 9 ağda gönderi planlayın ve aynı anda paylaşın.",
      ogTitle: 'FreeSurf Post: Ücretsiz Sosyal Medya Planlayıcı',
      ogDescription: `Bir kez planlayın, her yerde yayınlayın. ${PLATFORM_LIST} ve Pinterest için ücretsiz, açık kaynaklı çapraz paylaşım.`,
      headline: 'Tek yerden, her yerde paylaşın',
      tagline: 'Açık kaynaklı sosyal medya paylaşım aracı',
      powered: ['FreeSurf ekosisteminin parçası:', 'gelişmekte olan ücretsiz araçlar', 'yükleniciler, küçük işletmeler ve herkes için'],
      cta: 'Giriş yapın veya web üzerinden başlayın',
      appNote: 'Uygulama şimdilik yalnızca İngilizce.',
      playTop: 'Hemen indirin',
      playAria: "Google Play'den indirin",
      worksWith: 'Desteklenen platformlar',
      features: [
        { title: 'Anında çapraz paylaşım', body: 'Bir kez yazın, saniyeler içinde tüm platformlarınızda yayınlayın. Uygulamalar arasında geçiş yok.' },
        { title: 'Akıllı planlama', body: 'Gönderilerinizi en doğru zamana planlayın. Sürükle-bırak destekli takvim görünümü.' },
        { title: 'Her marka için ekip', body: 'Kişisel hesaplarınızı ve müşteri hesaplarını ayrı ekiplerde tutun, her seferinde doğru hesapta paylaşın.' },
        { title: 'Performansı takip edin', body: 'Tüm platformlar için tek yerde analiz. Kitlenizin neyi sevdiğini görün.' },
        { title: 'Açık kaynak', body: 'Toplulukla birlikte, herkesin gözü önünde geliştiriliyor.', link: "GitHub'da görüntüle →" },
        { title: '%100 ücretsiz — X API ücretleri maliyet fiyatına yansıtılır', body: 'Abonelik yok, gizli ücret yok. Açık kaynak ve topluluk odaklı.' },
      ],
    },
  },

  ko: {
    header: {
      products: '제품',
      features: '기능',
      pricing: '요금',
      resources: '리소스',
      signIn: '로그인 / 가입',
      productBlurbs: {
        '/': { name: '채용 네트워크', blurb: '수수료 없이 계약자와 프리랜서 찾기' },
        '/post': { blurb: '모든 소셜 미디어 게시물 예약' },
        '/invoices': { name: '청구서', blurb: '청구서 작성 및 발송' },
        '/links': { blurb: '모든 링크를 한 페이지에' },
        '/transcriber': { name: '음성 기록', blurb: '음성을 텍스트로 변환' },
        '/reader': { name: '읽어주기', blurb: '어떤 글이든 소리 내어 듣기' },
      },
    },
    footer: {
      blurb:
        'FreeSurf Post는 무료 소셜 미디어 예약 도구입니다. FreeSurf는 고객과 계약자를 직접 연결하는 무료 오픈소스 계약자 네트워크를 지원하는 도구 생태계입니다. 중개 수수료도, 필수 구독도 없습니다.',
      resources: '리소스',
      comparisons: '비교 및 가이드 (영어)',
      compare: '비교',
      newsletter: '뉴스레터',
      tools: 'FreeSurf 도구',
      toolNames: ['채용 네트워크', '청구서', '링크인바이오', '회의 음성 기록', '자연스러운 음성 읽어주기', '디렉터리'],
      platform: '플랫폼',
      home: '홈',
      api: 'API 참조',
      legal: '법적 고지',
      privacy: '개인정보 처리방침',
      terms: '이용약관',
      support: '지원',
      builtFor: '독립적으로 일하는 사람들을 위해 만들었습니다.',
      language: '언어',
    },
    landing: {
      title: 'FreeSurf Post: 모든 SNS에 한 번에 게시하는 무료 예약 도구',
      description: 'Buffer, Hootsuite, Later를 대신할 무료 오픈소스 도구. Instagram, TikTok, LinkedIn, X, YouTube 등 9개 SNS에 예약 게시하고 한 번에 올리세요.',
      ogTitle: 'FreeSurf Post: 무료 소셜 미디어 예약 도구',
      ogDescription: `한 번 예약하면 모든 곳에 게시됩니다. ${PLATFORM_LIST}, Pinterest에 무료로 동시 게시하는 오픈소스 도구입니다.`,
      headline: '한 곳에서, 모든 곳에 게시하세요',
      tagline: '오픈소스 소셜 미디어 게시 도구',
      powered: ['FreeSurf 제공:', '개발 중인 무료 도구 생태계', '계약자, 소상공인, 그리고 모든 사람을 위해'],
      cta: '로그인하거나 웹에서 시작하기',
      appNote: '앱은 현재 영어로만 제공됩니다.',
      playTop: '다운로드',
      playAria: 'Google Play에서 다운로드',
      worksWith: '지원 플랫폼',
      features: [
        { title: '즉시 동시 게시', body: '한 번 작성하면 몇 초 만에 모든 플랫폼에 게시됩니다. 앱을 오갈 필요가 없습니다.' },
        { title: '스마트 예약', body: '가장 좋은 시간에 게시물을 예약하세요. 드래그 앤 드롭 캘린더 보기를 지원합니다.' },
        { title: '브랜드별 팀', body: '개인 계정과 고객 계정을 별도의 팀으로 관리하고, 항상 올바른 계정에 게시하세요.' },
        { title: '성과 확인', body: '모든 플랫폼의 분석을 한곳에서. 오디언스가 반응하는 콘텐츠를 확인하세요.' },
        { title: '오픈소스', body: '커뮤니티와 함께 공개적으로 개발합니다.', link: 'GitHub에서 보기 →' },
        { title: '100% 무료 — X API 비용은 원가 그대로', body: '구독도, 숨은 비용도 없습니다. 오픈소스이며 커뮤니티가 함께 만듭니다.' },
      ],
    },
  },

  ar: {
    header: {
      products: 'المنتجات',
      features: 'الميزات',
      pricing: 'الأسعار',
      resources: 'الموارد',
      signIn: 'تسجيل الدخول / إنشاء حساب',
      productBlurbs: {
        '/': { name: 'شبكة التوظيف', blurb: 'اعثر على مقاولين ومستقلين بلا عمولات' },
        '/post': { blurb: 'جدولة المنشورات على كل شبكاتك الاجتماعية' },
        '/invoices': { name: 'الفواتير', blurb: 'أنشئ الفواتير وأرسلها' },
        '/links': { blurb: 'صفحة واحدة لكل روابطك' },
        '/transcriber': { name: 'التفريغ النصي', blurb: 'حوّل الصوت إلى نص' },
        '/reader': { name: 'القارئ', blurb: 'استمع إلى أي نص بصوت مسموع' },
      },
    },
    footer: {
      blurb:
        'FreeSurf Post أداة مجانية لجدولة منشورات وسائل التواصل الاجتماعي. وFreeSurf منظومة أدوات تدعم شبكة مقاولين مجانية ومفتوحة المصدر تربط العملاء بالمقاولين مباشرة، بلا عمولات وسطاء وبلا اشتراكات إلزامية.',
      resources: 'الموارد',
      comparisons: 'مقارنات وأدلة (بالإنجليزية)',
      compare: 'مقارنات',
      newsletter: 'النشرة البريدية',
      tools: 'أدوات FreeSurf',
      toolNames: ['شبكة التوظيف', 'الفواتير', 'رابط في البايو', 'تفريغ الاجتماعات نصيًا', 'قارئ بصوت طبيعي', 'الأدلة'],
      platform: 'المنصة',
      home: 'الرئيسية',
      api: 'مرجع API',
      legal: 'قانوني',
      privacy: 'الخصوصية',
      terms: 'الشروط',
      support: 'الدعم',
      builtFor: 'صُمّم للعاملين المستقلين.',
      language: 'اللغة',
    },
    landing: {
      title: 'FreeSurf Post: أداة مجانية لجدولة المنشورات والنشر على كل وسائل التواصل دفعة واحدة',
      description: 'بديل مجاني ومفتوح المصدر لـ Buffer وHootsuite وLater. جدول منشوراتك وانشرها دفعة واحدة على 9 شبكات، منها Instagram وTikTok وLinkedIn وX وYouTube.',
      ogTitle: 'FreeSurf Post: أداة مجانية لجدولة منشورات التواصل الاجتماعي',
      ogDescription: `جدول مرة واحدة وانشر في كل مكان. نشر متزامن مجاني ومفتوح المصدر على ${PLATFORM_LIST} وPinterest.`,
      headline: 'انشر في كل مكان، من مكان واحد',
      tagline: 'أداة مفتوحة المصدر للنشر على وسائل التواصل الاجتماعي',
      powered: ['جزء من FreeSurf:', 'منظومة أدوات مجانية قيد التطوير', 'للمقاولين والشركات الصغيرة والجميع'],
      cta: 'سجّل الدخول أو ابدأ عبر الويب',
      appNote: 'التطبيق متاح حاليًا باللغة الإنجليزية فقط.',
      playTop: 'احصل عليه من',
      playAria: 'احصل عليه من Google Play',
      worksWith: 'يعمل مع',
      features: [
        { title: 'نشر متزامن فوري', body: 'اكتب مرة واحدة وانشر على كل منصاتك خلال ثوانٍ، دون التنقل بين التطبيقات.' },
        { title: 'جدولة ذكية', body: 'جدول منشوراتك في أنسب وقت. عرض تقويم مع السحب والإفلات.' },
        { title: 'فرق لكل علامة تجارية', body: 'افصل حساباتك الشخصية عن حسابات عملائك في فرق مستقلة، وانشر دائمًا على الحساب الصحيح.' },
        { title: 'تتبّع الأداء', body: 'تحليلات موحدة لكل المنصات. اعرف ما يتفاعل معه جمهورك.' },
        { title: 'مفتوح المصدر', body: 'نطوّره علنًا وبمشاركة المجتمع.', link: 'عرض على GitHub ←' },
        { title: 'مجاني 100% — رسوم API منصة X بسعر التكلفة', body: 'بلا اشتراكات وبلا رسوم خفية. مفتوح المصدر ويقوده المجتمع.' },
      ],
    },
  },
};
