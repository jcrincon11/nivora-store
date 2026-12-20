/** One line-icon set for the whole store: 24px grid, 1.5 stroke, currentColor. */
type P = { className?: string };
const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const MenuIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>);
export const CloseIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>);
export const SearchIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>);
export const UserIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></svg>);
export const BagIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z" /><path d="M9 8V6a3 3 0 016 0v2" /></svg>);
export const HomeIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><path d="M3 10l9-7 9 7v11h-6v-7H9v7H3V10z" /></svg>);
export const TagIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><path d="M3 12V3h9l9 9-9 9-9-9z" /><circle cx="7.5" cy="7.5" r="1.2" /></svg>);
export const ChatIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><path d="M21 15a2 2 0 01-2 2H8l-5 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" /></svg>);
export const InstagramIcon = (p: P) => (<svg {...base} {...p} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.5" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>);
export const TikTokIcon = (p: P) => (<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.26 8.26 0 004.83 1.54V6.78a4.85 4.85 0 01-1.06-.09z" /></svg>);
export const XIcon = (p: P) => (<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>);
