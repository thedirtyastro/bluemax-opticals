import Link from "next/link";
import type { ReactNode } from "react";
import { business } from "@/lib/constants";
import { SiteHeader } from "./SiteHeader";

const nav = [
  { label: "Glasses", href: "/#glasses" },
  { label: "Eye test", href: "/#eye-test" },
  { label: "Lens guide", href: "/#lenses" },
  { label: "Visit", href: "/#visit" },
];

export function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <SiteHeader brand={business.name} nav={nav} action={{ label: "Ask on WhatsApp", href: business.whatsappHref, external: true }} />
      <main id="main">{children}</main>
      <footer className="edge foot">
        <p>{business.name}, {business.area}</p>
        <nav aria-label="Legal"><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link></nav>
        <p>Photographs are illustrative.</p>
      </footer>
    </>
  );
}
