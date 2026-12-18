# Sheelendra | Scripts

I study robotics in New Delhi. My portfolio covers the navigation software I worked on at ADDVERB, the six-joint arm I built at INMAS, and projects like [Rovexa](https://github.com/sheelscripts/rovexa), a warehouse robot that can find a new route when it loses its place on the map.

![Desktop homepage with the interactive robotic arm above the Experience and Projects sections](docs/screenshots/desktop.jpg)

The site runs at [sheelscript.dev](https://sheelscript.dev/). It uses a 960px desktop layout and 90% width on mobile. All four page headings share the same responsive size.

## On mobile

| Home | Projects | Experience |
| :---: | :---: | :---: |
| ![Mobile homepage with the portrait arm](docs/screenshots/mobile.jpg) | ![Rovexa on the Projects page](docs/screenshots/projects.jpg) | ![ADDVERB internship on the Experience page](docs/screenshots/experience.jpg) |

## Run it locally

Open `index.html` in a browser. The site uses plain HTML, CSS and JavaScript, so there's nothing to install or build.

To preview it over HTTP, run this command from the repository root with Python 3 installed.

```sh
python3 serve.py
```

Open [localhost:8180](http://127.0.0.1:8180/). Press Ctrl+C in the terminal to stop the server.

## How the arm moves

Click the arm on the homepage or focus it and press Enter. I traced the moving parts of the drawing as SVG paths. The wrist sits inside the elbow group, so turning the elbow carries the wrist and gripper with it.

At 740 pixels and below, the page switches to a portrait drawing. Each drawing has its own pivot points in [arm.js](assets/js/arm.js).

## Interactions and résumé

The homepage introduces the name, the robotics subtitle and the opening paragraph, then reveals the sheelscripts sentence and social icons. Photos reveal once as they enter view. Keyboard focus and reduced-motion preferences are supported.

Links and buttons play a quiet, generated click after user input. The arm, photos, social links and theme switch have small variations in tone. The site uses the browser and system sound settings.

The résumé icon opens [/cv](https://sheelscript.dev/cv) in a new tab. Visitors can read the PDF and download it as `sheelendra_cv.pdf`. Replace [the PDF](assets/documents/sheelendra_cv.pdf) when updating the résumé. Email, GitHub, LinkedIn and X are linked from the homepage.

The handle appears as **sheelscripts**, without an @ prefix. The handle, social icons and résumé icon use the orange accent in both themes.

The theme starts dark on a first visit and saves the visitor’s choice across pages and visits.

## Projects

| Project | Date |
| --- | --- |
| Rovexa | November 2026 |
| Cureva | June 2026 |
| Aeronyx | March 2026 |
| STM32 Controller Board | January 2026 |
| ACM Chapter Website | November 2025 |

These are the project dates confirmed by the owner. The ACM entry covers the chapter website and automated releases.

## Updating the site

Each page has its own HTML file. If you change the navigation, update the header in all four files. Shared styles live in [style.css](assets/css/style.css). The [design guide](docs/DESIGN.md) covers spacing, image sizes and checks to run before publishing.

## Repository layout

```text
├── index.html
├── projects.html
├── experience.html
├── about.html
├── assets/
│   ├── css/
│   ├── js/
│   ├── icons/
│   ├── documents/
│   └── images/
│       ├── home/
│       ├── projects/
│       ├── experience/
│       └── about/
├── docs/
│   ├── DESIGN.md
│   ├── PRODUCT.md
│   └── screenshots/
├── README.md
├── serve.py
├── vercel.json
├── robots.txt
└── sitemap.xml
```

## Deploy

The header links to `/`, `/experience`, `/projects` and `/about`. Vercel reads the clean URL settings and /cv PDF rewrite in `vercel.json`. On other hosts, map those paths to their corresponding HTML files and redirect the old URLs. Serve /cv as assets/documents/sheelendra_cv.pdf with application/pdf content type and an inline Content-Disposition filename of sheelendra_cv.pdf. Use `serve.py` only for local previews.

Serve the four HTML files, `robots.txt`, `sitemap.xml` and the entire `assets/` directory from the site root. The production URLs use `https://sheelscript.dev/`. Keep `docs/screenshots/` in the repository so GitHub can display the previews above.
