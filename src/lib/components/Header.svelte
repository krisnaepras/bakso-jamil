<script lang="ts">
	import { onMount } from 'svelte';

	let mobileOpen = $state(false);
	let { themeStore }: { themeStore: { theme: string | null; toggle: () => void; init: () => void } } = $props();
	let themeBtnLabel = $derived(themeStore.theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');

	function toggleMenu() {
		mobileOpen = !mobileOpen;
	}
	function closeMenu() {
		mobileOpen = false;
	}

	onMount(() => {
		function onDocumentClick(event: MouseEvent) {
			const nav = document.getElementById('menu-utama');
			const btn = document.querySelector('.menu-btn');
			if (nav && btn && !nav.contains(event.target as Node) && !btn.contains(event.target as Node)) {
				mobileOpen = false;
			}
		}
		document.addEventListener('click', onDocumentClick);
		return () => document.removeEventListener('click', onDocumentClick);
	});
</script>

<header class="site-header">
	<div class="shell nav">
		<a class="brand" href="#beranda" aria-label="Bakso Jamil, kembali ke beranda">
			<span class="brand-mark" aria-hidden="true">BJ</span>
			<span>
				Bakso Jamil
				<small>Mojoagung &middot; Jombang</small>
			</span>
		</a>

		<button class="menu-btn" type="button" aria-expanded={mobileOpen} aria-controls="menu-utama" aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'} onclick={toggleMenu}>
			<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
		</button>

		<nav class="nav-links" id="menu-utama" aria-label="Navigasi utama" class:is-open={mobileOpen}>
			<a href="#tentang" onclick={closeMenu}>Tentang</a>
			<a href="#sajian" onclick={closeMenu}>Sajian</a>
			<a href="#kunjungan" onclick={closeMenu}>Kunjungan</a>
			<button class="theme-btn" type="button" aria-label={themeBtnLabel} onclick={themeStore.toggle}>
				<svg class="sun-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
				<svg class="moon-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
			</button>
			<a class="sticker" href="https://maps.app.goo.gl/VFTVoR3SuKB9v6Au8" target="_blank" rel="noopener noreferrer" onclick={closeMenu}>
				Buka Maps
				<span class="sr-only">(buka tab baru)</span>
				<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>
			</a>
		</nav>
	</div>
</header>

