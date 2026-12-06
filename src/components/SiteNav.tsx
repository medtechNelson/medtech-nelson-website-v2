import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { profile } from "@/content/profile";
import { homeSections, pages as links } from "@/lib/pages";
import { Button } from "@/components/ui/button";

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const [mobileSectionsOpen, setMobileSectionsOpen] = useState(false);
  const homeMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname, hash } = useRouterState({
    select: (state) => ({ pathname: state.location.pathname, hash: state.location.hash }),
  });

  useEffect(() => {
    setOpen(false);
    setHomeOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!homeOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!homeMenuRef.current?.contains(event.target as Node)) setHomeOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHomeOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [homeOpen]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const menu = mobileMenuRef.current;
    const trigger = menuButtonRef.current;
    const focusable = () =>
      Array.from(menu?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
      if (event.key !== "Tab") return;
      const controls = [trigger, ...focusable()].filter(
        (control): control is HTMLElement => control !== null,
      );
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      trigger?.focus();
    };
  }, [open]);

  const closeMenus = () => {
    setOpen(false);
    setHomeOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-border bg-background/95 shadow-paper"
          : "border-transparent bg-background/85"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 md:px-8"
      >
        <Link
          to="/"
          aria-label={`${profile.name}, home`}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-sans text-[0.65rem] font-semibold tracking-[0.12em] text-ink-foreground transition-colors group-hover:bg-primary">
            NI
          </span>
          <span className="font-display text-[1.45rem] leading-none">{profile.name}</span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          <div ref={homeMenuRef} className="relative">
            <Button
              variant="ghost"
              type="button"
              aria-expanded={homeOpen}
              aria-controls="homepage-sections"
              aria-haspopup="true"
              onClick={() => setHomeOpen((value) => !value)}
              className={`flex h-auto items-center gap-1.5 rounded-md px-3 py-2 text-[0.8rem] font-medium transition-colors hover:bg-secondary hover:text-foreground ${
                pathname === "/" ? "text-primary" : "text-foreground/70"
              }`}
            >
              Home
              <ChevronDown
                size={13}
                className={`transition-transform ${homeOpen ? "rotate-180" : ""}`}
              />
            </Button>
            {homeOpen && (
              <div
                id="homepage-sections"
                className="absolute left-0 top-full mt-3 w-[30rem] rounded-lg border border-border bg-popover p-4 shadow-lift"
              >
                <div className="flex items-center justify-between px-2 pb-3">
                  <p className="kicker text-primary">On the homepage</p>
                  <Link
                    to="/"
                    onClick={closeMenus}
                    className="text-xs font-medium text-muted-foreground hover:text-primary"
                  >
                    Back to the top
                  </Link>
                </div>
                <ul className="grid grid-cols-2 gap-1" aria-label="Homepage sections">
                  {homeSections.map((item, index) => (
                    <li key={item.id}>
                      <Link
                        to="/"
                        hash={item.id}
                        onClick={closeMenus}
                        aria-current={pathname === "/" && hash === item.id ? "location" : undefined}
                        className={`group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-secondary ${
                          pathname === "/" && hash === item.id
                            ? "bg-primary-soft text-primary"
                            : "text-foreground/80"
                        }`}
                      >
                        <span className="w-5 font-sans text-[0.65rem] tracking-wider text-muted-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="group-hover:text-primary">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <ul className="flex items-center gap-0.5">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={
                    link.to === "/contact"
                      ? "ml-2 rounded-full bg-ink px-4 py-2.5 text-[0.8rem] font-medium text-ink-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      : "link-underline px-3 py-2 text-[0.8rem] font-medium text-foreground/70 transition-colors hover:text-foreground"
                  }
                  activeProps={{
                    className:
                      link.to === "/contact"
                        ? "ml-2 rounded-full bg-primary px-4 py-2.5 text-[0.8rem] font-medium text-primary-foreground"
                        : "link-underline px-3 py-2 text-[0.8rem] font-medium text-primary",
                    "aria-current": "page",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Button
          ref={menuButtonRef}
          variant="ghost"
          size="icon"
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-secondary xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </Button>
      </nav>

      {open && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background xl:hidden"
        >
          <div className="mx-auto max-w-2xl px-5 py-6 md:px-8">
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between gap-3 px-3 py-2">
                <Link
                  to="/"
                  onClick={closeMenus}
                  className="font-display text-2xl hover:text-primary"
                >
                  Homepage
                </Link>
                <Button
                  variant="secondary"
                  type="button"
                  className="inline-flex h-auto items-center gap-1.5 rounded-md bg-primary-soft px-3 py-2 text-xs font-medium text-primary"
                  aria-expanded={mobileSectionsOpen}
                  aria-controls="mobile-homepage-sections"
                  onClick={() => setMobileSectionsOpen((value) => !value)}
                >
                  Jump to section
                  <ChevronDown size={13} className={mobileSectionsOpen ? "rotate-180" : ""} />
                </Button>
              </div>
              {mobileSectionsOpen && (
                <ul
                  id="mobile-homepage-sections"
                  className="grid grid-cols-2 gap-1 border-t border-border p-2 pt-3"
                  aria-label="Homepage sections"
                >
                  {homeSections.map((item) => (
                    <li key={item.id}>
                      <Link
                        to="/"
                        hash={item.id}
                        onClick={closeMenus}
                        className="block rounded-lg px-3 py-2.5 text-sm text-foreground/75 transition-colors hover:bg-secondary hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <ul className="mt-6 border-t border-border">
              {links.map((link, index) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group flex items-center justify-between gap-4 border-b border-border py-4"
                    activeProps={{
                      className:
                        "group flex items-center justify-between gap-4 border-b border-border py-4 text-primary",
                    }}
                  >
                    <span className="font-display text-[2rem] leading-none">{link.label}</span>
                    <span className="font-sans text-xs tracking-widest text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
