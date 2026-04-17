import type { LanguageMode } from "@/types/language";
import type { RoadmapResponse } from "@/types/roadmap";
import { apiClient } from "@/services/api/client";

type RoadmapRequest = {
  goal: string;
  languageMode?: LanguageMode;
};

export function generateRoadmap(payload: RoadmapRequest) {
  return apiClient<RoadmapResponse>("/roadmap", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
