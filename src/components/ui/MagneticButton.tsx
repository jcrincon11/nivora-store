"use client";

import { useRef, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}

export default function MagneticButton({ children, className = "", onClick, href }: Props) {
  const el = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const rect = el.current!.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;
    el.current!.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const handleLeave = () => {
    el.current!.style.transform = "translate(0,0)";
  };

  const Tag = href ? "a" : "button";

  return (
    <div ref={el}
      style={{ display: "inline-block", transition: "transform 0.4s cubic-bezier(.16,1,.3,1)" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Tag
        href={href as string}
        onClick={onClick}
        className={className}
        data-cursor="magnetic"
      >
        {children}
      </Tag>
    </div>
  );
}
