"use client";

import { useEffect, type RefObject } from "react";

/**
 * Shared behaviour for drawers and dialogs: Escape closes, Tab stays inside, the body stops
 * scrolling (counted, so two overlays do not fight), focus moves in on open
 * and back to the trigger on close.
 */
let locks = 0;

export function useOverlay(open: boolean, onClose: () => void, panel: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    locks += 1;
    document.body.style.overflow = "hidden";
    const SELECTOR = "button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex='-1'])";
    panel.current?.querySelector<HTMLElement>(SELECTOR)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      // keep keyboard focus inside the open panel
      const items = [...panel.current.querySelectorAll<HTMLElement>(SELECTOR)];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panel.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !inside)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      locks -= 1;
      if (locks <= 0) {
        locks = 0;
        document.body.style.overflow = "";
      }
      previous?.focus?.();
    };
  }, [open, onClose, panel]);
}
