# Site Maintenance

How to update and look after your portfolio. All file paths start from the `portfolio` folder.

## Contents

- **Basics:** [Running the site](#running-the-site) · [Where everything lives](#where-everything-lives)
- **Pages:** [Header and footer](#header-and-footer) · [Home](#home-page) · [All Work](#all-work-page) · [Project pages](#project-pages) · [About](#about-page) · [Not Found](#not-found-page)
- **Actions:** [Change a description](#change-a-project-description) · [Add a project page](#add-a-project-page) · [Remove, reorder or feature](#remove-reorder-or-feature-a-project) · [Your own pictures](#add-or-change-your-own-pictures) · [Online images](#display-images-hosted-online) · [YouTube films](#add-a-youtube-film) · [Text, links and email](#edit-text-links-and-email) · [Colours, fonts and bubbles](#change-colours-fonts-and-bubbles)
- **Upkeep:** [Check your changes](#check-your-changes) · [Back up](#back-up-your-work) · [Update packages](#update-packages) · [Troubleshooting](#troubleshooting)

---

## Running the site

In the terminal:

```bash
cd ~/code/Lila-EV/portfolio
nvm use        # switches to the Node version this project needs
npm install    # first time only, or after packages change
npm run dev
```

Open the address it prints (usually http://localhost:5173). The page updates by itself when you save a file. To stop the server, press `Ctrl + C`.

## Where everything lives

| I want to change… | File |
|---|---|
| Projects (titles, text, pictures, films, links) | `src/data/projects.js` |
| Your name, portrait, bio, skills, contact links, email | `src/data/site.js` |
| Your own image files | `public/projects/` |
| Colours, spacing, general styling | `src/index.css` |
| Bubbles | `src/components/Bubbles.jsx` and `Bubbles.css` |
| Headings and button wording on a page | `src/pages/` |
| Browser tab title and search description | `index.html` |
| Starfish icon | `public/favicon.svg` |

Most updates only need the two files in `src/data/`.

---

## Header and footer

These appear on every page.

| Part | Where to change it |
|---|---|
| Name beside the starfish | `name` in `site.js` |
| Line under the name | `tagline` in `site.js` |
| Starfish | `public/favicon.svg` (also the browser tab icon) |
| Nav buttons (Home, Projects, About) | `src/components/Header.jsx` |
| "Website by …" | `footerName` in `site.js` |
| Footer email | `email` in `site.js` |

The browser tab title is separate. If you change your name or tagline, also edit `<title>` in `index.html`.

## Home page

| Part | Where to change it |
|---|---|
| "Hi, I'm …" | `name` in `site.js` |
| Large purple line | `heroLine` in `site.js` |
| Small paragraph | `heroText` in `site.js` |
| Circle picture | `portrait` in `site.js` |
| "Explore My Work", "Featured Projects" and its subtitle | `src/pages/Home.jsx` |
| Which projects show | `featured` and order in `projects.js` |

## All Work page

Shows every project in the order they appear in `projects.js`, with filter buttons:

- **Creative** shows projects with `type: 'art'`
- **Web Apps** shows projects with `type: 'web'`

The heading, subtitle and button labels are in `src/pages/AllWork.jsx`.

## Project pages

You don't create a file for each project. One template, `src/pages/ProjectPage.jsx`, builds every page from the entry in `projects.js`. From top to bottom:

| On the page | Field |
|---|---|
| Heading | `title` |
| "Creative" or "Web App" | `type` |
| Video, or the large picture if there is no video | `youtube`, otherwise `thumbnail` |
| Paragraphs | `description` |
| Small round tags | `tools` |
| Buttons | `links` |
| Extra pictures | `gallery` |
| Previous and next | Automatic, from the order of the list |

The address of each page ends in `/#/projects/` followed by the project's `slug`.

## About page

| Part | Where to change it |
|---|---|
| Portrait | `portrait` in `site.js` (same picture as the home page) |
| Bio paragraphs | `bio` in `site.js` |
| Skills & Tools | `skills` in `site.js` |
| "Let's connect" buttons | `links` in `site.js` |
| Headings | `src/pages/About.jsx` |

## Not Found page

The "Lost at sea" page appears for any address that doesn't exist. Edit its wording in `src/pages/NotFound.jsx`.

---

## Change a project description

Your projects are currently written like this:

```js
placeholder('coral-reef', 'Coral Reef', 'art', 'An illustrated world beneath the waves.'),
```

`placeholder(...)` is a shortcut that fills in dummy text and stock photos. To write your own, **replace that whole line** with a full entry:

```js
{
  slug: 'coral-reef',
  title: 'Coral Reef',
  type: 'art',
  featured: true,
  summary: 'An illustrated world beneath the waves.',
  description: [
    'First paragraph: the idea behind the project.',
    'Second paragraph: your process and what you learned.',
  ],
  tools: ['Procreate', 'After Effects'],
  thumbnail: 'projects/coral-reef-cover.jpg',
  gallery: ['projects/coral-reef-1.jpg', 'projects/coral-reef-2.jpg'],
  links: [],
},
```

The two picture paths only work once those files are in `public/projects/` (see [Your own pictures](#add-or-change-your-own-pictures)).

| Field | What it is | Rules |
|---|---|---|
| `slug` | The page's address | Lowercase, hyphens instead of spaces, no two the same |
| `title` | Name on the card and page | Text in quotes |
| `type` | Kind of work | `'art'` or `'web'` only |
| `featured` | Can it show on the home page? | `true` or `false`, no quotes |
| `summary` | One-line description | Kept for your reference; a full entry's page shows `description` |
| `description` | Paragraphs on the page | A list `[ ]`, one string per paragraph |
| `tools` | Tags | A list of names |
| `thumbnail` | Card picture and large page picture | A local path or web address |
| `gallery` | Extra pictures | A list, can be empty `[]`. Don't repeat a picture |
| `links` | Buttons | A list of `{ label: '…', href: '…' }`, can be empty `[]` |
| `youtube` | Optional film | The video ID only |

For a web app, `links` could be:

```js
links: [
  { label: 'Live site', href: 'https://example.com' },
  { label: 'View code', href: 'https://github.com/Lila-EV' },
],
```

**Apostrophes:** `'Lila's film'` breaks the code. Use double quotes around text with an apostrophe: `"Lila's film"`.

## Add a project page

1. Open `src/data/projects.js`.
2. Find `export const projects = [`.
3. Add a new entry inside the `[ ]`, where you want it to appear. End it with a comma.

```js
{
  slug: 'sea-turtle',
  title: 'Sea Turtle',
  type: 'art',
  featured: true,
  summary: 'A film about a long swim home.',
  description: ['What the film is about.', 'How I made it.'],
  tools: ['Procreate'],
  thumbnail: 'projects/sea-turtle-cover.jpg',
  gallery: [],
  links: [],
},
```

4. Save. The page, its card and the previous/next buttons appear automatically.

All of `slug`, `title`, `type`, `description`, `tools`, `thumbnail`, `gallery` and `links` must be there. Leaving out `description`, `tools`, `gallery` or `links` makes the project page go blank.

## Remove, reorder or feature a project

- **Remove:** delete its whole entry, including the comma.
- **Reorder:** move the whole entry up or down. The top one shows first.
- **Feature:** the home page shows the **first 6** entries marked `featured: true`. To promote a project, move it higher or set another to `false`.

A `placeholder()` line is featured unless you add `false` as a fifth value:

```js
placeholder('pearl', 'Pearl', 'art', 'A series of colour studies.', false),
```

## Add or change your own pictures

1. Copy the file into `public/projects/`.
2. Name it simply: lowercase, no spaces, for example `sea-turtle-cover.jpg`.
3. Write the path **without** `public` and **without** a leading slash:

```js
thumbnail: 'projects/sea-turtle-cover.jpg',
gallery: ['projects/sea-turtle-1.jpg', 'projects/sea-turtle-2.png'],
```

For your portrait, in `site.js`:

```js
portrait: 'projects/me.jpg',
```

| Picture | Suggested size |
|---|---|
| Cover (`thumbnail`) | 1600 × 900 |
| Gallery | 1600 × 1000 |
| Portrait | 600 × 600 |

- Pictures are cropped to fit, so keep the important part near the middle.
- Aim for under about 500 KB each. On a Mac you can shrink one in Preview with **Tools → Adjust Size**.
- Use `.jpg`, `.png`, `.gif` or `.webp`. iPhone `.heic` files don't show in most browsers, so export them as JPEG.
- Capital letters must match exactly. `Turtle.JPG` and `turtle.jpg` may both work on your Mac but fail once the site is online.

## Display images hosted online

You can use a picture that lives elsewhere on the web. Paste its full address where a local path would go:

```js
thumbnail: 'https://example.com/images/sea-turtle.jpg',
gallery: [
  'https://example.com/images/sketch-1.png',
  'projects/sketch-2.jpg', // mixing online and local is fine
],
```

It works the same way for `portrait` in `site.js`.

**Get the address of the image, not of the page it's on:**

1. Right-click (or two-finger click) the picture.
2. Choose **Copy Image Address** (in Firefox it's **Copy Image Link**).
3. Paste it into a new browser tab. You should see only the picture.

**Things to know**

- Use addresses that start with `https://`. Plain `http://` images may be blocked on a secure site.
- Some sites block their images from appearing elsewhere. Google Drive, Instagram and similar sharing links often fail or stop working later.
- If the owner moves or deletes the file, it disappears from your site. For important work, keeping a copy in `public/projects/` is safer.
- Only use pictures you made or have permission to show.

## Add a YouTube film

Find the video ID, the 11-character code in the link:

| Link | ID |
|---|---|
| `https://www.youtube.com/watch?v=izGwDsrQ1eQ&list=…` | `izGwDsrQ1eQ` |
| `https://youtu.be/izGwDsrQ1eQ?si=…` | `izGwDsrQ1eQ` |

In a full entry, add a line **inside** the braces:

```js
youtube: 'izGwDsrQ1eQ',
```

For a `placeholder()` project, wrap it like this:

```js
{ ...placeholder('moonjelly', 'Moonjelly', 'art', 'A short looping animation about drifting.'), youtube: 'izGwDsrQ1eQ' },
```

The video replaces the large picture on the project page. The card still uses `thumbnail`. To show the YouTube preview on the card too:

```js
thumbnail: 'https://i.ytimg.com/vi/izGwDsrQ1eQ/hqdefault.jpg',
```

On a `placeholder()` project, put that inside the braces next to `youtube`. If a video won't play, check that embedding is allowed in its YouTube settings.

## Edit text, links and email

Open `src/data/site.js`. Change only the text between the quotes.

- **Email appears twice.** Change both `email: '…'` (footer) and the `Email` entry in `links` (`mailto:…`).
- **Add a skill:** add `'New Skill',` to `skills`.
- **Add a contact button:** add a line to `links`:

```js
{ label: 'Instagram', href: 'https://instagram.com/your-name' },
```

- **Add a bio paragraph:** add another quoted string to `bio`, followed by a comma.

## Change colours, fonts and bubbles

**Colours** are at the top of `src/index.css`:

| Name | Used for |
|---|---|
| `--navy` | Headings and button text |
| `--ink` | Body text |
| `--muted` | Small text |
| `--lavender` | Large purple lines |
| `--aqua`, `--sky`, `--lilac` | Background, top to bottom |
| `--lilac` | Also the hover colour |
| `--lilac-text` | Hovered links |
| `--blue` | Blue buttons |

Panel colour is the `background` line under `.panel`. Light rays are under `body::before`.

**Font:** the site uses Poppins. To change it, install another from [Fontsource](https://fontsource.org) (for example `npm install @fontsource/nunito`), change the three import lines in `src/main.jsx`, then change `font-family` in `src/index.css`.

**Bubbles**, in `src/components/Bubbles.jsx`:

- How often: `const INTERVAL = 10` (seconds between bubbles).
- How many: `window.innerWidth < 600 ? 4 : 5` (phones : larger screens).
- Size: `size: random(18, 62)` (smallest, largest, in pixels).

---

## Check your changes

Before you call an update finished:

```bash
npm run lint     # looks for code mistakes
npm run build    # makes sure the site can be built
```

Then click through the pages you changed, and narrow the browser window to check the phone layout.

## Back up your work

The folder isn't tracked by git yet. Set it up once:

```bash
git init
git add .
git commit -m "First version of my portfolio"
```

After each update:

```bash
git add .
git commit -m "Describe what changed"
```

This keeps a history on your Mac. It isn't an off-computer backup until you push it to a service such as GitHub. Publishing the site online isn't set up yet.

## Update packages

Every few months:

```bash
npm outdated     # lists newer versions
npm update       # installs safe updates
npm run build    # confirm nothing broke
```

Commit first, so you can go back. Big version jumps (for example React 19 to 20) may need code changes, so do those one at a time.

## Troubleshooting

A red error screen names the file and line. Start there, and check the line above too.

| Problem | Likely cause and fix |
|---|---|
| ``Expected `,` or `]` `` | A missing comma, or a field outside the braces. `youtube: '…'` must be inside `{ }` |
| `Unterminated string` | A missing quote, or an apostrophe inside single quotes |
| Blank white page | Open the browser console (`Cmd + Option + J` in Chrome, `Cmd + Option + C` in Safari) and read the first error. Often a missing `description`, `tools`, `gallery` or `links` |
| Picture doesn't show | Check spelling and capitals. Local paths start with `projects/`. Online addresses must open just the picture |
| "Lost at sea" for a project | The address doesn't match any `slug` |
| Project missing from home page | It's not `featured: true`, or six others come before it |
| Video preview is a grey box | The ID is wrong. Use the ID only, not the full link |
| `npm run dev` fails with "binding" or Node errors | Run `nvm use`, then `npm install` |
| Port already in use | Another server is running. Stop it with `Ctrl + C`, or use the new address printed |

To undo an unsaved mistake, press `Cmd + Z`. To go back to your last commit for one file:

```bash
git restore src/data/projects.js
```

This discards every change to that file since the commit.
