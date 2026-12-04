import Image from "next/image";
import Link from "next/link";
import type { FaqItem } from "@/lib/page-content";
import { LOCAL_IMAGES } from "@/lib/images";
import {
  StitchCityGrid,
  StitchEmergencyBand,
  StitchFaqSection,
  StitchContactSection,
  StitchSectionHeading,
  StitchShell,
  SECTION_ICON,
} from "@/components/stitch-ui";
import type { ContentSection } from "@/lib/page-content";
import { ServiceRequestForm } from "@/components/service-request-form";
import { PHONE_NUMBER, PHONE_LINK, SITE_NAME } from "@/lib/kitchen";

type LinkItem = { href: string; label: string };
type TrustPoint = { title: string; description: string; icon: ContentSection["icon"] };
type Stat = { value: string; label: string };
type Testimonial = { quote: string; name: string; role: string };

const serviceMeta = [
  { tag: "Grease Management", icon: "plumbing", blurb: "Routine grease trap cleaning, pumping and waste removal with full documentation for municipality inspectors." },
  { tag: "Kitchen Extraction", icon: "air", blurb: "Commercial kitchen duct, hood and exhaust degreasing — fire-safe and compliant with civil defence requirements." },
  { tag: "Drain Services", icon: "water_drop", blurb: "Restaurant drain jetting, unblocking and CCTV inspection for commercial kitchens across the UAE." },
  { tag: "Emergency Response", icon: "e911_emergency", blurb: "24/7 overflow, blockage and shutdown response — including Ramadan and peak seasons.", error: true },
];

