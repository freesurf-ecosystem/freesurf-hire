// Text for the translated FreeSurf Invoices landing pages, free.surf/<lang>/invoices.
// The English page and the tool itself are served by the freesurf-invoices repo (its worker owns
// free.surf/invoices*). The tool is in English only for now, so every page carries appNote.
// The PDF's labels are English as well.
// It offers USD, EUR, GBP and CAD and makes plain PDFs, so don't promise other currencies or
// government e-invoicing.
// Adding a language: add it here, add pages/<path>/invoices.tsx, INVOICE_TRANSLATIONS in
// scripts/sitemaps/generate-service-sitemaps.mjs, and LANGUAGES in freesurf-invoices/worker/src/index.js.

export type InvoicesLang = 'es' | 'pt-br' | 'fr' | 'de' | 'it';

export const INVOICES_LANGS: { code: InvoicesLang; hreflang: string; label: string; ogLocale: string }[] = [
  { code: 'es', hreflang: 'es', label: 'Español', ogLocale: 'es_ES' },
  { code: 'pt-br', hreflang: 'pt-BR', label: 'Português (Brasil)', ogLocale: 'pt_BR' },
  { code: 'fr', hreflang: 'fr', label: 'Français', ogLocale: 'fr_FR' },
  { code: 'de', hreflang: 'de', label: 'Deutsch', ogLocale: 'de_DE' },
  { code: 'it', hreflang: 'it', label: 'Italiano', ogLocale: 'it_IT' },
];

