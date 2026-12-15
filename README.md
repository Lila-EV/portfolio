# Lila's portfolio

React + Vite. Underwater theme with poppable bubbles.

Full instructions: [site-maintenance.md](site-maintenance.md).

## Run it

    nvm use        # needs Node 20.19+ (see .nvmrc)
    npm install
    npm run dev

`npm run build` writes the finished site to `dist/`.

## Change the content

- **Projects:** `src/data/projects.js`. Add as many as you like; the homepage shows the first 6 marked `featured`.
- **Name, portrait, bio, skills, links, footer email:** `src/data/site.js`.
- **Your images:** drop them in `public/projects/` and write the path as `projects/my-file.jpg`.
  The current ones are random stock photos from picsum.photos.
- **Portrait:** change `portrait` in `src/data/site.js`.
- **Colours:** the variables at the top of `src/index.css`.
