# Sheelendra | Scripts

I study robotics in New Delhi. My portfolio covers the navigation software I worked on at Addverb, the six-joint arm I built at INMAS, and projects like [Rovexa](https://github.com/sheelscripts/my_robot), a warehouse robot that can find a new route when it loses its place on the map.

![Desktop homepage with the interactive robotic arm above the Experience and Projects sections](screenshots/desktop.jpg)

## On mobile

| Home | Projects | Experience |
| :---: | :---: | :---: |
| ![Mobile homepage with the portrait arm](screenshots/mobile.jpg) | ![Rovexa on the Projects page in light mode](screenshots/projects.jpg) | ![Addverb internship on the Experience page](screenshots/experience.jpg) |

## Run it locally

Open `index.html` in a browser. The site uses plain HTML, CSS and JavaScript, so there's nothing to install or build.

To preview it over HTTP, run this command from the repository root with Python 3 installed.

```sh
python3 -m http.server 8173 --bind 127.0.0.1
```

Open [localhost:8173](http://127.0.0.1:8173/). Press Ctrl+C in the terminal to stop the server.

## How the arm moves

Click the arm on the homepage or focus it and press Enter. I traced the moving parts of the drawing as SVG paths. The wrist sits inside the elbow group, so turning the elbow carries the wrist and gripper with it.

At 740 pixels and below, the page switches to a portrait drawing. Each drawing has its own pivot points in [arm.js](arm.js).

## Updating the site

Each page has its own HTML file. If you change the navigation, update the header in all four files. Shared styles live in [style.css](style.css). The [design guide](DESIGN.md) covers spacing, image sizes and checks to run before publishing.

The production URLs use `https://sheelscript.dev/`. When deploying, keep the HTML files at the site root alongside the styles, scripts, icons, `assets/`, `robots.txt` and `sitemap.xml`. The `screenshots/` folder supplies the images in this README.
