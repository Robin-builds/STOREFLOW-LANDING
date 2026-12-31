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
  | "trend-down"
  | "box"
  | "check"
  | "user"
  | "store"
  | "wrench"
  | "truck"
  | "shirt"
  | "gear"
  | "cake"
  | "leaf"
  | "icecream";

/** Escena decorativa de cada atributo de bodega */
export type ArtName = "offline" | "dark" | "team" | "scan";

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
  // Destino de "Prueba un mes gratis": la ficha de Google Play (spec 008, FR-009)
  install: "https://play.google.com/store/apps/details?id=cl.almaceo.app",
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

const ctaPrincipal: Cta = { label: "Prueba un mes gratis", href: URLS.install };

// La bajada del hero es también la descripción para buscadores y al compartir
const bajada =
  "Almaceo es una app Android para controlar el stock de tu pyme. Anota lo que entra y lo que sale, con o sin internet.";

export const landing = {
  meta: {
    title: "Almaceo · App Android para controlar el stock de tu pyme",
    description: bajada,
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
    subtitle: bajada,
    primary: ctaPrincipal,
    secondary: { label: "Ver cómo funciona", href: "#como-funciona" },
    note: "Sin tarjeta. Después sigues gratis con 1 bodega.",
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

  // Prueba que se hace con lápiz y papel: sin campos ni botones (spec 008, FR-003)
  tryIt: {
    title: "¿Tienes claro tu stock? Haz la prueba",
    // figure: dibujo del paso (lo que crees y lo que cuentas); sin figure se muestra una caja
    steps: [
      { text: "Elige un producto que vendas harto." },
      { text: "Anota cuántos crees que quedan.", figure: "12?" },
      { text: "Ahora anda a contarlos.", figure: "9" },
    ],
    punch: "¿No calzó? Imagina el resto.",
  },

  // Cada dolor con su resultado, en orden (spec 006, FR-004)
  problems: {
    title: "¿Por qué no calza?",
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
          description: "Cada entrada suma y cada salida resta.",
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
          description: "Pones un mínimo y ves qué quedó por debajo.",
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
          description: "Cada salida queda con fecha y motivo.",
        },
      },
    ] satisfies Pair[],
  },

  // Hechos verificables del producto; nunca métricas de tracción ni autoría de movimientos (Principio I)
  attributes: {
    title: "Hecha para trabajar en bodega",
    items: [
      { art: "offline", title: "Funciona sin internet", description: "Se respalda cuando vuelve la señal." },
      { art: "dark", title: "Escanea a oscuras", description: "El lector de códigos tiene linterna." },
      {
        art: "team",
        title: "Suma a tu equipo",
        description: "Tus operadores registran, tú ves todo lo que entra y sale. Gratis para 2 usuarios.",
      },
      { art: "scan", title: "Tu celular es el lector", description: "Lee códigos de barras y QR." },
    ] satisfies { art: ArtName; title: string; description: string }[],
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
        description: "Son las 8 de la tarde, llega tu cliente fiel por aceite y la repisa está pelada. “Si ayer quedaban”, dices tú. No quedaban. Con un mínimo puesto en cada producto, antes de llamar al proveedor miras qué está por debajo y pides eso, no lo que te tinca.",
      },
      {
        pillar: 1,
        icon: "wrench",
        title: "Ferretería",
        situation: "Cientos de códigos en la lista.",
        description: "“¿Tienes el perno de 8?” Hay de 8 por 20, de 8 por 30 y uno que nadie sabe qué es. Mientras revisas cajón por cajón, el maestro mira el reloj. Escaneas el código o lo buscas por nombre, ves cuántos quedan y le respondes antes de que se vaya a la competencia.",
      },
      {
        pillar: 3,
        icon: "truck",
        title: "Distribuidora",
        situation: "Despachos que salen todo el día.",
        description: "Salió el camión, después la camioneta y después “un favorcito” para el local de la esquina. A fin de día faltan cajas y todos miran al techo. Si cada salida se anota al momento, queda con su fecha y su motivo, y la conversación se acaba rapidito.",
      },
      {
        pillar: 1,
        icon: "warehouse",
        title: "Bodega",
        situation: "El celular pierde señal adentro.",
        description: "Al fondo de la bodega la señal llega igual que el verano en julio: nunca. Antes anotabas en un cartón para pasarlo después, y el cartón desaparecía. Ahora registras ahí mismo, sin internet; el celular lo guarda y lo respalda cuando vuelve la señal.",
      },
      {
        pillar: 1,
        icon: "shirt",
        title: "Tienda de ropa",
        situation: "Un modelo en muchas tallas.",
        description: "Te piden la polera negra en talla M. Hay negras en S, negras en XL y una M que resultó ser azul marino. Con características como talla y color, buscas el modelo y ves cuál queda, sin dar vuelta la bodega mientras tu clienta mira la puerta.",
      },
      {
        pillar: 1,
        icon: "gear",
        title: "Repuestos",
        situation: "Piezas casi iguales entre sí.",
        description: "Dos filtros idénticos, misma caja, mismo color, y solo uno le sirve a ese auto. Confiar en la memoria es jugar a la ruleta. Escaneas el código, confirmas que es el correcto y ves si queda, así nadie vuelve a la tarde a devolverlo con cara larga.",
      },
      {
        pillar: 2,
        icon: "cake",
        title: "Pastelería",
        situation: "Se acaba la harina a medio pedido.",
        description: "Tienes una torta de tres pisos a medio armar y la harina decide terminarse justo ahí. Corres al almacén con el delantal puesto. Si pones un mínimo a tus insumos, lo ves venir: revisas en la mañana, repones a tiempo y el cumpleaños tiene torta.",
      },
      {
        pillar: 3,
        icon: "leaf",
        title: "Verdulería",
        situation: "Llegan cajas y sacos cada día.",
        description: "Llegan sacos de papas, cajas de tomates y la palta, que dura lo que quiere. Al final del día no sabes si vendiste o se echó a perder. Anotas lo que entra, lo que sale y también la merma con su motivo, y descubres por dónde se te va la plata.",
      },
      {
        pillar: 1,
        icon: "icecream",
        title: "Heladería",
        situation: "En verano un sabor vuela.",
        description: "Primer día de 30 grados y toda la comuna quiere frutilla. Te queda pistacho para tres inviernos y de frutilla, el puro cartel. Anotas los envases de cada sabor, ves cuál va bajando y repones antes de tener que decir “pero hay pistacho”.",
      },
    ] satisfies (Item & { pillar: 1 | 2 | 3; situation: string })[],
  },

  // Mes de prueba de Standard. El panel web usa planillas CSV: no prometer que se sube un Excel (Principio I)
  month: {
    title: "Tu primer mes, con todo lo de Standard",
    items: [
      "Varias bodegas",
      "Hasta 10 usuarios, administradores u operadores",
      "Panel web: carga masiva con planilla y descarga para Excel",
    ],
    note: "30 días, sin tarjeta. Después sigues gratis con 1 bodega y 2 usuarios, o eliges un plan.",
    cta: ctaPrincipal,
  },

  // Oferta para los primeros 100. Cuando se agoten los cupos, poner active en false
  founder: {
    active: true,
    title: "Sé Fundador: paga Standard, usa Premium",
    items: ["Bodegas y usuarios sin límite", "Historial completo", "Lotes con fecha de vencimiento"],
    condition: "Para los primeros 100 que contraten Standard, mientras sigan suscritos.",
    cta: { label: "Quiero ser Fundador", href: URLS.plans } satisfies Cta,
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
        question: "¿Qué pasa cuando termina el mes gratis?",
        answer:
          "Pasas al plan gratis, sin cobros: 1 bodega, hasta dos usuarios y los últimos 90 días del historial. Si usaste más bodegas, las adicionales quedan solo para consulta. Para seguir con todo, eliges un plan pagado.",
      },
    ] as Faq[],
  },

  finalCta: {
    title: "Parte hoy con tu primer producto",
    cta: ctaPrincipal,
    note: "App para Android. Sin tarjeta.",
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
