---
name: Bakso Jamil
description: Tahu Legendaris — warung tahu-bakso di Gambiran, Jombang
colors:
  primary: "#9f231b"
  primary-dark: "#76150f"
  neutral-ink: "#221a16"
  neutral-muted: "#6d625b"
  neutral-paper: "#fffaf0"
  neutral-paper-2: "#f4ead9"
  neutral-surface: "#fffdf8"
  accent-leaf: "#3d5d3a"
  accent-broth: "#bd6f32"
  border-line: "rgba(34, 26, 22, .17)"
typography:
  display:
    fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
    fontSize: "clamp(64px, 8vw, 120px)"
    fontWeight: 500
    lineHeight: .98
    letterSpacing: "-.025em"
  headline:
    fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
    fontSize: "clamp(48px, 6vw, 84px)"
    fontWeight: 500
    lineHeight: .98
    letterSpacing: "-.02em"
  title:
    fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
    fontSize: "clamp(30px, 4vw, 52px)"
    fontWeight: 500
    lineHeight: .98
    letterSpacing: ".015em"
  body:
    fontFamily: "Aptos, 'Segoe UI', Helvetica, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Aptos, 'Segoe UI', Helvetica, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: ".13em"
rounded:
  sm: "8px"
  md: "16px"
  lg: "26px"
  full: "999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    height: "50px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
  button-light:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.full}"
    height: "50px"
    padding: "0 20px"
  card-default:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.lg}"
  card-accent:
    backgroundColor: "{colors.accent-leaf}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
  card-broth:
    backgroundColor: "{colors.accent-broth}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.lg}"
---

# Design System: Bakso Jamil

## Overview

**Creative North Star: "The Quiet Legend"**

Bakso Jamil tidak perlu berteriak. Seperti tahunya — sederhana dari luar, luar biasa dari dalam — desain ini bekerja dengan kehangatan yang tenang dan keyakinan yang tidak perlu dibuktikan. Tidak ada kilau berlebihan, tidak ada hirarki yang memaksa. Setiap elemen terasa seperti bagian dari warung yang sudah ada sejak lama: akrab, solid, dan tanpa pretensi.

Layout bernapas lebar dengan tipografi display yang berani dan tak malu-malu — kontras sengaja antara headline kekar bergaya Impact dengan body yang hangat dan mudah dibaca. Palet bersumber dari semangkuk tahu-bakso: merah chili, hijau daun pisang, kaldu kecokelatan, dan kertas minyak yang temaram.

**Key Characteristics:**
- Hangat tanpa menjadi manis. Warna-warna bersuhu tinggi tapi tidak terang.
- Tipografi display kekar dan padat; body text ringan dan mengalir.
- Komponen solid dan hangat — terasa seperti peralatan warung yang kokoh.
- Bayangan lembut, tidak keras. Kedalaman datang dari layering, not hard shadow.
- Mobile-first, dengan ruang bernapas yang lapang di desktop.

## Colors

Palet terinspirasi dari semangkuk tahu-bakso: elemen-elemen yang sudah dikenal, tidak mengejutkan, tapi komposisinya terasa pas.

