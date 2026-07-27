<script lang="ts">
	import { onMount } from 'svelte';
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { createThemeStore } from '$lib/stores/theme.svelte';

	const themeStore = createThemeStore();

	let { children } = $props();

	onMount(() => {
		themeStore.init();

		const motionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const revealItems = document.querySelectorAll('[data-reveal]');
		if ('IntersectionObserver' in window && motionOk) {
			const observer = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						observer.unobserve(entry.target);
					}
				});
			}, { threshold: 0.12, rootMargin: '0px 0px -40px' });
			revealItems.forEach((item) => observer.observe(item));
		} else if (motionOk) {
			revealItems.forEach((item) => item.classList.add('is-visible'));
		}

		const sections = document.querySelectorAll('section[id]');
		const navLinks = document.querySelectorAll('.nav-links > a[href^="#"]');
		if ('IntersectionObserver' in window) {
			const navObserver = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						navLinks.forEach((link) => {
							const target = link.getAttribute('href');
							link.removeAttribute('aria-current');
							if (target === '#' + entry.target.id) {
								link.setAttribute('aria-current', 'page');
							}
						});
					}
				});
			}, { threshold: 0.25, rootMargin: '0px 0px -40%' });
			sections.forEach((s) => navObserver.observe(s));
		}
	});
</script>

<a class="skip-link" href="#konten">Lewati ke isi utama</a>

<Header {themeStore} />

<main id="konten">
	{@render children()}
</main>

<Footer />
