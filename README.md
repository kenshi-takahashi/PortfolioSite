# Portfolio

Personal portfolio site of Zakhar Velikiy, .NET developer. Static HTML, CSS and JavaScript, no build step.

## Sections

- Hero with animated preloader and particle background
- About, skills, experience
- Pet projects: ShopMate, OnlineShop, LibraryAPI
- Education and certificate
- Contact

## Run locally

Open `index.html` in a browser or serve the folder:

```bash
npx serve .
```

## Structure

```
index.html              page markup and content
css/style.css           styles, animations and responsive layout
js/main.js              GSAP setup, Lenis smooth scroll, navigation, scroll progress
js/loader.js            preloader and hero intro animation
js/cursor.js            custom cursor and magnetic buttons
js/hero-canvas.js       particle background on canvas
js/scroll-effects.js    scroll-triggered animations and hero pointer parallax
assets/                 portrait and favicon
vendor/                 GSAP, ScrollTrigger, SplitText, Lenis
```

## Libraries

- [GSAP](https://gsap.com/) with ScrollTrigger and SplitText
- [Lenis](https://github.com/darkroomengineering/lenis)

Both are included locally in `vendor/`. Fonts are loaded from Google Fonts.
