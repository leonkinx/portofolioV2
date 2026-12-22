"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, MotionConfig, animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check, ChevronRight, Coffee, Github, GraduationCap, LaptopMinimal, Mail, MapPin, Menu, Moon, Phone, SearchCheck, Sun, X } from "lucide-react";
import type { IconType } from "react-icons";
import { SiCss, SiGithub, SiGit, SiHtml5, SiJavascript, SiLaravel, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp, SiPostman, SiReact, SiWordpress } from "react-icons/si";
import { TbBrandOffice } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import type { Award as AwardType, Certificate, Experience, PortfolioData, Project } from "@/data/portfolio";
import { portfolioSkills } from "@/data/portfolio";

const sections = [{ label: "Home", id: "home" }, { label: "About", id: "about" }, { label: "Portfolio", id: "portfolio" }, { label: "Contact", id: "contact" }];
const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, .36, 1] } } } as const;
const stagger = { hidden: {}, show: { transition: { staggerChildren: .09 } } } as const;

function Preloader() {
  const [progress, setProgress] = useState(0); const [visible, setVisible] = useState(true); const reduceMotion = useReducedMotion();
  useEffect(() => { if (reduceMotion) { setProgress(100); const finish = window.setTimeout(() => setVisible(false), 120); return () => window.clearTimeout(finish); } const timer = window.setInterval(() => setProgress(p => { if (p >= 100) { window.clearInterval(timer); window.setTimeout(() => setVisible(false), 250); return 100; } return Math.min(100, p + Math.ceil(Math.random() * 8)); }), 50); return () => window.clearInterval(timer); }, [reduceMotion]);
  return <AnimatePresence>{visible && <motion.div className="preloader" exit={{ opacity: 0 }} transition={{ duration: .4 }}><div className="preloader-count"><span>{progress}</span><span className="text-blue-500">%</span></div><p className="preloader-label">Memuat assets...</p><div className="preloader-track"><motion.div className="preloader-bar" animate={{ width: `${progress}%` }}/></div></motion.div>}</AnimatePresence>;
}

function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => { setLight(document.documentElement.dataset.theme === "light"); }, []);
  function toggle() { const next = !light; setLight(next); document.documentElement.dataset.theme = next ? "light" : "dark"; localStorage.setItem("leo-theme", next ? "light" : "dark"); }
  return <button onClick={toggle} aria-label={light ? "Aktifkan dark mode" : "Aktifkan light mode"} title={light ? "Dark mode" : "Light mode"} className="theme-toggle">{light ? <Moon size={16}/> : <Sun size={16}/>}</button>;
}

function Navbar() {
  const [active, setActive] = useState("home"); const [open, setOpen] = useState(false);
  useEffect(() => { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-35% 0px -55% 0px" }); sections.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); }); return () => observer.disconnect(); }, []);
  return <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2"><nav className="nav-pill"><div className="hidden items-center sm:flex">{sections.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setActive(item.id)} className={`nav-link ${active === item.id ? "is-active" : ""}`}>{active === item.id && <motion.span layoutId="nav-active" className="nav-active-bg" transition={{ type: "spring", stiffness: 380, damping: 30 }}/>}<span className="relative">{item.label}</span></a>)}</div><button onClick={() => setOpen(v => !v)} aria-label="Menu" className="mobile-menu sm:hidden">{open ? <X size={17}/> : <Menu size={17}/>}</button><ThemeToggle/></nav>{open && <div className="mobile-nav sm:hidden">{sections.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => { setActive(item.id); setOpen(false); }} className="mobile-nav-link">{item.label}</a>)}</div>}</div>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  const words = title.split(" ");
  return <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .35 }} className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{words.map((word, index) => <motion.span key={`${word}-${index}`} className="inline-block mr-[.25em]" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .09, duration: .45 }}>{word}</motion.span>)}</h2>{text && <p className="section-intro">{text}</p>}</motion.div>;
}

function SocialMark({ name }: { name: string }) { return name === "Instagram" ? <span className="social-glyph">◎</span> : name === "GitHub" ? <Github size={17}/> : <span className="social-glyph">♪</span>; }

const Lanyard = dynamic(() => import("./interactive-lanyard"), { ssr: false, loading: () => <div className="lanyard-stage lanyard-loading" aria-label="Memuat ID card 3D"/> });

