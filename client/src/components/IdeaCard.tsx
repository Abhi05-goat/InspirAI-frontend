import { Card } from "@/components/ui/card";
import type { Idea } from "@shared/schema";

interface IdeaCardProps {
  idea: Idea;
}

export function IdeaCard({ idea }: IdeaCardProps) {
  const solutionPoints = idea.Groq_PS_output.proposed_solution
    .split(/(?=[A-Z][a-z]+ )/g)
    .filter(point => point.trim().length > 0);

  return (
    <Card className="p-6 mb-12 shadow-md" data-testid="card-idea">
      <div className="bg-muted rounded-md p-4 mb-6" data-testid="section-original">
        <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
          Original Submission
        </p>
        <p className="text-foreground leading-relaxed">{idea.raw_idea}</p>
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-4" data-testid="text-idea-title">
        {idea.Groq_PS_output.title}
      </h3>

      <div className="bg-blue-50 border-l-4 border-primary p-4 mb-6 rounded-md" data-testid="section-refined">
        <p className="text-foreground leading-relaxed">
          {idea.Groq_PS_output.refined_idea}
        </p>
      </div>

      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-md" data-testid="section-problem">
        <p className="text-xs font-semibold text-red-700 uppercase mb-2">
          The Challenge
        </p>
        <p className="italic text-red-700 leading-relaxed">
          {idea.Groq_PS_output.problem_statement}
        </p>
      </div>

      <div className="mb-6" data-testid="section-solution">
        <p className="text-sm font-semibold text-foreground uppercase mb-3">
          Proposed Solution
        </p>
        <div className="text-foreground leading-relaxed">
          {idea.Groq_PS_output.proposed_solution}
        </div>
      </div>

      <div className="text-sm text-muted-foreground italic" data-testid="text-confidence-reason">
        <span className="font-semibold">Why this confidence score?</span>{" "}
        {idea.Groq_PS_output.confidence_reason}
      </div>
    </Card>
  );
}
