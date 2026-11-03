import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { profile } from "@/content/profile";
import { pages as links } from "@/lib/pages";

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open || pathname === "/contact" ? "bg-background/95 backdrop-blur rule-bottom" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="font-display text-2xl leading-none">
          {profile.name}
        </Link>
        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="link-underline text-sm text-foreground/80 hover:text-foreground"
                activeProps={{ className: "link-underline text-sm text-primary font-medium", "aria-current": "page" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          className="lg:hidden p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul className="lg:hidden px-5 pb-6 space-y-1">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="block py-3 font-display text-3xl rule-bottom"
                activeProps={{ className: "block py-3 font-display text-3xl rule-bottom text-primary" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