export function HomeStitchView({
  h1,
  intro,
  pillarLinks,
  cityLinks,
  faqs,
  trustPoints,
  stats,
  testimonials,
}: {
  h1: string;
  intro: string;
  pillarLinks: LinkItem[];
  cityLinks: LinkItem[];
  faqs: FaqItem[];
  trustPoints: TrustPoint[];
  stats: Stat[];
  testimonials: Testimonial[];
}) {
  const services = pillarLinks.slice(0, 4);

  return (
    <StitchShell>
      {/* ═══ HERO ═══ */}
      <section className="relative w-full overflow-hidden bg-[#0c1a2a] min-h-[85vh] flex items-center">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <Image
            src={LOCAL_IMAGES.hero.src}
            alt={LOCAL_IMAGES.hero.alt}
            fill
            className="object-cover object-center opacity-30"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c1a2a]/95 via-[#0c1a2a]/80 to-[#0c1a2a]/60" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0c1a2a] to-transparent" />
        </div>
        {/* Copper accent lines */}
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#c8964e] via-[#c8964e]/20 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#c8964e] via-[#c8964e]/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-3 self-start">
                <span className="w-8 h-px bg-[#c8964e]" />
                <span className="text-[#c8964e] text-xs font-semibold uppercase tracking-[0.2em]">
                  UAE Commercial Kitchen Specialists
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
                {h1.split("&").length > 1 ? (
                  <>
                    {h1.split("&")[0]}
                    <span className="text-[#c8964e]">&</span>
                    {h1.split("&").slice(1).join("&")}
                  </>
                ) : h1}
              </h1>

              {/* Intro */}
              <p className="text-lg text-[#a0aab4] max-w-xl leading-relaxed">
                Licensed grease trap cleaning, kitchen duct degreasing, drain maintenance and used cooking oil collection for restaurants and commercial kitchens across all seven emirates.
              </p>

              {/* Stats row */}
              <div className="flex flex-wrap gap-8 pt-2">
                {stats?.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="text-2xl font-bold text-white">{s.value}</span>
                    <span className="text-xs text-[#7a8894] uppercase tracking-wider">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#c8964e] text-white font-semibold text-base hover:bg-[#b8863e] transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.99]"
                  href="https://wa.me/971000000000"
                  target="_blank"
                  rel="noopener"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Us Now
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-transparent border border-white/20 text-white font-semibold text-base hover:bg-white/5 transition-colors"
                >
                  Explore Services
                  <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                </a>
              </div>
            </div>

            {/* Hero image card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <div className="relative min-h-[320px] lg:min-h-[420px] w-full aspect-[4/3] lg:aspect-auto">
                  <Image
                    src={LOCAL_IMAGES.pumping.src}
                    alt={LOCAL_IMAGES.pumping.alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                </div>
                {/* Badge overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#0c1a2a]/80 backdrop-blur-md rounded-xl px-5 py-3 border border-[#c8964e]/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#c8964e]/20 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[#c8964e] text-[20px]">verified</span>
                    </div>
                    <div>
                      <span className="text-white font-semibold text-sm block">Municipality Compliant</span>
                      <span className="text-[#7a8894] text-xs">Dubai Municipality & ADAFSA approved documentation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TRUST BAR ═══ */}
      <section className="w-full bg-[#f3ede5] py-5 border-b border-[#d4cdc4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-wider text-[#6b6560] font-medium shrink-0">
              Trusted by operators across the UAE:
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-8 gap-y-3 text-[#6b6560] font-semibold text-sm opacity-80">
              {["Restaurants", "Hotels", "Cloud Kitchens", "Food Courts", "Catering"].map((name) => (
                <span key={name} className="hover:text-[#0c1a2a] transition-colors tracking-wide">
                  {name.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className="w-full bg-[#faf9f7] py-20" id="services">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="text-[#c8964e] text-xs font-semibold uppercase tracking-[0.2em]">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0c1a2a] tracking-tight mt-2">
              Complete commercial kitchen maintenance under one roof
            </h2>
            <p className="text-[#6b6560] mt-3 text-base leading-relaxed">
              From routine grease trap pump-outs to emergency drain unblocking — every service your kitchen needs to stay compliant, safe and operational across the UAE.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((link, index) => {
              const meta = serviceMeta[index] ?? serviceMeta[0]!;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group p-6 rounded-2xl bg-white shadow-sm flex flex-col justify-between hover:shadow-lg border border-[#e8e0d4] hover:border-[#c8964e]/40 transition-all duration-300"
                >
                  <div className="flex flex-col gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${meta.error ? "bg-red-50 text-red-600" : "bg-[#c8964e]/10 text-[#c8964e]"}`}
                    >
                      <span className="material-symbols-outlined text-[28px]">{meta.icon}</span>
                    </div>
                    <span
                      className={`text-xs uppercase font-bold tracking-wider ${meta.error ? "text-red-600" : "text-[#c8964e]"}`}
                    >
                      {meta.tag}
                    </span>
                    <h3 className="text-lg font-bold text-[#0c1a2a]">{link.label}</h3>
                    <p className="text-sm text-[#6b6560] leading-relaxed">{meta.blurb}</p>
                  </div>
                  <span className="pt-5 inline-flex items-center gap-1 text-sm text-[#c8964e] font-semibold group-hover:gap-2 transition-all">
                    Learn more
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ TRUST POINTS ═══ */}
      <section className="w-full bg-[#f3ede5] py-10 border-y border-[#d4cdc4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {trustPoints.map((point) => (
              <div key={point.title} className="p-4 rounded-xl bg-white/80 flex flex-col gap-2 border border-[#e8e0d4]">
                <div className="flex items-center gap-2 text-[#c8964e] text-xs font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px]">{SECTION_ICON[point.icon]}</span>
                  {point.title}
                </div>
                <span className="text-sm text-[#6b6560] leading-relaxed">{point.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COVERAGE ═══ */}
      <StitchCityGrid links={cityLinks} />

      {/* ═══ BEFORE/AFTER + TESTIMONIALS ═══ */}
      <section className="w-full bg-[#f3ede5] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-8 rounded-2xl bg-white shadow-sm border border-[#e8e0d4]">
              <span className="text-[#c8964e] text-xs font-semibold uppercase tracking-[0.2em]">See the difference</span>
              <h2 className="text-2xl font-bold text-[#0c1a2a] mt-2">A cleaner system means a safer kitchen</h2>
              <p className="text-[#6b6560] text-sm mt-2 mb-6">Grease buildup accelerates in UAE heat — compromising drains, fire safety and municipality compliance. We clean, document, and schedule follow-ups.</p>
              <div className="relative w-full rounded-xl overflow-hidden aspect-video">
                <Image
                  src={LOCAL_IMAGES.beforeAfter.src}
                  alt={LOCAL_IMAGES.beforeAfter.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-4">
              {testimonials.slice(0, 2).map((item) => (
                <article
                  key={item.name}
                  className="p-6 rounded-2xl bg-white shadow-sm flex flex-col gap-4 border border-[#e8e0d4] flex-1"
                >
                  <div className="flex items-center gap-1 text-[#c8964e]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <p className="text-[#1a1714] italic leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                  <div>
                    <span className="font-semibold text-[#0c1a2a] block text-sm">{item.name}</span>
                    <span className="text-xs text-[#6b6560]">{item.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StitchEmergencyBand />
      <StitchFaqSection faqs={faqs} />
      <StitchContactSection
        title="Scheduled service or urgent overflow"
        description="WhatsApp us for an active backup. Use the form for cleaning, pumping, or maintenance — we'll match urgency and location to the right crew."
        form={
          <ServiceRequestForm
            pageSlug="/"
            pageType="Home"
            defaultIssueType="scheduled_cleaning"
            defaultUrgency="this_week"
            defaultLocation=""
          />
        }
      />
    </StitchShell>
  );
}
