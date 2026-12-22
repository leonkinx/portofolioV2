create extension if not exists pgcrypto;

create table if not exists public.projects (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  description text not null default '',
  image text not null default '',
  tags text[] not null default '{}',
  url text not null default '',
  github text,
  created_at timestamptz not null default now()
);
create table if not exists public.experiences (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  organization text not null default '',
  period text not null default '',
  location text not null default '',
  description text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists public.certificates (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  issuer text not null default '',
  year text not null default '',
  image text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists public.awards (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  issuer text not null default '',
  year text not null default '',
  image text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists public.profile (
  id text primary key default 'main',
  name text not null,
  role text not null default '',
  bio text not null default '',
  about text not null default '',
  email text not null default '',
  phone text not null default '',
  location text not null default '',
  github text not null default '',
  instagram text not null default '',
  tiktok text not null default '',
  portrait text not null default '/images/portrait.svg',
  updated_at timestamptz not null default now()
);

-- Keep existing installations compatible when this schema is reapplied.
alter table public.profile add column if not exists phone text not null default '';
alter table public.profile add column if not exists location text not null default '';
alter table public.experiences add column if not exists location text not null default '';

alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.certificates enable row level security;
alter table public.awards enable row level security;
alter table public.profile enable row level security;
-- The app reads and writes through the server-only service role key. Never expose it in the browser.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio', 'portfolio', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif','image/svg+xml'])
on conflict (id) do update set public = true, file_size_limit = 5242880;

insert into public.projects (id,title,description,image,tags,url) values
('furawa-cafe','Furawa Cafe','Website kafe beserta panel admin untuk mengelola informasi dan konten Furawa Cafe.','/images/dashboard.png',array['Laravel','MySQL'],'https://furawacafe.rf.gd'),
('resepsionis-hotel','Sistem Resepsionis Hotel','Sistem hotel untuk reservasi, check-in/check-out, pembayaran, dan laporan.','/images/resepsionis.png',array['React','Laravel','MySQL'],'https://resepsionis-hotel.rf.gd'),
('qr-ordering','Pemesanan Berbasis QR Code','Alur pemesanan digital melalui QR Code dengan aplikasi web dan panel pengelolaan.','/images/project-cafe.svg',array['PHP','Laravel','Vite','MySQL'],'#'),
('weather-prediction','Sistem Prediksi Cuaca','Aplikasi cuaca berbasis React yang menampilkan informasi cuaca dari API Open-Meteo.','/images/prediksi-cuaca.png',array['React','Node.js','Open-Meteo API'],'#'),
('fish-shop','Fish Shop E-commerce','Website e-commerce toko ikan dengan frontend web dan backend Go.','/images/fishshop.png',array['HTML/CSS','Golang','MySQL'],'#'),
('garage-auto-89','GarageAuto89','Sistem bengkel untuk mendukung layanan dan pencatatan operasional GarageAuto89.','/images/project-garage.svg',array['Sistem bengkel'],'#')
on conflict (id) do update set title = excluded.title, description = excluded.description, image = excluded.image, tags = excluded.tags, url = excluded.url;
insert into public.experiences (id,title,organization,period,location,description) values
('solusi-klik','Front-End Developer & SEO Specialist Intern','PT Solusi Klik Indonesia','10 Agustus–5 November 2026','Karawaci','Membangun dan mengoptimasi website WordPress/React, mengerjakan SEO on-page, serta membuat laporan melalui spreadsheet.'),
('furawa-barista','Barista & Kasir','Furawa Cafe','Pengalaman kerja','','Membuat minuman sesuai standar, menangani transaksi tunai dan non-tunai, serta melayani pelanggan.'),
('sales-canvassing','Sales Canvassing','Sales Lapangan','Pengalaman kerja','','Mengunjungi toko kelontong, menawarkan produk, dan mencatat hasil kunjungan.')
on conflict (id) do update set title = excluded.title, organization = excluded.organization, period = excluded.period, location = excluded.location, description = excluded.description;
insert into public.profile (id,name,role,bio,about,email,phone,location,github,instagram,tiktok,portrait) values
('main','Leo Anindya Putra Nugraha','Front-End Developer & SEO Specialist','Mahasiswa semester 8 kelas karyawan S1 Teknik Informatika Universitas Pamulang. Berpengalaman sebagai Front-End Developer & SEO Specialist Intern di PT Solusi Klik Indonesia, membangun website responsif dengan React, Next.js, dan Laravel.','Saya mahasiswa semester 8 kelas karyawan Program Studi Teknik Informatika di Universitas Pamulang. Menjalani kuliah sambil bekerja membentuk saya disiplin, adaptif, dan punya manajemen waktu yang baik. Fokus saya pengembangan aplikasi web, antarmuka yang nyaman dipakai, dan optimasi SEO. Saya mampu bekerja mandiri maupun dalam tim, komunikatif, dan siap berkontribusi profesional.','leonkinxx@gmail.com','+62 857-4784-4658','Tangerang, Banten','https://github.com/leonkinx','https://instagram.com/leonkinx','https://tiktok.com/@leonkinx','/images/leo.jpeg')
on conflict (id) do update set name = excluded.name, role = excluded.role, bio = excluded.bio, about = excluded.about, email = excluded.email, phone = excluded.phone, location = excluded.location, github = excluded.github, instagram = excluded.instagram, tiktok = excluded.tiktok, portrait = excluded.portrait;
