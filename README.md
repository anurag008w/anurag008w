# Anurag Wankhede — Portfolio

Personal portfolio: hero with live GitHub numbers, a projects grid read from the GitHub API, and a contribution heatmap.

- Live: https://anurag008w.github.io/anurag008w/
- Repo: https://github.com/anurag008w/anurag008w
- GitHub: https://github.com/anurag008w

## What it shows

- **Hero**: name, avatar and four numbers (public repositories, projects built, commits in the last year, followers) for `anurag008w`, baked into the page at build time from the GitHub API and refreshed by the nightly rebuild.
- **About**: six tiles — repositories, projects built, commits in the last year, stars earned, followers, following. Same build-time snapshot.
- **Projects**: real repository data (description, language, stars, forks) for a handful of my public repos, read from the same snapshot. Nothing is fetched in the browser, so a failed or rate-limited API never turns into invented projects or empty cards.
- **Contributions**: `react-github-calendar` heatmap for `anurag008w`.
- **Links**: GitHub and the other site I have live on GitHub Pages.

Nothing on the page is a placeholder: no invented employer, job title, star count or download number.

## Stack

Next.js 15 (static export), React 19, TypeScript, Tailwind CSS, framer-motion, lucide-react, react-github-calendar.

## Local development

```bash
npm ci --legacy-peer-deps
npm run dev
```

## Build

```bash
npm run build
```

The static output lands in `out/`.

## Deployment

GitHub Pages, deployed by GitHub Actions on every push to `main`
(`.github/workflows/deploy.yml`). The workflow adds the `basePath` and
`assetPrefix` the project-page URL needs, and the `force-static` export that
`robots.ts` and `sitemap.ts` need under `output: "export"`.

## License

MIT. The licence text is in [LICENSE](LICENSE).
