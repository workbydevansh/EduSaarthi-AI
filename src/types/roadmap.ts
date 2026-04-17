export type RoadmapResponse = {
  success: boolean;
  message: string;
  data: {
    goal: string;
    title: string;
    summary: string;
    durationWeeks: number;
    weeks: Array<{
      week: number;
      title: string;
      objective: string;
      topics: string[];
      resources: Array<{
        title: string;
        type: string;
        description: string;
      }>;
      outcome: string;
    }>;
    advice: string[];
    provider: string;
    model: string;
  };
};
