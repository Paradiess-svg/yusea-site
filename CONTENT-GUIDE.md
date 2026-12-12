# Panduan Konten — YUSEA Website (Prototype)

Dokumen ini menjelaskan **bagian mana yang boleh diubah** di source code, supaya
prototype ini gampang dipresentasikan ke director dan nanti gampang dipindahkan
ke Elementor / WordPress.

Semua konten yang bisa diubah ditandai komentar `[EDITABLE]` di file HTML.
Cari `[EDITABLE]` di file untuk menemukan bagian yang dimaksud.

> **Aturan aman:** ubah teks, `src` gambar, dan `href` link. Jangan mengubah
> nama `class`, `id`, atau susunan tag — itu yang mengatur desain dan animasi.

---

## 1. Struktur folder & URL

| URL | File | Halaman |
|---|---|---|
| `/` | `index.html` | Home |
| `/about/` | `about/index.html` | About Us |
| `/programs/` | `programs/index.html` | Flagship Programs |
| `/knowledge/` | `knowledge/index.html` | Knowledge Portal |
| `/chapters/` | `chapters/index.html` | Regional Chapters |
| `/contact/` | `contact/index.html` | Contact |

Semua halaman memakai aset yang sama di `assets/`:

- `assets/css/style.css` — seluruh style + variabel warna/font.
- `assets/js/main.js` — menu mobile, header sticky, tab, animasi.
- `assets/img/` — foto dan bendera.

### Preview lokal

URL bersih (`/about/`, bukan `about.html`) butuh web server kecil. Jangan buka
langsung lewat double-click `index.html` karena browser akan menampilkan daftar
folder saat klik menu.

Pilihan paling gampang:

1. **VS Code + Live Server** → klik kanan `index.html` → *Open with Live Server*.
2. **Python** (dari folder `yusea-site`):

   ```bash
   python -m http.server 8000
   ```

   lalu buka `http://localhost:8000/`.

Saat di-upload ke GitHub Pages (atau hosting statis apa pun), URL `/about/`
otomatis memakai `about/index.html`.

---

## 2. Home — `index.html`

| Bagian | Yang bisa diubah | Catatan |
|---|---|---|
| Header / menu | Teks menu, tombol **Join Network** | `aria-current="page"` menandai menu aktif |
| **Hero** | Foto latar, label kecil, judul, paragraf, 2 tombol, strip negara | Foto: `assets/img/singapore-day.jpg` |
| **Vision banner** | Satu kalimat visi | Latar kuning, teks tengah |
| **About Us** | 2 paragraf, foto, kartu *Our focus* | Foto: `assets/img/philippines.jpg` |
| **Mission** | 3 kartu: Connecting, Training & Equipping, Empowering | Judul + deskripsi |
| **By the Numbers** | 4 angka + label | Angka otomatis count-up; tulis angka akhir saja |
| **Flagship Programs** | 1 kartu besar + 4 kartu program | Judul, label, deskripsi, tombol |
| **What We Cover** | 8 chip tema | Tambah/hapus `<li class="chip">`; warna lewat `--c` |
| **Knowledge Portal** | Judul, paragraf, 5 baris tabel output | Tiap baris: judul, kategori, tahun, link |
| **Chapters** | 4 kartu negara + kartu kuning CTA | Foto & status Active/Coming Soon |
| **Membership** | Judul, paragraf, 3 kartu | Board, Network Map, Organisation |
| Footer | Deskripsi, menu, link sosial | Link `#` ditandai `data-todo` |

---

## 3. About Us — `about/index.html`

| Bagian | Yang bisa diubah |
|---|---|
| Hero | Foto (`indonesia.jpg`), breadcrumb, judul, paragraf |
| **Our Story** (`#story`) | 2 paragraf + foto (`philippines.jpg`) |
| **Vision & Mission** (`#vision`) | Kalimat visi + 3 kartu misi |
| **Theory of Change** (`#theory`) | Judul/deskripsi; kotak placeholder diganti gambar dari Comms |
| **Organisational Structure** (`#organisation`) | Paragraf + nama tim di bagan |
| **Partners & Networks** (`#partners`) | 4 grup partner; tambah/hapus `<li class="logo-tile">` |
| **Annual Reports** (`#reports`) | Tahun di cover + link Download PDF |
| **Face of YUSEA** (`#face`) | Nama + role tiap orang; ganti placeholder foto dengan `<img>` |

Tab di atas halaman (`#story`, `#vision`, dst.) otomatis mengikuti `id` section.
Kalau menambah section baru, tambahkan juga satu `<a href="#id-baru">` di
`.tabs__list`.

---

## 4. Flagship Programs — `programs/index.html`

| Bagian | Yang bisa diubah |
|---|---|
| Hero | Foto (`singapore-night.jpg`), judul, paragraf |
| **Symposium** (`#symposium`) | 2 paragraf, kotak 2026, foto (`vietnam.jpg`), 4 angka 2025 |
| **Mentorship** (`#mentorship`) | Label, judul, paragraf, kartu *Who should apply*, 2 tombol, daftar 01–05, 2 quote |
| **URBANovation** (`#urbanovation`) | Paragraf, 2 tombol, logo placeholder, 4 highlight |
| **COP ToT & CED9** (`#cop-tot`) | 2 kartu kegiatan (label, judul, isi, link) |
| **Events Gallery** (`#events`) | 7 kartu event; thumbnail bisa diganti foto asli |
| **Calendar** (`#calendar`) | Baris event: tanggal, nama, kota, tombol/status |

---

## 5. Knowledge Portal — `knowledge/index.html`

