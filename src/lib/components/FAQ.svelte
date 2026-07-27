<script lang="ts">
	let openItems = $state<Set<number>>(new Set());

	function toggle(index: number) {
		if (openItems.has(index)) {
			openItems.delete(index);
		} else {
			openItems.add(index);
		}
		openItems = new Set(openItems);
	}

	const items = [
		{ q: 'Bakso Jamil yang dimaksud di mana?', a: 'Website ini ditujukan untuk Bakso Jamil di Dusun Kagulan, Desa Janti, Kecamatan Mojoagung, Jombang, sesuai tautan Google Maps yang tercantum.' },
		{ q: 'Bisa makan di tempat atau dibungkus?', a: 'Informasi publik mencantumkan makan di tempat dan bawa pulang. Konfirmasi langsung di lokasi untuk ketersediaan terbaru.' },
		{ q: 'Di mana lihat jam buka terbaru?', a: 'Buka Google Maps melalui tombol lokasi. Status buka dan jam operasional biasanya tersedia di halaman tempat tersebut.' },
		{ q: 'Foto di website ini asli dari lokasi?', a: 'Ya. Seluruh foto berasal dari galeri publik Google Maps Bakso Jamil. Beberapa tampilan merupakan potongan dari foto yang sama.' },
	];
</script>

<section class="section" aria-labelledby="faq-title">
	<div class="shell faq">
		<h2 id="faq-title" data-reveal>Pertanyaan singkat.</h2>
		<div class="faq-list" data-reveal>
			{#each items as item, i}
				<details open={openItems.has(i)} ontoggle={() => toggle(i)}>
					<summary>{item.q}</summary>
					<p>{item.a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>
