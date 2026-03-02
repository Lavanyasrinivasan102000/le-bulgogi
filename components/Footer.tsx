import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-[#120810] border-t border-[#B33030]/20 pt-14 pb-8"
      style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Top ornament */}
        <div className="vintage-divider mb-10">
          <span className="text-[#B33030] text-2xl opacity-50">✦</span>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <p className="text-[10px] tracking-[0.28em] text-[#C4922A] uppercase font-['Lato'] font-bold">
              Authentic Korean
            </p>
            <h2
              className="text-2xl font-bold text-[#F5ECD7]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Le Bulgogi
            </h2>
            <p className="text-[#EDE0C4]/55 text-sm leading-relaxed max-w-xs">
              Bringing the warmth of Korean tradition to every table. Made with
              love, served with soul.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center gap-3">
            <h3 className="text-[10px] tracking-[0.25em] uppercase font-['Lato'] font-bold text-[#C4922A] mb-1">
              Navigate
            </h3>
            {[
              { href: "/", label: "Home" },
              { href: "/menu", label: "Our Menu" },
              { href: "/gallery", label: "Gallery" },
              { href: "/about", label: "Our Story" },
              { href: "/visit", label: "Visit Us" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#EDE0C4]/60 hover:text-[#C4922A] text-sm transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <h3 className="text-[10px] tracking-[0.25em] uppercase font-['Lato'] font-bold text-[#C4922A] mb-1">
              Find Us
            </h3>
            <address className="not-italic text-[#EDE0C4]/60 text-sm leading-relaxed text-center md:text-right">
              <p className="font-medium text-[#F5ECD7]">Le Bulgogi</p>
              <p>33 Harwood Ave S</p>
              <p>Ajax, ON L1S 2B8, Canada</p>
            </address>
            <p className="text-[#EDE0C4]/60 text-sm">
              <a href="tel:+19056867088" className="hover:text-[#C4922A] transition-colors">
                (905) 686-7088
              </a>
            </p>
            <div className="flex gap-4 mt-2">
              <a href="https://www.instagram.com/lebulgogi" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#C4922A] hover:text-[#F5ECD7] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="vintage-divider my-8">
          <span className="text-[#B33030] text-sm opacity-40">— ✦ —</span>
        </div>

        <p className="text-center text-[#EDE0C4]/25 text-xs tracking-widest font-['Lato'] uppercase">
          © {new Date().getFullYear()} Le Bulgogi &nbsp;·&nbsp; Ajax, Ontario &nbsp;·&nbsp; Crafted with tradition
        </p>
      </div>
    </footer>
  );
}
