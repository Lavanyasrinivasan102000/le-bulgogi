"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0608]/96 backdrop-blur-sm border-b border-[#B33030]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col items-start leading-tight group"
          onClick={() => setOpen(false)}
        >
          <span
            className="text-[10px] tracking-[0.3em] text-[#C4922A] uppercase font-['Lato'] font-bold"
            style={{ letterSpacing: "0.28em" }}
          >
            Authentic Korean
          </span>
          <span
            className="text-[1.45rem] font-bold text-[#F5ECD7] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Le Bulgogi
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[0.72rem] tracking-[0.22em] uppercase font-['Lato'] font-bold transition-colors duration-200 ${
                pathname === link.href
                  ? "text-[#C4922A]"
                  : "text-[#EDE0C4]/65 hover:text-[#F5ECD7]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://tableagent.com/toronto/le-bulgogi/table-search"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-vintage btn-primary ml-2"
          >
            Reserve
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[1.5px] bg-[#F5ECD7] transition-all duration-300 ${open ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <span className={`block w-6 h-[1.5px] bg-[#F5ECD7] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-[1.5px] bg-[#F5ECD7] transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#0D0608] border-t border-[#B33030]/20 px-6 pb-6 pt-2">
          <nav className="flex flex-col gap-5 mt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-[0.72rem] tracking-[0.22em] uppercase font-['Lato'] font-bold transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-[#C4922A]"
                    : "text-[#EDE0C4]/65 hover:text-[#F5ECD7]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://tableagent.com/toronto/le-bulgogi/table-search"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-vintage btn-primary w-full text-center mt-2"
            >
              Reserve a Table
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