function Hero({ profile }: { profile: PortfolioData["profile"] }) {
  const pieces = profile.name.split(" "); const last = pieces.pop(); const first = pieces.join(" "); const { scrollY } = useScroll(); const reduceMotion = useReducedMotion(); const glowY = useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : 90]);
  return <section id="home" className="hero-section"><motion.div className="hero-glow" style={{ y: glowY }}/><div className="hero-inner"><motion.div variants={reveal} initial="hidden" animate="show" className="hero-copy"><span className="role-badge"><i/>{profile.role}</span><h1>{first}<br/><span>{last}</span></h1><p className="hero-role">Front-End Developer <b>&</b> SEO Specialist</p><p className="hero-bio">{profile.bio}</p><div className="hero-actions"><a href="#portfolio" className="button-primary">Lihat Portofolio <ArrowDownRight size={15}/></a><a href="#contact" className="button-outline">Hubungi Saya <ArrowRight size={14}/></a></div><div className="social-row"><span>FIND ME</span><i/>{[{ name: "Instagram", href: profile.instagram }, { name: "TikTok", href: profile.tiktok }, { name: "GitHub", href: profile.github }].map(s => <a key={s.name} aria-label={s.name} href={s.href} target="_blank" rel="noreferrer" className="social-button"><SocialMark name={s.name}/></a>)}</div></motion.div><Lanyard name="Leo Anindya Putra Nugraha" role="Front-End Developer & SEO Specialist" image={profile.portrait} qrContent={`${profile.instagram} ${profile.tiktok} ${profile.github}`}/></div></section>;
}

const stats = [{ value: "2+", label: "Tahun Pengalaman", icon: BriefcaseBusiness }, { value: "6+", label: "Proyek Selesai", icon: Award }, { value: "12+", label: "Teknologi Dikuasai", icon: Check }];

function StatCard({ item }: { item: typeof stats[number] }) {
  const ref = useRef<HTMLElement>(null); const inView = useInView(ref, { once: true, amount: .6 }); const reduceMotion = useReducedMotion();
  const count = useMotionValue(0); const springCount = useSpring(count, { stiffness: 80, damping: 18 }); const rounded = useTransform(springCount, value => Math.round(value));
  const amount = Number.parseInt(item.value, 10);
  useEffect(() => { if (!inView) return; if (reduceMotion) { count.set(amount); return; } const controls = animate(count, amount, { duration: 1.35, ease: [0.22, 1, .36, 1] }); return controls.stop; }, [inView, amount, count, reduceMotion]);
  return <motion.article ref={ref} variants={reveal} whileHover={reduceMotion ? undefined : { y: -7 }} className="surface stat-card"><div className="stat-icon"><item.icon size={30}/></div><strong><motion.span>{rounded}</motion.span>+</strong><span>{item.label}</span><i className="stat-shine"/></motion.article>;
}

const brandIcons: Record<string, IconType> = { react: SiReact, next: SiNextdotjs, javascript: SiJavascript, html5: SiHtml5, css3: SiCss, php: SiPhp, laravel: SiLaravel, wordpress: SiWordpress, node: SiNodedotjs, mysql: SiMysql, git: SiGit, github: SiGithub, vscode: VscVscode, postman: SiPostman, office: TbBrandOffice };
function BrandIcon({ skill }: { skill: typeof portfolioSkills[number] }) {
  if (skill.icon === "canva") return <img src="/images/brand-canva.svg" alt=""/>;
  if (skill.icon === "capcut") return <img src="/images/brand-capcut.png" alt=""/>;
  const Icon = brandIcons[skill.icon]; return Icon ? <Icon aria-hidden="true"/> : null;
}

function SkillLane({ skills, direction }: { skills: typeof portfolioSkills; direction: 1 | -1 }) {
  const firstGroup = useRef<HTMLDivElement>(null); const [groupWidth, setGroupWidth] = useState(0); const [paused, setPaused] = useState(false); const reduceMotion = useReducedMotion(); const x = useMotionValue(0);
  useEffect(() => { const node = firstGroup.current; if (!node) return; const measure = () => { const width = node.getBoundingClientRect().width; setGroupWidth(width); x.set(direction === 1 ? -width : 0); }; measure(); const observer = new ResizeObserver(measure); observer.observe(node); return () => observer.disconnect(); }, [direction, x]);
  useAnimationFrame((_, delta) => { if (paused || reduceMotion || !groupWidth) return; let next = x.get() + direction * delta * .021; if (direction === 1 && next >= 0) next = -groupWidth; if (direction === -1 && next <= -groupWidth) next = 0; x.set(next); });
  return <div className="skill-lane" data-direction={direction} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}><motion.div className="skill-track" style={{ x }}><div ref={firstGroup} className="skill-group">{skills.map(skill => <SkillItem key={skill.name} skill={skill}/>)}</div><div className="skill-group" aria-hidden="true">{skills.map(skill => <SkillItem key={`${skill.name}-copy`} skill={skill} duplicate/>)}</div></motion.div></div>;
}

