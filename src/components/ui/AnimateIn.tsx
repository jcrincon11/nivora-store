"use client";

import { useInView } from "@/hooks/useInView";
import { ReactNode, ElementType } from "react";

type Animation = "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale-in";

interface Props {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  className?: string;
  as?: ElementType;
}

export default function AnimateIn({
  children,
  animation = "fade-up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: Props) {
  const { ref, inView } = useInView();

  return (
    <Tag
      ref={ref}
      className={`${className} ${inView ? `animate-${animation}` : "in-view-hidden"}`}
      style={inView && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
