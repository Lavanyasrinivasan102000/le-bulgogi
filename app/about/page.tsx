/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us — Le Bulgogi",
  description:
    "Le Bulgogi is an authentic Korean restaurant in Ajax, Ontario. 100% Halal certified, no pork, no alcohol — proudly serving the Durham Region.",
};

const values = [
  {
    icon: "☪",
    title: "100% Halal Certified",
    description:
      "Every cut of meat is hand-slaughtered, locally sourced, and delivered 2–3 times a week. Not only the meat — every ingredient we use is fully halal. No compromises.",
  },
  {
    icon: "🚫",
    title: "No Pork. No Alcohol.",
    description:
      "We are a proudly pork-free and alcohol-free venue. Our Muslim guests can dine with complete peace of mind, exactly as they deserve.",
  },
  {
    icon: "👨‍🍳",
    title: "Made by Koreans",
    description:
      "From the kitchen to ownership, Le Bulgogi is proudly managed by Koreans. Our goal is to bring the authentic taste of Korea to Canadians.",
  },
  {
    icon: "🌏",
    title: "Community & Culture",
    description:
      "Sharing is caring. We love giving back to the community. Le Bulgogi works with local Muslim communities, contributing towards making a difference.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        <img src="/gallery/img-08.jpg" alt="" aria-hidden="true" className="hero-bg-img" style={{ filter: "brightness(0.4)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(8,3,8,0.80) 0%, rgba(28,10,18,0.55) 50%, rgba(8,3,8,0.80) 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-32" style={{ background: "linear-gradient(to top, #0D0608, transparent)" }} />

        <span className="absolute top-[22%] left-[8%] float-gentle pointer-events-none select-none text-[#B33030]/20 text-3xl" style={{ fontFamily: "Georgia" }}>✦</span>
        <span className="absolute bottom-[28%] right-[7%] float-gentle-slow pointer-events-none select-none text-[#C4922A]/15 text-2xl" style={{ fontFamily: "Georgia" }}>✦</span>

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-36 pb-20">
          <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-5 fade-up">
            — Ajax, Ontario —
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-[#F5ECD7] leading-tight mb-5 fade-up-delay-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            About Us
          </h1>
          <div className="flex items-center justify-center gap-5 mb-6 fade-up-delay-2">
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(179,48,48,0.6))" }} />
            <span className="text-[#B33030] text-lg" style={{ fontFamily: "Georgia" }}>✦</span>
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(179,48,48,0.6))" }} />
          </div>
          <p className="text-[#EDE0C4]/75 text-lg leading-relaxed fade-up-delay-2" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
            Authentic Korean cuisine — crafted with care, served with warmth, and rooted in tradition.
          </p>
        </div>
      </section>

      {/* ═══ INTRO — dark ═══ */}
      <section style={{ background: "#0D0608" }} className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-[#B33030]/15 border border-[#B33030]/30 px-4 py-2 rounded-sm mb-10">
                <span className="text-lg">☪</span>
                <span className="text-[11px] tracking-[0.2em] uppercase font-['Lato'] font-bold text-[#C4922A]">
                  100% Halal · No Pork · No Alcohol
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-[#F5ECD7] mb-8 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Bringing Authentic Korea
                <br /><em>to the Heart of Ajax</em>
              </h2>
              <div className="space-y-5 text-[#EDE0C4]/70 text-lg leading-relaxed" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                <p>
                  Le Bulgogi is a proudly Korean-owned restaurant in Ajax, Ontario,
                  dedicated to serving authentic Korean flavours using only the
                  finest, freshest ingredients.
                </p>
                <p>
                  Every dish — from our slow-braised galbi to our house-made kimchi
                  — is prepared with the same care and intention that defines real
                  Korean home cooking. Our kitchen is 100% Halal certified, pork-free,
                  and alcohol-free, so every guest can dine with complete confidence.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ VALUES — dark with photo strip ═══ */}
      <section className="relative py-24 px-6 overflow-hidden" style={{ background: "#120810" }}>
        {/* Subtle red glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(179,48,48,0.08) 0%, transparent 70%)", filter: "blur(50px)" }} />

        <div className="max-w-5xl mx-auto relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-4">
                What We Stand For
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-[#F5ECD7]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Our Philosophy
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 120}>
                <div className="rounded-sm p-8 h-full" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(179,48,48,0.18)" }}>
                  <span className="text-3xl block mb-5">{v.icon}</span>
                  <h3 className="text-xl font-bold text-[#F5ECD7] mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {v.title}
                  </h3>
                  <p className="text-[#EDE0C4]/60 text-base leading-relaxed" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                    {v.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA — photo background ═══ */}
      <section className="relative py-28 text-center overflow-hidden">
        <img src="/gallery/img-16.jpg" alt="" aria-hidden="true" className="hero-bg-img" style={{ filter: "brightness(0.35)" }} />
        <div className="absolute inset-0" style={{ background: "rgba(8,3,8,0.65)" }} />
        <ScrollReveal>
          <div className="relative z-10 max-w-xl mx-auto px-6">
            <span className="text-[#B33030] text-4xl float-gentle inline-block mb-5" style={{ fontFamily: "Georgia" }}>✦</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#F5ECD7] mb-5" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Come Experience It
            </h2>
            <p className="text-[#EDE0C4]/65 text-lg mb-10 leading-relaxed" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
              The best way to understand what we do is to sit down, share a meal,
              and taste the difference that care and authenticity make.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/menu" className="btn-vintage btn-primary">View Our Menu</Link>
              <Link href="/visit" className="btn-vintage btn-secondary-light">Visit Us</Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
