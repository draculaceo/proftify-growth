# PROFTIFY

Multilingual (EN / FR / AR with RTL) website for an AI-powered business growth consultancy.
Vite + React 19 + Tailwind 4 + wouter. Fully static: the enquiry form hands off to WhatsApp, so no backend is needed.

## Develop
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
1. Create a repo and push this folder to `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` builds and publishes to `https://<user>.github.io/<repo>/`.

Custom domain / user site (`<user>.github.io`): set `BASE_PATH: /` in `.github/workflows/deploy.yml`.