function SkillItem({ skill, duplicate = false }: { skill: typeof portfolioSkills[number]; duplicate?: boolean }) {
  return <motion.a href={duplicate ? undefined : skill.url} target={duplicate ? undefined : "_blank"} rel="noreferrer" tabIndex={duplicate ? -1 : 0} aria-label={duplicate ? undefined : `Buka dokumentasi ${skill.name}`} data-skill={skill.name} data-tooltip={skill.name} style={{ "--brand": skill.color } as React.CSSProperties} whileHover={duplicate ? undefined : { scale: 1.1, y: -3 }} className="skill-pill"><span className="skill-icon"><BrandIcon skill={skill}/></span><span>{skill.name}</span></motion.a>;
}

function SkillGrid() { const first = portfolioSkills.slice(0, 8); const second = portfolioSkills.slice(8); return <div className="skills-carousel"><SkillLane skills={first} direction={1}/><SkillLane skills={second} direction={-1}/></div>; }

function About({ data }: { data: PortfolioData }) {
  return <section id="about" className="section section-glow"><div className="container"><SectionHeading eyebrow="PROFIL SAYA" title="Tentang Saya"/><div className="about-layout"><motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="portrait-reveal"><div className="portrait-wrap"><div className="portrait-frame"><img src={data.profile.portrait} alt={data.profile.name} className="portrait-image"/></div><div className="portrait-caption"><p>Tangerang</p><span>Banten</span></div></div></motion.div><div className="about-details"><motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}><p className="eyebrow">PERJALANAN</p><h3>Belajar, bertumbuh, dan membangun.</h3><p className="body-copy">{data.profile.about}</p></motion.div><div className="education-grid"><motion.article variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="surface info-card"><GraduationCap/><p className="info-title">Pendidikan</p><strong>S1 Teknik Informatika</strong><span>Universitas Pamulang · Semester 8, kelas karyawan</span><strong className="education-next">SMA — Jurusan IPA</strong></motion.article><motion.article variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="surface info-card"><BriefcaseBusiness/><p className="info-title">Pengalaman</p><strong>{data.experiences[0]?.title}</strong><span>{data.experiences[0]?.organization}</span><span>{data.experiences[0]?.period}</span></motion.article></div></div></div>
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="stats-grid">{stats.map(stat => <StatCard key={stat.label} item={stat}/>)}</motion.div>
      <div className="subsection-heading"><div><p className="eyebrow">PENGALAMAN KERJA</p><h3>Hal yang pernah saya kerjakan.</h3></div></div><motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="experience-grid">{data.experiences.map(item => <ExperienceCard key={item.id} item={item}/>)}</motion.div>
      <div className="subsection-heading skills-heading"><div><p className="eyebrow">TOOLS & TEKNOLOGI</p><h3>Skills</h3><p>Pilih aplikasi untuk membuka dokumentasi resminya.</p></div></div><SkillGrid/>
    </div></section>;
}

function ExperienceCard({ item }: { item: Experience }) {
  const rotateX = useMotionValue(0); const rotateY = useMotionValue(0); const smoothX = useSpring(rotateX, { stiffness: 180, damping: 22 }); const smoothY = useSpring(rotateY, { stiffness: 180, damping: 22 }); const reduceMotion = useReducedMotion();
  const Icon = item.id === "furawa-barista" ? Coffee : item.id === "sales-canvassing" ? BriefcaseBusiness : LaptopMinimal;
  function move(event: React.MouseEvent<HTMLElement>) { if (reduceMotion) return; const rect = event.currentTarget.getBoundingClientRect(); rotateX.set(((event.clientY - rect.top) / rect.height - .5) * -4); rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 4); }
  function reset() { animate(rotateX, 0, { type: "spring", stiffness: 150, damping: 20 }); animate(rotateY, 0, { type: "spring", stiffness: 150, damping: 20 }); }
  return <motion.article variants={reveal} whileHover={reduceMotion ? undefined : { y: -5 }} onMouseMove={move} onMouseLeave={reset} style={{ rotateX: smoothX, rotateY: smoothY, transformPerspective: 900 }} className="surface experience-card"><div className="experience-card-head"><span className="experience-icon">{item.id === "solusi-klik" ? <><LaptopMinimal size={19}/><SearchCheck className="experience-mini-icon" size={12}/></> : <Icon size={19}/>}</span><span className="experience-period">{item.period}</span></div><h4>{item.title}</h4><p>{item.organization}{item.location ? ` · ${item.location}` : ""}</p><span className="experience-description">{item.description}</span><span className="experience-topline"/></motion.article>;
}

