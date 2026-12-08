# Product Requirements Document (PRD): Situs Web Showcase Novel & Arsip Interaktif

| Atribut | Detail |
| :--- | :--- |
| **Nama Proyek** | Ruang Baca & Arsip Interaktif — Diva Yoga Vernanda |
| **Pemilik Produk / Penulis** | Diva Yoga Vernanda |
| **Koleksi Utama (Rilis Perdana)** | Pentalogi *Cincin Nol* (Buku I–V), siap diperluas ke seri & novel mandiri baru |
| **Versi Dokumen** | 1.0 (Siap Desain & Implementasi) |
| **Tanggal** | 8 Desember 2026 |
| **Target Estetika** | Editorial Sastra, *Noir-Archival*, & *Tactile Print Press* (0% AI Slop) |

## 1. Visi Produk & Tujuan

Situs web ini bukan *landing page* promosi buku biasa, melainkan **ruang baca editorial dan arsip interaktif** untuk memperkenalkan katalog novel karya **Diva Yoga Vernanda**. Situs dibuka dengan koleksi pentalogi ***Cincin Nol*** (*Buku I: Kalkulasi di Balik Kabut* hingga *Buku V: Fajar Singularity*), namun dibangun dengan arsitektur katalog multi-seri sehingga novel atau seri baru di masa depan dapat ditambahkan tanpa mengubah struktur antarmuka.

### Tujuan Utama
1. **Menciptakan kesan pertama berkelas editorial:** Pengunjung langsung merasakan kualitas literer dan atmosfer dunia cerita dalam 10 detik pertama, bukan merasa sedang melihat halaman jualan templat.
2. **Menurunkan hambatan baca:** Pembaca baru dapat langsung membaca cuplikan Bab 1 dengan tipografi senyaman buku cetak dalam maksimal 2 klik, tanpa login dan tanpa mengunduh file.
3. **Menghidupkan semesta cerita secara interaktif:** Menyediakan eksplorasi *lore* yang cerdas (dengan pengaman spoiler) sehingga pembaca yang datang dari konten pendek (TikTok, Reels, Shorts) atau pembaca *Buku I* terdorong mendalami seluruh seri.
4. **Mendorong konversi organik:** Menghubungkan minat baca langsung ke tautan pembelian edisi cetak/digital serta kabar rilis buku berikutnya.

## 2. Target Audiens & Alur Pengunjung

| Segmen Audiens | Konteks Kedatangan | Kebutuhan Utama di Situs | Aksi yang Diharapkan |
| :--- | :--- | :--- | :--- |
| **Pembaca Baru (Cold Audience)** | Klik tautan bio dari TikTok, Instagram Reels, atau YouTube Shorts. | Memahami premis buku secara cepat, melihat wujud fisik buku, dan mencoba membaca beberapa halaman pertama. | Membaca cuplikan Bab 1, lalu klik tautan beli atau menyimpan halaman. |
| **Pembaca Aktif (Returning Readers)** | Sudah membaca *Buku I: Kalkulasi di Balik Kabut* dan penasaran kelanjutannya. | Mengeksplorasi sistem *27 Pathways*, berkas artefak, profil karakter, dan mengecek progres *Buku II–V*. | Menjelajahi *Lore Vault*, berlangganan kabar rilis buku berikutnya. |
| **Penerbit, Media & Kolaborator** | Mencari portofolio resmi penulis dan spesifikasi katalog cetak. | Melihat daftar lengkap karya, spesifikasi fisik edisi cetak, dan kontak resmi yang rapi. | Menghubungi penulis untuk kerja sama penerbitan, ulasan, atau adaptasi. |

## 3. Manifesto Desain "Anti-AI-Slop"

Desain tampilan adalah faktor penentu kualitas situs ini. Seluruh desainer maupun agen *coding* yang mengeksekusi PRD ini wajib mematuhi prinsip **"Editorial Craft"** dan menghindari pola visual generik buatan AI.

### Aturan Mutlak: Dilarang vs. Wajib

