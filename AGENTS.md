<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Multi-page portfolio: home (/) plus one TanStack file route per section (/skills, /work, /story, /gallery, /field-years, /blog, /press, /contact; posts at /blog/$slug from src/content/posts.ts); nav order and labels live in src/lib/pages.ts, nav/footer render in __root.tsx, inner pages wrap in PageShell. Section bodies stay in src/components and career copy in src/content/profile.ts.
- All media (photos ~1400px, videos re-encoded ~480p H.264) is committed as regular files in src/assets and imported directly, so the site works when hosted outside Lovable (/__l5e asset URLs only resolve on Lovable hosting); keep each file well under 10 MB.
- Single light theme defined entirely by tokens in src/styles.css; no theme toggle.
- Home is a compact introduction, four product previews, selected impact and contact; detailed skills/research, engineering, credentials and full impact live on existing section routes to avoid duplicating long page content.
