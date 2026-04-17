export type WeaknessDashboardResponse = {
  success: boolean;
  message: string;
  data: {
    userId: string;
    summary: {
      totalQuestions: number;
      trackedTopics: number;
      lastActivityAt: string | null;
    };
    weakTopics: Array<{
      topic: string;
      subtopics: string[];
      frequency: number;
      sampleQuestions: string[];
      suggestedImprovements: string[];
      sources: string[];
      lastSeenAt: string;
    }>;
    suggestedImprovements: string[];
  };
};

