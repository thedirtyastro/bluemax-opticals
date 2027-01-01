"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Item = { label: string; href: string; external?: boolean };

const out = (item: Item) => (item.external ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function SiteHeader({ brand, nav, action }: { brand: ReactNode; nav: Item[]; action: Item }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="edge site-header-row">
        <Link href="/" className="brand">{brand}</Link>
        <nav aria-label="Main" className="site-nav">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
          <a href={action.href} className="button button-small" {...out(action)}>{action.label}</a>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="edge mobile-menu">
        {[...nav, action].map((item) => (
          <a key={item.label} href={item.href} onClick={() => setOpen(false)} {...out(item)}>{item.label}</a>
        ))}
      </nav>
    </header>
  );
}
