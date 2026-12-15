# sherwinrheycondez.com

Personal portfolio: Senior Full Stack Developer. A static Next.js site with no database or CMS.

## Edit content

- **Copy, links, projects, client work, stack:** `src/lib/site.ts`
- **Email on the contact block:** set `site.email` in `src/lib/site.ts` (empty hides it)
- **Case studies:** each project's `docs/case-study.md` is the source. Run `npm run sync` to copy them and their images into `content/` and `public/work/`.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Deploy

Import the folder into Vercel (framework preset: Next.js), then point `sherwinrheycondez.com` at it under Settings → Domains.
