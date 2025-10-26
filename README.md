
# Fabeer Ahmed Malik — Portfolio (Vite + React)

This is a minimal Vite + React project containing your portfolio component.

## How to run locally

1. Install dependencies
```bash
npm install
```

2. Start dev server
```bash
npm run dev
```

3. Build for production
```bash
npm run build
npm run preview
```

## Deploying to Vercel (recommended, quick)
1. Create a free account on https://vercel.com
2. Click **New Project** → Import from GitHub and connect this repository.
3. Vercel will auto-detect a Vite project. Set build command `npm run build` and output directory `dist`.
4. Deploy — your site will get a public URL like `https://fabeer-portfolio-username.vercel.app`.

## Deploying to GitHub Pages
1. Push this repository to GitHub.
2. In the repository settings → Pages, set the source to the `gh-pages` branch or `gh-pages` folder created by a deployment action.
3. You can use `gh-pages` npm package or GitHub Actions to publish `dist/`.

## Notes
- Replace the placeholder images in `/public/images/` and add your real `Fabeer_Ahmed_Malik_CV.pdf` to `/public/`.
- If you want a custom domain (e.g. `fabeer.dev`), configure it in Vercel/Netlify or via GitHub Pages and add DNS records at your domain provider.
