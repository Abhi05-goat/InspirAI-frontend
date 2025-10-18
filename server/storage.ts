import type { Idea } from "@shared/schema";

// Storage interface for InspirAI ideas
// Note: This app primarily uses Supabase client-side,
// so this storage layer is kept minimal for potential future use

export interface IStorage {
  getIdea(id: string): Promise<Idea | undefined>;
  getIdeaByEmail(email: string): Promise<Idea | undefined>;
}

export class MemStorage implements IStorage {
  private ideas: Map<string, Idea>;

  constructor() {
    this.ideas = new Map();
  }

  async getIdea(id: string): Promise<Idea | undefined> {
    return this.ideas.get(id);
  }

  async getIdeaByEmail(email: string): Promise<Idea | undefined> {
    return Array.from(this.ideas.values()).find(
      (idea) => idea.email === email,
    );
  }
}

export const storage = new MemStorage();
