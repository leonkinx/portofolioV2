import PortfolioSite from "@/components/portfolio-site";
import { initialPortfolio, type PortfolioData } from "@/data/portfolio";
import { getSupabase } from "@/lib/supabase";

export const revalidate = 60;
async function getData(): Promise<PortfolioData> {
  const supabase = getSupabase(); if (!supabase) return initialPortfolio;
  try {
    const [projects, experiences, certificates, awards, profile] = await Promise.all([
      supabase.from("projects").select("*").order("created_at", { ascending: false }),
      supabase.from("experiences").select("*").order("created_at", { ascending: false }),
      supabase.from("certificates").select("*").order("created_at", { ascending: false }),
      supabase.from("awards").select("*").order("created_at", { ascending: false }),
      supabase.from("profile").select("*").eq("id", "main").maybeSingle()
    ]);
    if (projects.error || experiences.error || certificates.error || awards.error || profile.error) return initialPortfolio;
    return { projects: projects.data || [], experiences: experiences.data || [], certificates: certificates.data || [], awards: awards.data || [], profile: profile.data || initialPortfolio.profile } as PortfolioData;
  } catch { return initialPortfolio; }
}
export default async function Home() { return <PortfolioSite data={await getData()} />; }
