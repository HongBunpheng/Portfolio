# Portfolio content provenance

Updated from the user-supplied CV and old portfolio repository on 17 December 2026.

## Primary sources

- Updated CV: `/Users/zacreus/CV/HONG Bunpheng's CV.pdf` (one page, visually reviewed and text extracted).
- Public old portfolio repository: https://github.com/HongBunpheng/Portfolio (cloned read-only into a temporary directory).
- Old portfolio project definitions: `src/components/ProjectsSection.jsx`.
- Old portfolio identity, LinkedIn, and design/development practice: `src/App.js`.

## What was verified

The CV supplies the name, Business Analyst positioning, employer and role history, professional engagements, TripTrek academic project, education, languages, phone, and email. The CV groups Codingate roles under January 2026–present; the nested January–September and September–present periods are interpreted within 2026. It lists SMIS July–October 2025 and TripTrek March–June 2025.

The old repository supplies the original project screenshots, Text-Board demonstration video, repository links, LinkedIn URL, and descriptions for Flutter Product CRUD, Jai Adventure, the clothing storefront, and Text-Board. Archive projects with no confirmed year use “Portfolio archive” rather than an invented date.

The CV portrait was extracted from its original embedded JPEG without generating a new likeness. The updated CV is available at `/documents/hong-bunpheng-cv.pdf`.

## Editorial boundaries

- No achievements, years of experience, adoption figures, project budgets, client testimonials or business outcomes were invented.
- Toyota Cambodia, Hang Meas Play and SMIS covers are labeled editorial overviews, not product screenshots. Their case studies describe only the responsibilities supplied in the CV.
- The ERP page describes an ongoing practice at Codingate, not a fabricated named client project.
- Product interface screenshots are copied from the user's original repository. Original screenshots retain the interface and sample data depicted in that source.
- No invented articles are published. The writing section remains hidden until genuine articles are supplied.
- The public biography omits the residential street address and reference contacts. The downloadable CV is the original user-supplied PDF and is unchanged.

## Persistence

The real content is the local seed/fallback; it does not overwrite existing Supabase documents. An existing database remains the source of truth once configured. `npm run seed` inserts only missing documents. To adopt the new content into an existing live site, import/review it as a draft before publishing. Supabase owner editing, private uploads and message persistence still require configuration.

The unconfigured public contact form opens a mailto draft in the visitor's mail application. It never claims a message was sent or stored. Configured deployments use the existing validated contact persistence route instead.