| Aspek Visual | Dilarang Keras (Pola AI Slop) | Wajib Diterapkan (Editorial Craft) |
| :--- | :--- | :--- |
| **Palet Warna** | Gradien ungu-biru neon (`#6366F1` ke `#A855F7`), *glow* berpendar di belakang kartu, latar hitam `#000000` pekat tanpa nuansa. | Palet **Noir-Archival** yang hangat dan taktil: kertas arsip (`#F3EFE6`), tinta arang (`#121417`), aksen kuningan tua (`#B08448`), dan merah stempel (`#8C2D2D`). |
| **Tipografi** | Menggunakan satu font sans-serif generik (Inter/Roboto) untuk judul sekaligus paragraf; semua judul memakai *bold* seragam. | Kontras tegas antara **Display Serif** bergaya penerbitan sastra, **Body Serif** nyaman baca, dan **Monospace** khusus nomor katalog/metadata. |
| **Struktur Layout** | Hero simetris klise (judul tengah + 2 tombol kapsul + 3 kartu fitur sejajar dengan ikon bulat berwarna). | *Grid* 12 kolom asimetris bergaya majalah cetak & arsip investigasi; ruang kosong (*whitespace*) lega; garis pembatas rambut (`1px`). |
| **Bentuk & Permukaan** | Sudut membulat berlebihan (`rounded-2xl` / `rounded-3xl`), *glassmorphism* buram di semua kartu, bayangan tebal berwarna. | Sudut tajam dan presisi (`0px` hingga `2px`), permukaan matte dengan *subtle paper grain* (opasitas 2–3%), dan bingkai *hairline* tipis. |
| **Bahasa & Mikro-teks** | Kalimat hiperbolis ("Jelajahi dunia epik penuh keajaiban!"), emoji roket/kilau/api pada tombol atau judul. | Bahasa kuratorial, atmosferik, dan presisi—layaknya catatan editor, kolofon buku cetak, atau berkas arsip resmi. |
| **Animasi** | Kartu melayang 3D berlebihan saat di-hover, partikel berat yang bikin HP lemot, efek memantul (*bounce*). | Gerak **mekanis dan terukur**: inspeksi buku fisik, menyingkap teks sensor (*redacted*), dan transisi halaman halus 60fps. |

## 4. Sistem Desain (Design System)

Situs menggunakan arsitektur **CSS Custom Properties (Design Tokens)** sehingga identitas dasar tetap konsisten, sementara warna aksen dapat berubah halus menyesuaikan suasana masing-masing buku atau seri.

### 4.1 Palet Warna Utama

| Token CSS | Mode Terang (*Archival Paper*) | Mode Gelap (*Obsidian Ink*) | Fungsi Penggunaan |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F3EFE6` | `#121417` | Latar utama halaman (nuansa kertas kapas / arang malam). |
| `--bg-surface` | `#EAE4D7` | `#1A1D22` | Permukaan panel samping, kartu arsip, dan kotak kutipan. |
| `--text-primary` | `#1A1918` | `#EAE6DF` | Teks utama dan judul (kontras WCAG AAA). |
| `--text-secondary` | `#57534E` | `#9CA3AF` | Sinopsis pendukung, keterangan gambar, dan subjudul. |
| `--border-hairline` | `rgba(26, 25, 24, 0.14)` | `rgba(234, 230, 223, 0.12)` | Garis pemisah editorial tipis (`1px solid`). |
| `--accent-primary` | `#9A6F38` | `#C59B5F` | Aksen kuningan tua untuk tautan aktif, nomor indeks, dan garis sorot. |
| `--accent-stamp` | `#8C2D2D` | `#B84242` | Aksen merah stempel untuk status klasifikasi, *spoiler warning*, dan segel arsip. |

### 4.2 Tema Aksen Adaptif Per Buku (Contoh Seri *Cincin Nol*)

Saat pengunjung membuka halaman detail buku tertentu, token `--accent-primary` dan nuansa latar hero beradaptasi secara halus:

