/* =================================
------------------------------------
	Arcade - Architecture
	Version: 3.0.0
 ------------------------------------
 ====================================*/
// Vanilla JavaScript on the kit modules (js/kit/): sliders.js (Swiper 14), gallery.js (PhotoSwipe 5),
// filter.js, map.js and form.js. One init function per feature; each returns early when its markup
// is not on the page.

(function () {
	'use strict';

	var Kit = window.Kit || {};
	var arrowPrev = '<svg class="lucide" aria-hidden="true"><use href="#i-arrow-left"/></svg> PREV';
	var arrowNext = 'NEXT<svg class="lucide" aria-hidden="true"><use href="#i-arrow-right"/></svg>';

	/* Footer year */
	function initYear() {
		var year = String(new Date().getFullYear());
		document.querySelectorAll('[data-year]').forEach(function (el) {
			el.textContent = year;
		});
	}

	/* Mobile navigation: the toggler shows the menu below 768 px (it slid open in 1.0) */
	function initNav() {
		var toggle = document.querySelector('.nav-switch');
		var menu = document.querySelector('.nav-menu');
		if (!toggle || !menu) return;

		function setOpen(open) {
			menu.classList.toggle('is-open', open);
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		}

		toggle.addEventListener('click', function () {
			setOpen(!menu.classList.contains('is-open'));
		});
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && menu.classList.contains('is-open')) {
				setOpen(false);
				toggle.focus();
			}
		});
		document.addEventListener('click', function (e) {
			if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
		});
	}

	/* "01 / 02" slide counters next to the hero and testimonial sliders */
	function bindCounter(slider, holder, sep) {
		var swiper = slider && slider.kitSwiper;
		if (!swiper || !holder) return;
		var total = slider.querySelectorAll('.swiper-slide:not(.kit-clone):not(.swiper-slide-duplicate)').length;
		function pad(n) { return n < 10 ? '0' + n : String(n); }
		function render() {
			holder.innerHTML = '<span>' + pad(swiper.realIndex + 1) + sep + '</span>' + pad(total);
		}
		render();
		swiper.on('slideChange', render);
	}

	/* Hero slider (Owl 1.0 options; Owl's fadeOutRight/fadeInLeft pair becomes a fade) */
	function initHeroSlider() {
		var el = document.querySelector('.hero-slider');
		if (!el || !Kit.sliders) return;
		Kit.sliders.fromOwl(el, {
			loop: true,
			margin: 0,
			nav: true,
			items: 1,
			dots: false,
			animateOut: 'fadeOut',
			navText: [arrowPrev, arrowNext],
			smartSpeed: 1200,
			mouseDrag: false
		});
		bindCounter(el, document.getElementById('snh-1'), ' / ');
	}

	/* Projects carousel and its category filter (Owl's owlFilter plugin in 1.0) */
	function initProjects() {
		var el = document.getElementById('projects-carousel');
		if (!el || !Kit.sliders) return;
		Kit.sliders.fromOwl(el, {
			nav: true,
			dots: false,
			loop: true,
			margin: 20,
			navText: [arrowPrev, arrowNext],
			responsive: {
				0: { items: 1, margin: 0 },
				600: { items: 2 },
				800: { items: 2 },
				992: { items: 3 },
				1200: { items: 4 }
			}
		});
		var swiper = el.kitSwiper;
		var buttons = document.querySelectorAll('.projects-filter-nav li');
		if (!swiper || !buttons.length) return;

		var all = Array.prototype.slice.call(swiper.slides).filter(function (s) {
			return !s.classList.contains('kit-clone') && !s.classList.contains('swiper-slide-duplicate');
		});
		var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		buttons.forEach(function (btn) {
			var control = btn.querySelector('button') || btn;

			function apply() {
				if (btn.classList.contains('btn-active')) return;
				buttons.forEach(function (b) {
					b.classList.toggle('btn-active', b === btn);
					(b.querySelector('button') || b).setAttribute('aria-pressed', b === btn ? 'true' : 'false');
				});
				var sel = btn.getAttribute('data-filter');
				var keep = all.filter(function (s) {
					var item = s.querySelector('.single-project');
					return sel === '*' || (item && item.matches(sel));
				});
				swiper.removeAllSlides();
				swiper.appendSlide(keep);
				swiper.update();
				swiper.slideTo(0, 0);
				if (reduce) return;
				keep.forEach(function (s, i) {
					var item = s.querySelector('.single-project');
					if (!item) return;
					item.classList.add('__loading');
					setTimeout(function () { item.classList.remove('__loading'); }, 70 * (i + 1));
				});
			}

			control.addEventListener('click', apply);
		});
	}

	/* Client logo carousel */
	function initClients() {
		var el = document.getElementById('client-carousel');
		if (!el || !Kit.sliders) return;
		Kit.sliders.fromOwl(el, {
			nav: false,
			dots: false,
			loop: true,
			margin: 20,
			autoplay: true,
			autoplayHoverPause: true,
			responsive: {
				0: { items: 1, margin: 0 },
				600: { items: 3 },
				800: { items: 4 },
				992: { items: 4 },
				1200: { items: 5 }
			}
		});
	}

	/* Testimonials (about page) */
	function initTestimonials() {
		var el = document.getElementById('test-slider');
		if (!el || !Kit.sliders) return;
		Kit.sliders.fromOwl(el, {
			loop: true,
			margin: 0,
			nav: false,
			items: 1,
			dots: false,
			autoplay: true,
			autoplayHoverPause: true
		});
		bindCounter(el, document.getElementById('snh-2'), '/ ');
	}

	/* Service page photo slider */
	function initServiceSlider() {
		var el = document.querySelector('.service-slider');
		if (!el || !Kit.sliders) return;
		Kit.sliders.fromOwl(el, {
			owlControls: true,
			loop: true,
			margin: 0,
			nav: false,
			items: 1,
			dots: true,
			autoplay: true,
			autoplayHoverPause: true
		});
	}

	/* Accordion: the open panel's header keeps the brand fill (Bootstrap 5 collapse does the rest) */
	function initAccordion() {
		var area = document.querySelector('.accordion-area');
		if (!area) return;
		area.addEventListener('show.bs.collapse', function (e) {
			area.querySelectorAll('.panel-header').forEach(function (h) { h.classList.remove('active'); });
			var header = e.target.previousElementSibling;
			if (header && header.classList.contains('panel-header')) header.classList.add('active');
		});
		area.addEventListener('hide.bs.collapse', function (e) {
			var header = e.target.previousElementSibling;
			if (header && header.classList.contains('panel-header')) header.classList.remove('active');
		});
	}

	/* Progress rings (circle-progress.js in 1.0): an SVG ring drawn to data-value */
	function initProgressRings() {
		var rings = document.querySelectorAll('.prog-circle[data-value]');
		if (!rings.length) return;
		var size = 195;
		var thickness = 20;
		var r = (size - thickness) / 2;
		var c = 2 * Math.PI * r;
		var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		rings.forEach(function (el) {
			var value = Math.max(0, Math.min(1, parseFloat(el.getAttribute('data-value')) || 0));
			el.innerHTML = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true" focusable="false">' +
				'<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="currentColor" stroke-width="' + thickness + '" ' +
				'stroke-dasharray="' + c + '" stroke-dashoffset="' + c + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/></svg>';
			var circle = el.querySelector('circle');
			var target = String(c * (1 - value));

			if (reduce || !('IntersectionObserver' in window)) {
				circle.setAttribute('stroke-dashoffset', target);
				return;
			}
			circle.style.transition = 'stroke-dashoffset 1.2s ease-out';
			var io = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) {
					if (!entry.isIntersecting) return;
					circle.setAttribute('stroke-dashoffset', target);
					io.disconnect();
				});
			}, { threshold: 0.3 });
			io.observe(el);
		});
	}

	/* Journal search: blog.html?q=word shows the posts that mention the word */
	function initBlogSearch() {
		var posts = document.querySelectorAll('.blog-post');
		var input = document.getElementById('blog-search');
		if (!posts.length || !input) return;
		var q = (new URLSearchParams(window.location.search).get('q') || '').trim();
		if (!q) return;
		input.value = q;
		var needle = q.toLowerCase();
		var shown = 0;
		posts.forEach(function (post) {
			var match = post.textContent.toLowerCase().indexOf(needle) !== -1;
			post.hidden = !match;
			if (match) shown++;
		});
		var note = document.createElement('p');
		note.className = 'search-note';
		note.setAttribute('role', 'status');
		note.textContent = shown
			? shown + (shown === 1 ? ' post' : ' posts') + ' about “' + q + '”.'
			: 'No posts about “' + q + '” yet. Clear the search to see every post.';
		posts[0].parentNode.insertBefore(note, posts[0]);
	}

	initYear();
	initNav();
	initHeroSlider();
	initProjects();
	initClients();
	initTestimonials();
	initServiceSlider();
	initAccordion();
	initProgressRings();
	initBlogSearch();
})();
