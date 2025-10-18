import type { Idea } from "@shared/schema";
import { ExternalLink } from "lucide-react";

interface DashboardFooterProps {
  idea: Idea;
}

export function DashboardFooter({ idea }: DashboardFooterProps) {
  return (
    <footer className="border-t border-border mt-16 pt-8 text-center" data-testid="footer">
      <p className="text-sm text-muted-foreground mb-4">
        Powered by <span className="font-semibold">Groq</span> &{" "}
        <span className="font-semibold">Perplexity</span>
      </p>

      {idea.search_citations.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-foreground mb-3">Research Citations</p>
          <div className="flex flex-wrap justify-center gap-4">
            {idea.search_citations.map((citation, index) => (
              <a
                key={index}
                href={citation}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:text-primary/80 underline inline-flex items-center gap-1 hover-elevate"
                data-testid={`link-citation-${index}`}
              >
                Source {index + 1}
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      )}
    </footer>
  );
}
