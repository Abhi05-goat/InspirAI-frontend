import { format } from "date-fns";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Idea } from "@shared/schema";

interface DashboardHeaderProps {
  idea: Idea;
}

export function DashboardHeader({ idea }: DashboardHeaderProps) {
  const confidenceColor = idea.confidence >= 7 
    ? "bg-green-500 text-white" 
    : idea.confidence >= 4 
    ? "bg-yellow-500 text-white" 
    : "bg-red-500 text-white";

  const formattedDate = format(new Date(idea.created_at), "MMMM dd, yyyy");

  return (
    <header className="text-center py-8 mb-12" data-testid="dashboard-header">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Sparkles className="w-8 h-8 text-primary" />
        <h1 className="text-4xl font-bold text-foreground" data-testid="text-title">
          InspirAI Dashboard
        </h1>
      </div>
      
      <h2 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-subtitle">
        Your Refined Idea: {idea.Groq_PS_output.title}
      </h2>

      <div className="flex items-center justify-center gap-3 mb-4 flex-wrap">
        <Badge 
          className="bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold rounded-full"
          data-testid="badge-domain"
        >
          {idea.domain}
        </Badge>
        
        <Badge 
          className={`${confidenceColor} px-3 py-1 text-sm font-semibold rounded-full`}
          data-testid="badge-confidence"
        >
          Confidence: {idea.confidence}/10
        </Badge>
        
        <span className="text-sm text-muted-foreground" data-testid="text-date">
          {formattedDate}
        </span>
      </div>

      <blockquote className="text-lg italic text-muted-foreground max-w-3xl mx-auto mt-4" data-testid="text-motivation">
        "{idea.motivation}"
      </blockquote>
    </header>
  );
}