export type InvoicesText = {
  title: string;
  description: string;
  headline: string;
  tagline: string;
  cta: string;
  appNote: string;
  playTop: string;
  appleTop: string;
  /** What a user would type. The PDF's own labels are in English, so the sample's are too. */
  sample: {
    business: string;
    client: string;
    /** Description, quantity, rate. */
    lines: [string, number, number][];
    taxRate: number;
    currency: string;
  };
  featuresTitle: string;
  features: { title: string; body: string }[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  footer: { tools: string; post: string; links: string; privacy: string; terms: string; support: string; language: string };
};

export const INVOICES_TEXT: Record<InvoicesLang, InvoicesText> = {
  es: {
    title: 'Crear facturas gratis en PDF, sin registro | FreeSurf Invoices',
    description: 'Alternativa gratis a FreshBooks, Invoice2go e Invoice Simple. Crea facturas en PDF con tu logo, sin cuenta, suscripción ni marca de agua.',
    headline: 'Crea facturas gratis y descárgalas en PDF',
    tagline: 'Rellena los datos, mira cómo queda y descarga el PDF. No hace falta crear una cuenta.',
    cta: 'Crear una factura',
    appNote: 'Por ahora, la herramienta y los títulos del PDF (Invoice, From, Total) están en inglés. El resto lo escribes en tu idioma.',
    playTop: 'Disponible en',
    appleTop: 'Descárgalo en el',
    sample: {
      business: 'Reformas Marín', client: 'Café Central',
      lines: [['Pintura del local', 1, 640], ['Horas de reparación', 6, 35]],
      taxRate: 21, currency: 'EUR',
    },
    featuresTitle: 'Lo que necesitas para cobrar un trabajo',
    features: [
      { title: 'Sin registro', body: 'Abre la página y empieza. Si creas una cuenta gratis, tus facturas te siguen en todos tus dispositivos.' },
      { title: 'Con tu logo', body: 'Añade tu logo y los datos de tu negocio una vez, y aparecerán en las siguientes facturas.' },
      { title: 'Impuestos y descuentos', body: 'Indica el porcentaje y el descuento. Los totales se calculan solos.' },
      { title: 'Borradores guardados', body: 'Deja una factura a medias y termínala más tarde.' },
      { title: 'Cuatro monedas', body: 'Factura en euros, dólares estadounidenses, dólares canadienses o libras.' },
      { title: 'Código abierto', body: 'Es gratis y cualquiera puede revisar cómo funciona.' },
    ],
    stepsTitle: 'Cómo hacer una factura',
    steps: [
      { title: 'Escribe tus datos y los de tu cliente', body: 'Nombre, dirección, correo y teléfono.' },
      { title: 'Añade cada trabajo o producto', body: 'Descripción, cantidad y precio. También puedes poner fecha de vencimiento y notas de pago.' },
      { title: 'Descarga el PDF', body: 'Envíaselo a tu cliente por correo o por mensaje.' },
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿De verdad es gratis?', a: 'Sí. No hay planes de pago ni límite de facturas.' },
      { q: '¿Sirve como factura electrónica oficial?', a: 'No. Crea un PDF normal: no genera CFDI ni otros formatos electrónicos, ni envía datos a Hacienda o al SAT. Si tu país te exige factura electrónica, necesitas un programa autorizado.' },
      { q: '¿Dónde se guardan mis datos?', a: 'Sin cuenta, en tu propio dispositivo. Con cuenta, también en la nube para que puedas verlos en otro dispositivo.' },
      { q: '¿Puedo usarlo en el móvil?', a: 'Sí, desde el navegador o con las apps gratuitas para iPhone y Android.' },
    ],
    footer: { tools: 'Más herramientas gratuitas', post: 'Programador de redes sociales', links: 'Página de enlaces', privacy: 'Privacidad', terms: 'Términos', support: 'Soporte', language: 'Idioma' },
  },
  'pt-br': {
    title: 'Gerador de invoice grátis em PDF, sem cadastro | FreeSurf Invoices',
    description: 'Alternativa grátis ao FreshBooks, Invoice2go e Invoice Simple. Crie invoices em PDF para clientes no exterior, com seu logo, sem cadastro nem assinatura.',
    headline: 'Crie invoices grátis para clientes no exterior',
    tagline: 'Preencha os dados, confira o resultado e baixe o PDF. Não precisa criar conta.',
    cta: 'Criar uma invoice',
    appNote: 'Por enquanto, a ferramenta e os títulos do PDF estão em inglês, o idioma que muitos clientes de fora pedem.',
    playTop: 'Disponível no',
    appleTop: 'Baixar na',
    sample: {
      business: 'Ana Prado Design', client: 'Northside Studio',
      lines: [['Design de site', 1, 900], ['Horas de ajustes', 5, 45]],
      taxRate: 0, currency: 'USD',
    },
    featuresTitle: 'O que você precisa para cobrar lá fora',
    features: [
      { title: 'Sem cadastro', body: 'Abra a página e comece. Com uma conta gratuita, suas invoices ficam disponíveis em todos os seus aparelhos.' },
      { title: 'Com o seu logo', body: 'Coloque o logo e os dados do seu negócio uma vez, e eles aparecem nas próximas invoices.' },
      { title: 'Dólar, euro e libra', body: 'Cobre em dólar americano, dólar canadense, euro ou libra. O real ainda não está disponível.' },
      { title: 'Totais automáticos', body: 'Informe quantidade, preço, desconto e imposto. A conta é feita na hora.' },
      { title: 'Rascunhos salvos', body: 'Comece agora e termine depois, sem perder nada.' },
      { title: 'Código aberto', body: 'É grátis, e qualquer pessoa pode ver como funciona.' },
    ],
    stepsTitle: 'Como fazer uma invoice',
    steps: [
      { title: 'Preencha os seus dados e os do cliente', body: 'Nome, endereço, e-mail e telefone.' },
      { title: 'Adicione os serviços', body: 'Descrição, quantidade e preço. Nas notas, coloque os dados para o pagamento internacional.' },
      { title: 'Baixe o PDF', body: 'Envie para o cliente por e-mail ou mensagem.' },
    ],
    faqTitle: 'Perguntas frequentes',
    faq: [
      { q: 'A invoice substitui a nota fiscal?', a: 'Não. A invoice é um documento de cobrança para o cliente no exterior. Ela não é uma NF-e nem uma NFS-e. Confirme com o seu contador se você também precisa emitir nota fiscal.' },
      { q: 'É grátis mesmo?', a: 'Sim. Não há plano pago nem limite de invoices.' },
      { q: 'Onde ficam os meus dados?', a: 'Sem conta, no seu próprio aparelho. Com conta, também na nuvem, para você abrir em outro aparelho.' },
      { q: 'Funciona no celular?', a: 'Sim, no navegador ou nos aplicativos gratuitos para iPhone e Android.' },
    ],
    footer: { tools: 'Mais ferramentas grátis', post: 'Agendador de redes sociais', links: 'Página de links', privacy: 'Privacidade', terms: 'Termos', support: 'Suporte', language: 'Idioma' },
  },
  fr: {
    title: 'Créer une facture gratuite en PDF, sans inscription | FreeSurf Invoices',
    description: 'Alternative gratuite à FreshBooks, Invoice2go et Invoice Simple. Créez des factures PDF avec votre logo, sans compte, abonnement ni filigrane.',
    headline: 'Créez une facture gratuite et téléchargez-la en PDF',
    tagline: 'Remplissez le formulaire, vérifiez l’aperçu et téléchargez le PDF. Aucun compte n’est nécessaire.',
    cta: 'Créer une facture',
    appNote: 'Pour le moment, l’outil et les intitulés du PDF (Invoice, From, Total) sont en anglais. Vous écrivez le reste dans votre langue.',
    playTop: 'Disponible sur',
    appleTop: 'Télécharger dans l’',
    sample: {
      business: 'Atelier Lemaire', client: 'Librairie du Port',
      lines: [['Création d’un logo', 1, 480], ['Heures de mise en page', 7, 40]],
      taxRate: 20, currency: 'EUR',
    },
    featuresTitle: 'L’essentiel pour facturer votre travail',
    features: [
      { title: 'Sans inscription', body: 'Ouvrez la page et commencez. Avec un compte gratuit, vous retrouvez vos factures sur tous vos appareils.' },
      { title: 'Avec votre logo', body: 'Ajoutez une fois votre logo et vos coordonnées : ils apparaissent sur les factures suivantes.' },
      { title: 'Taxes et remises', body: 'Indiquez le taux et la remise. Les totaux se calculent tout seuls.' },
      { title: 'Brouillons enregistrés', body: 'Commencez une facture maintenant et terminez-la plus tard.' },
      { title: 'Quatre devises', body: 'Facturez en euros, en dollars américains, en dollars canadiens ou en livres sterling.' },
      { title: 'Open source', body: 'L’outil est gratuit et son code est public.' },
    ],
    stepsTitle: 'Comment faire une facture',
    steps: [
      { title: 'Saisissez vos coordonnées et celles du client', body: 'Nom, adresse, e-mail et téléphone.' },
      { title: 'Ajoutez vos prestations ou produits', body: 'Description, quantité et prix. Vous pouvez aussi indiquer une échéance et des conditions de paiement.' },
      { title: 'Téléchargez le PDF', body: 'Envoyez-le à votre client par e-mail ou par message.' },
    ],
    faqTitle: 'Questions fréquentes',
    faq: [
      { q: 'Est-ce vraiment gratuit ?', a: 'Oui. Il n’y a ni abonnement ni limite de factures.' },
      { q: 'Est-ce une facture électronique officielle ?', a: 'Non. L’outil crée un PDF classique, pas une facture électronique au format Factur-X, et ne transmet rien à l’administration. Si la facturation électronique est obligatoire pour vous, utilisez une plateforme agréée.' },
      { q: 'Quelles mentions dois-je ajouter ?', a: 'Elles dépendent de votre pays et de votre statut. En France, par exemple, il faut votre numéro SIREN. Ajoutez ces mentions dans l’adresse ou dans les notes.' },
      { q: 'Où sont stockées mes données ?', a: 'Sans compte, sur votre appareil. Avec un compte, aussi en ligne, pour les retrouver ailleurs.' },
    ],
    footer: { tools: 'Autres outils gratuits', post: 'Planificateur de réseaux sociaux', links: 'Page de liens', privacy: 'Confidentialité', terms: 'Conditions', support: 'Assistance', language: 'Langue' },
  },
  de: {
    title: 'Rechnung kostenlos als PDF erstellen, ohne Anmeldung | FreeSurf Invoices',
    description: 'Kostenlose Alternative zu FreshBooks, Invoice2go und Invoice Simple. Rechnungen als PDF mit deinem Logo, ohne Konto, Abo oder Wasserzeichen.',
    headline: 'Rechnungen kostenlos erstellen und als PDF laden',
    tagline: 'Daten eintragen, Vorschau prüfen, PDF herunterladen. Ein Konto brauchst du nicht.',
    cta: 'Rechnung erstellen',
    appNote: 'Das Tool und die festen Begriffe im PDF (Invoice, From, Total) sind im Moment auf Englisch. Alles andere schreibst du in deiner Sprache.',
    playTop: 'Jetzt bei',
    appleTop: 'Laden im',
    sample: {
      business: 'Malerbetrieb Vogt', client: 'Praxis am Markt',
      lines: [['Wartezimmer streichen', 1, 720], ['Arbeitsstunden', 4, 48]],
      taxRate: 19, currency: 'EUR',
    },
    featuresTitle: 'Alles, was du für eine einfache Rechnung brauchst',
    features: [
      { title: 'Ohne Anmeldung', body: 'Seite öffnen und loslegen. Mit einem kostenlosen Konto findest du deine Rechnungen auf allen Geräten wieder.' },
      { title: 'Mit deinem Logo', body: 'Logo und Firmendaten einmal eintragen, dann stehen sie auch auf den nächsten Rechnungen.' },
      { title: 'Steuer und Rabatt', body: 'Steuersatz und Rabatt eingeben. Die Summen werden automatisch berechnet.' },
      { title: 'Entwürfe speichern', body: 'Fang eine Rechnung jetzt an und mach sie später fertig.' },
      { title: 'Vier Währungen', body: 'Rechne in Euro, US-Dollar, kanadischen Dollar oder Pfund ab.' },
      { title: 'Open Source', body: 'Kostenlos, und jeder kann nachsehen, wie es funktioniert.' },
    ],
    stepsTitle: 'So erstellst du eine Rechnung',
    steps: [
      { title: 'Deine Daten und die des Kunden eintragen', body: 'Name, Adresse, E-Mail und Telefon.' },
      { title: 'Leistungen oder Produkte hinzufügen', body: 'Beschreibung, Menge und Preis. Auch Fälligkeitsdatum und Zahlungshinweise sind möglich.' },
      { title: 'PDF herunterladen', body: 'Schick es deinem Kunden per E-Mail oder Nachricht.' },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      { q: 'Ist das wirklich kostenlos?', a: 'Ja. Es gibt kein Abo und keine Begrenzung der Rechnungen.' },
      { q: 'Ist das eine E-Rechnung?', a: 'Nein. Du bekommst ein normales PDF, keine XRechnung und kein ZUGFeRD. Wenn du E-Rechnungen ausstellen musst, brauchst du dafür ein anderes Programm.' },
      { q: 'Welche Angaben muss ich ergänzen?', a: 'Das hängt von deinem Land ab. In Deutschland gehört zum Beispiel deine Steuernummer oder USt-IdNr. auf die Rechnung. Trag sie bei der Adresse oder in den Notizen ein.' },
      { q: 'Wo werden meine Daten gespeichert?', a: 'Ohne Konto auf deinem Gerät. Mit Konto zusätzlich online, damit du sie auch woanders öffnen kannst.' },
    ],
    footer: { tools: 'Weitere kostenlose Tools', post: 'Social-Media-Planer', links: 'Link-Seite', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', support: 'Hilfe', language: 'Sprache' },
  },
  it: {
    title: 'Creare una fattura gratis in PDF, senza registrazione | FreeSurf Invoices',
    description: 'Alternativa gratuita a FreshBooks, Invoice2go e Invoice Simple. Crea fatture in PDF con il tuo logo, senza account, abbonamento o filigrana.',
    headline: 'Crea una fattura gratis e scaricala in PDF',
    tagline: 'Compila i dati, controlla l’anteprima e scarica il PDF. Non serve un account.',
    cta: 'Crea una fattura',
    appNote: 'Per ora lo strumento e le voci fisse del PDF (Invoice, From, Total) sono in inglese. Il resto lo scrivi nella tua lingua.',
    playTop: 'Disponibile su',
    appleTop: 'Scarica su',
    sample: {
      business: 'Studio Ferri', client: 'Hotel Belvedere',
      lines: [['Servizio fotografico', 1, 550], ['Ore di montaggio', 5, 38]],
      taxRate: 22, currency: 'EUR',
    },
    featuresTitle: 'Quello che serve per farti pagare',
    features: [
      { title: 'Senza registrazione', body: 'Apri la pagina e inizia. Con un account gratuito ritrovi le tue fatture su tutti i dispositivi.' },
      { title: 'Con il tuo logo', body: 'Inserisci logo e dati dell’attività una volta sola: compariranno anche nelle fatture successive.' },
      { title: 'Imposte e sconti', body: 'Indica la percentuale e lo sconto. I totali si calcolano da soli.' },
      { title: 'Bozze salvate', body: 'Inizia una fattura adesso e finiscila più tardi.' },
      { title: 'Quattro valute', body: 'Euro, dollari statunitensi, dollari canadesi o sterline.' },
      { title: 'Open source', body: 'È gratis e chiunque può vedere come funziona.' },
    ],
    stepsTitle: 'Come fare una fattura',
    steps: [
      { title: 'Inserisci i tuoi dati e quelli del cliente', body: 'Nome, indirizzo, e-mail e telefono.' },
      { title: 'Aggiungi lavori o prodotti', body: 'Descrizione, quantità e prezzo. Puoi indicare anche la scadenza e le note di pagamento.' },
      { title: 'Scarica il PDF', body: 'Invialo al cliente per e-mail o con un messaggio.' },
    ],
    faqTitle: 'Domande frequenti',
    faq: [
      { q: 'È valida come fattura elettronica?', a: 'No. Crea un normale PDF, non un file XML, e non lo invia al Sistema di Interscambio (SdI). Se devi emettere fattura elettronica in Italia, ti serve un altro servizio. Il PDF può andare bene come copia di cortesia.' },
      { q: 'È davvero gratis?', a: 'Sì. Non ci sono abbonamenti né limiti al numero di fatture.' },
      { q: 'Dove vengono salvati i miei dati?', a: 'Senza account, sul tuo dispositivo. Con un account, anche online, così puoi aprirli altrove.' },
      { q: 'Funziona sul telefono?', a: 'Sì, dal browser o con le app gratuite per iPhone e Android.' },
    ],
    footer: { tools: 'Altri strumenti gratuiti', post: 'Programmazione dei social', links: 'Pagina di link', privacy: 'Privacy', terms: 'Termini', support: 'Assistenza', language: 'Lingua' },
  },
};
