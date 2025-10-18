import { z } from "zod";

// Groq output schema
export const groqOutputSchema = z.object({
  title: z.string(),
  refined_idea: z.string(),
  confidence_reason: z.string(),
  problem_statement: z.string(),
  proposed_solution: z.string(),
});

// Competitor analysis schema
export const competitorAnalysisSchema = z.object({
  cons: z.array(z.string()),
  pros: z.array(z.string()),
  opportunity: z.string(),
});

// Perplexity trend output schema
export const perplexityTrendOutputSchema = z.object({
  trends: z.array(z.string()),
  analysis: z.record(z.string(), competitorAnalysisSchema),
  niche_identification: z.array(z.string()),
});

// Main idea schema
export const ideaSchema = z.object({
  id: z.string(),
  created_at: z.string(),
  email: z.string().email(),
  domain: z.string(),
  motivation: z.string(),
  raw_idea: z.string(),
  confidence: z.number().min(1).max(10),
  consent: z.boolean(),
  attachments: z.string().nullable(),
  Groq_PS_output: groqOutputSchema,
  Groq_PS_raw: z.string().nullable(),
  Perplexity_trend_output: perplexityTrendOutputSchema,
  visualization_code: z.string().nullable(),
  Perplexity_trend_output_raw: z.string().nullable(),
  search_citations: z.array(z.string()),
});

export type Idea = z.infer<typeof ideaSchema>;
export type GroqOutput = z.infer<typeof groqOutputSchema>;
export type PerplexityTrendOutput = z.infer<typeof perplexityTrendOutputSchema>;
export type CompetitorAnalysis = z.infer<typeof competitorAnalysisSchema>;
