export type Project = { id: string; title: string; description: string; image: string; tags: string[]; url: string; github?: string };
export type Experience = { id: string; title: string; organization: string; period: string; location?: string; description: string };
export type Certificate = { id: string; title: string; issuer: string; year: string; image: string };
export type Award = { id: string; title: string; issuer: string; year: string; image: string };
export type Profile = { id: string; name: string; role: string; bio: string; about: string; email: string; phone: string; location: string; github: string; instagram: string; tiktok: string; portrait: string };
export type PortfolioData = { projects: Project[]; experiences: Experience[]; certificates: Certificate[]; awards: Award[]; profile: Profile };

export const initialPortfolio: PortfolioData = {
  profile: {
    id: "main",
    name: "Leo Anindya Putra Nugraha",
    role: "Front-End Developer & SEO Specialist",
    bio: "Mahasiswa semester 8 kelas karyawan S1 Teknik Informatika Universitas Pamulang. Berpengalaman sebagai Front-End Developer & SEO Specialist Intern di PT Solusi Klik Indonesia, membangun website responsif dengan React, Next.js, dan Laravel.",
    about: "Saya mahasiswa semester 8 kelas karyawan Program Studi Teknik Informatika di Universitas Pamulang. Menjalani kuliah sambil bekerja membentuk saya disiplin, adaptif, dan punya manajemen waktu yang baik. Fokus saya pengembangan aplikasi web, antarmuka yang nyaman dipakai, dan optimasi SEO. Saya mampu bekerja mandiri maupun dalam tim, komunikatif, dan siap berkontribusi profesional.",
    email: "leonkinxx@gmail.com", phone: "+62 857-4784-4658", location: "Tangerang, Banten",
    github: "https://github.com/leonkinx", instagram: "https://instagram.com/leonkinx", tiktok: "https://tiktok.com/@leonkinx", portrait: "/images/leo.jpeg"
  },
  projects: [
    { id: "furawa-cafe", title: "Furawa Cafe", description: "Website kafe beserta panel admin untuk mengelola informasi dan konten Furawa Cafe.", image: "/images/dashboard.png", tags: ["Laravel", "MySQL"], url: "https://furawacafe.rf.gd" },
    { id: "resepsionis-hotel", title: "Sistem Resepsionis Hotel", description: "Sistem hotel untuk reservasi, check-in/check-out, pembayaran, dan laporan.", image: "/images/resepsionis.png", tags: ["React", "Laravel", "MySQL"], url: "https://resepsionis-hotel.rf.gd" },
    { id: "qr-ordering", title: "Pemesanan Berbasis QR Code", description: "Alur pemesanan digital melalui QR Code dengan aplikasi web dan panel pengelolaan.", image: "/images/project-cafe.svg", tags: ["PHP", "Laravel", "Vite", "MySQL"], url: "#" },
    { id: "weather-prediction", title: "Sistem Prediksi Cuaca", description: "Aplikasi cuaca berbasis React yang menampilkan informasi cuaca dari API Open-Meteo.", image: "/images/prediksi-cuaca.png", tags: ["React", "Node.js", "Open-Meteo API"], url: "#" },
    { id: "fish-shop", title: "Fish Shop E-commerce", description: "Website e-commerce toko ikan dengan frontend web dan backend Go.", image: "/images/fishshop.png", tags: ["HTML/CSS", "Golang", "MySQL"], url: "#" },
    { id: "garage-auto-89", title: "GarageAuto89", description: "Sistem bengkel untuk mendukung layanan dan pencatatan operasional GarageAuto89.", image: "/images/project-garage.svg", tags: ["Sistem bengkel"], url: "#" }
  ],
  experiences: [
    { id: "solusi-klik", title: "Front-End Developer & SEO Specialist Intern", organization: "PT Solusi Klik Indonesia", period: "10 Agustus–5 November 2026", location: "Karawaci", description: "Membangun dan mengoptimasi website WordPress/React, mengerjakan SEO on-page, serta membuat laporan melalui spreadsheet." },
    { id: "furawa-barista", title: "Barista & Kasir", organization: "Furawa Cafe", period: "Pengalaman kerja", description: "Membuat minuman sesuai standar, menangani transaksi tunai dan non-tunai, serta melayani pelanggan." },
    { id: "sales-canvassing", title: "Sales Canvassing", organization: "Sales Lapangan", period: "Pengalaman kerja", description: "Mengunjungi toko kelontong, menawarkan produk, dan mencatat hasil kunjungan." }
  ],
  certificates: [], awards: []
};

export const portfolioSkills = [
  { name: "React", icon: "react", color: "#61DAFB", url: "https://react.dev/" }, { name: "Next.js", icon: "next", color: "var(--text)", url: "https://nextjs.org/docs" },
  { name: "JavaScript", icon: "javascript", color: "#F7DF1E", url: "https://developer.mozilla.org/docs/Web/JavaScript" }, { name: "HTML5", icon: "html5", color: "#E34F26", url: "https://developer.mozilla.org/docs/Web/HTML" },
  { name: "CSS3", icon: "css3", color: "#1572B6", url: "https://developer.mozilla.org/docs/Web/CSS" }, { name: "PHP", icon: "php", color: "#777BB4", url: "https://www.php.net/docs.php" },
  { name: "Laravel", icon: "laravel", color: "#FF2D20", url: "https://laravel.com/docs" }, { name: "WordPress", icon: "wordpress", color: "#21759B", url: "https://wordpress.org/documentation/" },
  { name: "Node.js", icon: "node", color: "#339933", url: "https://nodejs.org/docs/latest/api/" }, { name: "MySQL", icon: "mysql", color: "#4479A1", url: "https://dev.mysql.com/doc/" },
  { name: "Git", icon: "git", color: "#F05032", url: "https://git-scm.com/doc" }, { name: "GitHub", icon: "github", color: "var(--text)", url: "https://docs.github.com/" },
  { name: "VS Code", icon: "vscode", color: "#007ACC", url: "https://code.visualstudio.com/docs" }, { name: "Postman", icon: "postman", color: "#FF6C37", url: "https://learning.postman.com/docs/" },
  { name: "Canva", icon: "canva", color: "#00C4CC", url: "https://www.canva.com/designschool/" }, { name: "CapCut", icon: "capcut", color: "var(--text)", url: "https://www.capcut.com/resource" },
  { name: "MS Office", icon: "office", color: "#D83B01", url: "https://support.microsoft.com/office" }
];
