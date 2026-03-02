import { CSSProperties, ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  narrow?: boolean;
  style?: CSSProperties;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
  narrow = false,
  style,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`px-6 py-20 md:py-28 ${className}`}
      style={style}
    >
      <div className={`mx-auto ${narrow ? "max-w-3xl" : "max-w-6xl"}`}>
        {children}
      </div>
    </section>
  );
}
