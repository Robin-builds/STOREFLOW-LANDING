/**
 * CONTENIDO DE LA LANDING: única fuente de copy, listas, FAQs, testimonios y URLs.
 *
 * Reglas de la constitución que aplican a este archivo:
 * - Principio I (veracidad): solo funcionalidades que existen hoy en la app publicada.
 *   Nada de métricas inventadas, testimonios falsos, logos de clientes ni montos.
 * - Principio II: todas las URLs de destino viven en URLS; ningún componente tiene URLs.
 * - Principio VII: español de Chile, tuteo, sin jerga técnica ni clichés.
 */

/* ------------------------------------------------------------------ */
/* Tipos (contrato: specs/001-storeflow-landing/contracts/)            */
/* ------------------------------------------------------------------ */

export type IconName =
  | "warehouse"
  | "scan"
  | "history"
  | "alert"
  | "offline"
  | "users"
  | "flag"
  | "store"
  | "tool"
  | "truck"
  | "shirt"
  | "gear"
  | "upload"
  | "download"
  | "trend-down";

export type Cta = { label: string; href: string };
export type Item = { icon: IconName; title: string; description: string };
// Un dolor y el resultado que lo resuelve: no se pueden mostrar ni ordenar por separado
export type Pair = { pain: Item; result: Item };
// link: enlace opcional al final de la respuesta
export type Faq = { question: string; answer: string; link?: Cta };
export type Testimonio = { quote: string; name: string; business: string };
export type Screenshot = {
  src: `/screens/${string}`;
  alt: string;
  width: number;
  height: number;
};

/**
 * Pantalla del recorrido del hero (spec 003). La leyenda va sin número: el "1. " lo agrega
 * el orden de la lista, así reordenar no deja números desfasados. Máx. ~32 caracteres
 * para que quepa en 2 líneas a 248 px.
 * Variante oscura opcional por convención: "x.png" → "x-oscuro.png" (mismas dimensiones).
 */
export type HeroScreen = Screenshot & { caption: string };

// Tupla de 4, 5 o 6: un largo fuera de rango rompe el typecheck de `next build`
export type HeroScreens =
  | [HeroScreen, HeroScreen, HeroScreen, HeroScreen]
  | [HeroScreen, HeroScreen, HeroScreen, HeroScreen, HeroScreen]
  | [HeroScreen, HeroScreen, HeroScreen, HeroScreen, HeroScreen, HeroScreen];

/* ------------------------------------------------------------------ */
/* URLs: cambiar aquí actualiza todos los botones y enlaces            */
/* ------------------------------------------------------------------ */

// WhatsApp vigente de Almaceo, en formato internacional, sin "+" ni espacios (spec 005, S-3).
const WHATSAPP_NUMBER = "56957596588";

// wa.me abre WhatsApp (app o web) con el mensaje ya escrito; el texto debe ir codificado.
const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const URLS = {
  // Dirección pública. La antigua redirige aquí (next.config.ts).
  site: "https://conoce.almaceo.cl",
  // Destino de "Pruébala gratis". TEMPORAL: pide la prueba por WhatsApp hasta que la ficha de Google Play
  // sea pública. Ese día, cambiar por: https://play.google.com/store/apps/details?id=cl.almaceo.app
  install: whatsappLink("Hola, quiero probar Almaceo gratis en mi celular Android"),
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappGeneral: whatsappLink("Hola, quiero saber más de Almaceo"),
  // Texto oficial, publicado desde el repo almaceo-legal. La guarda exige que responda (FR-017).
  privacyPolicy: "https://robin-builds.github.io/almaceo-legal/",
  // Sitio web: destino de "Ingresar". Desde ahí se entra al panel.
  website: "https://almaceo.cl",
  plans: "https://almaceo.cl/planes",
} as const;

/* ------------------------------------------------------------------ */
/* Copy                                                                */
/* ------------------------------------------------------------------ */

const ctaPrincipal: Cta = { label: "Pruébala gratis", href: URLS.install };

