# Project captures

Each slug has a 1440 × 900 desktop hero, a 1440px-wide extended desktop capture and a 390 × 844 mobile hero in WebP. The source sites and consent flags live in src/data/projects.ts. Priya Couture's extended view ends after the collection grid.

The publication flag controls the production website only. These captures of the publicly accessible project sites are visible in the public GitHub repository. The /images/projects/[slug]/[file] route generates only the allowed images. Do not duplicate pending files in public, where direct requests bypass approval.

Development and Vercel preview builds display all featured entries. For a private non-Vercel preview set PROJECT_PREVIEW=1 at build time only. Leave it unset for production. After consent, set publicationApproved to true on that record and rebuild. Rebuild and clear any deployment image caches if consent changes.

To add a project, supply desktop.webp, desktop-scroll.webp and mobile.webp under a new slug here and add the project data. Capture the real site after its animations and images settle. Avoid contact information and overlays.
