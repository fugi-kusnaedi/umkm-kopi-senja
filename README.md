# Kopi Senja — Landing Page UMKM

Landing page produk/UMKM bertema kopi lokal, dibuat sebagai pengerjaan **Modul 9: Eksplorasi Library Desain & UI Modern di Next.js**. Proyek ini memadukan komponen UI dari **shadcn/ui**, animasi **Motion**, ikon **Lucide React**, dan **Tailwind CSS** di atas **Next.js 16 + TypeScript**.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- shadcn/ui (Button, Card, Badge)
- Motion (`motion/react`)
- Lucide React
- Node.js test runner untuk test unit kecil

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Untuk build produksi:

```bash
npm run build
npm start
```

## Fitur

- Landing page satu halaman: hero, menu produk, keunggulan, cara pesan, testimoni, CTA, dan footer.
- Desain responsif (mobile, tablet, desktop) dengan palet hangat tema "senja".
- Komponen siap pakai dari shadcn/ui: `Button`, `Card`, dan `Badge`.
- Animasi halus menggunakan Motion dan Marquee.
- Tombol aksi menghubungkan langsung ke WhatsApp dengan pesan produk yang sudah terisi.
- Struktur folder terpusat: `app/`, `components/`, `data/`, `lib/`, dan `tests/`.

## Struktur Folder

```text
app/
  layout.tsx       # metadata, font, global CSS, dark mode
  page.tsx         # halaman utama
  globals.css      # tema warna, variabel Tailwind, keyframe
components/
  aceternity/      # Spotlight, AnimatedCard, Marquee
  home/            # Navbar, Hero, Products, Features, Steps, Testimoni, CTA, Footer
  ui/              # komponen shadcn/ui (button, card, badge)
data/
  content.ts       # konten site, produk, fitur, testimoni, statistik
lib/
  format.ts        # format harga dan builder link WhatsApp
tests/
  format.test.ts
```

## Kustomisasi

1. Ganti identitas dan konten di `data/content.ts` (nama, lokasi, produk, harga, testimoni).
2. Ganti nomor WhatsApp di `data/content.ts` dengan format `62...` tanpa `+` atau spasi. Contoh yang dipakai adalah angka contoh.
3. Jika memakai gambar produk, simpan di `public/` dan gunakan `next/image` dengan ukuran yang sesuai.
4. Menambah komponen shadcn/ui:

```bash
npx shadcn@latest add <nama-komponen>
```

## Perintah Lainnya

```bash
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm test             # test unit
npm run format       # Prettier
```

## Catatan

Proyek ini dibuat untuk tujuan pembelajaran dan portofolio. Teks, harga, dan nomor kontak adalah contoh yang perlu diganti dengan data UMKM asli sebelum dipublikasikan.