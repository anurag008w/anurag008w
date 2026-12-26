# Anurag Wankhede — Portfolio

Personal portfolio: hero with live GitHub numbers, a projects grid read from the GitHub API, and a contribution heatmap.

- Live: https://anurag008w.github.io/github-portfolio-template/
- Repo: https://github.com/anurag008w/github-portfolio-template
- GitHub: https://github.com/anurag008w

## What it shows

- **Hero**: name, avatar and four numbers (public repositories, projects built, commits in the last year, followers), all fetched live from the GitHub API for `anurag008w`.
- **About**: six tiles — repositories, projects built, commits in the last year, stars earned, followers, following. Live, same API.
- **Projects**: reads real repository data (description, language, stars, forks) for six of my public repos. The static list in `projects-section.tsx` is a snapshot of the same repos, so a failed fetch never turns into invented projects.
- **Contributions**: `react-github-calendar` heatmap for `anurag008w`.
- **Links**: GitHub and the two sites I have live on GitHub Pages.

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

## Credit

Built on **github-portfolio-template** by Girish Balaso Lade, MIT licensed. The
structure and visual design are the template's; the content, data and copy here
are Anurag's.
