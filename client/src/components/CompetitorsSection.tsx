import type { PerplexityTrendOutput } from "@shared/schema";
import { CompetitorCard } from "./CompetitorCard";
import { Target } from "lucide-react";

interface CompetitorsSectionProps {
  trendOutput: PerplexityTrendOutput;
}

export function CompetitorsSection({ trendOutput }: CompetitorsSectionProps) {
  const competitors = Object.entries(trendOutput.analysis);

  return (
    <section className="mb-12" data-testid="section-competitors">
      <div className="flex items-center gap-2 mb-6">
        <Target className="w-6 h-6 text-primary" />
        <h2 className="text-3xl font-bold text-foreground">Competitor Analysis</h2>
      </div>

      <div>
        {competitors.map(([name, analysis], index) => (
          <CompetitorCard
            key={name}
            name={name}
            analysis={analysis}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
