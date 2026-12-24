# Arcade: Architecture Studio Website Template

Arcade is a multi-page website template for an architecture or interior design studio: a full-height hero slider with a slide counter, services, a filterable project carousel, milestones, client logos, an about page with testimonials and the team, a services page, a filterable portfolio with a lightbox, a journal and a contact page with a click-to-load map. Built with Bootstrap 5.3.8 and vanilla JavaScript (no jQuery).

## Pages

- `index.html`: home (hero slider, intro, services, call to action, milestones, project carousel with filter, client logos)
- `about.html`: studio intro, client testimonials slider, team, call to action
- `service.html`: photo slider, service list, six service cards, call to action
- `portfolio.html`: filterable project grid with a full-screen lightbox
- `blog.html`: journal posts with a sidebar (search, categories, recent posts, quote, Instagram strip)
- `contact.html`: contact details, contact form, map
- `element.html`: buttons, accordion, tabs, progress rings, milestones and icon boxes

## Files

```
*.html
css/            style.css and style.min.css (built from sass/), kit/ module styles
sass/           Sass sources: style.scss (entry), _bootstrap-variables.scss, _fonts.scss, theme partials, _upgrade.scss (3.0 rules), _compat.scss
js/             main.js (built to main.min.js) and kit/ modules
img/            photos (JPG/PNG + AVIF), icons, client wordmarks (SVG), favicon, og-image
fonts/          Roboto (self-hosted)
php/            send-email.php (handler for the contact form)
vendor/         Bootstrap 5.3.8 (Sass + JS), Swiper 14.3.0, PhotoSwipe 5.4.4, Font Awesome 7.3.1 Brands subset
tools/          build scripts (images, icons, version stamp); not needed on the live site
```

## Build

