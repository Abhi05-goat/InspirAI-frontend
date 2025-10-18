import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { sampleData } from "@/lib/sampleData";
import { DashboardHeader } from "@/components/DashboardHeader";
import { IdeaCard } from "@/components/IdeaCard";
import { TrendsSection } from "@/components/TrendsSection";
import { CompetitorsSection } from "@/components/CompetitorsSection";
import { NichesSection } from "@/components/NichesSection";
import { DashboardFooter } from "@/components/DashboardFooter";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorMessage } from "@/components/ErrorMessage";
import type { Idea } from "@shared/schema";

async function fetchIdeaByEmail(email: string): Promise<Idea> {
  if (!supabase) {
    console.log("Supabase not configured, using sample data");
    return sampleData;
  }

  try {
    const { data, error: supabaseError } = await supabase
      .from("ideas")
      .select("*")
      .eq("email", email)
      .single();

    if (supabaseError) {
      console.error("Supabase error:", supabaseError);
      console.log("Falling back to sample data");
      return sampleData;
    }

    if (data) {
      return data as Idea;
    }

    console.log("No data found, using sample data");
    return sampleData;
  } catch (err) {
    console.error("Error fetching idea:", err);
    console.log("Using sample data due to error");
    return sampleData;
  }
}

export default function Results() {
  const params = new URLSearchParams(window.location.search);
  const email = params.get("email");

  const { data: idea, isLoading, error } = useQuery<Idea>({
    queryKey: ["/api/ideas", email],
    queryFn: async () => {
      if (!email) {
        throw new Error("No email parameter provided in URL");
      }
      return fetchIdeaByEmail(email);
    },
    enabled: !!email,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  if (!email) {
    return <ErrorMessage message="No email parameter provided in URL" />;
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={(error as Error).message} />;
  }

  if (!idea) {
    return <ErrorMessage message="No idea data found" />;
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader idea={idea} />
        <IdeaCard idea={idea} />
        <TrendsSection trendOutput={idea.Perplexity_trend_output} />
        <CompetitorsSection trendOutput={idea.Perplexity_trend_output} />
        <NichesSection trendOutput={idea.Perplexity_trend_output} />
        <DashboardFooter idea={idea} />
      </main>
    </div>
  );
}
