# Sasikanth Balachandran | Enterprise Integration & AI Solution Architect

A React and Vite portfolio featuring architecture case studies, professional experience, credentials and contact information.

## Local development

Use Node.js 22 to match the GitHub Pages workflow.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview -- --base /professional-portfolio/
```

The build writes complete HTML documents, compiled assets, a sitemap and a robots file to `dist/`. Open the preview URL printed by Vite and use trailing slashes for detail pages.

## Update content

- Profile and contact links are in `src/data/profile.js`.
- Case studies and architecture visuals are in `src/data/projects.js` and `src/data/diagrams.js`. Add a project and diagram with the same unique slug to generate its page.
- Experience, expertise and credentials have dedicated files under `src/data/`.
- Approved insights can be added to `src/data/insights.js`. The homepage section and article routes appear when it contains published entries.
- Replace `public/Sasikanth_Balachandran_Resume.pdf` when a new public résumé is approved.
- To regenerate portrait sizes and the social card, run `python scripts/prepare-images.py` with Pillow and Segoe UI installed.

See [Portfolio implementation report](PORTFOLIO_IMPLEMENTATION.md) for the design system, validation and content review notes.

## GitHub Pages

Keep **GitHub Actions** selected as the source under **Settings → Pages**. The existing workflow packages `dist/` on pushes to `main` and when run manually. Preview the build and review the public content before merging the changes or running deployment.

If the published URL changes, update `siteUrl` in `src/routes.js` so canonical URLs, the sitemap and the social metadata use the new address.

[Professional portfolio](https://sasikanthbalachandran.github.io/professional-portfolio/)