| Buku | Status | Aksen Warna Khusus | Nuansa Atmosfer |
| :--- | :--- | :--- | :--- |
| **Buku I:** *Kalkulasi di Balik Kabut* | Tersedia (467 hlm) | Kuningan Kabut (`#B08448`) & Biru Pelabuhan (`#2C3A47`) | Pelabuhan berkabut Veritas-Selatan, catatan investigasi. |
| **Buku II:** *Simfoni Besi & Katalis* | Dalam Penulisan | Tembaga Industri (`#A85A32`) | Mesin uap-industri, bengkel logam, katalis. |
| **Buku III:** *Runtuhnya Nalar* | Direncanakan | Merah Karat (`#8C2D2D`) | Ketegangan psikologis, anomali kognitif. |
| **Buku IV:** *Tujuh Pilar Resonansi* | Direncanakan | Hijau Patina (`#3A5A53`) | Struktur kuno, resonansi ilmiah. |
| **Buku V:** *Fajar Singularity* | Direncanakan | Emas Pucat (`#C9A96E`) | Puncak pentalogi, fajar era baru. |

*Catatan Skalabilitas:* Novel baru di luar pentalogi *Cincin Nol* cukup mendefinisikan `themeAccent` dan `surfaceTint` sendiri pada berkas kontennya.

### 4.3 Tipografi & Skala Hirarki

| Peran | Rekomendasi Font (Google Fonts / Self-Hosted) | Ukuran & Properti | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Display / Judul Utama** | *Cormorant Garamond* atau *Instrument Serif* | `clamp(2.5rem, 5vw, 4.75rem)`, *line-height* `1.05`, *tracking* `-0.02em` | Judul buku pada Hero, tajuk bagian utama, angka romawi buku (`I`, `II`, `III`). |
| **Subjudul Editorial** | *Cormorant Garamond* (Italic / Medium) | `clamp(1.25rem, 2vw, 1.75rem)`, *line-height* `1.3` | Subjudul buku, kutipan pembuka (*epigraph*), nama mini-arc. |
| **Teks Baca & Sinopsis** | *Source Serif 4* | `1.125rem` (18px) di *Sample Reader*, *line-height* `1.75`, lebar maksimal `64ch` | Paragraf cuplikan novel dan esai panjang agar nyaman dibaca lama. |
| **UI & Navigasi** | *Plus Jakarta Sans* | `0.875rem`–`1rem`, *line-height* `1.5` | Menu navigasi, tombol aksi, filter katalog, formulir. |
| **Metadata & Kode Arsip** | *IBM Plex Mono* | `0.75rem`–`0.8125rem`, *uppercase*, *tracking* `0.08em` | Kode artefak (`ARK-0-001`), jumlah halaman, ketebalan punggung (`31.2mm`), tanggal rilis. |

### 4.4 Grid, Ruang Kosong & Materialitas
- **Grid Editorial:** 12 kolom pada desktop (`max-width: 1360px`, *gutter* `24px`, margin luar `clamp(20px, 5vw, 64px)`), menyusut ke 4 kolom pada ponsel.
- **Prinsip Pembagian Ruang:** Minimal 35–40% area layar di atas lipatan (*above the fold*) dibiarkan bernapas agar objek buku dan tipografi menjadi pusat perhatian mutlak.
- **Tekstur Taktil:** Overlay *SVG fractalNoise* tipis (opasitas 2.5%, `pointer-events: none`) hanya pada latar utama untuk menghadirkan rasa kertas cetak tanpa menurunkan performa *scrolling*.

## 5. Arsitektur Halaman & Fitur Interaktif

### 5.1 Beranda — Meja Kurasi & Rak Katalog (`/`)
1. **Navigasi Minimalis (Sticky Hairline Bar):** Nama penulis di kiri (`DIVA YOGA VERNANDA`), 4 tautan utama di tengah/kanan (`Katalog`, `Semesta`, `Adaptasi`, `Penulis`), serta tombol pengalih tema (*Kertas / Malam*) yang bersih.
2. **Hero Buku Fisik Interaktif (Above the Fold):**
   - **Sisi Kiri (Editorial Copy):** Label metadata kecil (`EDISI PERDANA · BUKU I DARI V`), judul besar ***Cincin Nol: Kalkulasi di Balik Kabut***, satu kutipan pembuka atmosferik (maksimal 2 baris), dan dua aksi jelas: **Baca Cuplikan Bab 1** (aksi primer) dan **Lihat Dossier Buku** (aksi sekunder).
   - **Sisi Kanan (Objek Buku 3D Ringan):** Representasi fisik buku edisi hardcover B5 menggunakan CSS 3D transform (bukan WebGL berat) dengan proporsi punggung asli (`31.2 mm` untuk 467 halaman), tekstur kertas tipis pada tepian halaman (*page edges*), dan kontrol interaktif untuk memutar buku: *Sampul Depan* · *Punggung* · *Sampul Belakang*.
