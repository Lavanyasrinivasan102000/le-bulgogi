/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Visit Us — Le Bulgogi",
  description:
    "Find Le Bulgogi at 33 Harwood Ave S, Ajax, Ontario. View our location, hours, and get directions to our restaurant.",
};

const hours = [
  { day: "Monday",    hours: "11:30am – 10:00pm" },
  { day: "Tuesday",   hours: "11:30am – 10:00pm" },
  { day: "Wednesday", hours: "11:30am – 10:00pm" },
  { day: "Thursday",  hours: "11:30am – 10:00pm" },
  { day: "Friday",    hours: "11:30am – 10:00pm" },
  { day: "Saturday",  hours: "11:30am – 10:00pm" },
  { day: "Sunday",    hours: "11:30am – 10:00pm" },
];

export default function VisitPage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <img src="/gallery/img-11.jpg" alt="" aria-hidden="true" className="hero-bg-img" style={{ filter: "brightness(0.38)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(8,3,8,0.80) 0%, rgba(28,10,18,0.55) 50%, rgba(8,3,8,0.80) 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-32" style={{ background: "linear-gradient(to top, #0D0608, transparent)" }} />

        <span className="absolute top-[22%] left-[8%] float-gentle pointer-events-none select-none text-[#B33030]/20 text-3xl" style={{ fontFamily: "Georgia" }}>✦</span>
        <span className="absolute bottom-[28%] right-[7%] float-gentle-slow pointer-events-none select-none text-[#C4922A]/15 text-2xl" style={{ fontFamily: "Georgia" }}>✦</span>

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-36 pb-20">
          <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-5 fade-up">
            — Come Find Us —
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-[#F5ECD7] leading-tight mb-5 fade-up-delay-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Visit Us
          </h1>
          <div className="flex items-center justify-center gap-5 mb-6 fade-up-delay-2">
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(179,48,48,0.6))" }} />
            <span className="text-[#B33030] text-lg" style={{ fontFamily: "Georgia" }}>✦</span>
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(179,48,48,0.6))" }} />
          </div>
          <p className="text-[#EDE0C4]/75 text-lg leading-relaxed fade-up-delay-2" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
            We are nestled in Ajax, Ontario. Come for the food, stay for the warmth.
          </p>
        </div>
      </section>

      {/* ═══ MAP + INFO — dark ═══ */}
      <section style={{ background: "#0D0608" }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Map */}
          <ScrollReveal>
            <div className="rounded-sm overflow-hidden" style={{ border: "1px solid rgba(179,48,48,0.20)" }}>
              <div className="aspect-[4/3] w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2877.826!2d-79.0264431!3d43.8577201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4df38370acd21%3A0x23ee1b304eb2d059!2sLe%20Bulgogi!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
                  width="100%" height="100%" style={{ border: 0 }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="Le Bulgogi — 33 Harwood Ave S, Ajax, ON"
                  className="w-full h-full"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4 border-t border-[#B33030]/15" style={{ background: "rgba(255,255,255,0.03)" }}>
                <p className="text-[#EDE0C4]/60 text-sm italic" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                  33 Harwood Ave S, Ajax, Ontario
                </p>
                <a href="https://maps.app.goo.gl/ToitCQZHn6JH7GWi6" target="_blank" rel="noopener noreferrer" className="btn-vintage btn-primary py-2 px-4 text-[10px]">
                  Open in Maps ↗
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Address + Hours */}
          <div className="space-y-6">
            {/* Address */}
            <ScrollReveal delay={120}>
              <div className="rounded-sm p-7" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(179,48,48,0.18)" }}>
                <p className="gold-shimmer text-[10px] tracking-[0.3em] uppercase font-['Lato'] font-bold mb-5">
                  Address & Contact
                </p>
                <address className="not-italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  <p className="text-2xl font-bold text-[#F5ECD7] leading-snug">Le Bulgogi</p>
                  <p className="text-lg text-[#EDE0C4]/65 mt-2" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                    33 Harwood Ave S<br />Ajax, ON L1S 2B8<br />Canada
                  </p>
                </address>
                <div className="mt-5 pt-5 border-t border-[#B33030]/15 space-y-2">
                  <p className="text-[#EDE0C4]/65 text-sm" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                    📞{" "}
                    <a href="tel:+19056867088" className="hover:text-[#C4922A] transition-colors">(905) 686-7088</a>
                  </p>
                  <p className="text-[#EDE0C4]/65 text-sm" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                    🅿️ Free parking available in adjacent lot
                  </p>
                  <p className="text-[#EDE0C4]/65 text-sm" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                    📸{" "}
                    <a href="https://www.instagram.com/lebulgogi" target="_blank" rel="noopener noreferrer" className="hover:text-[#C4922A] transition-colors">
                      @lebulgogi on Instagram
                    </a>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Hours summary */}
            <ScrollReveal delay={200}>
              <div className="rounded-sm p-7" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(179,48,48,0.18)" }}>
                <p className="gold-shimmer text-[10px] tracking-[0.3em] uppercase font-['Lato'] font-bold mb-4">
                  Open Daily
                </p>
                <p className="font-semibold text-[#F5ECD7] text-lg" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Monday to Sunday
                </p>
                <p className="text-[#C4922A] text-2xl font-bold mt-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  11:30 am – 10:00 pm
                </p>
                <p className="text-[#EDE0C4]/45 text-xs mt-3 font-['Lato'] italic">
                  Last seating 30 min before closing. Hours may vary on public holidays.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ WEEKLY HOURS ═══ */}
      <section style={{ background: "#120810" }} className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-4">
                When To Find Us
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#F5ECD7]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Weekly Hours
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="rounded-sm overflow-hidden" style={{ border: "1px solid rgba(179,48,48,0.18)" }}>
              {hours.map((h, i) => {
                const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
                const isToday = today === h.day;
                return (
                  <div
                    key={h.day}
                    className="flex items-center justify-between px-4 sm:px-7 py-4"
                    style={{
                      borderBottom: i < hours.length - 1 ? "1px solid rgba(245,236,215,0.06)" : "none",
                      background: isToday ? "rgba(179,48,48,0.10)" : "rgba(255,255,255,0.02)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-base text-[#F5ECD7]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                        {h.day}
                      </span>
                      {isToday && (
                        <span className="text-[10px] tracking-widest uppercase font-['Lato'] font-bold text-[#C4922A] bg-[#C4922A]/15 px-2 py-0.5 rounded-sm">
                          Today
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-[#EDE0C4]/65" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                      {h.hours}
                    </span>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ RESERVATION — photo background ═══ */}
      <section className="relative py-24 px-6 overflow-hidden">
        <img src="/gallery/img-19.jpg" alt="" aria-hidden="true" className="hero-bg-img" style={{ filter: "brightness(0.30)" }} />
        <div className="absolute inset-0" style={{ background: "rgba(8,3,8,0.72)" }} />

        <div className="relative z-10 max-w-2xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10">
              <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-5">
                Book Your Table
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-[#F5ECD7] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Reserve Online
              </h2>
              <p className="text-[#EDE0C4]/65 text-base leading-relaxed mb-8" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                Reserve your seat in seconds — pick your date, time, and party size through our online booking system.
              </p>
              <a href="https://tableagent.com/toronto/le-bulgogi/table-search" target="_blank" rel="noopener noreferrer" className="btn-vintage btn-primary text-sm px-10 py-4">
                Reserve a Table ↗
              </a>
              <p className="text-[#EDE0C4]/30 text-xs mt-4 font-['Lato'] tracking-wide">
                Powered by TableAgent · Free · No account required
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="rounded-sm p-8 text-center mt-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(245,236,215,0.08)" }}>
              <p className="gold-shimmer text-[10px] tracking-[0.3em] uppercase font-['Lato'] font-bold mb-4">
                Prefer to call?
              </p>
              <p className="text-[#EDE0C4]/60 text-sm leading-relaxed mb-6" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
                For large groups of 8 or more, we recommend calling ahead.
                Walk-ins are always welcome for smaller parties.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+19056867088" className="btn-vintage btn-secondary-light">📞 (905) 686-7088</a>
                <a href="https://maps.app.goo.gl/ToitCQZHn6JH7GWi6" target="_blank" rel="noopener noreferrer" className="btn-vintage btn-secondary-light">Get Directions ↗</a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
