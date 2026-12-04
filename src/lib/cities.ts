export type CityProfile = {
  slug: string;
  name: string;
  province: string;
  population: string;
  climate: string;
  landmark: string;
  neighbourhood: string;
};

export const CITY_PROFILES: CityProfile[] = [
  {
    slug: "dubai",
    name: "Dubai",
    province: "Dubai",
    population: "3.6 million residents",
    climate: "hot desert climate with high humidity along the coast",
    landmark: "Burj Khalifa and Dubai Mall",
    neighbourhood: "Deira and Downtown Dubai commercial districts",
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    province: "Abu Dhabi",
    population: "1.5 million residents",
    climate: "arid desert with coastal humidity",
    landmark: "Sheikh Zayed Grand Mosque and Corniche",
    neighbourhood: "Al Maryah Island and Tourist Club area",
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    province: "Sharjah",
    population: "1.8 million residents",
    climate: "hot desert with slightly lower humidity than Dubai",
    landmark: "Al Noor Mosque and Sharjah Art Museum",
    neighbourhood: "Al Majaz and Al Nahda commercial zones",
  },
  {
    slug: "ajman",
    name: "Ajman",
    province: "Ajman",
    population: "540,000 residents",
    climate: "hot desert moderated by coastal proximity",
    landmark: "Ajman Corniche and City Centre Ajman",
    neighbourhood: "Al Nuaimia and Rashidiya commercial areas",
  },
  {
    slug: "al-ain",
    name: "Al Ain",
    province: "Abu Dhabi",
    population: "770,000 residents",
    climate: "hot and dry inland desert, cooler winters than coastal cities",
    landmark: "Al Ain Oasis and Jebel Hafeet",
    neighbourhood: "Al Jimi and Al Muwaiji districts",
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    province: "Ras Al Khaimah",
    population: "400,000 residents",
    climate: "hot desert with mountain-influenced cooler evenings",
    landmark: "Jebel Jais and Al Hamra Village",
    neighbourhood: "Al Nakheel and RAK downtown",
  },
  {
    slug: "fujairah",
    name: "Fujairah",
    province: "Fujairah",
    population: "250,000 residents",
    climate: "east coast maritime climate, slightly cooler",
    landmark: "Fujairah Fort and Al Aqah Beach",
    neighbourhood: "Faseel and downtown Fujairah",
  },
  {
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    province: "Umm Al Quwain",
    population: "80,000 residents",
    climate: "hot desert with lagoon-moderated humidity",
    landmark: "UAQ Fort and Dreamland Aqua Park",
    neighbourhood: "Old Town and New Industrial Area",
  },
  {
    slug: "khor-fakkan",
    name: "Khor Fakkan",
    province: "Sharjah",
    population: "45,000 residents",
    climate: "east coast maritime, milder than western UAE",
    landmark: "Khor Fakkan Amphitheatre and waterfront",
    neighbourhood: "Al Rughaylat and harbour commercial zone",
  },
  {
    slug: "jebel-ali",
    name: "Jebel Ali",
    province: "Dubai",
    population: "major industrial zone",
    climate: "hot desert with port-area winds",
    landmark: "Jebel Ali Free Zone and DP World port",
    neighbourhood: "JAFZA and industrial catering districts",
  },
  {
    slug: "al-quoz",
    name: "Al Quoz",
    province: "Dubai",
    population: "dense commercial and industrial area",
    climate: "inland Dubai heat with limited coastal breeze",
    landmark: "Al Quoz Creative Zone and Alserkal Avenue",
    neighbourhood: "Al Quoz Industrial Areas 1-4",
  },
  {
    slug: "dubai-investment-park",
    name: "Dubai Investment Park",
    province: "Dubai",
    population: "mixed-use industrial and residential zone",
    climate: "hot desert, inland location",
    landmark: "DIP Green Community and industrial parks",
    neighbourhood: "DIP 1 and DIP 2 commercial zones",
  },
  {
    slug: "mussafah",
    name: "Mussafah",
    province: "Abu Dhabi",
    population: "Abu Dhabi's main industrial hub",
    climate: "hot desert with coastal industrial area conditions",
    landmark: "ICAD and Mussafah Industrial Area",
    neighbourhood: "Shabiya and M-series industrial blocks",
  },
];

const CITY_SLUG_SUFFIXES = [...CITY_PROFILES.map((c) => c.slug)].sort((a, b) => b.length - a.length);

export function getCityFromSlug(slug: string): CityProfile | null {
  const normalized = slug.replace(/^\//, "");
  for (const citySlug of CITY_SLUG_SUFFIXES) {
    if (normalized.endsWith(`-${citySlug}`)) {
      return CITY_PROFILES.find((c) => c.slug === citySlug) ?? null;
    }
  }
  return null;
}

export function getCityDisplayName(pageTargetArea: string): string {
  return pageTargetArea.replace(/,.*$/, "").trim();
}
