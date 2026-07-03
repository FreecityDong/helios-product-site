# Helios Product Site

Helios 康莱德比赛产品网站。项目使用 React + Vite 构建，页面通过 hash route 拆分为独立页面，适合部署到 GitHub Pages。

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## GitHub Pages

This repository includes `.github/workflows/deploy.yml`. After pushing to the `main` branch, GitHub Actions will build the site and deploy `dist/` to GitHub Pages.

In the GitHub repository settings, enable:

```text
Settings -> Pages -> Build and deployment -> Source: GitHub Actions
```

Because the site uses hash routes such as `/#/solution`, it works on GitHub Pages without server rewrite rules.
