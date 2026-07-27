# Shape Brief: Bakso Jamil — Landing Page Redesign

## Direction Contract

**THESIS.** This page uses the raw visual language of Indonesian hand-painted warung signage — imperfect lettering, sticker compositions, bold colors on warm neutrals. It refuses the standard polished restaurant template. The website looks like a sign painter made it.

**OWN-WORLD.** Hand-painted letterforms (rough grotesk with intentional wobble) for all display. Sticker-like buttons with slight rotation and white border. Warm palette: sticker red (#dc2626-ish), plywood white (#f5f0e8), golden yellow (#eab308), wood brown (#7c4a2b). Rough painted frames around photos. Paper textures in backgrounds. Flat with warmth — no hard shadows, no gradients.

**STORY.** The visitor lands and immediately recognizes this as real — not a template. The tahu is the star. They understand: this is a place with character, not a chain restaurant. They open Google Maps.

**FIRST VIEWPORT.** Large hand-painted "TAHU" lettering in red on warm off-white. Below, "LEGENDARIS DI GAMBIRAN" in smaller hand-lettered style. The tahu photo sits inside a rough painted frame. A slightly-angled sticker: "BUKA MAPS."

**FORM.** Grounded direction (Papan Nama & Stiker), assigned index 5 by concept-seed. No dealt challenger beat it on audience identification and product clarity. Staging input (inhabited typography) considered but set aside — clarity of action outweighs novelty for Persuade mode.

## Job and Audience

- **Who arrives:** Calon pengunjung (cari info sebelum datang) dan pelanggan tetap (cari akses cepat ke Maps).
- **Context:** Scrolling HP, mungkin di pinggir jalan, lapar, ingin sesuatu yang hangat dan real.
- **Need:** Tahu di mana lokasi, apa makanannya, dan apakah tempat ini layak didatangi.
- **Mode:** Persuade — pengunjung memutuskan dan bertindak (buka Google Maps).

## Outcome and Proof

- **Primary action:** Pengunjung membuka Google Maps dan mendapat petunjuk arah ke Bakso Jamil.
- **Success:** Pengunjung datang ke lokasi fisik.
- **Evidence:** Foto tahu-bakso dari galeri publik Google Maps (satu-satunya aset visual).
- **Product truth:** Tahu adalah bintang — orang datang khusus untuk Tahu karena rasanya unik.

## Selected Direction

- **Visual authority:** Papan Nama & Stiker — huruf tangan, stiker, imperfection as feature.
- **Structural thesis:** Konten sebagai bintang. Satu halaman vertikal, narasi linear: Hero (TAHU) → Sajian → Lokasi → FAQ → CTA.
- **Sequence:** Kenali tahu → Lihat sajian → Dapatkan arah → Datang.
- **Focal moment:** Hero "TAHU" besar — pengunjung langsung tahu apa yang spesial.
- **Implementation consequence:** CSS hand-drawn aesthetic via rough borders, slightly rotated elements, sticker-style buttons. Font: display font with hand-painted character (e.g., Bangers, Rubik Glitch, atau custom rough grotesk). Photo treatment: rough painted frame overlay.

## Scope and Boundaries

- **Fidelity:** Production-ready landing page.
- **Breadth:** Satu halaman — hero, marquee/stiker strip, tentang, sajian, kunjungan, FAQ, CTA, footer.
- **Interactivity:** Navigasi hamburger mobile, smooth scroll, FAQ accordion.
- **Untouched:** Semua konten fakta tetap (nama, lokasi, foto, Google Maps link). Tidak tambah klaim menu/harga.
- **Anti-goals:** Tidak boleh terlihat seperti template WordPress. Tidak boleh hard shadow (searah DESIGN.md). Tidak boleh warna dingin.

## States and Ranges

- **Content ranges:** Satu foto utama (hero), 2-3 krop foto untuk detail. FAQ 4 pertanyaan.
- **Material states:** Loading (none — static), error (none — static), empty (none — static).
- **Hover/focus:** Tombol sticker — naik sedikit atau rotasi. Link nav — underline goyang.

## Interaction and Layout

- **Topology:** Vertikal linear, satu kolom di mobile, dua kolom di desktop untuk section tertentu.
- **Responsiveness:** Mobile-first. Nav jadi drawer di <760px.
- **Affordances:** Tombol Maps menonjol sebagai aksi utama. Hand-drawn style konsisten di semua elemen.
- **Feedback:** Hover effects, FAQ toggle, scroll reveal.

## Constraints and Open Decisions

- **Platform:** Web statis (HTML/CSS/JS), tanpa framework.
- **Delivery:** File lokal, deploy via hosting static.
- **Accessibility:** Skip link, keyboard nav, kontras warna cukup.
- **Open:** Font spesifik untuk hand-painted display (perlu dipilih), warna merah stiker yang tepat, implementasi rough frame CSS.
- **Reusable components:** Tombol sticker, kartu dengan border goyang, frame foto cat tangan.
