import sectionsData from "@/data/kitchen-sections.json";
import pagesData from "@/data/kitchen-pages.json";

export type PageEntry = (typeof pagesData)[number];
export type SectionEntry = (typeof sectionsData)[number];

export const SITE_NAME = "EnviroCare UAE";
export const SITE_DESCRIPTION =
  "Professional grease trap cleaning, commercial kitchen duct degreasing, drain maintenance and used cooking oil collection for restaurants and commercial kitchens across the United Arab Emirates.";
export const PHONE_NUMBER = "+971-XX-XXX-XXXX";
export const PHONE_LINK = `tel:${PHONE_NUMBER.replace(/[^0-9+]/g, "")}`;
export const DEFAULT_SITE_URL = "https://envirocareuae.com";

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || DEFAULT_SITE_URL;
}

export function getPages() {
  return [...pagesData] as PageEntry[];
}

export function getSections() {
  return [...sectionsData] as SectionEntry[];
}

export function getPageByPath(pathname: string) {
  const normalized = normalizePath(pathname);
  return getPages().find((page) => page.slug === normalized) ?? null;
}

export function normalizePath(pathname: string) {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === "/") {
    return "/";
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "");
}

export function pathToSlugParts(pathname: string) {
  return normalizePath(pathname)
    .replace(/^\//, "")
    .split("/")
    .filter(Boolean);
}

function titleCase(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getServiceFamily(page: PageEntry) {
  const slug = page.slug;
  if (slug.includes("emergency") || slug.includes("overflow") || slug.includes("24-hour")) {
    return "Emergency Response";
  }
  if (slug.includes("duct") || slug.includes("hood") || slug.includes("exhaust") || slug.includes("ventilation")) {
    return "Kitchen Extraction & Ventilation";
  }
  if (slug.includes("drain") || slug.includes("jetting") || slug.includes("unblock")) {
    return "Drain Services";
  }
  if (slug.includes("install") || slug.includes("replace")) {
    return "Installation & Replacement";
  }
  if (slug.includes("repair") || slug.includes("inspect")) {
    return "Repair & Inspection";
  }
  if (slug.includes("oil") || slug.includes("cooking oil") || slug.includes("recycl")) {
    return "Used Oil Collection & Recycling";
  }
  if (slug.includes("fire") || slug.includes("suppression")) {
    return "Fire Safety Systems";
  }
  if (slug.includes("deep clean")) {
    return "Deep Cleaning";
  }
  if (slug.includes("pump") || slug.includes("wastewater") || slug.includes("sewage")) {
    return "Wastewater & Pump Services";
  }
  if (slug.includes("automatic") || slug.includes("removal unit")) {
    return "Automated Grease Systems";
  }
  return "Grease Management";
}

export function getSectionSummary(section: SectionEntry) {
  const first = section.pages[0];
  const last = section.pages[section.pages.length - 1];
  return {
    title: section.heading,
    count: section.pages.length,
    lead: first?.title ?? section.heading,
    slugSpan: `${first?.slug ?? "/"} to ${last?.slug ?? "/"}`,
  };
}

function countEmiratesAndDistricts() {
  const areas = new Set(
    getPages()
      .filter((page) => page.pageType === "City Service Page")
      .map((page) => page.targetArea.replace(/,.*$/, "").trim()),
  );
  return areas.size;
}

export function buildHeroStats() {
  const emirateCount = countEmiratesAndDistricts();

  return [
    { value: `${emirateCount}+`, label: "Emirates & Districts" },
    { value: "Licensed", label: "Certified teams" },
    { value: "24/7", label: "Emergency service" },
    { value: "Municipality Compliant", label: "All UAE municipalities" },
  ];
}

export function getFeaturedPages() {
  return getPages().filter((page) => page.pageType === "Service Pillar" || page.pageType === "Emergency Landing").slice(0, 12);
}

export function getRelatedPages(page: PageEntry, limit = 4) {
  const family = getServiceFamily(page);
  return getPages()
    .filter((item) => item.slug !== page.slug && getServiceFamily(item) === family)
    .slice(0, limit);
}

export function getPageBreadcrumb(page: PageEntry) {
  const section = getSections().find((item) => item.pages.some((child) => child.slug === page.slug));
  return [section?.heading ?? SITE_NAME, page.title];
}
