"use client";

import { useInView } from "@/hooks/useInView";

interface Props {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export default function TextReveal({ text, className = "", delay = 0, as: Tag = "h2" }: Props) {
  const { ref, inView } = useInView();
  const words = text.split(" ");

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={`overflow-hidden ${className}`}
      style={{ display: "flex", flexWrap: "wrap", gap: "0 0.25em" }}>
      {words.map((word, wi) => (
        <span key={wi} style={{ overflow: "hidden", display: "inline-block" }}>
          <span
            style={{
              display: "inline-block",
              transform: inView ? "translateY(0)" : "translateY(110%)",
              opacity: inView ? 1 : 0,
              transition: `transform 0.7s cubic-bezier(.16,1,.3,1), opacity 0.5s ease`,
              transitionDelay: `${delay + wi * 60}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
