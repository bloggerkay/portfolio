# Eric Owiredu Akumia Lartey: portfolio

Personal portfolio and case studies. Vite, React 18, TypeScript, Tailwind CSS. Deployed on Vercel.

## Run it
```sh
npm install
npm run dev        # http://localhost:8080
npm run build      # production build + per-route HTML, sitemap.xml, robots.txt
npm run typecheck && npm run lint
```

## Where things live
- `src/data/projects.ts`: case studies. **Add only what a repository or README proves.**
- `src/data/profile.ts`: experience, skills, education. `src/data/site.ts`: contact details, nav, endpoint.
- `src/index.css` and `tailwind.config.ts`: design tokens. See `docs/BRAND.md`.
- `scripts/postbuild.mjs`: writes a pre-rendered `<head>` (title, description, canonical, Open Graph) for each route so link previews work on a static host.
- `scripts/optimize-images.mjs`: converts originals in `source-assets/` to WebP in `src/assets/`.
- Project screenshots: add `src/assets/projects/<slug>.webp`; it replaces the generated cover automatically.

## Contact form
The form posts to [FormSubmit](https://formsubmit.co) for the address in `src/data/site.ts`, and only shows "sent" when the service confirms.
**One-time setup:** deploy, submit the form once, then click the activation link FormSubmit emails to that address. Until then the form shows an error and the email fallback.
To use another provider, set `VITE_CONTACT_ENDPOINT` (see `.env.example`). A blank value disables the form and shows the email address.

## Secrets
`.env` is git-ignored. Nothing in this app needs a secret; the old Supabase keys were unused and have been removed.

## Review lists
`docs/CLAIMS_TO_CONFIRM.md` and `docs/PROJECTS_REVIEW.md` list everything held back pending your confirmation.

# portfolio