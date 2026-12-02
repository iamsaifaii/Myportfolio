# Myportfolio

Personal portfolio of **Saif Ali** — solo web developer, UI/UX & brand designer, and workflow automation specialist.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI & Styling:** React 19, Tailwind CSS v4, Framer Motion, Lucide Icons, Lenis
- **Language:** TypeScript

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the site.

## Fonts

The Pangea Afrikan trial fonts in `public/fonts/` are not committed (license). Place the licensed `.otf` files there locally; without them the site falls back to system fonts.

## Maintenance

- `npm run typecheck` — TypeScript check
- GitHub Actions (`.github/workflows/ci.yml`) runs audit, type-check and build on every push/PR to `main`
- Dependabot (`.github/dependabot.yml`) opens weekly dependency update PRs
