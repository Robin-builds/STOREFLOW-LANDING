/*
 * Verificador de las specs 005, 006 y 007 (contratos en specs/<spec>/contracts/). Los FR de la 006 y la
 * 007 llevan su número como prefijo ("006/FR-001"); los de la 005 van sin prefijo.
 * Compila, arranca `next start`, revisa el HTML real y comprueba que cada FR tenga prueba.
 *
 *   npm run verify               todo; es el único resultado válido para fusionar a main
 *   npm run verify -- --local    lo que depende de terceros o personas queda "pendiente"
 */
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { URLS, landing } from "../src/content/landing.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPEC = path.join(ROOT, "specs/005-landing-almaceo");
const SPEC_006 = path.join(ROOT, "specs/006-compact-landing");
const SPEC_007 = path.join(ROOT, "specs/007-rubros-panel-web");
const NEXT = path.join(ROOT, "node_modules/next/dist/bin/next");
const LOCAL = process.argv.includes("--local");
const read = (...p) => fs.readFileSync(path.join(...p), "utf8").replace(/\r\n/g, "\n");

/* ---------- Valores esperados: copiados del contrato, NO leídos de landing.ts ---------- */

const H1 = "Deja de adivinar cuánto stock te queda";
const OLD_HOST = "storeflow-landing-eight.vercel.app";
const PLAY = "https://play.google.com/store/apps/details?id=cl.almaceo.app";
const WEBSITE = "https://almaceo.cl";
const PLANS = "https://almaceo.cl/planes";
const WHATSAPP = "https://wa.me/56957596588";
const SECTIONS = ["header", "hero", "credibility", "problems", "how", "usecases", "web", "faq", "final", "footer"];
const PAINS = ["«¿Queda?»", "Se acabó y no sabías.", "Falta mercadería."];
const RESULTS = [["Cuánto tienes.", "stock"], ["Qué reponer.", "mínimo"], ["Qué pasó.", "historial"]];
const SECTORS = [
  ["2", "Minimarket", "Repones productos todos los días.", "Revisa qué reponer antes de hacer el pedido."],
  ["1", "Ferretería", "Cientos de códigos en la lista.", "Escanea el código en vez de buscar entre nombres parecidos."],
  ["3", "Distribuidora", "Despachos que salen todo el día.", "Cada despacho queda anotado con su fecha y su motivo."],
  ["1", "Bodega", "El celular pierde señal adentro.", "Registra al fondo de la bodega, aunque no llegue la señal."],
  ["1", "Tienda de ropa", "Un modelo en muchas tallas.", "Crea características como talla y color, y mira cuánto queda."],
  ["1", "Repuestos", "Piezas casi iguales entre sí.", "Busca por código o escanéalo, y responde si queda."],
];
const WEB_PANEL = [
  ["Carga masiva", "Crea todos tus productos de una vez con una planilla."],
  ["Descarga", "Baja productos y movimientos, listos para abrir en Excel."],
];
const PLAN_ANSWER = "El plan gratis incluye 1 bodega y hasta dos usuarios. Más bodegas, más usuarios, panel web, carga masiva y exportar a Excel: En planes pagados.";
// Pares de la spec 006: cada dolor con su resultado
const PAIRS = [
  ["«¿Queda?» Y hay que ir a la bodega a mirar.", "Cuánto tienes. Cada entrada suma y cada salida resta. El stock se calcula solo."],
  ["Se acabó y no sabías. Te enteras cuando el cliente ya se fue.", "Qué reponer. Pones un mínimo por producto y ves cuáles quedaron por debajo."],
  ["Falta mercadería. Nadie recuerda cuándo salió ni por qué.", "Qué pasó. Cada salida queda en el historial con su fecha y su motivo."],
];
const SCREENS = ["productos", "escanear", "registrar-salida", "stock-bajo", "historial-movimientos"];
const OLD_BRANDS = /store\s?flow|stock\s?flow|almacea/i;
const PAID_LABEL = "En planes pagados";
const PAID_TERMS = /\bbodegas\b|más de una bodega|\busuarios\b|\broles\b|\bequipo\b|\bpanel\b|versión web|\bexcel\b|\bexporta|\blotes?\b|\bvencimiento/i;
// Habla de bodegas en general, no de tener varias
const PAID_EXCEPTIONS = /bodegas con poca luz/gi;
const FORBIDDEN = [
  ["monto", /\$\s?\d|\bCLP\b|\bpesos\b|\bUSD\b/i],
  // Sin \b final: en JS no reconoce bien los límites junto a tildes
  ["autoría de un movimiento", /(?<![\p{L}])qui[eé]n(?![\p{L}])/iu],
  ["tracción", /\d[\d.,]*\s*(\+|mil)?\s*(clientes|negocios|empresas|usuarios|descargas)/i],
];
// Lo automático no basta para estos: exigen su fila con fecha en manual-review.md
const MANUAL_REQUIRED = new Set(["FR-017", "FR-019"]);

