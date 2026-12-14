# AgentAnycast Website

The official homepage for [AgentAnycast](https://github.com/AgentAnycast). The site explains how to connect independent agents, agree on a task and carry work across assistants.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Add Markdown pages under `docs` and register each slug in `src/docs/index.ts`. The build generates direct HTML routes, a sitemap and a searchable React documentation site under `dist`.

## Deployment

This site is automatically deployed to GitHub Pages via GitHub Actions on every push to `main`.

## Tech Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)

## License

Apache-2.0
