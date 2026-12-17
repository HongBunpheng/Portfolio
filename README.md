# Hong Bunpheng — Business & Digital Portfolio

An editorial Next.js portfolio for a multidisciplinary digital professional. Olive, warm ivory, and signature yellow; responsive custom product visuals, searchable work, case studies, insights, an interactive process, and a secure Supabase owner studio.

## Personalized portfolio update

The public site now uses Hong Bunpheng’s updated CV, career history, education, verified original projects, repository links, portrait, and downloadable CV. See `docs/CONTENT_SOURCES.md` for provenance and editorial boundaries. Public pages work without a cloud account; unconfigured contact opens a visitor-reviewed email draft. Supabase remains necessary for authenticated inline editing and persistent message storage. Existing database content is preserved.

## Run locally

Requires Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without Supabase, public pages render the verified local portfolio content; `/admin` explains setup. No localStorage CMS, fake authentication, or pretend message submission is used. Local storage is used only for the visitor's theme preference.

## Connect persistent storage and authentication

1. Create a Supabase project. Run `supabase/migrations/001_portfolio.sql` once in its SQL Editor.
2. Copy `.env.example` to `.env.local`. Set the project URL, publishable key, and server-only service role key. Set `NEXT_PUBLIC_SITE_URL` to your site origin.
3. Create your owner user with email/password in Supabase Authentication. Disable public signups if you do not need them. Use a strong password. No browser may grant itself owner access.
4. Run this SQL in the Supabase SQL Editor, replacing the ID with the Authentication user's UUID:

   ```sql
   insert into public.profiles(id,is_owner)
   values ('YOUR_AUTH_USER_UUID',true);
   ```

5. Run `npm run seed`. This inserts sample draft/published documents only if absent; it never overwrites existing content.
6. Restart the dev server and sign in at `/admin`.

Environment values:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-safe project key, governed by RLS |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only contact persistence and one-time seed |
| `NEXT_PUBLIC_SITE_URL` | Public canonical origin for metadata and sitemap |

Never commit `.env.local`, put a service role key in a public variable, or share keys in screenshots.

## Visual content workflow

- Owner-only `Edit website` opens the inline canvas. Click a section to select it, edit headings and introductions directly, and use the side panel for content and design.
- Structured editors manage projects/case studies, pages, skills, expertise, process steps, experience, articles, navigation, socials, contact details, CV, SEO, and global visual settings.
- Drag handles or arrow buttons reorder arrays. Add, duplicate, hide, and delete content. New IDs and slugs are assigned to duplicated records.
- Tiptap supports headings, lists, bold, italic, links, quotes, and alignment. Raw HTML is never rendered; rich-text JSON uses an allowlisted renderer.
- Upload JPG/PNG/WebP, PDF, or MP4 up to 20 MB. Files receive random names in a private bucket. Uploads are checked by MIME and signature. Images use a cover position field (0–100) for visual cropping/repositioning; destructive pixel cropping is not implemented.
- Set image URL to empty to remove it; set alt text alongside the image. Set CV to an uploaded PDF URL to enable its download link.
- Save stores only the draft. Optional autosave stores drafts after four seconds. Preview stays in the authenticated workspace. Undo/redo retain 40 in-session snapshots; database history survives refresh and logout.
- Publish is explicit and atomic. Unpublished articles are removed from the public snapshot. Discard copies published content back into draft. Restore copies a historical revision into draft and requires a separate publication.
- Unsaved changes trigger a leave-page warning. Concurrent editors receive a version conflict instead of overwriting each other's work.

## Content blocks

Case studies and articles support text, image, quote, workflow, gallery, video, comparison, metrics, and document blocks. Projects can have as many relevant blocks as necessary. Rich text is intended for text/quote blocks; use the **Plain text / structured block content** field for:

- Workflow: `Discover → Analyze → Architect → Design → Deliver`
- Gallery: one media URL per line; shared alt text describes the gallery
- Metrics: one `Value|Label` per line; supply verified real values only
- Comparison: before text, a line containing `---`, then after text
- Video: an uploaded MP4 or an HTTPS YouTube `/embed/` or Vimeo player URL
- Document: a media URL to a PDF

Confidential status labels a project as anonymized. The owner must actually redact names, images, attachments, and sensitive details before publishing. It does not automatically redact content.

## Architecture and security

`src/lib/schema.ts` defines the typed Zod document schema. A versioned JSONB aggregate holds pages, sections, project blocks, skills, experience, articles, and settings. This keeps publication atomic and simplifies cross-section design edits without synchronizing many entity tables. Stable IDs and array ordering define relationships and sequence.

