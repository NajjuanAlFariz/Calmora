# Calmora

![Calmora — Mental Well-Being Platform](./public/calmora-cover.webp)

Calmora adalah aplikasi web platform kesehatan mental yang dirancang dengan nuansa pastel blush & berry yang tenang dan ramah. Proyek ini dibangun ulang dari desain **Calmora** di FigCraft ke dalam Next.js App Router menggunakan data dummy interaktif.

## Fitur & Halaman

- **`/` — Landing Page**: Hero section, 12 spesialisasi terapis, artikel pilihan (*Curated & Brewed Over Coffee!*), 5 kuis unggulan, dan CTA.
- **`/council` — Professional Advisory Council**: Daftar psikolog & konselor (`Dr. Adul Hamid`, `Dr. Najwan Raka Andeeka`) dengan modal booking sesi dummy.
- **`/quiz` — Quizzes Listing**: Grid 10 kuis refleksi kesehatan mental.
- **`/quiz/[slug]` — Interactive Quiz & Result Modal**: 10 pertanyaan pilihan ganda radio pill dengan perhitungan skor dinamis (`/40`), input email pengiriman hasil, dan tombol ulangi kuis.
- **`/chatbot` — Calm.ai**: Asisten virtual kesehatan mental dengan prompt pill, 3 chip saran cepat, dan balasan dummy interaktif.
- **`/articles` — Articles**: Kumpulan artikel kesehatan mental lengkap dengan modal pembaca artikel.
- **`/mood-tracker` — Mood Tracker**: Pencatatan suasana hati harian dengan riwayat dummy interaktif.
- **`/sign-in` & `/sign-up` — Auth**: Halaman masuk & daftar bergaya split card dengan toggle password dan penyimpanan akun dummy di `localStorage`.
- **`/profile` — Account Information**: Profil pengguna (`General Information`, `Security` dengan toggle lihat password, dan `Log out`).

## Tech Stack

- **Next.js 16.5.3** (App Router, Turbopack, Cache Components)
- **React 19.3.1**
- **TypeScript 5**
- **Tailwind CSS v4**
- **Google Fonts**: Poppins & Quicksand

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build Produksi & Lint

```bash
npm run lint
npm run build
npm run start
```

> Catatan: Seluruh data pada aplikasi ini (psikolog, artikel, balasan Calm.ai, akun, booking sesi, dan pengiriman hasil kuis) bersifat **dummy / simulasi frontend**.
