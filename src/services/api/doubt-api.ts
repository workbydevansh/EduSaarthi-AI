import { apiClient } from "@/services/api/client";
import type { LanguageMode } from "@/types/language";
import type { ImageSolveResponse } from "@/types/doubt";

type SolveImagePayload = {
  file: File;
  languageMode?: LanguageMode;
  userId?: string;
};

export function solveImageDoubt({
  file,
  languageMode = "english",
  userId,
}: SolveImagePayload) {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("languageMode", languageMode);
  if (userId) {
    formData.append("userId", userId);
  }

  return apiClient<ImageSolveResponse>("/solve-image", {
    method: "POST",
    body: formData,
  });
}
