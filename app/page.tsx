/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import SectionWrapper from "@/components/SectionWrapper";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Le Bulgogi — Authentic Korean Cuisine",
  description:
    "Welcome to Le Bulgogi in Ajax, Ontario — where authentic Korean flavours meet warm hospitality. Explore our menu of traditional BBQ, braised ribs, and house-made kimchi.",
};

const featuredDishes = [
  {
    name: "Galbi Jjim",
    korean: "갈비찜",
    description:
      "Slow-braised beef short ribs simmered for hours in a rich, velvety soy-garlic sauce with root vegetables.",
    price: "$26.99",
    tag: "Chef's Choice",
    img: "/gallery/img-05.jpg",
  },
  {
    name: "LA Galbi",
    korean: "LA 갈비",
    description:
      "Premium cross-cut short ribs marinated overnight in a sweet pear and sesame glaze, grilled tableside.",
    price: "$32.99",
    tag: "Most Popular",
    img: "/gallery/img-09.jpg",
  },
  {
    name: "Bibimbap",
    korean: "비빔밥",
    description:
      "Warm stone bowl of seasoned vegetables, gochujang, a perfectly fried egg over fragrant jasmine rice.",
    price: "$18.99",
    tag: "House Favourite",
    img: "/gallery/img-13.jpg",
  },
];

