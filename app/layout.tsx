import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Leo Anindya Putra Nugraha — Front-End Developer & SEO Specialist", description: "Portofolio Leo Anindya Putra Nugraha, Front-End Developer & SEO Specialist." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeBoot = `try{var t=localStorage.getItem('leo-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;
  return <html lang="id" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBoot }}/></head><body>{children}</body></html>;
}