/* ---------- Lectura mínima de HTML (React lo genera bien formado) ---------- */

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " " };
const decode = (s) =>
  s
    .replace(/&#x([\da-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&(amp|lt|gt|quot|nbsp);/g, (_, e) => ENTITIES[e]);
const squash = (s) => s.replace(/\s+/g, " ").trim();
// Fragmentos de texto entre etiquetas: así no se unen frases de elementos distintos
const chunks = (html) => html.split(/<[^>]+>/).map((t) => squash(decode(t))).filter(Boolean);
const text = (html) => squash(decode(html.replace(/<[^>]+>/g, " ")));
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? decode(m[1]) : null;
};

/** Todos los elementos cuya etiqueta de apertura cumple `test`, con su cierre correcto. */
function elements(html, tagName, test = () => true) {
  const found = [];
  for (const open of html.matchAll(new RegExp(`<(${tagName})(?=[\\s>])[^>]*>`, "g"))) {
    if (!test(open[0])) continue;
    let depth = 0;
    const same = new RegExp(`<(/?)${open[1]}(?=[\\s>])[^>]*>`, "g");
    same.lastIndex = open.index;
    for (let m; (m = same.exec(html)); ) {
      depth += m[1] ? -1 : 1;
      if (depth === 0) {
        found.push({ open: open[0], html: html.slice(open.index, same.lastIndex) });
        break;
      }
    }
  }
  return found;
}

const normalize = (s) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().match(/[a-z0-9]+/g) ?? [];
function nineGrams(phrase) {
  const w = normalize(phrase);
  return w.slice(8).map((_, i) => w.slice(i, i + 9).join(" "));
}

/* ---------- Registro de comprobaciones ---------- */

const results = [];
const covered = new Set();

/** external: depende de terceros o de archivos del owner; con --local queda pendiente. */
async function check(id, frs, fn, { external = false } = {}) {
  try {
    await fn();
    results.push({ id, frs, state: "ok" });
    for (const fr of frs) if (!MANUAL_REQUIRED.has(fr)) covered.add(fr);
  } catch (error) {
    results.push({ id, frs, state: external && LOCAL ? "pendiente" : "falla", detail: error.message });
  }
}

/* ---------- Servidor ---------- */

const freePort = () =>
  new Promise((resolve, reject) => {
    const probe = net.createServer().once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });

// node:http y no fetch: fetch no permite fijar la cabecera Host
const get = (port, pathname, host = "localhost") =>
  new Promise((resolve, reject) => {
    http
      .get({ host: "127.0.0.1", port, path: pathname, headers: { Host: host } }, (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (d) => (body += d));
        res.on("end", () => resolve({ status: res.statusCode, location: res.headers.location, body }));
      })
      .on("error", reject);
  });

