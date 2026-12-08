if (location.hostname === 'ipublisho.com' && /\/index\.html$/.test(location.pathname)) location.replace('https://ipublisho.com/');
const currentPage = document.body.dataset.page || window.location.pathname.split('/').pop() || 'index.html';
const header = `<header class="site-header"><div class="nav-wrap"><a class="logo" href="index.html" aria-label="iPublisho home"><img src="images/ipublisho-logo.svg" alt="iPublisho"></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button><nav class="site-nav" id="site-nav" aria-label="Main navigation"><a href="index.html" data-page="index.html">Home</a><a href="books-publications.html" data-page="books-publications.html">All Books</a><div class="nav-dropdown"><div class="nav-dropdown-heading"><a href="wordstrokes-puzzle-book-volume-1.html">WORDSTROKES™</a><button class="nav-dropdown-toggle" type="button" aria-label="Show WORDSTROKES™ books" aria-expanded="false"><span aria-hidden="true"></span></button></div><div class="nav-dropdown-menu"><a href="wordstrokes-puzzle-book-volume-1.html" data-page="wordstrokes-puzzle-book-volume-1.html">Puzzle Book: Volume-1</a><a href="wordstrokes-puzzle-christmas-edition.html" data-page="wordstrokes-puzzle-christmas-edition.html">Christmas Edition</a></div></div><a href="north-pole-mystery.html" data-page="north-pole-mystery.html">North Pole Mystery</a><a href="puberty-journal.html" data-page="puberty-journal.html">Puberty Journal</a><a href="about-us.html" data-page="about-us.html">About</a></nav></div></header>`;
const footer = `<footer class="site-footer"><div class="shell"><div class="footer-top"><div><a href="index.html"><img class="footer-logo" src="images/ipublisho-logo.svg" alt="iPublisho"></a><p class="footer-intro">iPublisho creates screen-free interactive story puzzles and keepsake journals for curious kids and growing families.</p></div><div class="footer-links"><div class="footer-column"><strong>Explore</strong><a href="index.html">Home</a><a href="books-publications.html">All Books</a><a href="wordstrokes-puzzle-book-volume-1.html">WORDSTROKES™ Puzzle Book: Volume 1</a><a href="wordstrokes-puzzle-christmas-edition.html">WORDSTROKES™: Christmas Edition</a><a href="north-pole-mystery.html">The Mystery of the Missing North Pole Key</a><a href="puberty-journal.html">Puberty Journal for Girls</a><a href="about-us.html">About</a><a href="https://www.amazon.com/author/ipublisho" target="_blank" rel="noopener noreferrer">Follow on Amazon</a></div><div class="footer-column"><strong>Read</strong><a href="privacy-policy.html">Privacy policy</a><a href="legal-disclaimer.html">Legal disclaimer</a><a href="data-deletion.html">Data deletion</a></div><div class="footer-column"><strong>Say hello</strong><a href="mailto:info@ipublisho.com">info@ipublisho.com</a><div class="socials"><a href="https://www.facebook.com/ipublisho/" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 1.9-5 5v3H6v4h3v8h4v-8h3.5l.5-4H13V9c0-.7.3-1 1-1Z" fill="currentColor" stroke="none"/></svg></a><a href="https://x.com/ipublisho/" aria-label="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l14 16M19 4L5 20"/></svg></a><a href="https://www.instagram.com/ipublisho/" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a><a href="https://www.pinterest.com/ipublisho/" aria-label="Pinterest"><svg class="social-pinterest" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7.7 7.7 0 0 0-2.8 14.9c-.1-1.3 0-2.8.3-4l1-4.1s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2 3.2-4.8 0-2.5-1.8-4.3-4.5-4.3-3.1 0-5 2.3-5 4.8 0 .9.3 1.8.8 2.3.1.1.1.2.1.4l-.3 1.1c-.1.4-.4.5-.7.3-1.3-.6-2-2.4-2-4.4 0-3.7 2.7-7.9 8.3-7.9 4.4 0 7.5 3.2 7.5 7.4 0 4.4-2.8 8-6.7 8-1.3 0-2.5-.7-2.9-1.5l-.8 3.1c-.3 1.2-1.1 2.5-1.6 3.4A9 9 0 1 0 12 3Z"/></svg></a></div></div></div></div><div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} iPublisho. All rights reserved.</span><span>Made for curious minds.</span></div></div></footer>`;
document.querySelector('[data-site-header]').innerHTML = header;
document.querySelector('[data-site-footer]').innerHTML = footer;
document.querySelectorAll('.site-nav a[data-page]').forEach((link) => { if (link.dataset.page === currentPage) link.setAttribute('aria-current', 'page'); });
const wordstrokesDropdown = document.querySelector('.nav-dropdown');
const wordstrokesDropdownToggle = wordstrokesDropdown.querySelector('.nav-dropdown-toggle');
if (currentPage === 'wordstrokes-puzzle-book-volume-1.html' || currentPage === 'wordstrokes-puzzle-christmas-edition.html') {
	wordstrokesDropdown.classList.add('is-current');
}
wordstrokesDropdownToggle.addEventListener('click', () => {
	const isOpen = wordstrokesDropdown.classList.toggle('is-open');
	wordstrokesDropdownToggle.setAttribute('aria-expanded', String(isOpen));
});
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
menuToggle.addEventListener('click', () => { const isOpen = siteNav.classList.toggle('is-open'); menuToggle.setAttribute('aria-expanded', String(isOpen)); });
siteNav.querySelectorAll('a').forEach((link) => {
	link.addEventListener('click', () => {
		siteNav.classList.remove('is-open');
		menuToggle.setAttribute('aria-expanded', 'false');
		wordstrokesDropdown.classList.remove('is-open');
		wordstrokesDropdownToggle.setAttribute('aria-expanded', 'false');
	});
});

