# Leo Anindya Putra Nugraha — Portfolio

Portofolio single-page berbasis Next.js App Router, TypeScript, Tailwind CSS v4, dan Framer Motion. Memuat dashboard admin, autentikasi berbasis environment variable, serta Supabase Postgres dan Storage.

Portofolio memakai identitas dan data Leo, foto serta thumbnail lokal di `public/images`, toggle dark/light dengan preferensi tersimpan, ID card lanyard yang dapat ditarik, dan kumpulan skill dengan tautan ke dokumentasi resmi.

## Jalankan lokal

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`. Admin tersedia di `/admin/login`. Isi `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `SESSION_SECRET` di `.env.local`. Jika Supabase belum dikonfigurasi, halaman publik tetap memakai seed lokal; dashboard tampil dalam mode preview dan belum dapat menyimpan perubahan.

## Setup Supabase

1. Buat project di Supabase.
2. Buka **SQL Editor**, lalu jalankan seluruh isi `supabase/schema.sql`. Script membuat tabel `projects`, `experiences`, `certificates`, `awards`, `profile`, bucket publik `portfolio`, dan seed awal portofolio.
3. Di **Project Settings → API**, salin Project URL, anon key, dan service role key.
4. Isi environment variable berikut secara lokal dan di project Vercel:

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` — server only, jangan pernah memakai prefix `NEXT_PUBLIC_`.
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD`
   - `SESSION_SECRET` — rahasia acak panjang, minimal 32 karakter.

Admin mengelola CRUD proyek, pengalaman, sertifikat, awards, dan profil. File gambar maksimal 5 MB diunggah ke bucket Storage `portfolio`. Data seed ada di `data/portfolio.ts` dan juga di SQL seed untuk instalasi Supabase.

Perubahan database publik akan terlihat paling lambat setelah ISR 60 detik. Setelah menyimpan konten, kunjungi lagi halaman publik setelah interval tersebut.

## Deploy ke Vercel

1. Push repository ke GitHub, GitLab, atau Bitbucket, lalu impor repo di [Vercel](https://vercel.com/new).
2. Tambahkan semua environment variable di atas pada **Project Settings → Environment Variables** untuk Production (dan Preview bila dibutuhkan).
3. Pastikan SQL Supabase sudah dijalankan, lalu deploy. Vercel mendeteksi Next.js dan memakai `npm run build` otomatis.
4. Buka `/admin/login` di domain deploy dan login dengan `ADMIN_EMAIL` serta `ADMIN_PASSWORD`.

Build production lokal: `npm run build`.
# portofolioV2