function ProjectCard({ project, onSelect }: { project: Project; onSelect: (project: Project) => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 }); const reduceMotion = useReducedMotion();
  return <motion.button type="button" variants={reveal} onClick={() => onSelect(project)} onMouseMove={event => { if (reduceMotion) return; const r = event.currentTarget.getBoundingClientRect(); setTilt({ x: ((event.clientY - r.top) / r.height - .5) * -3.5, y: ((event.clientX - r.left) / r.width - .5) * 3.5 }); }} onMouseLeave={() => setTilt({ x: 0, y: 0 })} style={{ rotateX: tilt.x, rotateY: tilt.y, transformPerspective: 900 }} className="surface project-card"><div className="project-image-wrap"><img src={project.image} alt={project.title} className="project-image"/><div className="project-overlay"><span>Lihat Detail <ArrowUpRight size={15}/></span></div></div><div className="project-copy"><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-detail-link">Lihat Detail <ArrowRight size={13}/></span></div></motion.button>;
}

function DetailModal({ project, close }: { project: Project | null; close: () => void }) {
  return <AnimatePresence>{project && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) close(); }}><motion.div className="surface modal-card" initial={{ opacity: 0, y: 25, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15 }}><button onClick={close} aria-label="Tutup" className="modal-close"><X size={17}/></button><img src={project.image} alt={project.title} className="modal-image"/><div className="modal-content"><p className="eyebrow">PROJECT OVERVIEW</p><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.url !== "#" && <a href={project.url} target="_blank" rel="noreferrer" className="button-primary modal-action">Live Demo <ArrowUpRight size={14}/></a>}</div></motion.div></motion.div>}</AnimatePresence>;
}

function Portfolio({ data }: { data: PortfolioData }) {
  const [tab, setTab] = useState("Projects"); const [selected, setSelected] = useState<Project | null>(null); const tabs = ["Projects", "Certificates", "Awards"];
  const otherItems: (Certificate | AwardType)[] = useMemo(() => tab === "Certificates" ? data.certificates : data.awards, [tab, data]);
  return <section id="portfolio" className="section"><div className="container"><SectionHeading eyebrow="KARYA TERPILIH" title="Portfolio" text="Proyek yang saya rancang dan kembangkan dengan teknologi web."/><div className="tab-bar">{tabs.map(item => <button key={item} onClick={() => setTab(item)} className={`tab-button ${tab === item ? "is-active" : ""}`}>{tab === item && <motion.span layoutId="tab-active" className="tab-active-bg" transition={{ type: "spring", stiffness: 400, damping: 30 }}/>}<span className="relative">{item}</span></button>)}</div>{tab === "Projects" ? <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: .08 }} className="project-grid">{data.projects.map(project => <ProjectCard key={project.id} project={project} onSelect={setSelected}/>)}</motion.div> : otherItems.length === 0 ? <div className="surface empty-state">Belum ada {tab.toLowerCase()} yang ditambahkan.</div> : <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="project-grid">{otherItems.map(item => <motion.article key={item.id} variants={reveal} className="surface project-card"><div className="project-image-wrap"><img src={item.image || "/images/leo.jpeg"} alt={item.title} className="project-image"/></div><div className="project-copy"><h3>{item.title}</h3><p>{item.issuer} · {item.year}</p></div></motion.article>)}</motion.div>}</div><DetailModal project={selected} close={() => setSelected(null)}/></section>;
}

