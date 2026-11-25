# brimsites.com

The website of Brimsites, the managed hosting for Brim.js, built with Brim.js (the public npm package `@brimsites/brimjs`,
^1.0.1). Facts on the site come from the platform (brim-platform `api/src/brimjs/plans.ts`, the legal
pages and the CLI); keep plans and prices in `src/data/plans.ts` and the table in `src/pages/pricing.astro` in step
with it. The plans the platform calls `starter` and `pro` are sold as Personal and Growth.

Brim.js docs: https://brimjs.com/docs, or the repository https://github.com/Brimsites-com/brimjs (`README.md`, `docs/`).
Never rename or reuse a `nodeId`. Site facts (email, dashboard, GitHub) are site settings in `src/site-settings.ts`.
To deploy, follow `node_modules/@brimsites/brimjs/skills/brim-hosting/SKILL.md`; a deploy never carries `.brim/data.db`.