const testimonials = [
  {
    quote:
      "The galbi here is unlike anything I've ever tasted. It melts in your mouth — pure, honest Korean cooking.",
    author: "Sarah M.",
    location: "Ajax, ON",
    stars: 5,
  },
  {
    quote:
      "A hidden gem with an incredible atmosphere. The Doenjang Jjigae brought me right back to Seoul.",
    author: "James K.",
    location: "Toronto, ON",
    stars: 5,
  },
  {
    quote:
      "Everything is made with such care and intention. You can taste the tradition in every single dish.",
    author: "Emily R.",
    location: "Pickering, ON",
    stars: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════ HERO — full bleed photo ═══════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background photo with subtle Ken Burns */}
        <img
          src="/gallery/img-01.jpg"
          alt=""
          aria-hidden="true"
          className="hero-bg-img ken-burns"
        />

        {/* Multi-layer dark vignette overlay */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(160deg, rgba(8,3,8,0.82) 0%, rgba(28,10,18,0.68) 50%, rgba(8,3,8,0.80) 100%)",
          }}
        />
        {/* Bottom fade for navbar blend */}
        <div
          className="absolute inset-x-0 top-0 h-40 z-[2]"
          style={{ background: "linear-gradient(to bottom, rgba(8,3,8,0.5) 0%, transparent 100%)" }}
        />

        {/* Ambient glow blobs */}
        <div
          className="absolute blob-drift pointer-events-none z-[2]"
          style={{
            top: "40%", left: "28%",
            width: "520px", height: "520px",
            background: "radial-gradient(circle, rgba(179,48,48,0.14) 0%, transparent 65%)",
            filter: "blur(55px)",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          className="absolute blob-drift-slow pointer-events-none z-[2]"
          style={{
            top: "65%", left: "72%",
            width: "400px", height: "400px",
            background: "radial-gradient(circle, rgba(196,146,42,0.10) 0%, transparent 65%)",
            filter: "blur(60px)",
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Decorative rings — hidden on mobile to avoid overflow clipping artifacts */}
        <div
          className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[820px] rounded-full pointer-events-none ring-breathe-slow z-[2]"
          style={{ border: "1px solid rgba(179,48,48,0.12)" }}
        />
        <div
          className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full pointer-events-none ring-breathe z-[2]"
          style={{ border: "1px solid rgba(196,146,42,0.09)" }}
        />

        {/* Large decorative Korean text — far background */}
        <span
          className="absolute right-[5%] top-1/2 -translate-y-1/2 pointer-events-none select-none z-[2]
                     text-[#B33030]/[0.06] font-bold leading-none hidden xl:block"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "22vw" }}
        >
          불고기
        </span>

        {/* Floating ✦ accents */}
        <span className="absolute top-[22%] left-[9%] float-gentle pointer-events-none select-none z-[3] text-[#B33030]/25 text-3xl" style={{ fontFamily: "Georgia" }}>✦</span>
        <span className="absolute bottom-[28%] right-[7%] float-gentle-slow pointer-events-none select-none z-[3] text-[#C4922A]/20 text-2xl" style={{ fontFamily: "Georgia" }}>✦</span>

        {/* ── Hero content ── */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-32 pb-24">
          {/* Halal badge */}
          <div className="inline-flex items-center gap-2 bg-[#B33030]/20 border border-[#B33030]/40 backdrop-blur-sm px-4 py-2 rounded-sm mb-6 fade-up">
            <span>☪</span>
            <span className="text-[10px] tracking-[0.22em] uppercase font-['Lato'] font-bold text-[#C4922A]">
              100% Halal · No Pork · No Alcohol
            </span>
          </div>

          {/* Eyebrow */}
          <p className="gold-shimmer text-[11px] tracking-[0.45em] uppercase font-bold mb-5 fade-up" style={{ fontFamily: "'Lato', sans-serif" }}>
            — Est. 2018 · Ajax, Ontario —
          </p>

          {/* Main title */}
          <h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold text-[#F5ECD7] leading-[1.0] mb-5 fade-up-delay-1"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Le Bulgogi
          </h1>

          <p
            className="text-xl md:text-2xl text-[#C4922A] font-medium italic mb-7 fade-up-delay-1"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Authentic Korean Cuisine
          </p>

          {/* Ornamental divider */}
          <div className="flex items-center justify-center gap-5 mb-8 fade-up-delay-2">
            <span className="block w-20 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(179,48,48,0.7))" }} />
            <span className="text-[#B33030] text-xl float-gentle inline-block" style={{ fontFamily: "Georgia" }}>✦</span>
            <span className="block w-20 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(179,48,48,0.7))" }} />
          </div>

          <p
            className="text-base md:text-lg text-[#EDE0C4]/80 leading-relaxed max-w-md mx-auto mb-12 fade-up-delay-2"
            style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
          >
            Where the warmth of Korean tradition meets every carefully prepared
            dish — slow-braised galbi, house-made kimchi, each meal tells a story.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-up-delay-3">
            <a
              href="https://tableagent.com/toronto/le-bulgogi/table-search"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-vintage btn-primary"
            >
              Reserve a Table
            </a>
            <Link href="/menu" className="btn-vintage btn-secondary-light">View Menu</Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-10">
          <span className="text-[9px] tracking-[0.3em] uppercase text-[#C4922A]" style={{ fontFamily: "'Lato', sans-serif" }}>
            Scroll
          </span>
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, rgba(179,48,48,0.8), transparent)" }} />
        </div>
      </section>

      {/* ═══════════════════ SIGNATURE DISHES — dark photo cards ═══════════════════ */}
      <section className="py-24 px-6" style={{ background: "#0D0608" }}>
        <div className="max-w-6xl mx-auto">

          {/* Section header */}
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-3">
                  From Our Kitchen
                </p>
                <h2
                  className="text-4xl md:text-5xl font-bold text-[#F5ECD7]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Signature Dishes
                </h2>
              </div>
              <Link
                href="/menu"
                className="btn-vintage btn-secondary-light hidden md:inline-flex self-end"
              >
                View Full Menu →
              </Link>
            </div>
          </ScrollReveal>

          {/* Photo cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredDishes.map((dish, i) => (
              <ScrollReveal key={dish.name} delay={i * 140}>
                <div className="photo-dish-card group rounded-sm" style={{ height: "460px" }}>
                  <img
                    src={dish.img}
                    alt={dish.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div
                    className="photo-dish-overlay absolute inset-0 transition-all duration-500"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(8,3,8,0.96) 0%, rgba(8,3,8,0.50) 55%, rgba(8,3,8,0.10) 100%)",
                    }}
                  />
                  {/* Tag at top */}
                  <div className="absolute top-5 left-5 z-10">
                    <span
                      className="text-[9px] tracking-[0.28em] uppercase font-['Lato'] font-bold
                                 bg-[#B33030] text-[#F5ECD7] px-3 py-1.5 rounded-sm"
                    >
                      {dish.tag}
                    </span>
                  </div>
                  {/* Content at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-7 z-10">
                    <p
                      className="text-[#C4922A]/80 text-sm italic mb-1"
                      style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                    >
                      {dish.korean}
                    </p>
                    <h3
                      className="text-2xl font-bold text-[#F5ECD7] mb-2"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {dish.name}
                    </h3>
                    <p
                      className="text-[#EDE0C4]/65 text-sm leading-relaxed mb-5"
                      style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                    >
                      {dish.description}
                    </p>
                    <div className="flex items-center justify-between border-t border-[#B33030]/25 pt-4">
                      <span
                        className="text-[#C4922A] text-xl font-bold"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {dish.price}
                      </span>
                      <Link
                        href="/menu"
                        className="text-[10px] tracking-[0.2em] uppercase font-['Lato'] font-bold
                                   text-[#F5ECD7]/60 hover:text-[#C4922A] transition-colors duration-200"
                      >
                        See Menu →
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Mobile CTA */}
          <ScrollReveal delay={420}>
            <div className="text-center mt-10 md:hidden">
              <Link href="/menu" className="btn-vintage btn-secondary-light">View Full Menu</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════ HOURS BANNER — photo background ═══════════════════ */}
      <ScrollReveal>
        <div className="relative py-24 text-center overflow-hidden">
          <img
            src="/gallery/img-07.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(8,3,8,0.80)" }}
          />
          <div className="relative z-10 max-w-2xl mx-auto px-6">
            <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-5">
              Come Visit
            </p>
            <h2
              className="text-3xl md:text-5xl font-bold text-[#F5ECD7] mb-3"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Open Every Day
            </h2>
            <div className="line-separator my-5 max-w-xs mx-auto">
              <span className="text-[#C4922A]/60 text-xs font-['Lato'] tracking-widest uppercase whitespace-nowrap">
                Mon – Sun
              </span>
            </div>
            <p
              className="text-[#EDE0C4]/80 text-xl md:text-2xl mb-8"
              style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
            >
              11:30 am – 10:00 pm
            </p>
            <a
              href="https://tableagent.com/toronto/le-bulgogi/table-search"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-vintage btn-primary"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      </ScrollReveal>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <SectionWrapper className="bg-[#F5ECD7]" id="reviews">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[10px] tracking-[0.35em] uppercase font-['Lato'] font-bold text-[#B33030] mb-3">
              Guest Voices
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1E0E14]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              What Our Guests Say
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 130}>
              <div className="testimonial-quote relative rustic-frame bg-[#FAF5E8] rounded-sm p-7 pt-10 h-full">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <span key={s} className="text-[#B33030]">★</span>
                  ))}
                </div>
                <blockquote
                  className="text-[#3A3A3A] text-base leading-relaxed italic mb-6"
                  style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="border-t border-[#B33030]/15 pt-4">
                  <p className="font-bold text-[#1E0E14] text-sm" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {t.author}
                  </p>
                  <p className="text-[#B33030]/70 text-xs tracking-widest uppercase font-['Lato'] mt-0.5">
                    {t.location}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ═══════════════════ VISIT CTA — dark ═══════════════════ */}
      <section
        className="relative py-28 text-center grain-overlay overflow-hidden"
        style={{ background: "linear-gradient(135deg, #120810 0%, #0D0608 100%)" }}
      >
        {/* Subtle background glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(179,48,48,0.10) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <ScrollReveal>
          <div className="relative z-10 max-w-xl mx-auto px-6">
            <span className="text-[#B33030] text-4xl float-gentle inline-block mb-5" style={{ fontFamily: "Georgia" }}>✦</span>
            <h2
              className="text-3xl md:text-5xl font-bold text-[#F5ECD7] mb-5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Come Dine With Us
            </h2>
            <p
              className="text-lg text-[#EDE0C4]/65 leading-relaxed mb-10"
              style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
            >
              Whether it&apos;s a family gathering, a date night, or a solo
              indulgence — our doors are always open and our kitchen always ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://tableagent.com/toronto/le-bulgogi/table-search"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-vintage btn-primary"
              >
                Reserve a Table
              </a>
              <Link href="/visit" className="btn-vintage btn-secondary-light">Find Our Location</Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
