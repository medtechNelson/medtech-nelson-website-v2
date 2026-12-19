import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Github } from "lucide-react";
import { profile } from "@/content/profile";
import { pages } from "@/lib/pages";

// Brand marks (Simple Icons paths). Instagram and X handles assumed to match LinkedIn; confirm with Nelson.
const socials = [
  { name: "Instagram", url: "https://www.instagram.com/medtechnelson", path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.71 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" },
  { name: "LinkedIn", url: profile.linkedin, path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" },
  { name: "X (Twitter)", url: "https://x.com/medtechnelson", path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z" },
];
export default function SiteFooter() {
  return (
    <div className="border-t border-ink-foreground/10 bg-gradient-ink text-ink-foreground">
      <footer className="mx-auto max-w-6xl px-5 md:px-8 pt-12 md:pt-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl">{profile.name}</p>
            <p className="mt-2 text-sm text-ink-foreground/70">
              {profile.role}
            </p>
            <p className="mt-1 text-sm text-ink-foreground/70">Based in {profile.location}</p>
          </div>
          <nav aria-label="Footer">
            <p className="kicker mb-4 text-highlight">Explore</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {pages.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-ink-foreground/80 hover:text-highlight transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="kicker mb-4 text-highlight">Elsewhere</p>
            <ul className="space-y-2 text-sm">
              <li><a href={`mailto:${profile.email}`} className="text-ink-foreground/80 hover:text-highlight transition-colors">Email</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink-foreground/80 hover:text-highlight transition-colors">LinkedIn <ArrowUpRight size={13} /></a></li>
              <li><a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink-foreground/80 hover:text-highlight transition-colors"><Github size={14} /> GitHub <ArrowUpRight size={13} /></a></li>
              <li><a href={profile.orgUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink-foreground/80 hover:text-highlight transition-colors">MedTech Africa <ArrowUpRight size={13} /></a></li>
            </ul>
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name} className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground/85 transition-colors hover:border-highlight hover:bg-highlight hover:text-highlight-foreground">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d={s.path} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 md:mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/10 py-6 text-xs text-ink-foreground/60">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-1.5 rounded-full border border-ink-foreground/25 px-3 py-1.5 text-ink-foreground/80 hover:border-highlight hover:text-highlight transition-colors">
            Back to top <ArrowUp size={13} />
          </button>
        </div>
      </footer>
    </div>
  );
}
