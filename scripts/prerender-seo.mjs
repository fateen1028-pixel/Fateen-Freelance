import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const env = loadEnv("production", root, "VITE_");
const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || "https://fateen.dev").replace(/\/$/, "");
const baseHtml = await readFile(path.join(dist, "index.html"), "utf8");
const routes = JSON.parse(await readFile(path.join(root, "seo-routes.json"), "utf8"));
const pages = JSON.parse(await readFile(path.join(root, "src", "content.json"), "utf8"));
const routeMap = new Map(routes.map((route) => [route.path, route]));

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function replaceTag(html, selector, replacement) {
  const existing = new RegExp(`<${selector}[^>]*>`, "i");
  return existing.test(html)
    ? html.replace(existing, replacement)
    : html.replace("</head>", `    ${replacement}\n  </head>`);
}

function resolveRoute(routePath) {
  const indexed = routeMap.get(routePath);
  if (indexed) return indexed;
  const page = pages.find((item) => item.path === routePath);
  const heading = page?.headings?.find((item) => item.tag === "H1")?.text?.replace(/\s+/g, " ").trim();
  if (page?.template === "project") {
    return { path: routePath, title: `${heading || "Project"} — Project Archive | Fateen`, description: "An archived project detail page from an earlier website reconstruction.", image: "/og-fateen.jpg", indexable: false };
  }
  if (page?.template === "article" || routePath === "/news") {
    return { path: routePath, title: heading ? `${heading} | Journal Archive — Fateen` : "Journal Archive | Fateen", description: "An archived journal page from an earlier website reconstruction.", image: "/og-fateen.jpg", indexable: false };
  }
  return { path: routePath, title: "Page not found | Fateen", description: "The page you requested could not be found.", image: "/og-fateen.jpg", indexable: false };
}

function withMetadata(html, route) {
  const canonical = `${siteUrl}${route.path}`;
  const image = `${siteUrl}${route.image}`;
  const robots = route.indexable
    ? "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
    : "noindex,follow";
  const values = {
    title: `<title>${escapeHtml(route.title)}</title>`,
    description: `<meta name="description" content="${escapeHtml(route.description)}" />`,
    robots: `<meta name="robots" content="${robots}" />`,
    canonical: `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    ogtype: '<meta property="og:type" content="website" />',
    ogsite: '<meta property="og:site_name" content="Fateen" />',
    ogtitle: `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    ogdesc: `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    ogurl: `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    ogimage: `<meta property="og:image" content="${escapeHtml(image)}" />`,
    ogwidth: '<meta property="og:image:width" content="1200" />',
    ogheight: '<meta property="og:image:height" content="630" />',
    ogalt: '<meta property="og:image:alt" content="Fateen — independent digital design and web development" />',
    twittercard: '<meta name="twitter:card" content="summary_large_image" />',
    twittertitle: `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    twitterdesc: `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    twitterimage: `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  };
  let result = html.replace(/<html lang="[^"]*"/i, '<html lang="en-IN"');
  result = result.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, values.title);
  result = replaceTag(result, 'meta name="description"', values.description);
  result = replaceTag(result, 'meta name="robots"', values.robots);
  result = replaceTag(result, 'link rel="canonical"', values.canonical);
  for (const [key, tag] of Object.entries(values)) {
    if (["title", "description", "robots", "canonical"].includes(key)) continue;
    const openGraphProperties = {
      ogtype: "og:type", ogsite: "og:site_name", ogtitle: "og:title",
      ogdesc: "og:description", ogurl: "og:url", ogimage: "og:image",
      ogwidth: "og:image:width", ogheight: "og:image:height", ogalt: "og:image:alt",
    };
    const [attribute, attrValue] = key.startsWith("og")
      ? ["property", openGraphProperties[key]]
      : ["name", `twitter:${key.slice(7)}`];
    const escapedAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`<meta\\s+${attribute}="${escapedAttr}"[^>]*>`, "i");
    result = pattern.test(result) ? result.replace(pattern, tag) : result.replace("</head>", `    ${tag}\n  </head>`);
  }
  return result;
}

const allPaths = new Set([...routes.map((route) => route.path), ...pages.map((page) => page.path), "/process", "/work"]);
for (const routePath of allPaths) {
  const route = resolveRoute(routePath);
  const file = routePath === "/" ? path.join(dist, "index.html") : path.join(dist, routePath.slice(1), "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, withMetadata(baseHtml, route));
}

const sitemapRoutes = routes.filter((route) => route.indexable);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map((route) => `  <url><loc>${escapeHtml(`${siteUrl}${route.path}`)}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(dist, "sitemap.xml"), sitemap);
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