3. **Rak Koleksi Multi-Novel:**
   - Filter horizontal bergaya indeks perpustakaan: **Semua Karya**, **Seri Cincin Nol**, **Proyek Lain**, serta filter status (`Tersedia`, `Dalam Penulisan`, `Direncanakan`).
   - Setiap buku tampil dalam tata letak editorial bernomor (`01`, `02`, `03`...) dengan sampul proporsional, sinopsis 2 kalimat, spesifikasi ringkas, dan tautan masuk ke halaman detail.
4. **Papan Progres Naskah (Living Manuscript Tracker):**
   - Tabel/garis tipis yang menampilkan status nyata penulisan pentalogi (misal *Buku I: Selesai / Siap Cetak*, *Buku II: Penulisan Bab X/25*, dst.) agar pembaca setia bisa memantau perkembangan langsung dari beranda.

### 5.2 Halaman Detail Buku — Dossier Buku (`/buku/[slug]`)
1. **Header Dossier:** Sampul buku ukuran besar berdampingan dengan blok bibliografi (Seri, Nomor Buku, Jumlah Halaman, Jumlah Bab & Mini-Arc, Format Fisik, Tahun Rilis) serta tombol tautan pembelian (Marketplace, Penerbit, atau Pre-Order).
2. **Interactive Sample Reader (Ruang Baca Cuplikan):**
   - Pembaca langsung dapat membaca Bab 1–2 di dalam halaman (atau mode baca layar penuh) tanpa pindah aplikasi.
   - **Kontrol Pembaca:** Pengatur ukuran huruf (`A-` / `A+`), pilihan permukaan baca (**Kertas Arsip**, **Sepia Hangat**, **Tinta Malam**), penanda estimasi waktu baca, dan garis progres tipis `2px` di bagian paling atas layar.
   - **Akhir Cuplikan:** Penutup halus bergaya halaman buku dengan ajakan melanjutkan ke edisi cetak/digital.
3. **Lampiran Ilustrasi Kunci (Scene Exhibits):**
   - Galeri horizontal/editorial untuk 4–6 ilustrasi adegan penting dari buku tersebut. Setiap gambar diberi nomor lampiran (`LAMP. 01`), judul adegan, dan tombol perbesar (*lightbox* bersih) dengan mempertahankan rasio asli gambar.

### 5.3 Brankas Semesta — Interactive Lore & Artifact Vault (`/semesta/[series]`)
Dirancang untuk semesta *Cincin Nol* (dan mendukung semesta seri lain di kemudian hari) dengan pengalaman seperti membuka lemari arsip investigasi:

1. **Spoiler Guard (Pengaman Spoiler Global):**
   - Bilah kontrol tetap di bagian atas halaman: *"Batas bacaan saya: [Belum Baca] [Buku I] [Buku II] [Semua]"* (disimpan di `localStorage`).
   - Informasi di luar batas bacaan pengunjung otomatis tertutup **Redacted Bar** (blok tinta sensor gelap). Pengunjung tetap bisa mengeklik satu per satu blok sensor jika secara sadar ingin membukanya.
2. **Indeks 27 Pathways of Science:**
   - Filter interaktif berdasarkan **7 Cluster** dan pencarian cepat nama Jalur/Sequence.
   - Klik pada salah satu Pathway membuka *slide-over drawer* bergaya lembar klasifikasi resmi (bukan *popup modal* standar) yang memuat ringkasan konsep, urutan Sequence yang aman dari spoiler, dan keterkaitannya dengan cerita.
3. **Arsip Artefak Dual-Use (`ARK-0-001`, dll.):**
   - Kartu berkas bernomor seri (mis. `ARK-0-001 — Detak Cincin Nol`, `ARK-III-041`) dengan stempel kelas bahaya (`Kelas V` hingga `Kelas 0`), asal anomali, dan protokol penyegelan. Catatan rahasia disajikan dengan interaksi teks tersensor (*click-to-reveal*).
4. **Indeks Tokoh Utama:**
   - Profil ringkas karakter kunci (*Yoga Vernanda*, *Larasati Kael*, *Bima Prawira*, *Inspektur Bramantyo*, *Ardian Voss*) menampilkan peran, satu kutipan dialog ikonik, dan tautan ke buku kemunculan pertama.