Install [Node.js](https://nodejs.org) 20.19 or newer, then in this folder:

```bash
npm install
npm run build      # Brands subset, sass/ -> css/style.css + style.min.css, js/main.js -> js/main.min.js, icon sprites, version stamp
npm run images     # after adding or replacing photos: AVIF copies, <picture> markup, width/height, image-set() backgrounds
npm run icons:fa   # after adding a social logo (needs Python fontTools + brotli)
```

The pages load `css/style.min.css` and `js/main.min.js`, so rebuild after changing `sass/` or `js/main.js`. The pages also work opened straight from disk; the contact form needs a PHP server.

## Customising

### Colours

The lime brand colour is `#baff00`; it fills section titles, the phone badge, active filters, hover states and the progress rings, always with dark `#222` text on it. Text links use `#0056b3`. The hero, page headers and the services call-to-action darken their photos with a scrim (`sass/_upgrade.scss`) so the white text keeps WCAG AA contrast; keep about 4.8:1 between text and its background if you change colours or photos.

### Fonts

Roboto 400, 500 and 700, the weights the theme renders, are self-hosted from Fontsource in `fonts/roboto/`; the rules are in `sass/_fonts.scss`.

### Icons

Interface icons are [Lucide](https://lucide.dev) SVGs: write `<svg class="lucide" aria-hidden="true"><use href="#i-NAME"/></svg>` with any Lucide icon name and run `npm run icons`, which writes each page's sprite with only the icons it uses. Social logos (Facebook, X, Instagram, LinkedIn, Pinterest) come from a Font Awesome 7.3.1 Brands subset; add a logo's name to `tools/fontawesome.mjs` and run `npm run icons:fa`. The service icons are the template's own PNG line drawings in `img/icon/`.

### Photos

Add a JPG or PNG to `img/`, use it in an `<img>` or an inline `background-image` (the hero slides, page headers, project cards and portfolio tiles use inline backgrounds), then run `npm run images`: it writes the AVIF copy, the `<picture>` or `image-set()` markup and `width`/`height`. If a browser cannot load an AVIF, `js/kit/avif-fallback.js` switches that image to its JPEG.

### Sliders, filters and lightbox

The hero, project, client, testimonial and service sliders are Swiper 14 through `js/kit/sliders.js`; their options are in `js/main.js` (`initHeroSlider`, `initProjects`, …). Autoplay pauses on hover and while keyboard focus is inside a slider, and stops with reduced motion. The project carousel filter uses `data-filter=".class"` on its buttons and the same class on each `.single-project`. The portfolio grid is a CSS grid (`.grid-wide` = 2×2 tiles, `.grid-long` = 2×1); its filter is `js/kit/filter.js` and every tile opens in the PhotoSwipe lightbox.

### Forms

The contact form posts with JavaScript to `php/send-email.php` and shows the answer in the page. At the top of that file set `to` (your address) and `from` (an address on your own domain). The field names (`name`, `email`, `message`) must match the `fields` list in the same file; `cl_hp_url` is a hidden spam trap. Static hosts cannot run PHP; use a PHP host or point the form `action` at a form service. The journal search and the category links open `blog.html?q=word`, which shows only the posts that mention the word (`initBlogSearch` in `js/main.js`).

### Map

The contact map loads only when the visitor clicks "Show map" (no API key, no requests before that). Change the address, the OpenStreetMap link in `data-map-src` and the "Open in maps" link.

### SEO and analytics

Every page has its own title and description, Open Graph and Twitter tags; the home and contact pages have `ProfessionalService` JSON-LD with relative URLs (replace the demo name, email and phone). Add `<link rel="canonical">` and `og:url` once the site has its address. Analytics: a commented Google Analytics 4 snippet sits in each page's `<head>`; replace `G-XXXXXXXXXX` with your measurement ID, uncomment it, and ask for consent where your visitors' laws require it.

### Demo content

Names, captions, client wordmarks, the address, phone number and email address are placeholders (example.com, 555 number). Replace them with your own.

## Accessibility

Skip link and `<main>` landmark, one `<h1>` per page, named icon links and buttons, a keyboard-usable menu, filters, accordion, tabs and lightbox, labelled form fields with in-page error and success messages, focus rings and reduced-motion support.

## Browser support

Current Chrome, Edge, Firefox and Safari (15.6 and newer).

## Credits

- [Bootstrap](https://getbootstrap.com) 5.3.8: MIT (`vendor/bootstrap/5.3.8/LICENSE`)
- [Swiper](https://swiperjs.com) 14.3.0: MIT (`vendor/swiper/14.3.0/LICENSE`)
- [PhotoSwipe](https://photoswipe.com) 5.4.4: MIT (`vendor/photoswipe/5.4.4/LICENSE`)
- [Lucide](https://lucide.dev) icons 1.49.0: ISC
- [Font Awesome Free](https://fontawesome.com) 7.3.1 Brands (subset): icons CC BY 4.0, font SIL OFL 1.1, code MIT (`vendor/fontawesome/7.3.1/LICENSE.txt`)
- [Roboto](https://fonts.google.com/specimen/Roboto) via [Fontsource](https://fontsource.org): SIL OFL 1.1 (`fonts/roboto/LICENSE`)
- Slider, filter, gallery, map, form and AVIF-fallback modules and the mail handler: Colorlib upgrade kit, part of this template
- Photos from [Unsplash](https://unsplash.com) (Unsplash License):
  - `img/bg.jpg`: Anders Jildén, https://unsplash.com/photos/Sc5RKXLBjGg
  - `img/header-bg.jpg`: Anders Jildén, https://unsplash.com/photos/Sc5RKXLBjGg
  - `img/blog/recent-post/1.jpg`: Anders Jildén, https://unsplash.com/photos/Sc5RKXLBjGg
  - `img/header-bg-1.jpg`: Mike Hindle, https://unsplash.com/photos/EjzXNxtipVU
  - `img/blog/instagram/3.jpg`: Mike Hindle, https://unsplash.com/photos/EjzXNxtipVU
  - `img/cta-img.jpg`: Anthony Esau, https://unsplash.com/photos/N2zk9yXjmLA
  - `img/blog/recent-post/3.jpg`: Anthony Esau, https://unsplash.com/photos/N2zk9yXjmLA
  - `img/portfolio/1.jpg`: Paul Menz, https://unsplash.com/photos/DqV7R-iU4-I
  - `img/blog/3.jpg`: Avi Werde, https://unsplash.com/photos/PkhVkrmFVWM
  - `img/portfolio/5.jpg`: Augustine Wong, https://unsplash.com/photos/Rd-dd7Efxdc
  - `img/projects/4.jpg`: Andre Morales Kalamar, https://unsplash.com/photos/fpsUex--kes
  - `img/blog/recent-post/2.jpg`: H&CO, https://unsplash.com/photos/tuNGv69BFmM
  - `img/bg-2.jpg`: Mike Hindle, https://unsplash.com/photos/EjzXNxtipVU
  - `img/about.jpg`: Marina Reizberg, https://unsplash.com/photos/Yzqq5YssljQ
  - `img/element.jpg`: Patrick Robert Doyle, https://unsplash.com/photos/_8bM_EqmFgM
  - `img/team/1.jpg`: Arun Prakash, https://unsplash.com/photos/Doiqre3A0M0
  - `img/team/2.jpg`: Brooke Balentine, https://unsplash.com/photos/xSEFkIAopxA
  - `img/team/3.jpg`: sammy swae, https://unsplash.com/photos/i_DO6hciNmk

## Licence

Arcade (free edition) is a free template by [Colorlib](https://colorlib.com). Keep the visible Colorlib credit link; [`LICENSE.md`](LICENSE.md) has the full terms. To remove the credit, buy a licence: https://colorlib.com/wp/template/arcade/. Third-party libraries, fonts, icons and photos keep their own licences.

