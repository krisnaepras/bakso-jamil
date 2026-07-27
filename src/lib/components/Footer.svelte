<footer>
	<div class="shell footer-row">
		<div>&copy; <span id="year"></span> Bakso Jamil. &middot; <a href="#beranda">Kembali ke atas</a></div>
		<div>Foto: galeri publik Google Maps &middot; <a href="https://maps.app.goo.gl/VFTVoR3SuKB9v6Au8" target="_blank" rel="noopener noreferrer">Lihat sumber lokasi</a></div>
	</div>
</footer>

<div class="mobile-cta">
	<a class="sticker" href="https://maps.app.goo.gl/VFTVoR3SuKB9v6Au8" target="_blank" rel="noopener noreferrer" style="width:100%;justify-content:center;">
		<span class="sr-only">(buka tab baru)</span>
		<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 21s7-5.1 7-12a7 7 0 1 0-14 0c0 6.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>
		BUKA LOKASI DI MAPS
	</a>
</div>

<script lang="ts">
	import { onMount } from 'svelte';

	onMount(() => {
		document.getElementById('year')!.textContent = new Date().getFullYear().toString();
	});
</script>
