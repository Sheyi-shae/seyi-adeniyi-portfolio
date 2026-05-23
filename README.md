# Seyi Emmanuel Adeniyi — Portfolio

A production-ready Next.js portfolio website for Seyi Emmanuel Adeniyi, Full Stack Developer.

## Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Fonts**: Playfair Display + DM Sans (Google Fonts)
- **Animations**: CSS keyframes + Intersection Observer API
- **Language**: TypeScript

## Color Palette
| Token | Value | Usage |
|---|---|---|
| `--bg` | `#F2F0ED` | Page background |
| `--primary` | `#121212` | Headings, key text |
| `--secondary` | `#3A3A3A` | Body text |
| `--border` | `#E3DED9` | Borders, cards |
| `--muted` | `#CFC7C1` | Subtle UI elements |
| `--accent` | `#C15A2B` | CTAs, highlights, active states |

## Sections
1. **Hero** — Typewriter role, stats, scroll indicator, tech marquee
2. **About** — Bio, skills bars, education, downloadable CV
3. **Services** — 6 service cards with highlight card
4. **Projects** — Tabbed: Client Work / Personal Projects
5. **Experience** — Sticky heading + timeline layout
6. **Contact** — Form with validation + contact info cards
7. **Footer** — Dark footer with nav, socials, CTA

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy instantly to Vercel:
```bash
npm run build
```

Or push to GitHub and import on [vercel.com](https://vercel.com).

## Customisation
- Edit personal info, projects, skills and experience in `app/data.ts`
- Colors are CSS variables in `app/globals.css`
- Add a real profile photo by replacing the initials avatar in `About.tsx`
