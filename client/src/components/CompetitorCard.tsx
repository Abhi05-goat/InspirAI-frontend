import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { CompetitorAnalysis } from "@shared/schema";

interface CompetitorCardProps {
  name: string;
  analysis: CompetitorAnalysis;
  index: number;
}

export function CompetitorCard({ name, analysis, index }: CompetitorCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card 
      className="mb-4 overflow-hidden"
      data-testid={`card-competitor-${index}`}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-accent text-left hover-elevate active-elevate-2"
        data-testid={`button-toggle-competitor-${index}`}
      >
        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
        {isExpanded ? (
          <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform" />
        ) : (
          <ChevronRight className="w-5 h-5 text-muted-foreground transition-transform" />
        )}
      </button>

      {isExpanded && (
        <div className="p-4 border-t border-border bg-accent/50" data-testid={`content-competitor-${index}`}>
          <div className="mb-4">
            <p className="text-sm font-semibold text-green-700 mb-2">Pros</p>
            <ul className="space-y-2 pl-5 list-disc">
              {analysis.pros.map((pro, idx) => (
                <li key={idx} className="text-green-600" data-testid={`text-pro-${index}-${idx}`}>
                  {pro}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <p className="text-sm font-semibold text-red-700 mb-2">Cons</p>
            <ul className="space-y-2 pl-5 list-disc">
              {analysis.cons.map((con, idx) => (
                <li key={idx} className="text-red-600" data-testid={`text-con-${index}-${idx}`}>
                  {con}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-100 rounded-md p-3">
            <p className="text-sm font-semibold text-blue-900 mb-1">Opportunity</p>
            <p className="text-blue-800" data-testid={`text-opportunity-${index}`}>
              {analysis.opportunity}
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}
