export interface Entry {
  id: string;
  title: string;
  content: string;
  mood?: string;
  tags: string[];
  aiInsight?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

export type Mood = "happy" | "neutral" | "sad" | "excited" | "anxious" | "";

export interface InsightData {
  totalEntries: number;
  entriesThisWeek: number;
  entriesThisMonth: number;
  moodDistribution: Record<string, number>;
  tagFrequency: Record<string, number>;
  entriesOverTime: { date: string; count: number }[];
}