### Primary
- **Chili Pepper** (#9f231b): Warna utama. Muncul di tombol, aksen navigasi, dan elemen interaktif. Cukup berani untuk memandu tanpa mendominasi.
- **Chili Dark** (#76150f): Hover state dari Chili Pepper. Lebih dalam, lebih hangat.

### Neutral
- **Cracked Pepper** (#221a16): Teks utama. Hitam yang tidak hitam — hangat seperti lada hitam tumbuk.
- **Sea Salt** (#6d625b): Teks sekunder, caption, dan label. Abu-abu hangat yang tidak redup.
- **Wax Paper** (#fffaf0): Latar belakang utama. Putih krem seperti kertas minyak.
- **Wax Paper Fold** (#f4ead9): Latar belakang sekunder (footer, section divider). Satu langkah lebih gelap dari Wax Paper.
- **Tofu Sheet** (#fffdf8): Permukaan kartu dan container. Hampir putih dengan kehangatan hampir tak terlihat.
- **Garis** — `rgba(34, 26, 22, .17)`: Warna border default. Tidak hitam solid — seperti bayangan tipis di pinggir piring.

### Accent
- **Banana Leaf** (#3d5d3a): Hijau daun pisang. Aksen dekoratif — muncul di bullet indikator, bukan di UI utama.
- **Beef Broth** (#bd6f32): Emas kaldu. Digunakan di background foto hero, sebagai pengingat visual akan kuah.

### Named Rules
**The One Scoop Rule.** Chili Pepper digunakan di maksimal 10% dari luas layar mana pun. Kelangkaannya adalah intinya — seperti sambal di meja: sedikit, tapi kehadirannya terasa.

## Typography

**Display Font:** Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif
**Body Font:** Aptos, "Segoe UI", Helvetica, sans-serif

**Character:** Kontras sengaja antara headline yang kekar dan padat (Impact) dengan body yang hangat dan mudah dibaca (Aptos). Impact memberi kehadiran fisik — cocok untuk judul pendek yang harus ditumbuk ke ingatan. Aptos menjaga paragraf tetap enak dibaca tanpa bersaing.

### Hierarchy
- **Display** (500, clamp(64px, 8vw, 120px), .98): Hanya untuk hero headline. Satu kalimat pendek yang langsung menyampaikan inti. Jangan pernah digunakan di body atau heading seksi.
- **Headline** (500, clamp(48px, 6vw, 84px), .98): Heading seksi (section title). Pakai Impact juga, ukuran lebih kecil dari Display. Letter-spacing dikurangi (-.02em) untuk kesan lebih rapat.
- **Title** (500, clamp(30px, 4vw, 52px), .98): Judul di dalam kartu atau komponen. Impact dengan letter-spacing sedikit positif (.015em).
- **Body** (400, 16px, 1.6): Teks paragraf. Max line length 65–75 karakter. Aptos menjaga readability di layar apa pun.
- **Label** (800, 11px, 1.1): Kicker, caption, tombol. Pakai body font dengan weight ekstrim (800–900), ALL CAPS, letter-spacing lebar (.13em–.15em). Muncul sebagai elemen kecil di atas headline atau di dalam kartu.

**Blockquote:** Georgia, Cambria, serif — weight 700, size clamp(27px, 3vw, 42px). Saturasi visual setelah dominasi Impact; serif memberi jeda dan kehangatan berbeda.

### Named Rules
**The One-Face Rule.** Impact hanya untuk display, headline, dan title — tiga peran, satu jenis huruf. Tidak pernah untuk body, label, atau blockquote. Konsistensi adalah kepercayaan.

## Layout

Layout bernapas lebar. Kontainer utama (`--max: 1180px`) dengan padding simetris. Dua kolom di hero, detail section, visit section; grid asimetris 7/5 dan 5/7 di details.

**Spacing rhythm:**
- Section padding: clamp(78px, 10vw, 130px) vertikal
- Gap antar elemen dalam grid: 20–24px
- Padding dalam kartu: clamp(28px, 4vw, 52px)
- Responsive breakpoint utama: 980px (grid → single column), 760px (mobile nav muncul), 430px (extra small)

**Responsive behavior:**
- Semua grid collapse ke single column di bawah 980px
- Di bawah 760px: navigasi berubah jadi drawer, hero visual mengecil, foto-caption menghilang di 430px
- Mobile map muncul sebagai fixed CTA bottom di bawah 760px

## Elevation & Depth

Sistem ini menggunakan **tonal layering dan soft shadow** untuk menciptakan kedalaman. Tidak ada hard box-shadow. Lapisan dibuat melalui perbedaan warna latar (Wax Paper → Wax Paper Fold → Tofu Sheet) dan elemen yang mengapung dengan bayangan lembut.

Komponen seperti kartu, foto, dan container mendapat soft shadow (`0 22px 70px rgba(73, 36, 20, .13)`). Cukup untuk memberi kesan terangkat tanpa membuat bayangan mendominasi.

Kedalaman juga muncul dari overlay gelap pada foto (gradient `transparent 38% → rgba(28, 11, 6, .74)`) — memberi teks di atas gambar kontras yang cukup tanpa merusak foto.

### Named Rules
**The Float Rule.** Sebuah elemen terangkat atau tidak. Tidak ada hover-elevasi bertahap. Kartu tidak naik saat dihover; tombol bergeser 2px sebagai sinyal taktil.

## Shapes

**Corner language:** 26px (variabel `--radius`) adalah radius default untuk kartu, container, dan section wrap. Ini adalah radius yang cukup besar untuk terasa disengaja tapi tidak menggelembung seperti balon.

- Tombol: pill shape (999px), tegas dan fungsional.
- Foto hero: organic bespoke shape (`border-radius: 44% 18px 46% 22px / 25% 18px 30% 20px`) — satu-satunya bentuk organik di sistem. Mengingatkan pada pinggiran mangkuk atau piring.
- Stamp: lingkaran sempurna dengan rotasi -8deg.
- Kartu kecil dan chip: 16px.
- Navigasi dan elemen kecil lainnya: 8px.
- Detail card text panel: border 2px + shadow untuk memberi bobot berbeda dari card foto.

Borders: 1px `border-line` di kartu biasa; 2px `neutral-ink` di elemen yang butuh kehadiran lebih kuat (kartu aksen, tombol, CTA).

## Components

### Buttons

Tombol terasa solid dan hangat — seperti alat dapur yang enak dipegang.

- **Shape:** Pill (border-radius: 999px). Tinggi 50px konsisten.
- **Stroke:** 2px solid `neutral-ink`.
- **Primary:** Background `Chili Pepper`, teks putih. Padding horizontal 20px.
- **Hover:** Background `Chili Dark`, bergeser 2px ke kanan-bawah, shadow berkurang 2px.
- **Active:** Bergeser 4px, shadow hilang total.
- **Light variant:** Background `Tofu Sheet`, teks `Cracked Pepper`. Hover ke cream lebih hangat (#fff4df).
- **Font:** Label style (800, 13px, ALL CAPS, letter-spacing reguler). Ikon SVG inline 18px.

### Cards & Containers

- **Default card:** Corner 26px, background `Tofu Sheet`, soft shadow. Border 1px `border-line`.
- **Accent cards:** Border 2px `Cracked Pepper`. Background `Banana Leaf` (teks putih) atau `Beef Broth` (teks `Cracked Pepper`). Tone berbeda secara sengaja.
- **Hero photo:** Organic bespoke shape, background `Beef Broth`, soft shadow kuat. Foto dalamnya punya overlay gradient + hover scale.
- **Detail cards:** Corner 26px, background `Tofu Sheet`, overflow hidden. Foto dalamnya punya hover scale + overlay gradient gelap di 38% bawah.

### Inputs & Fields

(Tidak ada form input di halaman saat ini. Tombol dan navigasi adalah satu-satunya elemen interaktif.)

### Navigation

- **Style:** Sticky header dengan backdrop blur (18px) di atas background semi-transparan Wax Paper. Border bottom 1px `border-line`.
- **Desktop:** Link horizontal dengan hover underline grow effect (kanan→kiri). Tombol CTA Maps di ujung.
- **Mobile (< 760px):** Fixed dropdown dari header. Backdrop blur + shadow. Transisi opacity + scale.

### Marquee

Kontainer hitam penuh lebar dengan teks putih. Auto-scrolling horizontal infinite (28s). Teks terpisah oleh diamond `✦` emas. Bersifat purely dekoratif (`aria-hidden`).

### Stamp

Lingkaran merah dengan rotasi -8deg. Digunakan sebagai badge dekoratif di atas foto hero. Border 2px + shadow. Teks uppercase pendek (3 kata).

## Do's and Don'ts

### Do:
- **Do** gunakan Chili Pepper hemat. Satu elemen per viewport sudah cukup.
- **Do** pertahankan jarak bernapas. Layout tidak boleh terasa penuh.
- **Do** gunakan tone warm di semua permukaan — bahkan putih pun harus hangat.
- **Do** biarkan foto berbicara. Overlay minimal, koreksi warna minimal.

### Don't:
- **Don't** gunakan Impact untuk body text atau paragraf.
- **Don't** tambahkan hard box-shadow (seperti `4px 4px 0 ink`). Gunakan soft shadow saja.
- **Don't** tambahkan klaim menu, harga, atau jam buka yang tidak ada di PRODUCT.md.
- **Don't** gunakan warna dingin (biru, abu-abu dingin) — palet harus tetap hangat.
- **Don't** buat elemen UI bersaing dengan foto. Foto adalah bukti, bukan hiasan.
