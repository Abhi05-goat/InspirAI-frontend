import type { PerplexityTrendOutput } from "@shared/schema";
import { TrendingUp } from "lucide-react";

interface TrendsSectionProps {
  trendOutput: PerplexityTrendOutput;
}

export function TrendsSection({ trendOutput }: TrendsSectionProps) {
  return (
    <section className="mb-12" data-testid="section-trends">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6 text-primary" />
        <h2 className="text-3xl font-bold text-foreground">EdTech Trends</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trendOutput.trends.map((trend, index) => (
          <div
            key={index}
            className="p-4 bg-card border border-card-border rounded-lg hover-elevate"
            data-testid={`card-trend-${index}`}
          >
            <p className="text-foreground leading-relaxed">{trend}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
