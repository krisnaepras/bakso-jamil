# Website Bakso Jamil — Gambiran, Jombang

Landing page company profile statis untuk Bakso Jamil yang sesuai dengan tautan Google Maps:
`https://maps.app.goo.gl/VFTVoR3SuKB9v6Au8`

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080`.

## Isi proyek

- `index.html` — HTML, CSS, JavaScript, metadata SEO, dan schema Restaurant.
- `assets/bakso-jamil-google-maps.webp` — foto utama dari galeri publik Google Maps.
- `assets/bakso-jamil-detail-bakso.webp` — potongan editorial dari foto utama.
- `assets/bakso-jamil-detail-tahu.webp` — potongan editorial dari foto utama.
- `assets/bakso-jamil-og.webp` — social preview dari foto utama.
- `SKILLS_USED.md` — skill skills.sh yang dijadikan pedoman.
- `CREDITS.md` — catatan sumber aset dan batasan informasi.

## Catatan SEO

Website telah memiliki title dan meta description lokal, hierarchy heading, alt text deskriptif, Open Graph, Twitter Card, JSON-LD Restaurant, lazy loading, semantic HTML, CTA Google Maps, serta copy yang menghindari klaim harga atau jam operasional yang belum terverifikasi.

Sebelum dipublikasikan ke domain produksi, tambahkan canonical URL dan URL absolut untuk `og:image` setelah domain final tersedia.