| Bagian | Yang bisa diubah |
|---|---|
| Hero | Foto (`vietnam.jpg`), judul, paragraf |
| **What is the Knowledge Hub?** (`#hub`) | 2 paragraf + 5 domain (01–05) |
| **What We Cover** (`#cover`) | Tabel 8 thematic area (tema + kegiatan) |
| **By the Numbers** (`#numbers`) | 5 angka + label (count-up otomatis) |
| **From the Archive** (`#archive`) | Baris tabel: judul, tipe, tahun, region, link |
| **Partner with YUSEA** (`#partner`) | Judul, 2 paragraf, tombol kontak |

Filter archive memakai atribut `data-type` di setiap baris:

- `publication`, `podcast`, `paper`, `brief`, `report`

Tombol filter (`data-filter`) ada di atas tabel. Kalau menambah tipe baru,
tambahkan tombol filter dengan `data-filter="tipe-baru"`.

---

## 6. Chapters — `chapters/index.html`

Setiap negara punya satu `<article class="chapter-detail">`:

- Foto kota dan bendera (`assets/img/`).
- Nama chapter + kode `YU…` (contoh `YUSGP`).
- Status: `tag--red` = **Active**, `tag--black` = **Coming Soon**.
- Chapter lead, Instagram, email (masih placeholder).
- Deskripsi 1–2 baris.
- Link kontak chapter.

CTA kuning di bawah halaman juga bisa diubah (judul, paragraf, tombol).

---

## 7. Contact — `contact/index.html`

- **4 kartu kontak**: Partnerships, Chapters, Start a Chapter, Get Involved.
  Ganti `href` tombol dengan email/form asli. Link yang belum ada memakai
  `href="#"` + `data-todo`.
- **General enquiries**: `hello@yusea.org` masih placeholder.
- **Social Media**: 5 kartu; ganti link dan (kalau ada) ikon SVG.

---

## 8. Daftar gambar

| File | Dipakai di | Ukuran sekarang | Saran |
|---|---|---|---|
| `singapore-day.jpg` | Hero Home + hero Chapters | 720×1024 | **Ganti ≥2400px lebar** untuk hero |
| `singapore-night.jpg` | Hero Programs + kartu chapter SG | 1600×1068 | OK |
| `philippines.jpg` | About + kartu chapter PH + hero Contact | 1600×1200 | OK |
| `indonesia.jpg` | Hero About + kartu chapter ID | 1201×1600 | OK |
| `vietnam.jpg` | Hero Knowledge + symposium + kartu VN | 1600×1067 | OK |
| `flag-*.png` | Bendera di kartu chapter | 192×128 | OK |

**Cara ganti foto:** timpa file dengan nama yang sama di `assets/img/`. Semua
halaman otomatis memakai foto baru. Kalau nama file berubah, sesuaikan juga
atribut `src` di HTML (cari nama file lama).

---

## 9. Angka statistik & animasi

Angka ada di elemen:

```html
<span class="stat__value">1000+</span>
```

Cukup tulis angka akhir + tanda `+` kalau perlu. Saat masuk layar, angka
otomatis menghitung dari 0. Tidak perlu menambahkan JavaScript.

Durasi animasi dan jeda antar blok ada di `assets/js/main.js` (bagian
`[EDITABLE]`). Animasi otomatis dimatikan untuk pengguna yang mengaktifkan
*reduced motion* di perangkatnya.

---

## 10. Link yang masih placeholder

Cari `data-todo` di seluruh HTML:

```bash
# VS Code: Ctrl+Shift+F lalu cari data-todo
```

Contoh isinya: link PDF annual report, form pendaftaran mentorship, email
partnerships/chapters/recruitment, link Substack & podcast, dan foto kegiatan.

`data-todo` tidak terlihat oleh pengunjung — itu penanda untuk tim internal.
Kalau link asli sudah ada, ganti `href="#"` dan hapus `data-todo`.

---

## 11. Kalau nanti pindah ke Elementor / WordPress

Prototype ini disusun per section, jadi pemetaannya cukup langsung:

| Di prototype | Di Elementor |
|---|---|
| `<section class="section">` | Container / Section |
| `.section-heading` | Heading + Text Editor widget |
| `.grid` + `.card` | Loop Grid atau beberapa container |
| `.stat` + `.stat__value` | Counter widget (aktifkan animasi count-up) |
| `.tabs` | Anchor menu / Menu widget dengan link ke section ID |
| Header sticky transparan → putih | Elementor Pro Header + *Sticky* + *Transparent Header*, atur efek scroll |
| Animasi masuk | *Entrance Animation* (Slide In Up) di tab Advanced |
| `.btn` | Button widget |
| `assets/img/...` | Gambar di Media Library |

Slug halaman di WordPress sebaiknya sama dengan folder prototype:
`about`, `programs`, `knowledge`, `chapters`, `contact`.

Yang **tidak** perlu dibawa ke Elementor: class CSS, `data-*` internal, dan
komentar HTML. Yang perlu dibawa: teks final, gambar final, link final, dan
urutan section.

---

## 12. Checklist sebelum presentasi

- [ ] Semua foto placeholder sudah diganti (terutama hero Home ≥2400px).
- [ ] Angka statistik sudah final.
- [ ] Email & form sudah diisi (tidak lagi `href="#"`).
- [ ] Menu aktif di setiap halaman sudah benar.
- [ ] Coba di HP: header putih saat scroll, tab section bisa dibuka/ditutup.
- [ ] Coba klik semua menu & tombol — tidak ada halaman 404.