const wordstrokesPuzzle = document.querySelector('[data-wordstrokes-puzzle]');
if (wordstrokesPuzzle) {
	const revealButton = wordstrokesPuzzle.querySelector('[data-reveal-answer]');
	const answer = wordstrokesPuzzle.querySelector('#wordstrokes-answer');
	const hideButton = wordstrokesPuzzle.querySelector('[data-hide-answer]');

	revealButton.addEventListener('click', () => {
		revealButton.hidden = true;
		revealButton.setAttribute('aria-expanded', 'true');
		answer.hidden = false;
		answer.classList.remove('is-visible');
		window.requestAnimationFrame(() => {
			answer.classList.add('is-visible');
			hideButton.focus();
		});
	});

	hideButton.addEventListener('click', () => {
		answer.hidden = true;
		answer.classList.remove('is-visible');
		revealButton.hidden = false;
		revealButton.setAttribute('aria-expanded', 'false');
		revealButton.focus();
	});
}

const homeSlider = document.querySelector('[data-home-slider]');
if (homeSlider) {
	const slides = [...homeSlider.querySelectorAll('[data-slide]')];
	const tabs = [...homeSlider.querySelectorAll('[data-slide-tab]')];
	let activeSlide = 0;
	let advanceTimer;
	let touchStartX = null;
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	const showSlide = (index) => {
		activeSlide = (index + slides.length) % slides.length;
		slides.forEach((slide, slideIndex) => {
			const isActive = slideIndex === activeSlide;
			slide.classList.toggle('is-active', isActive);
			slide.setAttribute('aria-hidden', String(!isActive));
			slide.inert = !isActive;
			tabs[slideIndex].classList.toggle('is-active', isActive);
			tabs[slideIndex].setAttribute('aria-selected', String(isActive));
			tabs[slideIndex].tabIndex = isActive ? 0 : -1;
		});
	};

	const stopAutoAdvance = () => window.clearInterval(advanceTimer);
	const startAutoAdvance = () => {
		stopAutoAdvance();
		if (!reducedMotion && !document.hidden && !homeSlider.matches(':hover') && !homeSlider.contains(document.activeElement)) {
			advanceTimer = window.setInterval(() => showSlide(activeSlide + 1), 6000);
		}
	};

	tabs.forEach((tab, index) => {
		tab.addEventListener('click', () => { showSlide(index); startAutoAdvance(); });
		tab.addEventListener('keydown', (event) => {
			if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
				event.preventDefault();
				const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
				tabs[nextIndex].focus();
				tabs[nextIndex].click();
			}
		});
	});

	homeSlider.querySelector('[data-slider-previous]').addEventListener('click', () => { showSlide(activeSlide - 1); startAutoAdvance(); });
	homeSlider.querySelector('[data-slider-next]').addEventListener('click', () => { showSlide(activeSlide + 1); startAutoAdvance(); });
	homeSlider.addEventListener('mouseenter', stopAutoAdvance);
	homeSlider.addEventListener('mouseleave', startAutoAdvance);
	homeSlider.addEventListener('focusin', stopAutoAdvance);
	homeSlider.addEventListener('focusout', (event) => { if (!homeSlider.contains(event.relatedTarget)) startAutoAdvance(); });
	homeSlider.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
	homeSlider.addEventListener('touchend', (event) => {
		if (touchStartX === null) return;
		const swipeDistance = event.changedTouches[0].clientX - touchStartX;
		if (Math.abs(swipeDistance) > 50) { showSlide(activeSlide + (swipeDistance < 0 ? 1 : -1)); startAutoAdvance(); }
		touchStartX = null;
	}, { passive: true });
	document.addEventListener('visibilitychange', startAutoAdvance);
	startAutoAdvance();
}

