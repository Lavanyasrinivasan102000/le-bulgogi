/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Gallery — Le Bulgogi",
  description:
    "Browse photos and videos from Le Bulgogi in Ajax, Ontario — authentic Korean BBQ, dishes, and restaurant moments.",
};

function buildMediaList() {
  const items: { type: "image" | "video"; src: string }[] = [];
  const imgs = Array.from({ length: 32 }, (_, i) => `/gallery/img-${String(i + 1).padStart(2, "0")}.jpg`);
  const vids = Array.from({ length: 12 }, (_, i) => `/gallery/video-${String(i + 1).padStart(2, "0")}.mp4`);
  let vi = 0;
  imgs.forEach((img, i) => {
    items.push({ type: "image", src: img });
    if ((i + 1) % 3 === 0 && vi < vids.length) {
      items.push({ type: "video", src: vids[vi++] });
    }
  });
  while (vi < vids.length) items.push({ type: "video", src: vids[vi++] });
  return items;
}

const mediaItems = buildMediaList();

export default function GalleryPage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[65vh] flex items-center justify-center overflow-hidden">
        <img src="/gallery/img-20.jpg" alt="" aria-hidden="true" className="hero-bg-img" style={{ filter: "brightness(0.38)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(8,3,8,0.80) 0%, rgba(28,10,18,0.50) 50%, rgba(8,3,8,0.80) 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-32" style={{ background: "linear-gradient(to top, #0D0608, transparent)" }} />

        <span className="absolute top-[22%] left-[8%] float-gentle pointer-events-none select-none text-[#B33030]/20 text-3xl" style={{ fontFamily: "Georgia" }}>✦</span>
        <span className="absolute bottom-[28%] right-[7%] float-gentle-slow pointer-events-none select-none text-[#C4922A]/15 text-2xl" style={{ fontFamily: "Georgia" }}>✦</span>

        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto pt-36 pb-20">
          <p className="gold-shimmer text-[11px] tracking-[0.4em] uppercase font-['Lato'] font-bold mb-5 fade-up">
            — Photos & Videos —
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-[#F5ECD7] leading-tight mb-5 fade-up-delay-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Gallery
          </h1>
          <div className="flex items-center justify-center gap-5 mb-6 fade-up-delay-2">
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(179,48,48,0.6))" }} />
            <span className="text-[#B33030] text-lg" style={{ fontFamily: "Georgia" }}>✦</span>
            <span className="block w-16 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(179,48,48,0.6))" }} />
          </div>
          <p className="text-[#EDE0C4]/75 text-lg leading-relaxed fade-up-delay-2" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
            A taste of what awaits you — straight from our kitchen and our table.
          </p>
        </div>
      </section>

      {/* ═══ MASONRY GRID — dark ═══ */}
      <section style={{ background: "#0D0608" }} className="py-16 px-4 md:px-8">
        <ScrollReveal>
          <div style={{ columns: "3 280px", columnGap: "0.75rem" }}>
            {mediaItems.map((item, i) =>
              item.type === "image" ? (
                <div key={i} className="break-inside-avoid mb-3 group relative overflow-hidden rounded-sm" style={{ border: "1px solid rgba(179,48,48,0.12)" }}>
                  <img
                    src={item.src}
                    alt={`Le Bulgogi — photo ${i + 1}`}
                    loading="lazy"
                    className="w-full block transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0D0608]/0 group-hover:bg-[#0D0608]/15 transition-all duration-300 pointer-events-none" />
                </div>
              ) : (
                <div key={i} className="break-inside-avoid mb-3 group relative overflow-hidden rounded-sm" style={{ border: "1px solid rgba(179,48,48,0.12)" }}>
                  <video src={item.src} autoPlay muted loop playsInline className="w-full block" />
                  <div className="absolute top-2 right-2 bg-[#0D0608]/70 rounded-sm px-2 py-0.5 flex items-center gap-1 pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="#F5ECD7">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    <span className="text-[#F5ECD7] text-[9px] font-['Lato'] tracking-widest uppercase">Video</span>
                  </div>
                </div>
              )
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* ═══ FOLLOW CTA — photo background ═══ */}
      <section className="relative py-24 text-center overflow-hidden">
        <img src="/gallery/img-25.jpg" alt="" aria-hidden="true" className="hero-bg-img" style={{ filter: "brightness(0.32)" }} />
        <div className="absolute inset-0" style={{ background: "rgba(8,3,8,0.70)" }} />
        <ScrollReveal>
          <div className="relative z-10 max-w-lg mx-auto px-6">
            <p className="gold-shimmer text-[11px] tracking-[0.35em] uppercase font-['Lato'] font-bold mb-5">
              Stay Connected
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F5ECD7] mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Follow Us on Instagram
            </h2>
            <p className="text-[#EDE0C4]/65 text-base mb-8 leading-relaxed" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
              Daily specials, behind-the-scenes moments, and more at{" "}
              <span className="text-[#C4922A]">@lebulgogi</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://www.instagram.com/lebulgogi" target="_blank" rel="noopener noreferrer" className="btn-vintage btn-primary inline-flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                @lebulgogi
              </a>
              <Link href="/visit" className="btn-vintage btn-secondary-light">Visit Us</Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </>
  );
}