async function waitFor(port) {
  for (let i = 0; i < 60; i++) {
    try {
      return await get(port, "/");
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw new Error("next start no respondió en 30 segundos");
}

// Las consultas a terceros se lanzan juntas y avanzan mientras compila
const PLAY_CHECK = `${PLAY}&hl=es_CL&gl=CL`;
const statuses = new Map(
  [PLAY_CHECK, WEBSITE, PLANS, URLS.privacyPolicy].map((url) => [
    url,
    fetch(url, { signal: AbortSignal.timeout(20_000) }).then((r) => r.status, (e) => `sin respuesta (${e.cause?.code ?? e.message})`),
  ]),
);

/* ---------- Comprobaciones ---------- */

async function runChecks(port) {
  const raw = (await waitFor(port)).body;
  // React separa textos contiguos con comentarios vacíos; los <script> llevan datos internos de Next
  const html = raw.replace(/<!--.*?-->/gs, "").replace(/<(script|style)\b.*?<\/\1>/gs, "");
  const body = html.slice(html.indexOf("<body"));
  const section = (name) => {
    const el = elements(body, "header|section|footer", (t) => attr(t, "data-section") === name)[0];
    assert.ok(el, `falta data-section="${name}"`);
    return el.html;
  };
  const links = elements(body, "a").map((a) => ({ ...a, href: attr(a.open, "href"), text: text(a.html) }));
  const cta = (name) => links.filter((a) => attr(a.open, "data-cta") === name);
  const toWhatsApp = (href) => href.startsWith(`${WHATSAPP}?`) && new URL(href).searchParams.get("text").includes("Almaceo");
  // El panel web es un solo bloque: su etiqueta "En planes pagados" cubre a las dos funciones
  const web = elements(body, "section", (t) => attr(t, "data-section") === "web")[0]?.html ?? "";
  const withoutWeb = (h) => (text(web).includes(PAID_LABEL) ? h.replace(web, "") : h);
  const blocks = elements(withoutWeb(body), "li|details|p|figure").map((b) => text(b.html));
  const pairs = () =>
    elements(section("problems"), "li").map((li) => {
      const part = (name) => text(elements(li.html, "div", (t) => t.includes(`${name}=`))[0]?.html ?? "");
      return { pillar: attr(li.open, "data-pillar"), pain: part("data-pain"), result: part("data-result") };
    });
  // Lo que lee una persona o un buscador: texto, alt, aria-label, título y metadatos
  const readable = [
    ...chunks(html),
    ...[...html.matchAll(/<[^>]+>/g)].flatMap(([t]) => [attr(t, "alt"), attr(t, "aria-label"), attr(t, "content")]).filter(Boolean),
  ];
  const snapshot = read(SPEC, "contracts/almaceo-inicio-snapshot.txt").split("\n").filter((l) => l && !l.startsWith("#"));

  await check("SC-001", ["FR-001"], () => {
    const h1 = elements(body, "h1");
    assert.equal(h1.length, 1, "debe haber un solo H1");
    assert.equal(text(h1[0].html), H1);
    assert.ok(!snapshot.includes(H1), "el H1 es igual al de almaceo.cl");
  });

  await check("SC-002", ["FR-002"], () => {
    const found = pairs();
    assert.deepEqual(found.map((p) => p.pillar), ["1", "2", "3"]);
    found.forEach((p, i) => {
      assert.ok(p.pain.startsWith(PAINS[i]), `dolor ${i + 1}: ${p.pain}`);
      const [title, word] = RESULTS[i];
      assert.ok(p.result.startsWith(title), `resultado ${i + 1}: ${p.result}`);
      assert.ok(p.result.includes(word), `el resultado ${i + 1} no nombra su función ("${word}")`);
    });
  });

  await check("SC-004", ["FR-004"], () => {
    const bad = blocks.filter((b) => PAID_TERMS.test(b.replace(PAID_EXCEPTIONS, "")) && !b.includes(PAID_LABEL));
    assert.deepEqual(bad, [], `función pagada sin "${PAID_LABEL}": ${bad.join(" | ")}`);
  });

  await check("SC-005", ["FR-005"], () => {
    const note = elements(section("hero"), "p", (t) => t.includes("data-hero-note"))[0];
    assert.ok(note, "falta data-hero-note");
    for (const word of ["Gratis", "1 bodega", "Android"]) assert.ok(text(note.html).includes(word), `la nota no dice "${word}"`);
  });

  await check("SC-006", ["FR-006", "FR-022"], () => {
    const bad = FORBIDDEN.flatMap(([name, re]) => readable.filter((t) => re.test(t)).map((t) => `${name}: ${t}`));
    for (const b of blocks) if (/historial/i.test(b) && /para siempre/i.test(b)) bad.push(`plazo de historial: ${b}`);
    // FR-022: el plazo se aclara en las preguntas frecuentes y en ninguna otra parte
    const term = /\b90\s?d[ií]as\b/i;
    const faq = section("faq");
    if (!text(faq).includes("En el plan gratis ves los últimos 90 días del historial.")) bad.push("falta aclarar los 90 días en las preguntas");
    if (term.test(html.replace(faq, ""))) bad.push("plazo de historial fuera de las preguntas");
    for (const t of chunks(withoutWeb(html))) if (/excel/i.test(t) && !t.includes(PAID_LABEL)) bad.push(`Excel: ${t}`);
    if (landing.testimonials.items.length === 0 && body.includes('data-section="testimonials"')) bad.push("testimonios sin datos");
    assert.deepEqual(bad, [], bad.join(" | "));
  });

  await check("SC-007", ["FR-007"], () => {
    const known = new Set(snapshot.flatMap(nineGrams));
    // FR-007 excluye las preguntas frecuentes
    const bad = chunks(body.replace(section("faq"), "")).filter((t) => nineGrams(t).some((g) => known.has(g)));
    assert.deepEqual(bad, [], `frases iguales a almaceo.cl: ${bad.join(" | ")}`);
  });

  await check("SC-008", ["FR-008", "FR-010"], () => {
    const order = [...body.matchAll(/\sdata-section="([^"]+)"/g)].map((m) => m[1]);
    const expected = [...SECTIONS];
    if (landing.testimonials.items.length > 0) expected.splice(expected.indexOf("faq"), 0, "testimonials");
    assert.deepEqual(order, expected);
    const controls = elements(section("header"), "a|button").map((c) => attr(c.open, "aria-label") ?? text(c.html));
    const wanted = [/^Almaceo/, /^Ingresar/, /^Pruébala gratis/];
    assert.equal(controls.length, wanted.length, `el encabezado tiene: ${controls.join(", ")}`);
    wanted.forEach((re, i) => assert.match(controls[i], re));
  });

  await check("SC-010", ["FR-011", "FR-012"], () => {
    const install = cta("install");
    assert.equal(install.length, 3, `hay ${install.length} botones data-cta="install"`);
    for (const name of ["header", "hero", "final"]) assert.ok(section(name).includes('data-cta="install"'), `falta en ${name}`);
    assert.equal(new Set(install.map((a) => a.text)).size, 1, "textos distintos");
    assert.match(install[0].text, /^Pruébala gratis/);
    // Mientras la ficha no sea pública, el botón pide la prueba por WhatsApp (spec 005, FR-012)
    for (const a of install) assert.ok(a.href === PLAY || toWhatsApp(a.href), `apunta a ${a.href}`);
    assert.equal(new Set(install.map((a) => a.href)).size, 1, "destinos distintos");
  });

  await check("SC-011", ["FR-013"], async () => {
    // Con WhatsApp el botón funciona sin la ficha; con Google Play, la ficha debe ser pública
    if (cta("install").every((a) => toWhatsApp(a.href))) return;
    const status = await statuses.get(PLAY_CHECK);
    assert.equal(status, 200, `la ficha de Google Play no es pública: ${status}`);
  }, { external: true });

  const linkTo = (label, test) => {
    const found = links.filter((a) => a.text.startsWith(label));
    assert.ok(found.length > 0, `no hay enlace "${label}"`);
    for (const a of found) assert.ok(test(a.href), `"${label}" apunta a ${a.href}`);
  };

  await check("SC-012 Ingresar y Privacidad", ["FR-015", "FR-017"], () => {
    linkTo("Ingresar", (h) => h === WEBSITE);
    linkTo("Política de privacidad", (h) => h === URLS.privacyPolicy);
  });
  await check("SC-012 Planes", ["FR-016"], () => linkTo("Ver planes", (h) => h === PLANS));
  await check("SC-012 Contacto", ["FR-014"], () => linkTo("Contacto", toWhatsApp));
  await check("SC-012 respuesta de los enlaces", [], async () => {
    const bad = [];
    for (const url of [WEBSITE, PLANS, URLS.privacyPolicy]) {
      const status = await statuses.get(url);
      if (!(status < 400)) bad.push(`${url}: ${status}`);
    }
    assert.deepEqual(bad, [], bad.join(" | "));
  }, { external: true });

  await check("SC-014", ["FR-018", "FR-020"], async () => {
    const sources = { HTML: raw, "URLS.site": URLS.site };
    for (const p of ["/sitemap.xml", "/robots.txt"]) sources[p] = (await get(port, p)).body;
    for (const [name, content] of Object.entries(sources)) {
      const m = content.match(OLD_BRANDS);
      assert.ok(!m, m && `${name} contiene "${m[0]}": …${content.slice(Math.max(0, m.index - 50), m.index + 50)}…`);
    }
  });

  await check("SC-015", ["FR-018", "FR-019"], () => {
    const bad = SCREENS.filter((name) => !fs.existsSync(path.join(ROOT, `public/screens/${name}.png`)));
    assert.equal(bad.length, 0, `faltan: ${bad.join(", ")}`);
    assert.deepEqual(landing.hero.screens.map((s) => s.src), SCREENS.map((n) => `/screens/${n}.png`));
    assert.ok(!body.includes(landing.hero.screenshotPending), "se ve el aviso de captura pendiente");
  }, { external: true });

  await check("SC-016", ["FR-021"], async () => {
    const site = new URL(URLS.site).host;
    for (const p of ["/ruta?x=1", "/?x=1"]) {
      const old = await get(port, p, OLD_HOST);
      assert.equal(old.status, 308, `${p} respondió ${old.status}`);
      assert.equal(new URL(old.location).href, `https://${site}${p}`);
    }
    assert.equal((await get(port, "/", site)).status, 200, "la dirección nueva no debe redirigir");
  });

  await check("006 SC-003", ["006/FR-003"], () => {
    const count = (name, tag) => elements(section(name), tag).length;
    assert.deepEqual(
      { pares: count("problems", "li"), pasos: count("how", "li"), rubros: count("usecases", "li"), credibilidad: count("credibility", "li"), preguntas: count("faq", "details"), instalar: cta("install").length },
      { pares: 3, pasos: 3, rubros: 6, credibilidad: 4, preguntas: 7, instalar: 3 });
  });
  await check("006 SC-004", ["006/FR-004"], () => {
    assert.deepEqual(pairs().map((p) => [p.pain, p.result]), PAIRS);
  });
  await check("006 SC-007", ["006/FR-007", "006/FR-008"], () => {
    assert.equal(text(elements(section("hero"), "p")[0].html), "Adiós al cuaderno y a la planilla");
    assert.equal(text(elements(section("usecases"), "h2")[0].html), "Así se usa en tu rubro");
    assert.deepEqual(chunks(body).filter((t) => /negocios con bodega/i.test(t)), []);
  });
  await check("006 SC-008", ["006/FR-009", "006/FR-011"], () => {
    const themed = elements(body, "button").filter((b) => /oscuro|claro|tema/i.test(`${b.open} ${text(b.html)}`));
    assert.equal(themed.length, 0, "hay un control de tema");
    assert.equal(elements(section("header"), "a|button").length, 3, "el encabezado debe tener logo, Ingresar y Pruébala gratis");
  });

  await check("007 SC-001", ["007/FR-001", "007/FR-002"], () => {
    const found = elements(section("usecases"), "li").map((li) => {
      const p = elements(li.html, "p");
      const situation = p.find((x) => x.open.includes("data-situation"));
      const solution = p.find((x) => !x.open.includes("data-situation"));
      return [attr(li.open, "data-pillar"), text(elements(li.html, "h3")[0].html), text(situation?.html ?? ""), text(solution?.html ?? "")];
    });
    assert.deepEqual(found, SECTORS);
  });
  await check("007 SC-003", ["007/FR-004", "007/FR-005"], () => {
    const block = section("web");
    assert.ok(text(block).startsWith(PAID_LABEL), "el bloque debe partir con su plan");
    assert.equal(text(elements(block, "h2")[0].html), "También desde el computador");
    assert.deepEqual(elements(block, "li").map((li) => [text(elements(li.html, "h3")[0].html), text(elements(li.html, "p")[0].html)]), WEB_PANEL);
    const order = [...body.matchAll(/\sdata-section="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(order[order.indexOf("usecases") + 1], "web", "debe ir justo después de los rubros");
  });
  await check("007 SC-004", ["007/FR-006"], () => {
    const bad = readable.filter((t) => /\.xlsx|automátic/i.test(t) || (/masiva/i.test(t) && /celular/i.test(t)));
    assert.deepEqual(bad, [], bad.join(" | "));
  });
  await check("007 SC-005", ["007/FR-007"], () => {
    const item = elements(section("faq"), "details").find((d) => text(d.html).startsWith("¿Puedo tener varias bodegas"));
    assert.equal(text(elements(item.html, "p")[0].html), PLAN_ANSWER);
  });
  await check("007 SC-006", ["007/FR-008"], () => {
    const at = raw.search(/contador/i);
    assert.equal(at, -1, `queda "contador": …${raw.slice(Math.max(0, at - 40), at + 40)}…`);
  });
  await check("007 SC-007", ["007/FR-009", "007/FR-010"], async () => {
    assert.equal(links.filter((a) => a.text.startsWith("Ingresar")).length, 3, "deben ser 3 enlaces Ingresar");
    linkTo("Ingresar", (h) => h === WEBSITE);
    linkTo("Contacto", toWhatsApp);
    const status = await statuses.get(WEBSITE);
    assert.ok(status < 400, `${WEBSITE}: ${status}`);
  });
}

/** Pruebas de navegador: sus [FR-xxx] cuentan solo si todas pasan. */
async function runBrowserTests() {
  if (!fs.existsSync(path.join(ROOT, "playwright.config.ts"))) return;
  const dir = path.join(ROOT, "tests/browser");
  const source = fs.readdirSync(dir).filter((f) => f.endsWith(".spec.ts")).map((f) => read(dir, f)).join("\n");
  const frs = [...new Set([...source.matchAll(/\[((?:00[67]\/)?FR-\d{3})\]/g)].map((m) => m[1]))];
  await check("Pruebas de navegador", frs, () => {
    const run = spawnSync(process.execPath, [path.join(ROOT, "node_modules/@playwright/test/cli.js"), "test"], { cwd: ROOT, encoding: "utf8" });
    assert.equal(run.status, 0, `Playwright falló:\n${run.stdout}\n${run.stderr}`);
  });
}

/** Cada fila manual necesita fecha, y cada FR de cada spec, alguna prueba (research R5). */
async function checkTraceability(dir, prefix) {
  const rows = read(dir, "manual-review.md")
    .split("\n")
    .filter((l) => /^\| (SC|US)-/.test(l))
    .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
  for (const [id, frs, date] of rows) {
    await check(`${prefix.replace("/", " ")}Manual ${id}`, [], () => assert.match(date, /^\d{4}-\d{2}-\d{2}$/, "sin fecha en manual-review.md"), { external: true });
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) for (const fr of frs.match(/FR-\d{3}/g) ?? []) covered.add(prefix + fr);
  }
  // Solo las definiciones ("**FR-001**:"): una spec puede citar los FR de otra
  const all = [...read(dir, "spec.md").matchAll(/\*\*(FR-\d{3})\*\*:/g)].map((m) => prefix + m[1]).sort();
  assert.ok(all.length > 0, `no se leyó ningún FR en ${dir}`);
  const missing = all.filter((fr) => !covered.has(fr));
  await check(`${prefix.replace("/", " ")}Trazabilidad (${all.length} FR)`, [], () => assert.equal(missing.length, 0, `FR sin cubrir: ${missing.join(", ")}`), { external: true });
}

/* ---------- Ejecución ---------- */

// spawn y no spawnSync: así las consultas de red avanzan durante el build
const buildCode = await new Promise((resolve) => {
  let output = "";
  const build = spawn(process.execPath, [NEXT, "build"], { cwd: ROOT });
  for (const stream of [build.stdout, build.stderr]) stream.on("data", (d) => (output += d));
  build.on("close", (code) => {
    if (code !== 0) console.error(output, "\nnext build falló");
    resolve(code);
  });
});
if (buildCode !== 0) process.exit(1);

const port = await freePort();
const server = spawn(process.execPath, [NEXT, "start", "-p", String(port)], { cwd: ROOT, stdio: "ignore" });
try {
  await runChecks(port);
} finally {
  server.kill();
}
await runBrowserTests();
await check("006 SC-010", ["006/FR-012"], () => {
  const broken = results.filter((r) => r.state === "falla" && !/^00[67]/.test(r.id)).map((r) => r.id);
  assert.deepEqual(broken, [], `la spec 005 dejó de cumplirse: ${broken.join(", ")}`);
});
await check("007 SC-009", ["007/FR-012"], () => {
  const broken = results.filter((r) => r.state === "falla" && !r.id.startsWith("007")).map((r) => r.id);
  assert.deepEqual(broken, [], `las specs 005 o 006 dejaron de cumplirse: ${broken.join(", ")}`);
});
await checkTraceability(SPEC, "");
await checkTraceability(SPEC_006, "006/");
await checkTraceability(SPEC_007, "007/");

const MARK = { ok: "✓", falla: "✗", pendiente: "…" };
for (const r of results) console.log(`${MARK[r.state]} ${r.id}${r.frs.length ? ` [${r.frs.join(", ")}]` : ""}${r.detail ? `\n    ${r.detail.split("\n").slice(0, 25).join("\n    ")}` : ""}`);
const count = (state) => results.filter((r) => r.state === state).length;
console.log(`\n${count("ok")} de ${results.length} comprobaciones; ${count("falla")} fallan; ${count("pendiente")} pendientes`);
process.exitCode = count("falla") > 0 ? 1 : 0;
