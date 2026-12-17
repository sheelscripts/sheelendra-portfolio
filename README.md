# Sheelendra | Scripts

I study robotics in New Delhi. My portfolio covers the navigation software I worked on at Addverb, the six-joint arm I built at INMAS, and projects like [Rovexa](https://github.com/sheelscripts/my_robot), a warehouse robot that can find a new route when it loses its place on the map.

![Desktop homepage with the interactive robotic arm above the Experience and Projects sections](docs/screenshots/desktop.jpg)

## On mobile

| Home | Projects | Experience |
| :---: | :---: | :---: |
| ![Mobile homepage with the portrait arm](docs/screenshots/mobile.jpg) | ![Rovexa on the Projects page in light mode](docs/screenshots/projects.jpg) | ![Addverb internship on the Experience page](docs/screenshots/experience.jpg) |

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

The header links to `/`, `/experience`, `/projects` and `/about`. Vercel reads the clean URL settings in `vercel.json`. On other hosts, map those paths to their corresponding HTML files and redirect the old URLs. Use `serve.py` only for local previews.

Serve the four HTML files, `robots.txt`, `sitemap.xml` and the entire `assets/` directory from the site root. The production URLs use `https://sheelscript.dev/`. Keep `docs/screenshots/` in the repository so GitHub can display the previews above.
