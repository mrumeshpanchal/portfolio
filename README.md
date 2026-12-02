# Umesh Panchal - Portfolio

Static site (HTML + Tailwind CSS v3). Works on GitHub Pages with no build step.

## Folder structure
```
portfolio/
  index.html, 404.html, robots.txt, sitemap.xml   <- generated, upload these
  assets/
    css/style.css        <- compiled Tailwind (generated)
    js/main.js           <- menu, share, lightbox, contact form
    fonts/               <- self-hosted Bricolage Grotesque + Figtree
    vendor/glightbox/    <- screenshot gallery
    img/                 <- YOUR images (see assets/img/README.txt)
  scripts/build.mjs      <- all content (projects, services, reviews, FAQ, SEO)
  src/input.css, tailwind.config.js
```

## Edit content
1. Open `scripts/build.mjs`, change the data at the top (projects, reviews, FAQ, links).
2. Run `npm install` once, then `npm run build`.
3. Commit and push. GitHub Pages serves the result.

## Add a new project
Add one object to `projects` in `scripts/build.mjs`, put its images in `assets/img/<folder>/`, run `npm run build`.

## After you publish
- Add the site in Google Search Console and submit `sitemap.xml`.
- Test the share preview at https://www.linkedin.com/post-inspector/
- Check speed at https://pagespeed.web.dev/