### 5.4 Hub Adaptasi & Profil Penulis (`/adaptasi` & `/penulis`)
- **Hub Adaptasi Visual:** Menampilkan cuplikan serial animasi 2D dan *3D Sequence Showcase* menggunakan pola *video facade* (gambar pratinjau ringan yang baru memuat pemutar video saat diklik) agar kecepatan situs tidak turun.
- **Profil Penulis:** Biografi singkat Diva Yoga Vernanda, catatan proses kreatif, daftar lengkap rilis, tautan media sosial/kontak penerbitan, serta satu blok berlangganan kabar rilis buku (1 kolom email + 1 tombol, tanpa *pop-up* menghalangi layar).

## 6. Koreografi Motion & Mikro-Interaksi

Prinsip gerak yang digunakan adalah **Presisi Mekanis & Editorial**: semua animasi memakai kurva perlambatan halus (`cubic-bezier(0.22, 1, 0.36, 1)`), durasi singkat (`200ms–450ms`), dan tidak pernah menghambat kendali *scroll* pengguna (*no scroll-hijacking*).

| Interaksi | Perilaku Visual | Tujuan Pengalaman |
| :--- | :--- | :--- |
| **Inspeksi Buku di Hero** | Transisi rotasi halus CSS 3D saat pengguna memilih sudut *Depan / Punggung / Belakang* atau menggeser kursor secara ringan. | Memberi rasa fisik buku cetak nyata tanpa beban GPU berat. |
| **Singkap Teks Redacted** | Saat blok sensor diklik, blok tinta menyusut dari kiri ke kanan mengungkap teks di baliknya. | Membangun atmosfer investigasi dan melindungi pembaca dari spoiler tidak sengaja. |
| **Transisi Halaman** | *Cross-fade* lembut menggunakan Astro View Transitions API saat berpindah dari rak katalog ke dossier buku. | Menjaga kontinuitas visual layaknya membalik lembar arsip. |
| **Hover Katalog Buku** | Sampul bergeser naik tipis (`-4px`) disertai garis bawah aksen kuningan yang memanjang halus; tanpa efek zoom berlebihan. | Umpan balik taktil yang tenang dan dewasa. |
| **Aksesibilitas Gerak** | Mematuhi `@media (prefers-reduced-motion: reduce)` dengan mengganti seluruh transisi gerak menjadi pergantian instan/fade halus. | Ramah untuk semua perangkat dan pengguna sensitif gerak. |

## 7. Arsitektur Teknis & Skema Konten

### 7.1 Rekomendasi Tech Stack
- **Framework:** **Astro** (Static Site Generation + *Islands Architecture*) — menghasilkan halaman HTML super ringan, SEO sangat kuat, dan hanya memuat JavaScript pada komponen yang benar-benar interaktif (inspeksi buku, *Sample Reader*, *Spoiler Guard*).
- **Styling:** **Tailwind CSS** yang dikonfigurasi ketat dengan *Design Tokens* pada Bagian 4.
- **Interaktivitas:** Komponen ringan (Vanilla TypeScript atau Preact/React Islands) + CSS Transitions / Motion secukupnya.
- **Manajemen Konten:** **Astro Content Collections (MDX + JSON)** di dalam repositori. Opsional: hubungkan **Keystatic** agar penulis bisa menambah buku, mengedit bab cuplikan, atau memperbarui progres penulisan lewat antarmuka visual lokal tanpa menyentuh kode.
- **Hosting & CDN:** Cloudflare Pages atau Vercel (gratis, HTTPS otomatis, *edge caching* cepat untuk pembaca di Indonesia).

### 7.2 Skema Data Inti (Multi-Novel Ready)

Menambah novel baru cukup dengan membuat satu file MDX di folder `src/content/books/`:

