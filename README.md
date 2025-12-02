# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Running the dev server in Docker

```bash
docker compose -f docker-compose.dev.yml up --build
```

The Vite dev server listens on http://localhost:5173 with hot-module reload. Source files are mounted from your host, so edits trigger rebuilds automatically. Stop the stack with `Ctrl+C` and clean up with `docker compose -f docker-compose.dev.yml down`.

## Developer Commit Share

Commit counts come from `git shortlog -s -n` (current `dev` branch).

```mermaid
pie showData
  title Commit ratio by author
  "SumoodAmeen – 45 commits" : 45
  "g0dmax55 – 31 commits" : 31
  "axinordev – 14 commits" : 14
  "Sivanim20 – 7 commits" : 7
```

