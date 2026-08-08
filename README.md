# Alif to Ihsaan — Platform Foundation

Premium educational platform, phase one: Qur'an reading & Tajweed.
Built per the project's Master Build Specification (MBS) — see that
document for the full design/brand/architecture contract.

## Status

This is the **foundation only**. No pages have been built yet
(intentionally — see MBS development workflow: tokens → UI kit →
layout → sections → pages).

## Getting started

```bash
npm install
npm run dev
```

Then initialize shadcn/ui components as needed, e.g.:

```bash
npx shadcn@latest add button card accordion tabs dialog
```

## Stack

Next.js 15 (App Router) · TypeScript (strict) · Tailwind CSS v4 ·
shadcn/ui · Framer Motion · Lucide React · next-themes ·
React Hook Form · Zod

## Structure

See `/src` — organized by `app`, `components/{ui,layout,sections,icons,providers}`,
`lib`, `hooks`, `styles`, `types`, `data`, `config`, `utils`.

## Design tokens

All raw design values (colour, type, spacing, radius, shadow, motion,
layout) live in `src/styles/tokens.css` as CSS custom properties, and
are mapped into Tailwind utilities via the `@theme` block in
`src/app/globals.css`. Never hardcode a value that already exists as
a token.