```yaml
# Contoh frontmatter: src/content/books/cincin-nol-01.mdx
slug: "cincin-nol-kalkulasi-di-balik-kabut"
title: "Cincin Nol: Kalkulasi di Balik Kabut"
series: "Cincin Nol"
bookNumber: 1
totalBooksInSeries: 5
status: "available" # available | writing | planned
progressPercent: 100
publishedYear: 2026
pageCount: 467
chapterCount: 25
format: "Hardcover B5"
spineWidthMm: 31.2
themeAccent: "#B08448"
coverFront: "/images/books/cincin-nol-1-front.webp"
coverSpine: "/images/books/cincin-nol-1-spine.webp"
coverBack: "/images/books/cincin-nol-1-back.webp"
epigraph: "Di pelabuhan yang lupa bentuk langit, setiap jejak adalah persamaan yang menunggu dipecahkan."
buyLinks:
  - label: "Edisi Cetak (Penerbit / Marketplace)"
    url: "[URL_PEMBELIAN_UTAMA]"
hasSampleChapter: true
```

Skema entri *lore* di folder `src/content/lore/`:

```yaml
# Contoh frontmatter: src/content/lore/ark-0-001.mdx
id: "ark-0-001"
code: "ARK-0-001"
title: "Detak Cincin Nol"
series: "Cincin Nol"
category: "artifact" # pathway | artifact | character | location
classification: "Kelas 0 — Artefak Dual-Use"
spoilerLevel: "book-1" # none | book-1 | book-2 | book-3 | book-4 | book-5
summary: "Anomali artefak tingkat tertinggi yang berkaitan langsung dengan resonansi Cincin Nol."
redactedNotes:
  - "Protokol penyegelan hanya tercatat dalam arsip internal tingkat atas."
```

### 7.3 Standar Performa, SEO & Aksesibilitas
- **Performa:** Skor Lighthouse **Performance ≥ 95** di perangkat seluler, *First Contentful Paint* `< 1.5 detik` pada jaringan 4G standar. Semua gambar menggunakan format **WebP/AVIF** dengan ukuran responsif (`srcset`) dan `loading="lazy"` di bawah lipatan.
- **SEO & Berbagi Tautan:** Meta tag Open Graph (`og:title`, `og:description`, `og:image` sampul buku) dan Twitter Card dinamis per buku agar tautan yang dibagikan ke WhatsApp, X, atau Instagram tampil rapi.
- **Aksesibilitas:** Kontras teks minimal WCAG AA (`≥ 4.5:1`), navigasi penuh menggunakan keyboard (`Tab` / `Esc` untuk menutup *drawer* dan *lightbox*), serta struktur heading HTML semantik.

## 8. Roadmap Rilis & Checklist Audit Kualitas

### Fase 1 — MVP (Siap Peluncuran *Buku I*)
1. Implementasi *Design System* Noir-Archival (Mode Kertas & Mode Malam) beserta tipografi editorial.
2. Beranda dengan Hero Buku Fisik Interaktif (*Buku I*), Rak Katalog Pentalogi *Cincin Nol*, dan Papan Progres Naskah.
3. Halaman Dossier Buku + **Interactive Sample Reader** (Bab 1 *Kalkulasi di Balik Kabut*) + tautan pembelian.
4. Halaman Tentang Penulis & formulir kabar rilis.

### Fase 2 — Ekspansi Interaktif & Semesta
1. **Brankas Semesta (Lore Vault)** lengkap dengan *Spoiler Guard*, katalog *27 Pathways of Science*, dan berkas *Artefak Dual-Use* berfitur *redacted text*.
2. Hub Adaptasi Visual (cuplikan animasi 2D & *3D Sequence Showcase*).
3. Peta interaktif kota **Veritas-Selatan** dengan penanda lokasi peristiwa kunci di tiap mini-arc.

### Checklist Audit Visual Sebelum Tayang (Anti-AI-Slop Gate)
- [ ] Tidak ada gradien neon ungu/biru, *glassmorphism* berlebihan, atau ikon generik di seluruh halaman.
- [ ] Seluruh teks baca pada *Sample Reader* memiliki lebar baris 55–70 karakter dan nyaman dibaca di layar ponsel maupun desktop.
- [ ] Pengunjung dapat berpindah dari Beranda ke halaman baca Bab 1 dalam maksimal 2 klik.
- [ ] Menambah novel atau entri *lore* baru cukup dengan menambah file MDX tanpa mengubah kode komponen.
- [ ] Situs lulus uji performa seluler (Lighthouse ≥ 95) dan animasi tetap mulus pada perangkat tanpa GPU diskrit.
