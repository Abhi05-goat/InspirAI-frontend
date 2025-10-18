import type { PerplexityTrendOutput } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

interface NichesSectionProps {
  trendOutput: PerplexityTrendOutput;
}

export function NichesSection({ trendOutput }: NichesSectionProps) {
  return (
    <section className="mb-12" data-testid="section-niches">
      <div className="flex items-center gap-2 mb-6">
        <Lightbulb className="w-6 h-6 text-primary" />
        <h2 className="text-3xl font-bold text-foreground">Opportunities for You</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {trendOutput.niche_identification.map((niche, index) => {
          const [nicheLabel, ...descriptionParts] = niche.split(": ");
          const description = descriptionParts.join(": ");

          return (
            <Card
              key={index}
              className="p-4 hover:shadow-lg transition-shadow hover-elevate"
              data-testid={`card-niche-${index}`}
            >
              <p className="text-foreground leading-relaxed">
                <span className="font-bold text-primary">{nicheLabel}:</span>{" "}
                {description}
              </p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