The separate PostgreSQL tables are `profiles`, `site_documents`, `content_revisions`, `media_assets`, and `contact_messages`. Public clients can read only the published document. Owners can read drafts/history/messages. Document mutations go through owner-checked transactional RPCs using row locks and expected versions. Profiles cannot be escalated by a browser. Every server action independently verifies the owner.

Private storage uploads are owner-only. Media delivery issues short-lived signed URLs only to the owner or for references in published content. Deleting a content reference does not delete its underlying file, preserving revision recoverability. Media-library permanent deletion is intentionally not offered; remove orphaned assets manually in Supabase after confirming no retained revision needs them.

The contact route validates input and origin, uses a honeypot, and persists through a service-role-only RPC with an atomic five-minute per-email rate limit. This is basic abuse protection; for a public high-traffic launch add provider/WAF rate limiting or CAPTCHA to protect against rotated email addresses. No automated emails are sent.

Public content is rendered with Next.js App Router server routes. Selective client components handle motion, search, theme and editing. Reduced-motion preferences are respected. Semantic navigation, focus states, responsive grids, skip link, generated metadata, sitemap, robots, and an Open Graph image are included.

## Checks

```bash
npm run typecheck
npm test
npm run build
```

Unit tests verify content validation, unsafe URL rejection, contact input checks, example-content integrity, and SQL policy/function structure. These do not replace live Supabase integration tests.

For live integration checks after setup:

1. Confirm an anonymous client cannot select `id='draft'`, read messages/history, write documents, or invoke publish.
2. Confirm an authenticated non-owner cannot access the owner dashboard or mutate content.
3. Save an edited headline; refresh the dashboard and confirm it persists while `/` retains its previous headline.
4. Publish; confirm `/` now contains the new headline and unpublished articles cannot be fetched anonymously.
5. Restore a version and verify it affects only the draft until published.
6. Upload an image; confirm it cannot be fetched anonymously before publication, then publish a reference and confirm it can.
7. Send a contact message; confirm it appears in the dashboard and a repeat within five minutes is rate-limited.

A live integration test is also included and skipped unless explicitly enabled against a disposable migrated and seeded Supabase project. Set `TEST_SUPABASE_DISPOSABLE=true`, `TEST_SUPABASE_URL`, `TEST_SUPABASE_KEY`, `TEST_OWNER_EMAIL`, and `TEST_OWNER_PASSWORD` in the shell, then run `npm test`. It exercises anonymous denial, owner sign-in, draft save and persistence, conflict rejection, publish, rollback, and sign-out. It mutates the test database and restores its documents; use a separate test project. These values are intentionally not printed or committed.

Live auth, RLS, uploads, and publication require configured Supabase and have not been validated against a real project in this workspace.

## Deploy to Vercel

Import this repository into Vercel as a Next.js project. Add all environment variables to the appropriate production/preview environments; use your deployment's origin for `NEXT_PUBLIC_SITE_URL`. Run the Supabase migration and seed once, set the owner, then deploy. Add the deployment URL to Supabase Auth site/allowed redirect URLs. Use separate Supabase projects for development and production if possible. Run the live integration checks above before announcing the site.

## Maintaining your identity

Review the source-backed portfolio content and keep your CV, role dates and project descriptions current. Add only verified outcomes. The inline CMS can manage future projects and articles once Supabase is configured.

## Browser checks and visual previews

Run `npm run test:e2e` to verify desktop/mobile layouts, filtering, case study routes, CV delivery, themes and contact options. The test configuration uses the installed Brave browser on this Mac; set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to another Chromium executable, or install the standard Playwright browser with `npx playwright install chromium`. Screenshots are written to `output/portfolio-desktop.png`, `output/portfolio-mobile.png` and `output/portfolio-full.png`.

The installed Next.js and validation dependencies were updated to patched releases during the redesign; the final dependency audit reported zero known vulnerabilities.

## CI/CD for the existing Netlify site

GitHub Actions checks pull requests, portfolio branches, and main. The main workflow requests a production build only after type checking, unit tests, a production build, and browser tests pass.

Link the existing Netlify site to this GitHub repository and set its production branch to main. Create a Netlify build hook for main and save the hook URL as the GitHub Actions secret `NETLIFY_BUILD_HOOK`. Disable automatic Git builds if you want the hook to be the only production trigger. The Actions job verifies the build request was accepted. The final deploy result appears in Netlify's Deploys tab.
