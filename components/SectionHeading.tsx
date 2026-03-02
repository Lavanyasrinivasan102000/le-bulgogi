interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <p
          className={`text-[10px] tracking-[0.3em] uppercase font-bold mb-3 font-['Lato'] ${
            light ? "text-[#C4922A]" : "text-[#B33030]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight section-heading ${
          light ? "text-[#F5ECD7]" : "text-[#1E0E14]"
        }`}
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg leading-relaxed max-w-xl ${center ? "mx-auto" : ""} ${
            light ? "text-[#EDE0C4]" : "text-[#5A5A5A]"
          }`}
          style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
