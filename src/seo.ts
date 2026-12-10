import routes from "../seo-routes.json";
import pages from "./content.json";
import { portfolioProjects } from "./portfolioProjects";

export type SeoRoute = {
  path: string;
  title: string;
  description: string;
  image: string;
  indexable: boolean;
  pageType: string;
};

const routeMap = new Map<string, SeoRoute>(routes.map((route) => [route.path, route]));
const pageMap = new Map(pages.map((page) => [page.path, page]));
const siteUrl = (import.meta.env.VITE_SITE_URL || "https://freelance.fateen.dev").replace(/\/$/, "");
const defaultImage = "/og-fateen.jpg";

function normalisePath(path: string) {
  if (path === "/") return path;
  return path.replace(/\/+$/, "") || "/";
}

export function getSeoRoute(pathname: string): SeoRoute {
  const path = normalisePath(pathname);
  const route = routeMap.get(path);
  if (route) return route;

  const page = pageMap.get(path);
  const heading = page?.headings?.find((item) => item.tag === "H1")?.text
    ?.replace(/\s+/g, " ")
    .trim();

  if (page?.template === "project") {
    return {
      path,
      title: `${heading || "Project"} — Project Archive | Fateen`,
      description: "An archived project detail page from an earlier website reconstruction.",
      image: defaultImage,
      indexable: false,
      pageType: "archive",
    };
  }

  if (page?.template === "article" || path === "/news") {
    return {
      path,
      title: heading ? `${heading} | Journal Archive — Fateen` : "Journal Archive | Fateen",
      description: "An archived journal page from an earlier website reconstruction.",
      image: defaultImage,
      indexable: false,
      pageType: "archive",
    };
  }

  return {
    path,
    title: "Page not found | Fateen",
    description: "The page you requested could not be found.",
    image: defaultImage,
    indexable: false,
    pageType: "not-found",
  };
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.append(element);
  }
  element.href = url;
}

function getStructuredData(route: SeoRoute, canonical: string) {
  if (!route.indexable) return null;

  const pageType = route.pageType === "studio"
    ? "AboutPage"
    : route.pageType === "projects"
      ? "CollectionPage"
      : route.pageType === "contact"
        ? "ContactPage"
        : "WebPage";

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#fateen`,
      name: "Fateen",
      url: siteUrl,
      jobTitle: "Independent web designer and developer",
      email: "hello@fateen.dev",
      telephone: "+919025811027",
      knowsAbout: [
        "Website design",
        "Frontend development",
        "Instagram posters and ads",
        "Customer relationship management systems",
        "Content management systems",
        "Enterprise resource planning systems",
        "Business process automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Fateen",
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#fateen` },
    },
    {
      "@type": pageType,
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: route.title,
      description: route.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#fateen` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${route.image}` },
    },
  ];

  if (route.pageType === "services") {
    graph.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: "Digital design and business systems",
      description: route.description,
      provider: { "@id": `${siteUrl}/#fateen` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital services",
        itemListElement: [
          "Website design and development",
          "Instagram posters and ads",
          "CRM, CMS and ERP setup",
          "Business process automation",
        ].map((name) => ({
          "@type": "Service",
          name,
          provider: { "@id": `${siteUrl}/#fateen` },
        })),
      },
    });
  }

  if (route.pageType === "projects") {
    const projects = portfolioProjects.filter(
      (project) => project.href && !/localhost|127\.0\.0\.1/i.test(project.href),
    );
    graph.push({
      "@type": "ItemList",
      "@id": `${canonical}#selected-projects`,
      name: "Selected website projects by Fateen",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        description: project.description,
        url: project.href,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function applySeo(pathname: string) {
  const route = getSeoRoute(pathname);
  const canonical = `${siteUrl}${route.path === "/" ? "/" : `${route.path}/`}`;
  const image = `${siteUrl}${route.image}`;
  const robots = route.indexable
    ? "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
    : "noindex,follow";

  document.title = route.title;
  document.documentElement.lang = "en-IN";
  setMeta("name", "description", route.description);
  setMeta("name", "author", "Fateen");
  setMeta("name", "robots", robots);
  setCanonical(canonical);
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", "Fateen");
  setMeta("property", "og:title", route.title);
  setMeta("property", "og:description", route.description);
  setMeta("property", "og:url", canonical);
  setMeta("property", "og:image", image);
  setMeta("property", "og:image:width", "1200");
  setMeta("property", "og:image:height", "630");
  setMeta("property", "og:image:alt", "Fateen — independent digital design and web development");
  setMeta("property", "og:locale", "en_IN");
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", route.title);
  setMeta("name", "twitter:description", route.description);
  setMeta("name", "twitter:image", image);

  document.head.querySelector('script[data-fateen-schema="true"]')?.remove();
  const structuredData = getStructuredData(route, canonical);
  if (structuredData) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.fateenSchema = "true";
    script.textContent = JSON.stringify(structuredData);
    document.head.append(script);
  }
}

export { siteUrl };