type Comment = { name: string; message: string; photo?: string; date: string };
function Contact({ profile }: { profile: PortfolioData["profile"] }) {
  const [comments, setComments] = useState<Comment[]>([]); const [name, setName] = useState(""); const [message, setMessage] = useState(""); const [photo, setPhoto] = useState(""); const [status, setStatus] = useState("");
  useEffect(() => { try { setComments(JSON.parse(localStorage.getItem("leo-comments") || "[]")); } catch {} }, []);
  function submitComment() { if (!name.trim() || !message.trim()) { setStatus("Isi nama dan komentar terlebih dahulu."); return; } const next = [{ name, message, photo, date: new Date().toLocaleDateString("id-ID") }, ...comments].slice(0, 12); setComments(next); localStorage.setItem("leo-comments", JSON.stringify(next)); setName(""); setMessage(""); setPhoto(""); setStatus("Komentar berhasil dikirim."); }
  function readPhoto(file?: File) { if (!file) return; if (file.size > 5 * 1024 * 1024) { setStatus("Ukuran foto maksimal 5 MB."); return; } const reader = new FileReader(); reader.onload = () => setPhoto(String(reader.result)); reader.readAsDataURL(file); }
  const socials = [{ name: "Instagram", value: "@leonkinx", href: profile.instagram }, { name: "GitHub", value: "github.com/leonkinx", href: profile.github }];
  return <section id="contact" className="section section-glow"><div className="container"><SectionHeading eyebrow="MARI TERHUBUNG" title="Contact" text="Ada ide atau kesempatan menarik? Saya siap mendengar dari Anda."/><div className="contact-layout"><div className="contact-socials"><p className="eyebrow">FIND ME</p>{socials.map(s => <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="surface contact-social"><span className="contact-icon"><SocialMark name={s.name}/></span><span><strong>{s.name}</strong><small>{s.value}</small></span><ArrowUpRight size={16}/></a>)}<div className="surface contact-info"><a href={`mailto:${profile.email}`}><Mail size={16}/>{profile.email}<ArrowUpRight size={14}/></a><a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone size={16}/>{profile.phone}</a><span><MapPin size={16}/>{profile.location}</span></div></div>
      <div className="surface contact-form-card"><form action={`mailto:${profile.email}`} method="post" encType="text/plain"><h3>Kirim pesan</h3><label>Nama<input required name="Nama" placeholder="Nama Anda"/></label><label>Pesan<textarea required name="Pesan" rows={4} placeholder="Ceritakan yang ingin Anda sampaikan..."/></label><button className="button-primary">Kirim Pesan <ArrowRight size={14}/></button></form><div className="form-divider"/><div><h3>Tinggalkan komentar</h3><p className="form-note">Foto profil opsional · maksimal 5 MB</p><div className="comment-row"><label className="upload-label">{photo ? "Foto siap" : "Upload Foto Profil"}<input type="file" accept="image/*" onChange={e => readPhoto(e.target.files?.[0])}/></label><input value={name} onChange={e => setName(e.target.value)} placeholder="Nama"/></div><textarea value={message} onChange={e => setMessage(e.target.value)} rows={2} placeholder="Tulis komentar..." className="comment-textarea"/><button onClick={submitComment} className="button-primary comment-submit">Kirim Komentar <ChevronRight size={14}/></button>{status && <span className="comment-status">{status}</span>}{comments.length > 0 && <div className="comment-list">{comments.map((comment, index) => <div key={`${comment.date}-${index}`} className="comment-item"><img src={comment.photo || "/images/leo.jpeg"} alt=""/><div><p><strong>{comment.name}</strong><small>{comment.date}</small></p><span>{comment.message}</span></div></div>)}</div>}</div></div></div></div></section>;
}

export default function PortfolioSite({ data }: { data: PortfolioData }) {
  const { scrollYProgress } = useScroll(); const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return <MotionConfig reducedMotion="user"><Preloader/><Navbar/><main className="site-bg"><motion.div className="scroll-progress" style={{ width: progressWidth }}/><Hero profile={data.profile}/><About data={data}/><Portfolio data={data}/><Contact profile={data.profile}/><footer className="site-footer"><a href="#home" className="footer-logo">LEO<span>.</span></a><p>Crafting thoughtful digital experiences.</p><div className="footer-socials"><a href={data.profile.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><SocialMark name="Instagram"/></a><a href={data.profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><SocialMark name="GitHub"/></a></div><small>© {new Date().getFullYear()} {data.profile.name}. All rights reserved.</small><a href="/admin/login" className="admin-link">Admin</a></footer></main></MotionConfig>;
}
