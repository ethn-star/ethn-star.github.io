# Changelog

## 3.0.1 (December 2026)

- Replaced the three team portraits with credited Unsplash portraits (names and roles unchanged), and the smiling man in the office photo on the About and Elements pages with architecture photos; alt text updated.
- Highlighted words in the white headings on dark panels and photos (home CTA, About testimonials, Services promo) now keep white text with a thick lime underline instead of a lime tag, so the white words no longer sit on a lime box.

## 3.0.0 (October 2026)

- Bootstrap 4.0 → 5.3.8, compiled from Sass with the original container widths, gutters and link styles.
- jQuery and every jQuery plugin removed: the scripts are vanilla JavaScript. Owl Carousel → Swiper 14 (hero, projects, clients, testimonials, services; slide counters kept), the Owl filter → a filter on the project carousel, Isotope → CSS grid with the kit filter, Magnific Popup → PhotoSwipe 5, circle-progress → SVG progress rings; the preloader that hid the page removed.
- Forms: the contact form posts to `php/send-email.php` (validation, header-injection safe, spam trap) with visible labels and in-page success and error messages; the journal search and categories filter the posts (`blog.html?q=`).
- Maps: the Google Maps API script (with a sample key) → a click-to-load OpenStreetMap embed in the same box.
- Images served as AVIF with JPG/PNG fallback, real width/height, lazy loading below the fold; new photos where the old ones showed landmark buildings presented as the studio's own projects; the hero's second slide gets its own photo and headline.
- Roboto self-hosted (no Google Fonts requests); Font Awesome 4 replaced by Lucide SVG icons and a Font Awesome 7 Brands subset (Twitter → X, Google+ removed).
- Accessibility: skip link, landmarks, one h1 per page, named icon links and buttons, a button for the menu toggle, keyboard-visible project overlays, focus rings, WCAG AA contrast (scrims behind white text on photos, darker credit link).
- SEO: unique titles and descriptions, Open Graph tags, JSON-LD, commented GA4 snippet.
- Content: fictional client wordmarks, contact details and testimonial names; every footer and button link goes to a real page; typos fixed ("fabulous", "Restorations", an impossible 29 February date); a stray stylesheet copy removed.

## 1.0 (2018)

- First release.