export const landing = {
  meta: {
    title: "Almaceo · Deja de adivinar cuánto stock te queda",
    description:
      "Anota lo que entra y lo que sale desde tu celular, con o sin señal. Almaceo lleva la cuenta y te muestra qué está por acabarse. Pruébala gratis en Android.",
    ogImageAlt: "Almaceo: deja de adivinar cuánto stock te queda",
  },

  // Wordmark de almaceo.cl: "ALMA" y "CEO", cada parte con su token de color
  brand: {
    wordmark: { first: "ALMA", second: "CEO", accessibleName: "Almaceo" },
  },

  // Textos de apoyo para accesibilidad (no visibles, pero también son copy)
  a11y: {
    newTab: "(se abre en una pestaña nueva)",
    step: "Paso",
    home: "Almaceo, ir al inicio",
    skip: "Saltar al contenido",
  },

  nav: {
    cta: ctaPrincipal,
    // Acceso utilitario para usuarios existentes: no es conversión (Principio II)
    login: { label: "Ingresar", href: URLS.website } satisfies Cta,
  },

  hero: {
    eyebrow: "Adiós al cuaderno y a la planilla",
    title: "Deja de adivinar cuánto stock te queda",
    subtitle:
      "Anota lo que entra y lo que sale desde tu celular, con o sin señal. Almaceo lleva la cuenta y te muestra qué está por acabarse.",
    primary: ctaPrincipal,
    secondary: { label: "Ver cómo funciona", href: "#como-funciona" },
    note: "Gratis para siempre con 1 bodega · App para Android",
    // No nombra la "versión web": el panel es función pagada y exigiría decirlo aquí (FR-004)
    loginLine: { text: "¿Ya tienes cuenta?", link: "Ingresar" },
    /*
     * Recorrido del teléfono (spec 003): capturas REALES en /public/screens/ (Principio I),
     * tomadas en la app vigente con datos de ejemplo: sin funciones pagadas ni la marca anterior (FR-019).
     * El alt describe solo lo que se ve; si se cambia una captura, se revisa.
     * La app no muestra la autoría de los movimientos: ningún texto puede insinuarla.
     * La primera pantalla es la imagen principal del hero (LCP) y la única visible sin JS.
     */
    screens: [
      {
        src: "/screens/productos.png",
        alt: "Lista de productos de Almaceo con el stock, el mínimo y el SKU de cada uno; los que están bajo el mínimo llevan una marca naranja",
        width: 1080,
        height: 2340,
        caption: "Ve cuánto tienes de un vistazo",
      },
      {
        src: "/screens/escanear.png",
        alt: "Escáner de Almaceo leyendo con la cámara del celular el código de barras de una caja de producto",
        width: 1080,
        height: 2340,
        caption: "Escanea tus productos",
      },
      {
        src: "/screens/registrar-salida.png",
        alt: "Diálogo de Almaceo para registrar la salida de 12 unidades de arroz, con 120 disponibles y la razón «Despacho a local»",
        width: 1080,
        height: 2340,
        caption: "Anota lo que entra y lo que sale",
      },
      {
        src: "/screens/stock-bajo.png",
        alt: "Alertas de Almaceo con cuatro productos bajo stock mínimo, su stock actual y su mínimo",
        width: 1080,
        height: 2340,
        caption: "Revisa qué está por acabarse",
      },
      {
        src: "/screens/historial-movimientos.png",
        alt: "Historial de movimientos de Almaceo con salidas y entradas, cada una con su cantidad, motivo y fecha",
        width: 1080,
        height: 2340,
        caption: "Mira qué pasó con cada producto",
      },
    ] satisfies HeroScreens,
    // Textos de control y accesibilidad del recorrido (no todos visibles, pero son copy)
    carousel: {
      regionLabel: "Recorrido por las pantallas de Almaceo",
      roleDescription: "carrusel",
      slideRoleDescription: "pantalla",
      slideLabel: (n: number, total: number) => `${n} de ${total}`,
      goTo: (n: number, total: number, caption: string) =>
        `Mostrar pantalla ${n} de ${total}: ${caption}`,
      announce: (n: number, total: number, caption: string) =>
        `Pantalla ${n} de ${total}: ${caption}`,
      pause: "Pausar recorrido",
      play: "Reanudar recorrido",
    },
    // Se muestra en el mockup mientras no exista la captura real en /public/screens/
    screenshotPending: "Captura pendiente",
  },

  // Hechos verificables del producto; nunca métricas de tracción (Principio I)
  credibility: {
    title: "Lo que puedes esperar de Almaceo",
    items: [
      { icon: "offline", title: "Con o sin señal" },
      { icon: "scan", title: "La cámara es tu lector de códigos" },
      { icon: "history", title: "El historial no se edita" },
      { icon: "flag", title: "Hecho en Chile" },
    ] satisfies Omit<Item, "description">[],
  },

  // Cada dolor con su resultado, en orden (spec 006, FR-004)
  problems: {
    title: "¿Cuánto te cuesta no saber?",
    intro: "Con Almaceo lo sabes",
    items: [
      {
        pain: {
          icon: "warehouse",
          title: "«¿Queda?»",
          description: "Y hay que ir a la bodega a mirar.",
        },
        result: {
          icon: "warehouse",
          title: "Cuánto tienes.",
          description: "Cada entrada suma y cada salida resta. El stock se calcula solo.",
        },
      },
      {
        pain: {
          icon: "alert",
          title: "Se acabó y no sabías.",
          description: "Te enteras cuando el cliente ya se fue.",
        },
        result: {
          icon: "alert",
          title: "Qué reponer.",
          description: "Pones un mínimo por producto y ves cuáles quedaron por debajo.",
        },
      },
      {
        pain: {
          icon: "trend-down",
          title: "Falta mercadería.",
          description: "Nadie recuerda cuándo salió ni por qué.",
        },
        result: {
          icon: "history",
          title: "Qué pasó.",
          description: "Cada salida queda en el historial con su fecha y su motivo.",
        },
      },
    ] satisfies Pair[],
  },

  howItWorks: {
    id: "como-funciona",
    title: "Cómo funciona",
    steps: [
      {
        icon: "users",
        title: "Crea tu cuenta",
        description: "Descarga la app y ponle nombre a tu negocio.",
      },
      {
        icon: "scan",
        title: "Carga tus productos con la cámara",
        description: "Apunta al código de barras o QR.",
      },
      {
        icon: "history",
        title: "Anota lo que entra y lo que sale",
        description: "El stock se ajusta solo.",
      },
    ] satisfies Item[],
  },

  useCases: {
    title: "Así se usa en tu rubro",
    // pillar: resultado que sostiene cada caso (1 cuánto tienes, 2 qué reponer, 3 qué pasó).
    // situation: una línea de máximo 34 caracteres, para que quepa a 360 px (spec 007).
    // Solo funciones del plan gratis.
    items: [
      {
        pillar: 2,
        icon: "store",
        title: "Minimarket",
        situation: "Repones productos todos los días.",
        description: "Revisa qué reponer antes de hacer el pedido.",
      },
      {
        pillar: 1,
        icon: "tool",
        title: "Ferretería",
        situation: "Cientos de códigos en la lista.",
        description: "Escanea el código en vez de buscar entre nombres parecidos.",
      },
      {
        pillar: 3,
        icon: "truck",
        title: "Distribuidora",
        situation: "Despachos que salen todo el día.",
        description: "Cada despacho queda anotado con su fecha y su motivo.",
      },
      {
        pillar: 1,
        icon: "warehouse",
        title: "Bodega",
        situation: "El celular pierde señal adentro.",
        description: "Registra al fondo de la bodega, aunque no llegue la señal.",
      },
      {
        pillar: 1,
        icon: "shirt",
        title: "Tienda de ropa",
        situation: "Un modelo en muchas tallas.",
        description: "Crea características como talla y color, y mira cuánto queda.",
      },
      {
        pillar: 1,
        icon: "gear",
        title: "Repuestos",
        situation: "Piezas casi iguales entre sí.",
        description: "Busca por código o escanéalo, y responde si queda.",
      },
    ] satisfies (Item & { pillar: 1 | 2 | 3; situation: string })[],
  },

  // Panel web en producción. Usa planillas CSV: no prometer que se sube un archivo de Excel (Principio I)
  webPanel: {
    label: "En planes pagados",
    title: "También desde el computador",
    items: [
      {
        icon: "upload",
        title: "Carga masiva",
        description: "Crea todos tus productos de una vez con una planilla.",
      },
      {
        icon: "download",
        title: "Descarga",
        description: "Baja productos y movimientos, listos para abrir en Excel.",
      },
    ] satisfies Item[],
  },

  // Principio I: se deja vacío hasta tener testimonios reales; vacío = sección oculta.
  testimonials: {
    title: "Lo que dicen quienes ya lo usan",
    items: [] as Testimonio[],
  },

  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "¿Funciona sin internet?",
        answer:
          "Sí. Puedes anotar entradas y salidas sin conexión. Todo queda guardado en el celular y se respalda solo cuando vuelve internet.",
      },
      {
        question: "¿Cuánto cuesta?",
        answer:
          "Puedes empezar gratis, con 1 bodega. En el plan gratis ves los últimos 90 días del historial. También hay planes pagados para negocios con más necesidades.",
        link: { label: "Ver planes", href: URLS.plans },
      },
      {
        question: "¿Sirve en iPhone?",
        answer:
          "Hoy no. Almaceo está disponible solo para celulares Android.",
      },
      {
        question: "¿Puedo tener varias bodegas y usuarios?",
        answer:
          "El plan gratis incluye 1 bodega y hasta dos usuarios. Más bodegas, más usuarios, panel web, carga masiva y exportar a Excel: En planes pagados.",
      },
      {
        question: "¿Dónde quedan mis datos?",
        answer:
          "Se guardan en tu celular y, cuando hay conexión, se respaldan en servidores seguros. Los datos de tu empresa están separados de los de cualquier otra.",
      },
      {
        question: "¿Emite boletas o facturas?",
        answer:
          "No. Almaceo es para controlar tu inventario y hoy no emite boletas ni facturas.",
      },
      {
        question: "¿Necesito un lector de códigos de barras?",
        answer:
          "No. Usas la cámara del celular, que lee códigos de barras y QR. Incluye linterna para bodegas con poca luz.",
      },
    ] as Faq[],
  },

  finalCta: {
    title: "Parte hoy con tu primer producto",
    cta: ctaPrincipal,
    note: "Gratis para siempre con 1 bodega · App para Android",
  },

  footer: {
    navLabel: "Enlaces de Almaceo",
    tagline: "Control de inventario para pymes chilenas.",
    byline: "Almaceo · Hecho en Chile",
    contactLabel: "Contacto",
    privacyLabel: "Política de privacidad",
    loginLabel: "Ingresar",
  },
};
