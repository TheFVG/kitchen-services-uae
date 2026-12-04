import { getCityDisplayName, getCityFromSlug, type CityProfile } from "@/lib/cities";
import { PHONE_NUMBER, getServiceFamily, type PageEntry } from "@/lib/kitchen";

export type FaqItem = { question: string; answer: string };

export type ContentSection = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  icon: "shield" | "clipboard" | "clock" | "building" | "check" | "phone";
};

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function getServiceTopic(page: PageEntry): string {
  let keyword = (page.primaryKeyword || page.title).toLowerCase();
  const city = getCityFromSlug(page.slug);

  if (city) {
    const cityTokens = [city.slug, city.name.toLowerCase(), city.slug.replace(/-/g, " ")];
    for (const token of cityTokens) {
      keyword = keyword.replace(new RegExp(`\\b${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "g"), "");
    }
    keyword = keyword.replace(/\s+/g, " ").trim();
  }

  return keyword
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function getServiceListLabel(page: PageEntry): string {
  return getServiceTopic(page);
}

export function getPageH1(page: PageEntry): string {
  const topic = getServiceTopic(page);
  const city = getCityDisplayName(page.targetArea);

  if (page.pageType === "City Service Page") {
    return `${topic} in ${city}`;
  }
  if (page.pageType === "Near Me Page") {
    return `Find ${topic} Near You`;
  }
  if (page.pageType === "Cost Guide") {
    const base = topic.replace(/\s+Cost$/i, "");
    return `What Does ${base} Cost?`;
  }
  if (page.pageType === "Rebate Guide") {
    return `${topic} Requirements in the UAE`;
  }
  if (page.pageType === "Service Page") {
    return topic;
  }
  return topic;
}

function pick<T>(items: T[], seed: number): T {
  return items[seed % items.length]!;
}

export function buildIntro(page: PageEntry): string {
  const topic = getServiceTopic(page);
  const family = getServiceFamily(page).toLowerCase();
  const seed = hashSlug(page.slug);
  const city = getCityFromSlug(page.slug);
  const cityName = getCityDisplayName(page.targetArea);

  const nationalIntros = [
    `Grease and kitchen waste build up fast in the UAE's extreme heat — and once drains slow, every service hour counts. Our crews handle ${family} across the United Arab Emirates, from grease trap pumping and duct cleaning to emergency drain response and used cooking oil collection. You choose a window that fits your prep and service hours; we confirm access, complete the work, and leave waste contractor documentation you can present to municipality inspectors the same week.`,
    `Kitchen managers across the UAE message us on WhatsApp when ${family} cannot wait for a vague callback. We separate emergency overflow from planned maintenance: backups get triaged first, while routine cleaning stays on a predictable schedule. Technicians explain what they found, what was removed, and when the next visit makes sense — with tanker and destination records ready before the truck leaves your site.`,
    `Whether you run one restaurant or a portfolio of kitchens across multiple emirates, the goal is the same: grease traps that flow, hoods and ducts that stay productive, exhaust systems that pass fire safety review, and documentation that stands up to Dubai Municipality or ADAFSA inspection. We coordinate ${family} UAE-wide with licensed waste contractors, compliant disposal records, and service notes your team can share with insurers or property owners.`,
  ];

  const cityIntros = (profile: CityProfile) => [
    `Kitchens in ${profile.name} — from venues near ${profile.landmark} through ${profile.neighbourhood} — depend on equipment that keeps up with high throughput and long service hours. We schedule ${family} around your prep line, service on site, and leave records ready for municipality or property review. ${profile.climate} affects how fast grease accumulates and corrosion sets in; we factor that into timing and follow-up intervals.`,
    `Operators around ${profile.landmark} reach out when traps back up or when the calendar shows overdue maintenance. Our ${profile.name} crews confirm access, complete the work safely, and note equipment condition in plain language. You get a confirmed visit window and waste contractor documentation you can share with municipality inspectors the same week.`,
    `Whether you manage a single ${profile.name} location or several sites across the emirate, you need ${family} that respects ${profile.population} traffic and tight shutdown windows. We coordinate local service teams, explain scope before dispatch, and document every visit so recurring maintenance does not slip quietly past the next municipality review.`,
  ];

  const nearMeIntro = `Searching for a nearby crew should not mean messaging five contractors and still wondering who is qualified. We route licensed service teams to your address with clear arrival windows, upfront scope, and waste contractor documentation included in every visit. Send us your kitchen type and location on WhatsApp — we match you with the right specialist, confirm scope before we dispatch, and follow up with records you can keep on file. One message connects you to UAE-wide coverage with local response times that respect your schedule.`;

  const costIntro = `Planning kitchen maintenance is easier when you know what drives the visit. Labour, equipment size, access difficulty, service frequency, and whether you need grease trap cleaning, duct work, or drain jetting all affect scheduling — and skipping service usually costs more later in backups, municipality fines, or kitchen downtime. This guide explains what a standard service visit includes, how often kitchens like yours are typically serviced, and what to prepare before we arrive. Use it to plan ahead and book work that keeps your kitchen municipality-compliant.`;

  const rebateIntro = `UAE municipalities and landlords require proof that commercial kitchen equipment is maintained on schedule. This guide explains what documentation kitchens typically need for Dubai Municipality, ADAFSA, or other emirate authorities, how waste contractor records support inspections, and where municipal compliance programmes may apply to equipment upgrades. Practical steps — who to contact, what to log, and how to sequence services — help you enter a review prepared rather than reactive.`;

  if (page.pageType === "City Service Page" && city) {
    return pick(cityIntros(city), seed);
  }
  if (page.pageType === "Near Me Page") return nearMeIntro;
  if (page.pageType === "Cost Guide") return costIntro;
  if (page.pageType === "Rebate Guide") return rebateIntro;

  return pick(nationalIntros, seed).replace(/family/g, family);
}

export function buildBodySections(page: PageEntry): ContentSection[] {
  const seed = hashSlug(page.slug);
  const family = getServiceFamily(page);
  const city = getCityFromSlug(page.slug);
  const cityName = getCityDisplayName(page.targetArea);

  const sections: ContentSection[] = [
    {
      id: "what-we-do",
      eyebrow: "What we do",
      title: pick(
        [
          "Service, clean, and document",
          "Kitchen-ready maintenance",
          "Full waste contractor records",
        ],
        seed,
      ),
      body: pick(
        [
          `Crews arrive with equipment sized for interceptors, duct systems, and kitchen exhaust. We confirm access with your kitchen lead, complete the service safely, and log all waste volumes and disposal destinations. You receive full waste contractor documentation the same visit — not a one-line invoice weeks later. Tanker and destination records are included for municipality compliance.`,
          `Each job follows a simple flow: confirm scope, protect the work area, service and clean, then review findings with your manager. We flag slow drainage, duct buildup, missing covers, or sizing issues that could cause the next backup or fire risk. Records support municipality reviews, ADAFSA audits, and landlord reporting.`,
          `We focus on keeping your kitchen compliant and operational — no scare tactics about impossible deadlines. Technicians explain what was serviced, what condition the equipment was in, and when the next visit fits your volume. All documentation meets UAE waste contractor requirements.`,
        ],
        seed + 1,
      ),
      icon: "shield",
    },
    {
      id: "who-we-serve",
      eyebrow: "Who we serve",
      title: pick(
        ["Built for commercial kitchens", "Restaurants, hotels, cloud kitchens", "Operators who need clear records"],
        seed + 2,
      ),
      body: pick(
        [
          "Full-service restaurants, QSR chains, hotels, cloud kitchens, mall food courts, catering companies, and institutional kitchens — if grease goes down the line or through the duct, we have likely serviced a setup like yours. We work with chefs, facility managers, and landlords who need after-hours access when the kitchen cannot stop. High throughput during Ramadan and peak tourist seasons means maintenance windows are tight; we plan accordingly.",
          "Our clients include independent operators, franchise groups, and multi-unit portfolios across Dubai, Abu Dhabi, Sharjah, and every other emirate. They need predictable service schedules, consistent crews, and documentation that satisfies municipality inspectors without extra back-and-forth.",
          "One coordinator can align several locations on the same service calendar across multiple emirates. Standardised waste contractor records make it easier to see which sites are current and which need catch-up before the next municipality review.",
        ],
        seed + 3,
      ),
      icon: "building",
    },
    {
      id: "how-it-works",
      eyebrow: "How it works",
      title: pick(["Three steps to done", "Simple scheduling, serious standards", "From WhatsApp to completed report"], seed + 4),
      body: pick(
        [
          `Message us on WhatsApp at ${PHONE_NUMBER} with your emirate, kitchen type, and whether the issue is an emergency or scheduled maintenance. We confirm scope, assign the right service crew, and send waste contractor records after the visit. Many clients set recurring intervals so equipment does not slip past municipality or lease requirements.`,
          "Share your address and last service date — we handle scheduling. A coordinator confirms access and equipment location; the crew services, cleans, and documents the visit with full tanker and destination records. For overflow or fire risk, say so upfront so we prioritise urgency.",
          "Start with a short WhatsApp conversation. We explain what the visit includes, propose a window that fits prep hours, and note any repairs or sizing issues that should be handled separately. All 14 service types — from grease trap cleaning to exhaust fan repair — are available through a single point of contact.",
        ],
        seed + 5,
      ),
      icon: "clock",
    },
  ];

  if (city) {
    sections.push({
      id: "local-context",
      eyebrow: `${cityName} coverage`,
      title: `Serving ${city.name} and nearby areas`,
      body: `Our ${city.name} clients include properties near ${city.landmark} and throughout ${city.neighbourhood}. With ${city.population} in a region known for ${city.climate}, equipment endures real stress — extreme heat accelerating grease buildup, humidity-driven corrosion, and heavy daily use that intensifies during Ramadan and peak seasons. We factor local conditions into every visit and can often coordinate multiple services in one trip when you manage several systems. Ask about bundled scheduling for portfolios in ${city.name} and surrounding communities.`,
      icon: "check",
    });
  }

  if (page.pageType === "Cost Guide") {
    sections.push({
      id: "service-factors",
      eyebrow: "Service factors",
      title: "What affects your visit",
      body: "Equipment size, service type, after-hours access, travel between emirates, and system condition all influence how long we are on site. A routine grease trap pump-out on a single under-sink unit differs from a full kitchen duct cleaning at a multi-outlet hotel property with tight mechanical access. We confirm scope on WhatsApp before dispatch so you know what we will do when the crew arrives.",
      icon: "clipboard",
    });
  }

  return sections;
}

export function buildFaqs(page: PageEntry): FaqItem[] {
  const seed = hashSlug(page.slug);
  const family = getServiceFamily(page).toLowerCase();
  const city = getCityFromSlug(page.slug);
  const cityName = getCityDisplayName(page.targetArea);

  const pools: FaqItem[][] = [
    [
      {
        question: "How soon can you reach my kitchen?",
        answer: `Most areas across the UAE receive a confirmed service window within 24–48 hours. Message us on WhatsApp at ${PHONE_NUMBER} with your location and whether you have an active backup or emergency — overflow, fire risk, and kitchen shutdowns are prioritised ahead of routine cleaning.`,
      },
      {
        question: "What should I prepare before the technician arrives?",
        answer:
          "Clear access to grease traps, floor drains, duct panels, or exhaust systems as relevant. Note any recent backups or odour issues, and have your last service record handy if available. A kitchen or facilities contact should meet the crew for the first few minutes to show equipment locations and operating hours.",
      },
      {
        question: "Do you provide documentation for municipality inspectors?",
        answer:
          "Yes. Every visit includes full waste contractor documentation with volumes, disposal destinations, tanker records, condition notes, and recommended follow-up dates. Our records are formatted for Dubai Municipality, ADAFSA, and other emirate authorities. Managers use them for municipality reviews, civil defence audits, and internal maintenance planning.",
      },
      {
        question: "Can you service multiple buildings on one contract?",
        answer:
          "Absolutely. Portfolio managers receive consolidated scheduling across all emirates, standardised reporting formats, and a dedicated coordinator so every property stays on the same municipality compliance calendar.",
      },
    ],
    [
      {
        question: "How often does my kitchen need servicing?",
        answer: `Frequency depends on the service type. Grease traps typically need monthly to quarterly pumping depending on fry volume and municipality rules. Duct and hood cleaning may be quarterly or semi-annual. Used cooking oil collection is usually weekly for high-volume kitchens. We review your last service record and usage to suggest a realistic interval for each service.`,
      },
      {
        question: "What happens if equipment fails during the visit?",
        answer:
          "We document the deficiency clearly, explain the safety or compliance impact, and outline repair options with timelines. You decide whether we return for remediation or use your preferred contractor — either way, you know exactly what the municipality inspector will ask about.",
      },
      {
        question: "Are your technicians licensed for UAE work?",
        answer:
          "Our crews are licensed waste contractors operating under UAE municipal regulations. We maintain all required permits for grease trap pumping, waste transport, and disposal. Ask your coordinator for specific documentation needed for your property or municipality review.",
      },
      {
        question: "Do you work during Ramadan and public holidays?",
        answer:
          "Yes. Ramadan often increases kitchen throughput and shifts service hours. We adjust schedules to accommodate suhoor and iftar prep windows. Emergency dispatch is available 24/7 including public holidays and peak tourist seasons.",
      },
    ],
    [
      {
        question: "Is there a minimum charge for small kitchens?",
        answer:
          "Small sites still receive full documentation and on-site service; minimum fees cover travel and setup. We quote transparently before confirming so you know the total before we dispatch.",
      },
      {
        question: "Can you coordinate with our existing maintenance vendor?",
        answer:
          "We regularly work alongside MEP contractors, fire suppression companies, and cleaning teams. Share your vendor contacts and we align schedules to minimise duplicate trips and kitchen disruption.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept bank transfers, major business payment methods, and can invoice property-management companies directly. Ask about net terms for established portfolio accounts across the UAE.",
      },
      {
        question: "How do I set up a recurring service programme?",
        answer: `Message us on WhatsApp at ${PHONE_NUMBER} and ask to enrol in our recurring service programme. We track your due dates across all 14 service types and reach out before the next cycle so municipality compliance never lapses quietly.`,
      },
    ],
  ];

  const selected = pools[seed % pools.length]!.slice(0, 3);

  if (city) {
    selected.push({
      question: `Do you cover all areas of ${city.name}?`,
      answer: `Yes — including ${city.neighbourhood} and properties near ${city.landmark}. Mention your exact address when booking so we assign the closest available technician in the emirate.`,
    });
  } else if (page.pageType === "Near Me Page") {
    selected.push({
      question: "How do you match me with a local technician?",
      answer:
        "We use your location and kitchen type to route the nearest qualified team within your emirate. You receive a confirmed arrival window and technician contact on WhatsApp before the visit.",
    });
  } else if (page.pageType === "Cost Guide") {
    selected.push({
      question: "Can I confirm scope before you dispatch?",
      answer:
        "Yes. Share equipment type, kitchen size, and location — we walk through what the visit includes so you know what to expect before the crew arrives.",
    });
  }

  return selected;
}

export function buildHomeIntro(): string {
  return "Commercial kitchens across the UAE face a unique combination of extreme heat, high humidity, and intense throughput — especially during Ramadan and peak tourist seasons. Grease builds up faster, ducts clog sooner, and municipality inspectors expect documentation that proves every system is maintained on schedule. We handle all 14 commercial kitchen services — grease trap cleaning, emergency response, kitchen duct and hood cleaning, restaurant drain cleaning, used cooking oil collection, grease trap repair, drain camera inspection, fire suppression maintenance, grease trap inspection, installation, deep cleaning, exhaust fan repair, wastewater pump service, and automatic grease removal units — across every emirate. One WhatsApp message coordinates service whether you run a single café in Sharjah or a national restaurant portfolio spanning Dubai, Abu Dhabi, and beyond. Technicians show up on schedule, explain what they found in plain language, and leave waste contractor documentation you can present to Dubai Municipality, ADAFSA, or any emirate authority without scrambling.";
}

export function buildHomeFaqs(): FaqItem[] {
  return [
    {
      question: "What types of commercial kitchen services do you offer?",
      answer:
        "We cover all 14 service types: grease trap cleaning, emergency response, kitchen duct and hood cleaning, restaurant drain cleaning, used cooking oil collection, grease trap repair, drain camera inspection, fire suppression maintenance, grease trap inspection, installation, deep cleaning, exhaust fan repair, wastewater pump service, and automatic grease removal units. All services are available across the UAE through a single point of contact.",
    },
    {
      question: "How quickly can you respond to an emergency?",
      answer: `Emergency dispatch is available 24/7 across all emirates. Active backups, overflow, and fire risk situations are prioritised — message us on WhatsApp at ${PHONE_NUMBER} with your location and we confirm a crew within hours, not days.`,
    },
    {
      question: "What documentation do you provide for municipality inspectors?",
      answer:
        "Every visit includes full waste contractor documentation: service reports with volumes removed, tanker and destination records, equipment condition notes, and recommended follow-up dates. Records are formatted for Dubai Municipality, ADAFSA, and other emirate authorities so you are always prepared for scheduled or surprise inspections.",
    },
    {
      question: "Can you manage multiple locations across different emirates?",
      answer:
        "Yes. Multi-location operators get consolidated scheduling across all emirates, standardised waste contractor records, and a dedicated coordinator. We track every site's service calendar so no location quietly goes overdue between municipality reviews — whether you have two kitchens in Dubai or twenty across the UAE.",
    },
  ];
}

export function buildTrustPoints(): { title: string; description: string; icon: ContentSection["icon"] }[] {
  return [
    {
      title: "Licensed Waste Contractor",
      description: "Fully permitted crews for grease trap pumping, waste transport, and disposal under UAE municipal regulations.",
      icon: "shield",
    },
    {
      title: "Municipality Compliant",
      description: "Documentation with volumes, tanker records, and disposal destinations — ready for Dubai Municipality, ADAFSA, or any emirate authority.",
      icon: "clipboard",
    },
    {
      title: "24/7 Emergency Dispatch",
      description: "Round-the-clock response for backups, overflow, and fire risk — including Ramadan, public holidays, and peak seasons.",
      icon: "clock",
    },
    {
      title: "Full UAE Coverage",
      description: "Coordinated service across every emirate with local crews in Dubai, Abu Dhabi, Sharjah, and beyond.",
      icon: "building",
    },
  ];
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function getPageWordCount(page: PageEntry): number {
  const intro = buildIntro(page);
  const sections = buildBodySections(page);
  const faqs = buildFaqs(page);
  const body = sections.map((s) => s.body).join(" ");
  const faqText = faqs.map((f) => f.question + " " + f.answer).join(" ");
  return countWords(intro + " " + body + " " + faqText);
}
