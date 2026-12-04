import { SITE_NAME, type PageEntry } from "@/lib/kitchen";
import { getCityDisplayName } from "@/lib/cities";
import { getServiceTopic } from "@/lib/page-content";

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const trimmed = text.slice(0, max - 1);
  const lastSpace = trimmed.lastIndexOf(" ");
  return (lastSpace > max * 0.6 ? trimmed.slice(0, lastSpace) : trimmed).trim() + "…";
}

export function buildMetaTitle(page: PageEntry): string {
  const topic = getServiceTopic(page);
  const city = getCityDisplayName(page.targetArea);
  const isNational =
    page.targetArea.includes("National") ||
    page.targetArea === "UAE" ||
    page.targetArea === "United Arab Emirates";

  let title: string;
  if (page.pageType === "City Service Page") {
    title = `${topic} ${city} | ${SITE_NAME}`;
  } else if (page.pageType === "Service Pillar") {
    title = isNational ? `${topic} UAE | ${SITE_NAME}` : `${topic} | ${SITE_NAME}`;
  } else {
    title = isNational ? `${topic} UAE | ${SITE_NAME}` : `${topic} | ${SITE_NAME}`;
  }

  if (title.length > 60) {
    title = truncate(`${topic} | ${SITE_NAME}`, 60);
  }
  if (title.length < 50) {
    title = truncate(`${topic} Services | ${SITE_NAME}`, 60);
  }
  return title;
}

export function buildMetaDescription(page: PageEntry): string {
  const topic = getServiceTopic(page);
  const city = getCityDisplayName(page.targetArea);
  const isCity = page.pageType === "City Service Page";

  const variants = [
    isCity
      ? `Need ${topic.toLowerCase()} in ${city}? Municipality-compliant service, clear pricing, and full documentation. WhatsApp or call us for a same-week visit.`
      : `Certified ${topic.toLowerCase()} for commercial kitchens across the UAE. Scheduled visits, municipality compliance reports, and transparent pricing. Contact us today.`,
    isCity
      ? `${topic} for ${city} restaurants and commercial kitchens. We handle scheduling, compliance paperwork, and municipality requirements so you stay operational. Book now.`
      : `Keep your kitchen compliant with professional ${topic.toLowerCase()} across all seven emirates. Annual programs, emergency response, and detailed service records. WhatsApp us today.`,
    isCity
      ? `Professional ${topic.toLowerCase()} in ${city}. Licensed technicians, municipality-ready documentation, and reliable scheduling. WhatsApp or call for availability.`
      : `From inspection to signed report, our team makes ${topic.toLowerCase()} straightforward. Serving the UAE with licensed technicians. WhatsApp or call for availability.`,
  ];

  const pick = variants[page.index % variants.length]!;
  return truncate(pick, 160);
}

export function buildHomeMetaTitle(): string {
  return `Grease Management & Commercial Kitchen Services UAE | ${SITE_NAME}`;
}

export function buildHomeMetaDescription(): string {
  return truncate(
    "Grease trap cleaning, kitchen duct cleaning, drain maintenance, and used cooking oil collection for restaurants and commercial kitchens across all seven emirates. WhatsApp us today.",
    160,
  );
}

export function buildHomeH1(): string {
  return "Commercial Kitchen Services & Grease Management Across the UAE";
}
