import type { LanguageMode } from "@/types/language";
import type { TutorHistoryMessage, TutorReply } from "@/types/tutor";
import { apiClient } from "@/services/api/client";

type TutorRequest = {
  message: string;
  history?: TutorHistoryMessage[];
  userId?: string;
  languageMode?: LanguageMode;
};

export function sendTutorMessage(payload: TutorRequest) {
  return apiClient<TutorReply>("/chat", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