document.addEventListener("DOMContentLoaded", function() {
	let amazonDomain = 'amazon.com';
	const regionalAmazonAsins = new Set(['B0HV3Z6ZVV', 'B0HSJLW7V2', 'B0HMNZ526P', 'B0HV74VLXG']);
	try {
		const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
		const locale = (navigator.language || navigator.userLanguage || "").toLowerCase();
		if (tz.includes("London") || tz.includes("Europe/London") || locale.includes("-gb") || locale.includes("-uk")) { amazonDomain = 'amazon.co.uk'; }
		else if (tz.includes("Berlin") || locale.includes("-de")) { amazonDomain = 'amazon.de'; }
		else if (tz.includes("Paris") || locale.includes("-fr")) { amazonDomain = 'amazon.fr'; }
		else if (tz.includes("Madrid") || locale.includes("-es")) { amazonDomain = 'amazon.es'; }
		else if (tz.includes("Rome") || locale.includes("-it")) { amazonDomain = 'amazon.it'; }
		else if (tz.includes("Amsterdam") || locale.includes("-nl")) { amazonDomain = 'amazon.nl'; }
		else if (tz.includes("Warsaw") || locale.includes("-pl")) { amazonDomain = 'amazon.pl'; }
		else if (tz.includes("Stockholm") || locale.includes("-se")) { amazonDomain = 'amazon.se'; }
		else if (tz.includes("Brussels") || locale.includes("-be")) { amazonDomain = 'amazon.com.be'; }
		else if (tz.includes("Dublin") || locale.includes("-ie")) { amazonDomain = 'amazon.co.uk'; }
		else if (tz.includes("Tokyo") || locale.includes("-jp")) { amazonDomain = 'amazon.co.jp'; }
		else if (tz.includes("Toronto") || locale.includes("-ca")) { amazonDomain = 'amazon.ca'; }
		else if (tz.includes("Sydney") || locale.includes("-au")) { amazonDomain = 'amazon.com.au'; }
		else if (tz.includes("Kolkata") || tz.includes("Calcutta") || locale.includes("-in")) { amazonDomain = 'amazon.in'; }
	} catch (error) {
		console.log("Routing diagnostic log:", error);
	}

	const ctaButtons = document.querySelectorAll('.amazon-cta-button, a[href*="amazon."]');
	ctaButtons.forEach(button => {
		const asin = button.dataset.asin || button.href.match(/\/dp\/([A-Z0-9]{10})/i)?.[1];
		if (asin && (regionalAmazonAsins.has(asin) || button.classList.contains('amazon-cta-button'))) {
			button.href = `https://${amazonDomain}/dp/${asin}`;
		}
	});
});
